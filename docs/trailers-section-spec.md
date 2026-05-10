# Trailers Section Spec

## 1) Objetivo

Criar a seção `#trailers` conforme o print mobile anexado, usando somente os elementos visíveis no mapeamento desta conversa.

A seção apresenta:

- bloco textual centralizado;
- embed/card de trailer oficial;
- indicadores de paginação/carrossel;
- botão circular de próximo slide visível.

A seção deve manter a atmosfera cósmica do projeto, com fundo escuro, contraste alto, brilho controlado e uso exclusivo dos tokens definidos em `DESIGN.md` / `tokens.css`.

Não adicionar CTAs, links extras, badges, números, descrições, ícones decorativos, ornamentos ou textos que não estejam no print.

---

## 2) Inventário visual

### 2.1. Fundo da seção

- Fundo em degradê escuro com aparência espacial.
- Tons visíveis no print:
  - azul/ciano escuro à esquerda e no topo;
  - roxo/magenta no topo/direita;
  - azul profundo no rodapé.
- Pequenos pontos/partículas sutis visíveis no fundo.
- Não criar novas partículas além do comportamento/fundo já existente no projeto, caso o `#starfield` global esteja ativo.

### 2.2. Texto superior / eyebrow

- Texto literal: `A LISTA AGORA`
- Posição: acima do título principal.
- Alinhamento: centralizado.
- Aparência: texto pequeno, caixa alta, cor amarela/dourada.

### 2.3. Título principal

- Texto literal: `Trailers oficiais`
- Posição: abaixo do eyebrow.
- Alinhamento: centralizado.
- Aparência: branco/claro, negrito, maior texto da seção.

### 2.4. Subtítulo

- Texto literal: `CLIPES DA AVENTURA NO ESPAÇO`
- Posição: abaixo do título principal.
- Alinhamento: centralizado.
- Aparência: pequeno, caixa alta, espaçamento entre letras, branco/cinza claro.

### 2.5. Card/container do trailer

- Retângulo horizontal centralizado.
- Proporção aproximada: 16:9.
- Largura aproximada no mobile: entre 75% e 85% da largura visível.
- Cantos arredondados.
- Borda clara em tom rosado/lilás, mapeada para tokens oficiais.
- Sombra/brilho externo sutil e controlado.
- Conteúdo: embed/player do YouTube.

### 2.6. Player/embed do YouTube

Elementos visíveis dentro do embed:

- thumbnail do vídeo;
- barra superior escura/transparente;
- avatar/logo circular do canal no canto superior esquerdo;
- título do vídeo ao lado do avatar;
- botão vermelho de play central;
- ícone pequeno no canto inferior esquerdo;
- texto pequeno ilegível no rodapé do vídeo;
- botão/link `Ver no YouTube` no canto inferior direito.

Textos visíveis no player:

- `The Super Mario Bros. Movie | O...`
- `Ver no YouTube`
- `[texto a confirmar]` no avatar/logo circular do canal.
- `[texto a confirmar]` em texto pequeno na parte inferior do player.

Observação: os elementos internos do YouTube não devem ser recriados manualmente. Devem vir do embed oficial.

### 2.7. Indicadores de paginação/carrossel

- Grupo centralizado abaixo do card.
- Quantidade visível aproximada: 4 marcas/pontos.
- Um indicador ativo em ciano/azul claro.
- Demais indicadores inativos com menor opacidade/contraste.
- Não adicionar labels, números ou textos.

### 2.8. Botão circular de próximo

- Botão circular pequeno à direita dos indicadores.
- Ícone interno: seta/chevron apontando para a direita.
- Fundo translúcido/escuro.
- Borda/contorno sutil.
- Estado visível: padrão/inativo, sem hover aparente no print.
- Não há botão anterior claramente visível no print; não inserir botão anterior como requisito visual.

---

## 3) Estrutura HTML

### 3.1. Hierarquia semântica esperada

- Seção principal com `id="trailers"`.
- Container interno de largura controlada, seguindo o padrão `.section` existente.
- Cabeçalho da seção com:
  - eyebrow `A LISTA AGORA`;
  - heading `Trailers oficiais`;
  - subtítulo `CLIPES DA AVENTURA NO ESPAÇO`.
- Área de trailer com:
  - card/container arredondado;
  - iframe do YouTube usando `[TRAILER_URL_1]` no primeiro trailer.
- Controles visuais abaixo do card:
  - indicadores de paginação;
  - botão circular de próximo.

### 3.2. Iframes / assets

- Usar placeholders de URL:
  - `[TRAILER_URL_1]`
  - `[TRAILER_URL_2]`
  - `[TRAILER_URL_3]`, se houver outros trailers confirmados posteriormente.
- Cada iframe deve usar `loading="lazy"`.
- Cada iframe deve ter `title` descritivo.
- O primeiro iframe pode usar um title equivalente a: trailer oficial 1 da seção Trailers.
- Não definir thumbnail manual separada se o embed oficial já exibir o thumbnail.
- Não recriar botões do YouTube fora do iframe.

### 3.3. Textos permitidos

Somente estes textos devem aparecer fora do conteúdo automático do iframe:

- `A LISTA AGORA`
- `Trailers oficiais`
- `CLIPES DA AVENTURA NO ESPAÇO`

Textos do player YouTube são responsabilidade do embed e não devem ser duplicados fora dele.

---

## 4) Camadas

### 4.1. Ordem visual de camadas

1. Fundo global/base do site.
2. `#starfield`, se já existir no projeto, atrás do conteúdo e sem interação.
3. Fundo visual da seção Trailers com gradiente cósmico compatível com os tokens.
4. Bloco textual centralizado.
5. Card do trailer.
6. Iframe do YouTube dentro do card.
7. Controles inferiores do carrossel.

### 4.2. Regras de sobreposição

- O conteúdo da seção deve ficar acima do fundo e do `#starfield` global.
- O card do trailer deve preservar borda, radius e recorte do iframe.
- O iframe não deve vazar para fora dos cantos arredondados.
- Os controles inferiores devem ficar abaixo do card, centralizados no fluxo da seção.

---

## 5) Tokens

Usar apenas tokens existentes em `tokens.css` e respeitar o `DESIGN.md`.

### 5.1. Cores

- Fundo base: `--bg-deep`, `--bg-mid`.
- Fundo/superfície do card: `--bg-surface` ou `--bg-elevated`, se necessário para contraste tonal.
- Texto principal: `--text-primary`.
- Texto secundário/subtítulo: `--text-muted`.
- Eyebrow amarelo: `--accent-star`.
- Indicador ativo: `--cosmic-cyan`.
- Acento/borda rosada do card: `--cosmic-rose` combinado com opacidade controlada, sem criar cor nova fora dos tokens.
- Botão circular: `--bg-surface`, `--border-subtle`, `--border-strong` e/ou transparências já previstas nos tokens.

### 5.2. Gradientes

- Usar `--gradient-cosmic`, `--gradient-star-field` e/ou `--gradient-aurora` quando for necessário reproduzir a atmosfera do print.
- Não criar gradientes fora do conjunto cósmico + Power Star.

### 5.3. Tipografia

- Fonte: `--font-body` / `--font-display`.
- Eyebrow: `--text-overline`, `--font-weight-extrabold` ou peso equivalente disponível, `--tracking-overline`, caixa alta.
- Título: `--text-h2`, `--font-weight-bold` ou superior, `--leading-tight`.
- Subtítulo: `--text-caption` ou `--text-overline`, `--tracking-wide`/`--tracking-overline`, `--text-muted`.

### 5.4. Espaçamento

- Padding vertical da seção: `--space-section-y`.
- Padding horizontal: seguir `.section`, com `--space-6` em mobile quando aplicável.
- Espaço entre eyebrow, título e subtítulo: usar escala `--space-1` a `--space-3`.
- Espaço entre subtítulo e card: usar escala `--space-6` a `--space-8`, ajustando para bater com o print.
- Espaço entre card e indicadores: usar escala `--space-4` a `--space-5`.

### 5.5. Radius, bordas e sombras

- Card: `--radius-xl` ou `--radius-2xl`, conforme aproximação visual do print.
- Botão circular: `--radius-full`.
- Bordas: `--border-subtle` e/ou `--border-strong`, com acento em `--cosmic-rose` apenas onde o print mostra borda rosada/lilás.
- Sombra: `--shadow-elevated`, `--shadow-surface` e/ou brilho interno sutil como `--shadow-cyan-inner` quando necessário.
- Não aplicar glow agressivo.

### 5.6. Motion

- Transições somente em `opacity`, `transform`, `border-color` e `box-shadow`.
- Easing: `--ease-out-expo`.
- Durações: `--duration-fast` a `--duration-base`.
- Respeitar `prefers-reduced-motion`.

---

## 6) Suposições

- O print mostra layout mobile; desktop deve adaptar a mesma estrutura, sem adicionar novos elementos.
- Existe mais de um trailer sugerido pelos indicadores de paginação, mas o print confirma visualmente apenas um card/embed exibido por vez.
- A quantidade exata de indicadores não é totalmente clara; aparecem aproximadamente 4 marcas/pontos. Implementar conforme número real de trailers configurados, mantendo o padrão visual do print.
- O texto completo do vídeo está truncado dentro do player: `The Super Mario Bros. Movie | O...`. Não transcrever texto completo fora do iframe.
- O texto no avatar/logo do canal é ilegível; tratar como conteúdo interno do YouTube.
- O texto pequeno no rodapé do player é ilegível; tratar como conteúdo interno do YouTube.
- Não é possível confirmar se há botão de slide anterior; o print mostra apenas o botão circular de próximo. Não exigir botão anterior no spec.
- Não é possível confirmar se as partículas do fundo são animadas ou estáticas. Usar apenas o fundo/`#starfield` existente do projeto, sem criar camada nova obrigatória.
- Não é possível confirmar se o brilho do card vem do próprio card ou do fundo. Implementar separação visual sutil com tokens oficiais.

---

## 7) Responsividade

### 7.1. Mobile

- Layout em coluna única.
- Todo o conteúdo centralizado.
- Card ocupa aproximadamente 75% a 85% da largura visível, sem overflow horizontal.
- Card mantém proporção aproximada de 16:9.
- Textos permanecem em três linhas/blocos separados:
  - eyebrow;
  - título;
  - subtítulo.
- Indicadores e botão de próximo ficam abaixo do card.
- Botão de próximo permanece à direita do grupo de indicadores, como no print.

### 7.2. Tablet/Desktop

- Manter a mesma hierarquia visual.
- Centralizar conteúdo dentro do container da seção.
- O card pode crescer até um limite máximo, preservando proporção 16:9 e sem ocupar largura excessiva.
- Não adicionar colunas, cards extras simultâneos ou textos adicionais sem novo print de referência.

### 7.3. Acessibilidade responsiva

- O iframe precisa de `title` descritivo.
- O botão de próximo precisa ter nome acessível equivalente à ação de avançar trailer.
- Indicadores de paginação, se interativos, precisam expor estado ativo de forma acessível.
- Estados de foco devem usar `--focus-ring`.
- Sem dependência exclusiva de cor para indicar item ativo.

---

## 8) Estados

### 8.1. Seção

- Estado visível padrão.
- Sem estado alternativo confirmado no print.

### 8.2. Player

- Estado visível no print: pausado/inicial.
- Thumbnail do YouTube visível.
- Botão play central visível.
- Overlays do YouTube visíveis no topo e rodapé.
- Não especificar estado de vídeo em reprodução, pois não aparece no print.

### 8.3. Indicadores

- Um indicador ativo em `--cosmic-cyan`.
- Indicadores inativos com opacidade reduzida.
- Não há texto ou número nos indicadores.

### 8.4. Botão de próximo

- Estado padrão visível.
- Hover/focus podem usar os padrões do design system:
  - leve mudança de opacidade;
  - borda mais evidente;
  - foco com `--focus-ring`.
- Active pode usar compressão/deslocamento sutil, seguindo o `DESIGN.md`.
- Não adicionar glow agressivo.

### 8.5. Reduced motion

- Desativar ou reduzir transições em ambientes com `prefers-reduced-motion: reduce`.
- Não depender de animação para revelar conteúdo essencial.

---

## 9) Checklist de implementação

- [ ] Criar seção com `id="trailers"`.
- [ ] Usar somente os textos literais confirmados: `A LISTA AGORA`, `Trailers oficiais`, `CLIPES DA AVENTURA NO ESPAÇO`.
- [ ] Posicionar o bloco textual centralizado acima do card.
- [ ] Criar card/container arredondado para o iframe.
- [ ] Usar `[TRAILER_URL_1]` no primeiro embed.
- [ ] Configurar iframe com `loading="lazy"` e `title` descritivo.
- [ ] Garantir que o iframe preserve proporção aproximada 16:9.
- [ ] Garantir que o iframe respeite os cantos arredondados do card.
- [ ] Adicionar indicadores abaixo do card, com um indicador ativo e demais inativos.
- [ ] Adicionar somente o botão circular de próximo visível no print.
- [ ] Não adicionar botão anterior como requisito visual.
- [ ] Usar somente tokens existentes de cor, tipografia, espaçamento, radius, sombra e motion.
- [ ] Não duplicar textos internos do YouTube fora do iframe.
- [ ] Não recriar manualmente os controles internos do YouTube.
- [ ] Validar mobile sem overflow horizontal.
- [ ] Validar foco acessível no botão de próximo e indicadores interativos.
- [ ] Respeitar `prefers-reduced-motion`.

---

## 10) Critérios visuais de aceitação

- [ ] A seção aparece como bloco mobile vertical, centralizado e com fundo cósmico escuro.
- [ ] O eyebrow `A LISTA AGORA` aparece acima do título, pequeno, em caixa alta e com aparência amarela/dourada.
- [ ] O título `Trailers oficiais` é o maior texto da seção e aparece centralizado.
- [ ] O subtítulo `CLIPES DA AVENTURA NO ESPAÇO` aparece abaixo do título, pequeno, em caixa alta e com espaçamento entre letras.
- [ ] O card do trailer aparece abaixo do bloco textual, centralizado, arredondado e com borda rosada/lilás sutil.
- [ ] O player do YouTube aparece dentro do card sem vazar dos cantos arredondados.
- [ ] O estado inicial do player mostra thumbnail e botão play central.
- [ ] Os controles/overlays internos do YouTube são do próprio embed, não elementos customizados.
- [ ] Abaixo do card há indicadores de paginação/carrossel, com um ponto ativo em ciano e inativos discretos.
- [ ] À direita dos indicadores existe um botão circular com chevron/seta para a direita.
- [ ] Não há CTAs, textos, cards, badges, estatísticas, ícones ou ornamentos adicionais fora dos elementos mapeados.
- [ ] As cores, sombras, radius, tipografia e transições seguem os tokens oficiais do projeto.
