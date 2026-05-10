# Starfield Section Spec

## 1) Objetivo

O `starfield` é uma camada visual de fundo full-screen para reforçar a atmosfera cósmica do projeto sem competir com o conteúdo principal.

- Deve ocupar toda a viewport e permanecer fixo durante o scroll.
- Deve ser puramente decorativo, sem interação direta do usuário.
- Deve usar `aria-hidden="true"`, pois não transmite informação essencial.
- Deve ficar atrás das seções, cards, textos, CTAs e navegação flutuante.
- Deve preservar a legibilidade do conteúdo acima dele, seguindo o tema cinematográfico, de alto contraste e brilho controlado definido em `DESIGN.md`.
- Deve respeitar a densidade visual equilibrada do sistema, evitando excesso de partículas, glows agressivos ou ruído visual.
- Deve complementar, e não substituir, os fundos já definidos no `body`: `--bg-deep`, `--gradient-star-field` e `--gradient-cosmic`.

## 2) HTML — posição do canvas

O elemento `<canvas id="starfield">` deve entrar diretamente dentro do `<body>` do `index.html`, antes da navegação flutuante e antes do conteúdo principal da página.

Ordem recomendada no `body`:

1. `canvas#starfield[aria-hidden="true"]`
2. navegação flutuante existente, se presente
3. conteúdo principal da página, incluindo `main`, `#hero`, `#personagens`, `#trailers` e `#estreia`
4. scripts de inicialização no final do `body`, se essa for a estrutura já usada no projeto

Requisitos do elemento:

- ID obrigatório: `starfield`.
- Atributo obrigatório: `aria-hidden="true"`.
- Não deve receber `role`, `tabindex`, texto alternativo ou conteúdo fallback descritivo.
- Não deve ser usado como container de conteúdo.
- Não deve envolver seções, hero, cards ou navegação.

Justificativa de posição:

- Colocar o canvas no início do `body` deixa clara sua função de camada global de fundo.
- Como a camada será fixa e com `pointer-events: none`, ela não interfere na navegação, no foco, nos links ou nos botões.
- O conteúdo existente continua organizado semanticamente acima da camada decorativa.

## 3) CSS — `#starfield`

O seletor `#starfield` deve ser tratado como uma camada fixa de fundo.

Propriedades obrigatórias:

- `position`: `fixed`.
- `inset`: `0`.
- `width`: `100%`.
- `height`: `100%`.
- `z-index`: valor negativo ou valor inferior às camadas de conteúdo, desde que não desapareça atrás do fundo do `body`.
- `pointer-events`: `none`.
- `display`: `block`.

Diretrizes de empilhamento:

- A navegação flutuante existente usa `z-index: 200`; o canvas deve ficar bem abaixo dela.
- O conteúdo principal deve permanecer acima do canvas.
- Caso o canvas use `z-index: -1`, garantir que o contexto de empilhamento do documento não o esconda atrás do `body`.
- Alternativa segura: canvas com `z-index: 0` e conteúdo principal/nav com camada superior explícita, usando apenas se a estrutura atual permitir isso sem efeitos colaterais.

Diretrizes visuais:

- O canvas deve deixar o `background-color: var(--bg-deep)` e os gradientes globais do `body` continuarem perceptíveis.
- Não introduzir cores literais novas para estrelas, nebulosas, brilhos ou meteoros.
- Qualquer cor usada pela renderização deve vir dos tokens existentes: `--text-primary`, `--text-muted`, `--accent-star`, `--accent-star-dim`, `--cosmic-cyan`, `--cosmic-purple`, `--cosmic-rose`, `--bg-deep`, `--bg-mid`.
- Não aplicar sombra ou glow CSS agressivo ao canvas inteiro.
- Evitar filtros pesados sobre o canvas; o brilho deve ser controlado no desenho interno do próprio canvas.

Responsividade e acessibilidade:

- O canvas deve acompanhar a viewport com `100dvh`/dimensões reais via JavaScript, mas sua regra CSS deve cobrir a tela com `fixed` + `inset: 0`.
- Em `prefers-reduced-motion: reduce`, o canvas pode manter uma cena estática ou reduzir drasticamente velocidade, meteoros e parallax.
- O canvas não deve receber foco e não deve alterar `focus-visible` dos elementos interativos existentes.

## 4) JS — contrato de `initStarfield()`

A função `initStarfield()` deve inicializar, controlar e encerrar a camada de estrelas sem depender de estado global frágil.

Contrato esperado:

- Busca o elemento `#starfield` no DOM.
- Se o canvas não existir, encerra sem erro.
- Obtém o contexto 2D do canvas.
- Configura dimensões internas com base no tamanho da viewport.
- Considera `window.devicePixelRatio` para evitar desenho borrado em telas de alta densidade.
- Limita o `devicePixelRatio` a um teto razoável para performance.
- Recalcula tamanho, escala e distribuição visual no evento de resize.
- Usa `requestAnimationFrame` para o loop de animação.
- Mantém o loop leve, com atualização baseada em tempo e sem alterar layout da página.
- Retorna uma função de cleanup ou um objeto com método de destruição.

Resize:

- Deve medir largura e altura visíveis da viewport.
- Deve atualizar `canvas.width` e `canvas.height` de acordo com o `devicePixelRatio` efetivo.
- Deve manter o tamanho CSS do canvas sincronizado com a viewport.
- Deve recalcular quantidade e posição das estrelas se a área mudar de forma significativa.
- Deve evitar recriar tudo agressivamente a cada pequeno resize; usar debounce/throttle se necessário.

`devicePixelRatio`:

- Deve usar o DPR real como base para nitidez.
- Deve aplicar limite máximo para evitar custo excessivo em telas muito densas.
- Deve redesenhar em coordenadas CSS, aplicando escala interna ao contexto ou convertendo medidas corretamente.

Loop:

- Deve limpar somente a área do canvas, sem tocar no DOM externo.
- Deve animar opacidade, brilho sutil, deriva lenta e meteoros ocasionais quando permitido.
- Deve evitar movimentos rápidos ou chamativos; o motion do design é fluido e discreto.
- Deve pausar ou reduzir a animação quando a aba estiver invisível, se implementado com `visibilitychange`.
- Deve respeitar `prefers-reduced-motion`.

Cleanup:

- Deve cancelar o `requestAnimationFrame` ativo.
- Deve remover listeners de `resize`, `visibilitychange` e qualquer media query listener usado.
- Deve limpar referências internas para evitar vazamento em recarregamentos parciais ou ambientes com hot reload.
- Deve deixar o canvas em estado seguro caso a inicialização seja chamada mais de uma vez.

Erros e fallback:

- Se `getContext('2d')` falhar, a página deve continuar funcional com os fundos CSS existentes.
- Se JavaScript estiver indisponível, o `body` já possui fundo cósmico suficiente por meio de tokens e gradientes.
- O starfield não pode ser dependência para leitura, navegação ou compreensão da página.

## 5) Parâmetros visuais

A direção visual deve seguir o design system Super Mario Galaxy: atmosfera cósmica, contraste alto, brilho controlado, densidade média e movimento discreto.

Densidade:

- Usar densidade média, alinhada ao valor 5/10 do `DESIGN.md`.
- As estrelas devem existir em quantidade suficiente para dar profundidade, mas sem formar ruído atrás dos textos.
- Em telas menores, reduzir a quantidade total de partículas para manter legibilidade e performance.
- Evitar concentração excessiva no centro de leitura do hero e das seções.

Camadas de estrelas:

- Recomenda-se separar visualmente em camadas de profundidade: estrelas distantes, médias e poucos pontos de destaque.
- Estrelas distantes devem ser pequenas e discretas.
- Estrelas médias podem ter variação leve de opacidade.
- Pontos de destaque devem ser raros e usar brilho contido.

Cores permitidas:

- Estrelas principais: derivar de `--text-primary` com opacidade reduzida.
- Estrelas apagadas: derivar de `--text-muted` com opacidade reduzida.
- Destaques quentes: derivar de `--accent-star` e `--accent-star-dim`.
- Glows frios ou profundidade: derivar de `--cosmic-cyan` e `--cosmic-purple` com opacidade baixa.
- Acentos ocasionais: `--cosmic-rose`, apenas como variação sutil e rara.
- Fundo profundo: preservar `--bg-deep` e `--bg-mid` como base perceptiva.

Nebulosas:

- Nebulosas devem ser grandes, suaves e pouco contrastadas.
- Devem funcionar como profundidade atmosférica, não como manchas chamativas.
- Devem usar somente combinações sutis de `--cosmic-purple`, `--cosmic-cyan`, `--cosmic-rose` e transparência.
- Devem respeitar os gradientes já existentes: `--gradient-star-field`, `--gradient-cosmic` e `--gradient-aurora`.
- Não criar gradientes fora da linguagem cósmica + Power Star definida pelo sistema.

Meteoros:

- Meteoros devem ser ocasionais, curtos e discretos.
- Não devem cruzar a tela com frequência suficiente para distrair da leitura.
- Devem usar preferencialmente `--accent-star` ou `--cosmic-cyan` com cauda suave e opacidade baixa.
- Em `prefers-reduced-motion: reduce`, meteoros devem ser desativados.
- Em dispositivos de menor capacidade, meteoros podem ser desativados sem prejuízo da experiência.

Motion:

- Movimento geral deve seguir intensidade 6/10: presente, mas controlado.
- Priorizar twinkle sutil, deriva lenta e variação de opacidade.
- Evitar parallax agressivo, rotações fortes, flashes, explosões ou grandes mudanças de escala.
- Não animar propriedades de layout fora do canvas.
- O desenho animado deve ser independente da rolagem, exceto se no futuro for explicitamente especificado um parallax leve.

Performance:

- A animação deve ser compatível com a prioridade de performance do design: transformações visuais leves e sem custo de layout.
- Evitar número excessivo de partículas em mobile.
- Evitar blur pesado por partícula.
- Preferir poucas nebulosas grandes a muitas camadas complexas.
- Manter meteoros como evento raro, não como efeito constante.

## 6) Checklist e critérios de aceitação

Checklist de implementação:

- `canvas#starfield` foi adicionado no início do `body` do `index.html`.
- O canvas possui `aria-hidden="true"`.
- O canvas não possui `tabindex`, `role` desnecessário ou conteúdo semântico.
- `#starfield` usa `position: fixed`, `inset: 0`, `display: block` e `pointer-events: none`.
- O z-index do canvas fica abaixo do conteúdo e da `.floating-nav`.
- A navegação flutuante continua clicável e acima da camada visual.
- Links, botões e estados de foco continuam funcionais.
- As cores usadas na renderização vêm exclusivamente de tokens existentes no `:root`/`DESIGN.md`.
- Não foram introduzidas fontes, cinzas, brancos puros ou cores externas ao sistema.
- `initStarfield()` lida com ausência do canvas sem quebrar a página.
- `initStarfield()` ajusta o canvas em resize.
- `initStarfield()` considera `devicePixelRatio` com limite de performance.
- O loop usa `requestAnimationFrame`.
- Existe cleanup para animation frame e event listeners.
- `prefers-reduced-motion` reduz ou congela animações e desativa meteoros.
- A página continua visualmente correta sem JavaScript.

Critérios de aceitação visual:

- O fundo ocupa toda a viewport, inclusive durante scroll.
- O efeito parece parte do mesmo universo visual do `DESIGN.md`.
- A densidade de estrelas é equilibrada, sem poluir o hero ou as seções.
- O brilho é contido; não há glow agressivo competindo com botões, cards ou headings.
- Textos em `--text-primary` e `--text-muted` continuam legíveis sobre o fundo.
- CTAs em `--accent-star` continuam sendo o principal ponto de atenção visual.
- Nebulosas são suaves e não viram blocos de cor atrás do conteúdo.
- Meteoros, quando ativos, aparecem raramente e não distraem da leitura.
- Em mobile, não há overflow horizontal nem queda perceptível de performance.
- Em `prefers-reduced-motion: reduce`, a experiência permanece cósmica, mas sem movimento chamativo.
- O canvas não bloqueia scroll, clique, hover ou foco de nenhum elemento da página.
