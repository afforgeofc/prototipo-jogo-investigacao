// Verificação automática WCAG 2.1 AA com axe-core em cada ecrã do jogo.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

async function semViolacoes(page) {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  const resumo = r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
  expect(resumo).toEqual([]);
}

test.beforeEach(async ({ page }) => { await page.emulateMedia({ reducedMotion: 'reduce' }); });

test('menu, ajuda e processos', async ({ page }) => {
  await page.goto('/');
  await semViolacoes(page);
  await page.getByRole('button', { name: 'Como jogar' }).click();
  await semViolacoes(page);
  await page.getByRole('button', { name: 'Voltar', exact: true }).click();
  await page.getByRole('button', { name: 'Novo jogo' }).click();
  await semViolacoes(page);
});

test('briefing, cena, interrogatório, quadro, acusação e jornal', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Novo jogo' }).click();
  await page.getByRole('button', { name: 'Abrir processo' }).click();
  await semViolacoes(page);
  await page.getByRole('button', { name: 'Ir para a cena do crime' }).click();
  await page.getByRole('button', { name: 'Examinar: Pegadas de gesso' }).click();
  await semViolacoes(page);
  await page.locator('#nav [data-go=interro]').click();
  await page.locator('#sus [data-s=tomas]').click();
  await semViolacoes(page);
  await page.locator('#nav [data-go=caderno]').click();
  await semViolacoes(page);
  await page.locator('#nav [data-go=acusar]').click();
  await page.locator('#ps [data-as=tomas]').click();
  await page.locator('#pp [data-ap=chao]').click();
  await semViolacoes(page);
  await page.getByRole('button', { name: 'Confirmar acusação' }).click();
  await semViolacoes(page);
  await page.getByRole('button', { name: 'Sim, acusar' }).click();
  await semViolacoes(page);
});

test('dá para jogar só com o teclado', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.getByRole('button', { name: 'Novo jogo' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Processos em aberto' })).toBeFocused();
  await page.getByRole('button', { name: 'Abrir processo' }).focus();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Ir para a cena do crime' }).focus();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Examinar: Vitrine aberta' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#pc')).toHaveText('1');
});

test('o foco fica no botão depois de o usar (lupas, suspeitos, acusação)', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Novo jogo' }).click();
  await page.getByRole('button', { name: 'Abrir processo' }).click();
  await page.getByRole('button', { name: 'Ir para a cena do crime' }).click();
  await page.locator('[data-c=vitrine]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-c=vitrine]')).toBeFocused();
  await page.locator('#nav [data-go=interro]').click();
  await page.locator('#sus [data-s=nuno]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#sus [data-s=nuno]')).toBeFocused();
  await page.locator('#talk .qs button').first().focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#talk .qs button:not([disabled])').first()).toBeFocused();
  await page.locator('#nav [data-go=acusar]').click();
  await page.locator('#ps [data-as=helena]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#ps [data-as=helena]')).toBeFocused();
  await page.locator('#pp [data-ap=vitrine]').focus();
  await page.keyboard.press(' ');
  await expect(page.locator('#pp [data-ap=vitrine]')).toBeFocused();
});

test('o leitor de ecrã recebe a pista inteira de uma só vez', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Novo jogo' }).click();
  await page.getByRole('button', { name: 'Abrir processo' }).click();
  await page.getByRole('button', { name: 'Ir para a cena do crime' }).click();
  await page.locator('[data-c=chao]').click();
  await expect(page.locator('#sr')).toHaveText(/^Pó de gesso fresco.*até à porta\.$/);
  expect(await page.locator('#det[aria-live], #talk[aria-live]').count()).toBe(0);
});
