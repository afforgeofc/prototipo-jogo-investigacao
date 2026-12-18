// Testes de segurança do site estático.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'site', 'index.html'), 'utf8');

test('CSP restritiva declarada na página', async () => {
  const m = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/);
  expect(m).not.toBeNull();
  const csp = m[1];
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("script-src 'self';");
  expect(csp).not.toMatch(/script-src[^;]*'unsafe-(inline|eval)'/);
  expect(csp).toContain("object-src 'none'");
  expect(csp).toContain("base-uri 'none'");
  expect(csp).toContain("connect-src 'none'");
});

test('sem scripts inline nem handlers on*=', async () => {
  expect(html).not.toMatch(/<script(?![^>]*\bsrc=)[^>]*>/i);
  expect(html).not.toMatch(/\son[a-z]+\s*=/i);
  const js = fs.readFileSync(path.join(__dirname, '..', 'site', 'js', 'game.js'), 'utf8');
  expect(js).not.toMatch(/\beval\s*\(|new Function|document\.write/);
});

test('a página só carrega recursos do próprio site', async ({ page, baseURL }) => {
  const externos = [];
  const violacoes = [];
  page.on('request', (r) => { if (!r.url().startsWith(baseURL) && !r.url().startsWith('data:')) externos.push(r.url()); });
  page.on('console', (m) => { if (/Content Security Policy/i.test(m.text())) violacoes.push(m.text()); });
  await page.goto('/');
  await page.getByRole('button', { name: 'Novo jogo' }).click();
  await page.getByRole('button', { name: 'Abrir processo' }).click();
  await page.getByRole('button', { name: 'Ir para a cena do crime' }).click();
  await page.getByRole('button', { name: 'Examinar: Vitrine aberta' }).click();
  expect(externos).toEqual([]);
  expect(violacoes).toEqual([]);
});

test('estado adulterado no localStorage não injeta HTML nem quebra o jogo', async ({ page }) => {
  const erros = [];
  page.on('pageerror', (e) => erros.push(e.message));
  await page.addInitScript(() => {
    if (sessionStorage.getItem('feito')) return;
    sessionStorage.setItem('feito', '1');
    localStorage.setItem('cf2', JSON.stringify({
      view: 'acusar', started: true,
      clues: ['<img src=x onerror=window.__xss=1>', 'chao'],
      says: [{ s: '<b>x</b>', i: 0 }, { s: 'tomas', i: 99 }, { s: 'nuno', i: 0, k: '<svg onload=window.__xss=1>' }],
      sel: 'x"><img src=x onerror=window.__xss=1>', acS: '__proto__', acP: 'chao', done: 'ok',
    }));
  });
  await page.goto('/');
  await expect(page.locator('#acusar')).toBeVisible();
  await expect(page.locator('#pp [data-ap]')).toHaveCount(1);
  expect(await page.evaluate(() => window.__xss)).toBeUndefined();
  expect(await page.locator('img[src="x"]').count()).toBe(0);
  expect(erros).toEqual([]);
});

test('JSON inválido no localStorage é ignorado', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('cf2', '{nao-e-json'));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Caso Fechado' })).toBeVisible();
});
