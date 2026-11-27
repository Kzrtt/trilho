# site/ · a landing do Trilho

Publicada em **https://trilho.psyches-archive.com.br**: HTML, CSS e JS puros, sem build. Um nginx
serve esta pasta em modo somente leitura, então qualquer arquivo salvo aqui já está no ar.

| Arquivo | O que é |
| --- | --- |
| `index.html` | a página: hero com o trem, por que, como funciona, o kit, dinâmicas visuais, mini-sistema, linha do tempo |
| `assets/site.css`, `assets/site.js` | visual e comportamento da landing (trem, dinâmicas, leis, versões) |
| `assets/horas.css`, `assets/horas.js` | **Horas**, o mini-sistema de demonstração, feito no padrão do kit (dados fictícios, `localStorage`) |
| `data/versoes.json` | **a linha do tempo**: uma entrada por versão, a mais nova primeiro |
| `data/kit.json` | gerado: as leis, os documentos e as skills contados no repositório |
| `gerar.py` | gera `data/kit.json` e confere `versoes.json` |

## Ao subir uma versão do Trilho

1. Acrescente a versão no topo de `data/versoes.json` (`versao`, `data`, `titulo`, `tipo`,
   `resumo`, `mudancas`, `arquivos`, `origem`, `commit`).
   - Versão maior: muda o jeito de trabalhar.
   - Menor: regra ou comportamento novo.
   - Correção: ajuste de texto.
2. Se a mudança criou uma dinâmica visual nova, acrescente o cartão em `DIN` (`assets/site.js`) com
   `v: 'x.y'` para ganhar o selo de novidade.
3. Rode `python3 site/gerar.py` (falha se a lista não estiver em ordem ou se as leis não forem 20).
4. Se mexeu em CSS ou JS, troque o `?v=` no `index.html` (a Cloudflare guarda os arquivos por horas).
5. Faça o commit junto com a mudança do kit e o push.
