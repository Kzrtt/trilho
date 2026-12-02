# 16 — Marca e movimento

Como o sistema ganha cara própria **sem quebrar o padrão**: a entrada (login, cadastro,
senha), a página pública, o emblema no fundo do painel e o conjunto de animações. O painel
continua sóbrio (docs 01 a 12); a personalidade mora em três lugares bem delimitados.

Referência viva: **Horas** (React), em `horas-web`: `features/auth/AuthFrame.tsx` +
`HoursClock.tsx`, `features/landing/`, `components/PanelClock.tsx`, `styles/horas-entrada.css`,
`styles/horas-motion.css`. O conjunto de movimento do painel veio do **Fibro+**.

## 1. A metáfora vem do produto

Antes de desenhar, escreva numa frase **o objeto que o produto é**. Ele vira o emblema e
manda em toda a parte decorativa.

| Produto | Objeto | Emblema |
| --- | --- | --- |
| Horas (horas complementares, extensão, estágio) | relógio | mostrador com a hora real e três arcos, um por exigência |
| Fibro+ (cuidado de pacientes) | o "+" da marca | o "+" gira no hover; brilho no topo |
| Trilho (o próprio kit) | trilho de trem | trem, estações, dormentes |

Regras:
- **Uma metáfora por produto.** Não misture (relógio com trem não faz sentido).
- A metáfora do kit (trilho, trem) **é só do material do Trilho**. Produto feito com o kit
  usa a dele.
- O emblema **carrega informação** do domínio: os arcos do relógio do Horas são as três
  frentes com a meta de cada uma (70 pontos, 300 h, 450 h). Enfeite sem significado não entra.
- Sem metáfora clara: pergunte ao dono uma vez, com 2 ou 3 opções desenhadas em palavras.

## 2. Paleta da entrada e da página pública

A entrada e a landing ficam **fora** do `.adm` dos tokens do painel (doc 01), mas usam
as mesmas cores-base, em versão noturna:

| Papel | Exemplo (Horas) | Uso |
| --- | --- | --- |
| noite | `#0e2b2e` (marca bem escura) | fundo do lado da marca, topo e rodapé da landing |
| noite-2 | `#143a3e` | caixas sobre a noite (números, mostrador) |
| areia | `#e9dcbd` | o realce sobre a noite: itálico do título, números, botão principal |
| papel | `#f4efe4` | fundo do formulário e das seções claras |
| marca-clara | `#8fc3c7` | detalhe fino (ponteiro de segundos, foco) |

- **Todo texto sobre a noite é claro** (branco ou areia, ≥ 7:1). Texto escuro sobre fundo
  colorido é o erro mais comum desta parte: confira cada `color` herdado das peças `adm-`.
- Sem gradiente decorativo, sem brilho, sem sombra colorida. A única sombra é a do cartão
  do formulário sobre o papel (neutra, `rgba(<noite>, .14)`).

## 3. Tipografia

- **Uma fonte de exibição** com personalidade só nos títulos grandes da entrada, da landing
  e do bloco-resumo do início (Horas: Fraunces 600/700 e o itálico 600). O painel continua
  com as fontes do doc 01.
- Título de entrada em duas linhas, a segunda em itálico na cor areia:
  "Suas horas, / *em ordem.*" O itálico nunca quebra (`white-space: nowrap`).
- Rótulo pequeno acima (kicker) em caixa-alta espaçada, numa pílula de borda areia.

## 4. Entrada (login, cadastro, senha)

Uma moldura só para as três telas.

| Zona | Computador (≥ 900 px) | Celular |
| --- | --- | --- |
| Lado da marca (noite) | metade esquerda, fixa: logo + kicker, título, frase, emblema grande, números do domínio que contam até o valor | topo curto: título + emblema pequeno à direita; frase embaixo; números e rótulos do emblema somem |
| Lado do formulário (papel) | cartão centrado; entra subindo 14 px | cartão sobe sobre o fim do topo (`margin-top` negativo) |

- O emblema anima **uma vez** ao abrir (os arcos se desenham em sequência, ~0,5 s entre eles)
  e depois só o que for "vivo" continua (o ponteiro de segundos na hora real).
- O logo da entrada leva à página pública.
- Aviso de "não oficial" e link do termo ficam no pé do cartão.

## 5. Página pública (landing)

Quem não entrou e abre a raiz vê a landing; quem entrou vai ao painel. Há também uma rota
fixa (`/sobre`) que mostra a landing a qualquer um.

Ordem das seções (alternando noite e papel):

1. Topo fixo (noite): logo, âncoras das seções, botão "Entrar".
2. Hero (noite): kicker, título de exibição, frase do que o produto faz, botões "Criar conta"
   (areia) e "Já tenho conta" (contorno), nota de gratuidade/oficialidade, emblema.
3. Faixa de números do domínio.
4. O que o produto cobre: um cartão por frente, com a regra em palavras simples e "o que o
   sistema faz" em itens com visto.
5. Como funciona para o usuário comum: passos numerados ligados por uma linha + uma
   **amostra da tela real** (dados fictícios, dito na legenda).
6. Para quem administra/valida (noite): amostra da fila + recursos.
7. Extras, perguntas frequentes (`<details>`), chamada final, rodapé com o termo.

- Amostras usam as cores e badges do painel de verdade (doc 06) e dados **fictícios**,
  com a legenda dizendo isso. Números e nomes de regras batem com o domínio real.
- Uma seção aparece **uma vez** ao entrar na tela (`IntersectionObserver`, limiar ~0,18).

## 6. O emblema no fundo do painel

Na área logada, o emblema aparece **pequeno e nítido atrás de tudo**, no pé da coluna do menu:

- `position: fixed`, canto inferior esquerdo, do tamanho da coluna do menu
  (`width: min(30vmin, 14rem)`, `left: clamp(1rem, 2.5vw, 2rem)`), `z-index: -1` dentro da
  casca (que tem `isolation: isolate`), `pointer-events: none`, `aria-hidden`.
- Traço na cor da marca com opacidade 0,35 a 0,7: tem de dar para reconhecer o desenho.
  Grande e apagado (~90 vmin a 0,15) vira ruído; o dono não entendeu que era um relógio. O palco fica levemente translúcido
  (`rgba(255,255,255,.86)`) para o emblema aparecer de leve; **cartões, tabelas e menu
  continuam opacos**, então nenhum texto fica sobre o desenho.
- Movimento **sem JS**: cada parte viva é uma animação CSS infinita com atraso negativo
  calculado na montagem (no Horas, os ponteiros batem com a hora da máquina).
- Some na impressão. Com movimento reduzido, fica parado.

## 7. Movimento do painel (o conjunto)

| Onde | O quê | Medida |
| --- | --- | --- |
| Topo escuro | brilho da marca que desliza devagar (dois `radial-gradient` em `::before`) | 22 s, alternado |
| Borda do topo | linha de luz marca → areia → marca correndo | 9 s, linear |
| Logo | parte viva anda; no hover gira −8° e cresce 8% (mola) | 0,35 s |
| Abrir a tela | cabeçalho, guia, cartões e tabela sobem 8 px em sequência | 0,5 s, +60 ms por item |
| Barras de progresso | enchem da esquerda (`scaleX`) | 0,9 s |
| Números de resumo | contam de 0 ao valor na primeira vez | 0,9 s, desacelerando |
| Selos dos cartões | entram com um leve "pop" | 0,35 s |
| Linhas da tabela | aparecem em cascata curta | 30 ms por linha, até 120 ms |
| Cartão no hover | borda escurece, sobe 2 px (sem sombra) | 0,2 s |
| Passos do guia | entram em sequência | 60 ms por passo |

Pegadinhas que já custaram retrabalho:
- O `::before` do topo cria contexto de empilhamento: o topo precisa de `position: relative`
  e `z-index` acima do palco, senão o palco animado cobre o menu do perfil.
- Captura de tela de página inteira repete as animações de entrada (itens apagados, números
  em 0): julgue pela captura da janela visível depois de ~3 s.

## 8. Proibido (cara de "feito por IA")

- Sublinhado em gradiente, pontos pulsando sem função, brilho/"glow", emoji, ícone girando
  à toa, mini-animação diferente em cada cartão.
- Animação que se repete chamando atenção no painel (o único movimento contínuo é o do
  emblema e o brilho lento do topo).
- Texto escuro sobre a noite ou sobre a cor da marca.
- Metáfora de outro produto (trem e trilho fora do material do Trilho). A única exceção é o
  ícone do trilho dentro do selo "Feito com Trilho" (§10).

## 9. Movimento reduzido

Tudo acima tem o desligamento em `@media (prefers-reduced-motion: reduce)`: animações
param, transições somem, conteúdo que entraria "subindo" já aparece no lugar, contagens
mostram o valor final e o emblema fica parado na hora em que a tela abriu.

## 10. Selo "Feito com Trilho"

Todo projeto feito com o kit leva o selo no **rodapé da área logada** (a casca do painel) e no
**rodapé da página pública**. Ele não entra no login, em modal nem em impressão.

- O selo fica na identidade do **Trilho**, não na do produto: carvão `#1e1e1c`, areia
  `#d8cbb3`, papel `#fbf9f4`, texto apagado `#b8ad98`, foco `#8fc3c7`, Fraunces no nome.
  As cores são fixas: o mesmo selo funciona sobre fundo claro (painel) e escuro (página pública).
- O ícone é o trilho de trem (o mesmo do site e do favicon), num círculo de areia.
- É um link para `https://trilho.psyches-archive.com.br`, abrindo em nova aba, com
  `aria-label="Feito com Trilho (abre o site do Trilho)"`.
- No rodapé, o texto do produto fica à esquerda e o selo à direita; o rodapé quebra linha
  (`flex-wrap`) e não pode criar rolagem lateral em 390 px.
- Movimento: só a cor da borda no hover; com movimento reduzido, nem isso.
- Não mude cores, texto ou ícone para "combinar" com o produto. Não ponha sombra nem brilho.

Marcação (o mesmo em qualquer framework; no React vira o componente `TrilhoBadge`):

```html
<a class="trilho-selo" href="https://trilho.psyches-archive.com.br" target="_blank" rel="noopener"
   aria-label="Feito com Trilho (abre o site do Trilho)">
  <span class="trilho-selo-icone" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <path d="M2 17 17 2"/><path d="m2 14 8 8"/><path d="m5 11 8 8"/><path d="m8 8 8 8"/>
      <path d="m11 5 8 8"/><path d="m14 2 8 8"/><path d="M7 22 22 7"/>
    </svg>
  </span>
  <span class="trilho-selo-texto"><small>Feito com</small><strong>Trilho</strong></span>
</a>
```

```css
.trilho-selo { display: inline-flex; flex: none; align-items: center; gap: .55rem;
  padding: .3rem .85rem .3rem .3rem; border: 1px solid rgba(216,203,179,.28); border-radius: 999px;
  background: #1e1e1c; color: #fbf9f4; line-height: 1.1; text-decoration: none; transition: border-color .2s; }
.trilho-selo:hover { border-color: #d8cbb3; }
.trilho-selo:focus-visible { outline: 2px solid #8fc3c7; outline-offset: 3px; }
.trilho-selo-icone { display: inline-flex; width: 1.75rem; height: 1.75rem; padding: .32rem;
  border-radius: 999px; background: #d8cbb3; color: #1e1e1c; }
.trilho-selo-icone svg { width: 100%; height: 100%; }
.trilho-selo-texto { display: grid; }
.trilho-selo-texto small { color: #b8ad98; font: 600 .6rem/1.1 'Nunito Sans', system-ui, sans-serif;
  letter-spacing: .14em; text-transform: uppercase; }
.trilho-selo-texto strong { color: #fbf9f4; font: 700 .95rem/1.1 'Fraunces', Georgia, serif; }
@media (prefers-reduced-motion: reduce) { .trilho-selo { transition: none; } }
@media print { .trilho-selo { display: none; } }
```

O mesmo arquivo do ícone está em `front/assets/trilho-icone.svg`.
