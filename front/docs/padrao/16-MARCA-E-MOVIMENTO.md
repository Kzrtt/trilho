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

Na área logada, o emblema aparece grande e apagado **atrás de tudo**:

- `position: fixed`, canto inferior direito, saindo da tela (~90 vmin), `z-index: -1` dentro
  da casca (que tem `isolation: isolate`), `pointer-events: none`, `aria-hidden`.
- Traço na cor da marca com opacidade 0,14 a 0,28. O palco fica levemente translúcido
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
- Metáfora de outro produto (trem e trilho fora do material do Trilho).

## 9. Movimento reduzido

Tudo acima tem o desligamento em `@media (prefers-reduced-motion: reduce)`: animações
param, transições somem, conteúdo que entraria "subindo" já aparece no lugar, contagens
mostram o valor final e o emblema fica parado na hora em que a tela abriu.
