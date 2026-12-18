# Caso Fechado

**Jogar:** https://afforgeofc.github.io/prototipo-jogo-investigacao/

Jogo de investigação policial em português (MVP). Lisboa, chuva, meia-noite: a "Dama de Prata" desapareceu do Museu de Arte de Lisboa. Examina a cena do crime, interroga três suspeitos, prende pistas no quadro e acusa o culpado.

Protótipo para teste de usabilidade, UFCD 10786 Prototipagem para a Web. Caso e personagens fictícios.

## Estrutura

```
site/            o site publicado (HTML, CSS e JS estáticos, sem dependências)
  index.html
  css/style.css
  js/game.js
  fonts/         fontes alojadas no próprio site (Inter, Special Elite, UnifrakturMaguntia; licença OFL)
  img/
tests/           testes Playwright
```

## Correr localmente

```bash
npm ci
npm run serve        # http://localhost:4173
npm test             # testes funcionais, de segurança e de acessibilidade (desktop e telemóvel)
```

## Testes

- `tests/jogo.spec.js`: os três finais, falas e motivo dos suspeitos, dicas do Duarte, link do repositório, confirmação da acusação, perguntas desbloqueadas por pistas, progresso guardado.
- `tests/seguranca.spec.js`: CSP restritiva, sem scripts inline, só recursos do próprio domínio, estado adulterado no `localStorage` não injeta HTML.
- `tests/acessibilidade.spec.js`: axe-core (WCAG 2.1 AA) em todos os ecrãs e jogo só com teclado.

## Segurança

- Content-Security-Policy por `<meta>`: `script-src 'self'`, sem `eval`, sem pedidos de rede (`connect-src 'none'`), sem `object`, `base-uri` e `form-action` bloqueados.
- Sem recursos de terceiros: as fontes são servidas pelo próprio site, por isso nada é enviado a outros domínios.
- O estado guardado no navegador é validado contra uma lista de valores conhecidos antes de ser usado.
- O GitHub Pages não permite cabeçalhos HTTP próprios, por isso `frame-ancestors` e `X-Frame-Options` não se aplicam; o site não tem dados sensíveis nem ações que possam ser exploradas por clickjacking.

## Publicação

O workflow `.github/workflows/pages.yml` corre os testes em cada push e publica a pasta `site/` no GitHub Pages a partir do ramo por omissão.
Para ativar: Settings → Pages → Source: **GitHub Actions**.
