// Testes funcionais: o jogo completo, do menu ao jornal.
const { test, expect } = require('@playwright/test');

const errosNaConsola = (page) => {
  const erros = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
  return erros;
};

async function abrirCaso(page) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Novo jogo' }).click();
  await page.getByRole('button', { name: 'Abrir processo' }).click();
  await page.getByRole('button', { name: 'Mostrar texto todo' }).click();
  await expect(page.locator('#btxt')).toContainText('Conto consigo.');
  await page.getByRole('button', { name: 'Ir para a cena do crime' }).click();
}

async function recolherPistas(page) {
  for (const nome of ['Vitrine aberta', 'Registo do cartão', 'Câmara desligada', 'Pegadas de gesso']) {
    await page.getByRole('button', { name: `Examinar: ${nome}` }).click();
    await expect(page.locator('#det h3')).toHaveText(nome);
  }
  await expect(page.locator('#pc')).toHaveText('4');
}

async function interrogarTodos(page) {
  await page.locator('#nav [data-go=interro]').click();
  for (const id of ['helena', 'nuno', 'tomas']) {
    await page.locator(`#sus [data-s=${id}]`).click();
    // fazer todas as perguntas disponíveis (algumas desbloqueiam outras)
    for (;;) {
      const livre = page.locator('#talk .qs button:not([disabled])').first();
      if (!(await livre.count())) break;
      await livre.click();
    }
  }
  await page.locator('#sus [data-s=tomas]').click();
  const restantes = page.locator('#talk .qs button:not([disabled])');
  await expect(restantes).toHaveCount(0);
}

async function acusar(page, suspeito, prova) {
  await page.locator('#nav [data-go=acusar]').click();
  await page.locator(`#ps [data-as=${suspeito}]`).click();
  await page.locator(`#pp [data-ap=${prova}]`).click();
  await page.getByRole('button', { name: 'Confirmar acusação' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Sim, acusar' }).click();
}

test('menu carrega sem erros', async ({ page }) => {
  const erros = errosNaConsola(page);
  await page.goto('/');
  await expect(page).toHaveTitle(/Caso Fechado/);
  await expect(page.getByRole('heading', { level: 1, name: 'Caso Fechado' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continuar investigação' })).toBeHidden();
  expect(erros).toEqual([]);
});

test('final perfeito: Tomás com as pegadas de gesso', async ({ page }) => {
  const erros = errosNaConsola(page);
  await abrirCaso(page);
  await recolherPistas(page);
  await expect(page.locator('#nb')).toHaveText('4');
  await interrogarTodos(page);
  await expect(page.locator('#nb')).toHaveText('14');
  await page.locator('#nav [data-go=caderno]').click();
  await expect(page.locator('#cork .pin')).toHaveCount(14);
  await acusar(page, 'tomas', 'chao');
  await expect(page.locator('.head')).toHaveText('Restaurador detido pelo roubo da Dama de Prata');
  await expect(page.locator('.score')).toContainText('Detetive lendário(a)');
  await expect(page.locator('.score')).toContainText('10/10');
  expect(erros).toEqual([]);
});

test('culpado certo com prova fraca é libertado', async ({ page }) => {
  await abrirCaso(page);
  await page.getByRole('button', { name: 'Examinar: Registo do cartão' }).click();
  await acusar(page, 'tomas', 'porta');
  await expect(page.locator('.head')).toHaveText('Suspeito libertado por falta de provas');
});

test('suspeito errado deixa o ladrão à solta', async ({ page }) => {
  await abrirCaso(page);
  await page.getByRole('button', { name: 'Examinar: Vitrine aberta' }).click();
  await acusar(page, 'nuno', 'vitrine');
  await expect(page.locator('.head')).toContainText('ladrão à solta');
});

test('acusação pede confirmação e pode ser cancelada', async ({ page }) => {
  await abrirCaso(page);
  await page.getByRole('button', { name: 'Examinar: Vitrine aberta' }).click();
  await page.locator('#nav [data-go=acusar]').click();
  const confirmar = page.getByRole('button', { name: 'Confirmar acusação' });
  await expect(confirmar).toBeDisabled();
  await page.locator('#ps [data-as=helena]').click();
  await page.locator('#pp [data-ap=vitrine]').click();
  await confirmar.click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(confirmar).toBeFocused();
  await expect(page.locator('#acusar')).toBeVisible();
});

test('progresso fica guardado e o jogo continua após recarregar', async ({ page }) => {
  await abrirCaso(page);
  await page.getByRole('button', { name: 'Examinar: Pegadas de gesso' }).click();
  await page.reload();
  await expect(page.locator('#cena')).toBeVisible();
  await expect(page.locator('#pc')).toHaveText('1');
  await page.locator('header .logo').click();
  await expect(page.getByRole('button', { name: 'Continuar investigação' })).toBeVisible();
});

test('perguntas novas só aparecem depois da pista certa', async ({ page }) => {
  await abrirCaso(page);
  await page.locator('#nav [data-go=interro]').click();
  await page.locator('#sus [data-s=tomas]').click();
  await expect(page.locator('#talk .qs button')).toHaveCount(1);
  await page.locator('#nav [data-go=cena]').click();
  await page.getByRole('button', { name: 'Examinar: Pegadas de gesso' }).click();
  await page.locator('#nav [data-go=interro]').click();
  await expect(page.locator('#talk .qs button')).toHaveCount(2);
});

test('interromper a máquina de escrever não deixa texto cortado', async ({ page }) => {
  await abrirCaso(page);
  await page.getByRole('button', { name: 'Examinar: Vitrine aberta' }).click();
  await page.locator('#nav [data-go=interro]').click();
  await page.locator('#sus [data-s=helena]').click();
  await page.locator('#nav [data-go=cena]').click();
  await expect(page.locator('#cd')).toHaveText(/rachou.*sala de segurança\.$/);
  await expect(page.locator('#cd')).not.toHaveClass(/caret/);
});

test('cada suspeito tem a sua voz e o Tomás revela o motivo', async ({ page }) => {
  await abrirCaso(page);
  await page.locator('#nav [data-go=interro]').click();
  await page.locator('#sus [data-s=nuno]').click();
  await expect(page.locator('#say')).toContainText('mãos a tremer');
  await page.locator('#nav [data-go=cena]').click();
  await page.getByRole('button', { name: 'Examinar: Câmara desligada' }).click();
  await expect(page.locator('#det .th')).toContainText('rotina do guarda');
  await page.locator('#nav [data-go=interro]').click();
  await page.locator('#sus [data-s=nuno]').click();
  await page.getByRole('button', { name: /Quem desligou a câmara/ }).click();
  await page.locator('#sus [data-s=tomas]').click();
  await page.getByRole('button', { name: /viu-o sair pelas traseiras/ }).click();
  await page.getByRole('button', { name: /Porque voltou mesmo/ }).click();
  await expect(page.locator('#say')).toContainText('Tenho dívidas');
});

test('a dica do Duarte aponta para a pista que falta e conta no resultado', async ({ page }) => {
  await abrirCaso(page);
  await page.getByRole('button', { name: 'Dica do Duarte' }).click();
  await expect(page.locator('#hintt')).toContainText('holofote');
  await page.getByRole('button', { name: 'Examinar: Vitrine aberta' }).click();
  await expect(page.locator('#hintt')).toContainText('leitores de cartão');
  await page.getByRole('button', { name: 'Dica do Duarte' }).click();
  await page.locator('#nav [data-go=acusar]').click();
  await expect(page.locator('#hintt')).toBeHidden();
  await page.locator('#ps [data-as=tomas]').click();
  await page.locator('#pp [data-ap=vitrine]').click();
  await page.getByRole('button', { name: 'Confirmar acusação' }).click();
  await page.getByRole('button', { name: 'Sim, acusar' }).click();
  await expect(page.locator('.score')).toContainText('2dicas pedidas');
  await expect(page.locator('.epi')).toContainText('Duarte');
});

test('link do repositório GitHub no menu e no rodapé', async ({ page }) => {
  await page.goto('/');
  const repo = 'https://github.com/afforgeofc/prototipo-jogo-investigacao';
  await expect(page.getByRole('link', { name: 'Ver o código no GitHub' })).toHaveAttribute('href', repo);
  await expect(page.getByRole('link', { name: 'Código no GitHub', exact: true })).toHaveAttribute('href', repo);
});
