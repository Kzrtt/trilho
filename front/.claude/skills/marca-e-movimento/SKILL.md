---
name: marca-e-movimento
description: Dá cara própria ao sistema seguindo docs/padrao/16-MARCA-E-MOVIMENTO.md - escolhe a metáfora do produto, desenha o emblema animado, monta a entrada (login, cadastro, senha) em duas zonas, a página pública, o emblema no fundo do painel, o conjunto de animações do painel e o selo "Feito com Trilho" nos rodapés, com movimento reduzido. Use logo depois de /identidade, ou quando o dono pedir login "mais bonito", landing, animações, ou disser que o sistema está "sem graça".
---

# Marca e movimento

Leia `docs/padrao/16-MARCA-E-MOVIMENTO.md` inteiro antes. Ele decide a anatomia; aqui é a
ordem de trabalho.

## Pré-checagens

1. A "Visão do projeto" do `AGENTS.md` está preenchida (`/identidade` já rodou). Use o nome,
   as duas cores e o público dela.
2. Leia o domínio (`docs/dominio/` da API, ou o `CLAUDE.md` dela): as metas e números que o
   emblema e a landing vão mostrar saem de lá, **nunca inventados**.

## Passo 1 — Metáfora

Escreva numa frase o objeto que o produto é e o que o emblema vai mostrar do domínio
(doc 16 §1). Óbvia? Siga. Duvidosa? Pergunte ao dono **uma vez**, com 2 ou 3 opções em
palavras. Nunca use trem/trilho (é do kit) nem misture metáforas.

## Passo 2 — Peças (no kit, não na tela)

| Peça | O que faz |
| --- | --- |
| `BrandMark` | o logo; a parte viva anda e acelera no hover |
| `Emblem` | o desenho grande da entrada e da landing (SVG, hora real ou estado real, partes que se desenham uma vez) |
| `PanelEmblem` | o mesmo desenho, pequeno e nítido no pé da coluna do menu, atrás de tudo; movimento só em CSS (atraso negativo) |
| `CountUp` | número que conta até o valor na primeira vez |
| `useReveal` | marca `visivel` em `[data-revela]` quando entra na tela (uma vez) |
| `AuthFrame` | a moldura das telas públicas (doc 16 §4) |
| `Landing` | a página pública (doc 16 §5) |
| `TrilhoBadge` | o selo "Feito com Trilho" (doc 16 §10), copiado como está |

## Passo 3 — Montar

1. Paleta noturna (noite, noite-2, areia, papel, marca-clara) a partir das cores da Visão;
   confira o contraste de cada texto sobre a noite (≥ 7:1).
2. Fonte de exibição (só títulos grandes).
3. `AuthFrame` nas três telas públicas; o logo leva à landing.
4. Landing na raiz para quem não entrou, e em `/sobre` para todos.
5. `PanelEmblem` como primeiro filho da casca; palco a 86% de opacidade; cartões opacos.
6. O conjunto de movimento do painel (doc 16 §7) num arquivo de estilo próprio, com o
   bloco de movimento reduzido no fim.
7. Selo "Feito com Trilho" (doc 16 §10) no rodapé da casca e no rodapé da página pública:
   marcação e estilo copiados do doc, sem trocar cor, texto ou ícone.

## Passo 4 — Conferir

- Capturas da entrada, da landing (rolada até o fim antes da captura de página inteira) e
  de duas telas do painel, em 1440×900 e 390×844. Olhe de verdade:
  - nenhum texto escuro sobre a noite;
  - rótulos do emblema inteiros, sem encostar na borda no celular;
  - emblema do fundo sem passar por cima de texto;
  - menu do perfil abre por cima de tudo;
  - selo "Feito com Trilho" nos dois rodapés, inteiro no celular;
  - sem rolagem lateral.
- Ligue "reduzir movimento" no sistema (ou emule): nada anda, nada fica invisível.
- Mostre as capturas ao dono antes de seguir.

## Nunca

- Enfeite sem significado do domínio; gradiente, brilho, emoji, pontos pulsando.
- Peça de marca escrita dentro de uma tela (ela nasce no kit).
- Animação sem o desligamento de movimento reduzido.
