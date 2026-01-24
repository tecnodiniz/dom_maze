# Dom MAZE

Dom MAZE é um jogo quiz criado por um amigo na década de 90 em HTML2. Modernizei o projeto usando React e Bun.

## Como rodar localmente

1. Instale o Bun: https://bun.sh/
2. Instale as dependências:
   ```bash
   bun i
   ```
3. Rode o projeto:
   ```bash
   bun dev
   ```
4. Teste sua intuição.

## Deploy automático

Ao fazer push na branch `main`, o projeto é buildado e publicado automaticamente na branch `gh-pages` via GitHub Actions. O build utiliza Bun e publica o conteúdo da pasta `dist`.

## URL do site

https://tecnodiniz.github.io/dom_maze/
