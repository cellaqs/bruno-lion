# Bruno Lion · Landing acessível

React + Vite + CSS puro. Implementação da tela **"Landing v2 · Desktop · A++"** do Figma
(`Bruno Lion | Projeto`), com os tokens das coleções `theme`, `lion` e `type`.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```

## Estrutura

```
src/
  styles/tokens.css      tokens do Figma (cores, espaçamento, raio, tipografia A / A+ / A++)
  styles/global.css      reset, foco visível, regras de movimento
  styles/components.css  estilos das seções
  styles/themes.css      temas de cor: alto contraste, tons suaves, daltonismo
  styles/a11y.css        menu flutuante, leitura focada, espaçamento ampliado
  content.js             texto da página, contato e a lista de estudos (`studies`)
  hooks/usePreferences   preferências + perfis (salvos no navegador)
  hooks/useReveal        animação de entrada das seções
  components/            Header, Hero, Sections, Faq, Contact, AccessibilityMenu
```

## Menu de acessibilidade (botão flutuante)

Não é um plugin pronto ([Overlay Fact Sheet](https://overlayfactsheet.com/en/)): cada opção foi feita
no próprio site e explica o "por quê" em linguagem simples. As fontes de cada opção ficam no relatório
final e na página Pesquisa do Figma (seção 16 · Base de estudo). Abre pelo botão "Acessibilidade" no
canto, pelo link "Opções de acessibilidade" no rodapé ou pelo endereço `#acessibilidade`.

| Opção | O que muda | Base |
| --- | --- | --- |
| Perfil **Leitura ampliada** | texto A++ e mais espaço | W3C Older Users, NN/g (2019) |
| Perfil **Menos estímulos** | tons suaves, leitura focada, sem animação, mais espaço | GAIA (G08, G09, G11), GOV.UK (2016), W3C COGA |
| Perfil **Cores para daltonismo** | vermelho/verde → azul/laranja | Birch (2012), Okabe & Ito |
| Tamanho do texto A / A+ / A++ | tokens `type` do Figma | W3C Older Users |
| Mais espaço entre linhas e letras | entrelinha 1,85, letras 0,05em, palavras 0,16em, parágrafos 2× | WCAG 1.4.12 |
| Alto contraste | preto, branco e amarelo (padrão eMAG) | WCAG 1.4.6, eMAG |
| Tons suaves | creme, menos saturação, fotos dessaturadas | GOV.UK, GAIA G09 |
| Daltonismo | azul `#004c7a` + vermelhão `#943800`, contorno nos botões | WCAG 1.4.1, Okabe & Ito |
| Leitura focada | uma coluna (~70 caracteres), "Parte N de 8", índice no topo, sem marca-d'água | GAIA G08/G11, COGA, WCAG 1.4.8 |
| Animações | liga/desliga todo o movimento | WCAG 2.3.3, Val Head (2015) |

- No **Figma**, os temas são modos da coleção `theme` (Light, Alto contraste, Tons suaves, Daltonismo),
  apontando para primitivos `color/a11y/...` da coleção `lion`. Os valores são os mesmos de `themes.css`:
  ao mudar uma cor, mude nos dois lugares.
- Link que já abre com a acessibilidade aplicada (vale só para a visita):
  `?tema=contrast|calm|cvd`, `?texto=a|a-plus|a-plus-plus`, `?layout=focus`, `?espaco=wide`, `?animacoes=reduce`.
- Perfis são **atalhos**: só aplicam escolhas; depois a pessoa ajusta item a item.
- Todo texto continua **AAA (≥ 7:1) em todos os temas** (conferido com script e com axe).
- Sem escolha salva, o site segue o sistema: `prefers-reduced-motion` e `prefers-contrast: more`.
- O painel é um `<dialog>` nativo: prende o foco, fecha com Esc ou clique fora e devolve o foco ao botão.
- "Parte N de 8" usa o número de seções da página: atualize em `a11y.css` se entrar ou sair alguma.

## Acessibilidade (público idoso)

- **Contraste AAA** (≥ 7:1) em todo texto. Título do hero sobre a foto: 5.6:1 no pior pixel
  (AAA para texto grande), garantido por um degradê escuro.
- **Tamanho do texto A / A+ / A++**: são os 3 modos da coleção `type` do Figma. O alvo de toque
  mínimo cresce junto (48 / 54 / 60px). Tudo em `rem`, então o zoom do navegador também funciona.
- **Foco visível** com anel duplo (cor + margem) que funciona em fundo claro e escuro.
- Link "Pular para o conteúdo", landmarks, hierarquia de títulos, tabela real para horários,
  acordeão com `aria-expanded`, menu mobile com rótulo em texto ("Menu"/"Fechar") e Esc.
- Sem rolagem horizontal em 320px (WCAG 1.4.10).
- Auditoria axe-core (WCAG 2.2 AA + best practices + contraste AAA): 0 violações em desktop e mobile.

## Movimento acessível

- Interruptor **"Animações"** no menu de acessibilidade; começa seguindo o
  `prefers-reduced-motion` do sistema e a escolha fica salva.
- Só fades e deslocamentos curtos (≤ 24px), uma vez só. Sem parallax, loop, autoplay ou piscar.
- Sem JS, ou com animações desligadas, todo o conteúdo aparece direto.
- Elementos que recebem foco pelo teclado são revelados na hora.

## Pendências antes de publicar

- `src/content.js`: número de WhatsApp, telefone e CREF reais (hoje são placeholders).
- **Rascunhos provisórios**: as 7 respostas do FAQ, o passo 3 da primeira aula e os 2 depoimentos
  foram inventados só para preencher o layout. No código têm `draft: true` (em `src/content.js`); o site
  **não mostra mais selo**, então essa é a única marcação. Trocar pelas respostas reais e apagar o `draft`.
  Os depoimentos são exemplos: **nunca publicar como se fossem de alunos reais**.
- As perguntas para o Bruno estão em [perguntas-para-o-bruno.md](perguntas-para-o-bruno.md).
- Para conferir se sobrou algum rascunho: procure por `draft: true` em `src/content.js`.
