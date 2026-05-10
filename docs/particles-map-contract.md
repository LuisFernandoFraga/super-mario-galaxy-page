## Contrato particles — Personagens

**Objetivo visual:** background cósmico discreto em formato de rede de partículas, com brilho controlado, sem competir com personagens/cards e respeitando a densidade visual média do design system. A referência de densidade geral do projeto é **5/10**, motion **6/10** e brilho contido.

**Tokens de cor obrigatórios:**

- Fundo base da seção: `--bg-mid`
- Superfície/variação escura de profundidade: `--bg-surface`
- Gradiente permitido: `--gradient-cosmic`
- Overlay estelar/cósmico: `--gradient-star-field`
- Partículas principais: `--cosmic-cyan`
- Linhas entre partículas: `--cosmic-cyan` com opacidade reduzida
- Contorno/acento secundário das partículas: `--cosmic-purple`
- Brilho pontual opcional, bem raro: `--accent-star`
- Scrim de legibilidade, se necessário: `--overlay-scrim`

Os tokens acima existem no `:root`, incluindo `--bg-mid`, `--bg-surface`, `--cosmic-cyan`, `--cosmic-purple`, `--accent-star`, `--gradient-cosmic`, `--gradient-star-field` e `--overlay-scrim`.

**Parâmetros numéricos sugeridos:**

- `particles.number.value`
  - Desktop: **90–110**
  - Tablet: **65–80**
  - Mobile: **35–55**
  - Não usar 140 como padrão inicial; fica mais próximo do componente original, mas pode poluir a seção Personagens.

- `particles.number.density`
  - `enable: true`
  - `value_area: 900`
  - Em mobile, pode subir para **1000–1100** para reduzir densidade visual.

- `particles.opacity.value`
  - Padrão: **0.45**
  - Variação aleatória: ativa
  - `opacity_min`: **0.18–0.24**
  - Evitar opacidade acima de **0.65** atrás de texto ou cards.

- `particles.size.value`
  - Padrão: **2.4**
  - Variação aleatória: ativa
  - `size_min`: **0.8–1**
  - Máximo visual recomendado: **3px**

- `particles.move.speed`
  - Desktop: **1.2–1.6**
  - Tablet: **1.0–1.3**
  - Mobile: **0.7–1.0**
  - `random: true`
  - `out_mode: bounce`
  - Movimento deve ser contínuo, lento e periférico.

- `line_linked.enable`
  - Ativo em desktop/tablet.
  - Opcionalmente reduzido ou desativado em mobile se pesar.

- `line_linked.distance`
  - Desktop: **130–150**
  - Tablet: **110–130**
  - Mobile: **80–105**

- `line_linked.opacity`
  - Padrão: **0.22–0.32**
  - Hover/grab máximo: **0.5–0.6**
  - Não usar `0.8` como padrão de hover se houver texto/card próximo.

- `line_linked.width`
  - Padrão: **0.8–1**
  - Máximo recomendado: **1.1**

**Interação sugerida:**

- Hover/grab:
  - Desktop: permitido.
  - `grab.distance`: **160–190**
  - `grab.line_linked.opacity`: **0.5–0.6**

- Click/push:
  - Recomendação: **desativar por padrão** na seção Personagens.
  - Motivo: evita crescimento indefinido de partículas e perda gradual de performance.

- Mobile/touch:
  - Sem hover.
  - Sem push.
  - Background preferencialmente decorativo.

**Fundo da seção:**

- Base: `--gradient-cosmic`
- Camada adicional permitida: `--gradient-star-field`
- Scrim/overlay: usar `--overlay-scrim` apenas se houver conflito de leitura.
- Não usar os gradientes azul-claro/azul-ciano originais do componente 21st.dev, porque eles não pertencem à paleta oficial do projeto.

**Performance / limites:**

- Manter densidade visual em nível médio: rede visível, mas com bastante respiro.
- Evitar mais de **110 partículas** no desktop como ponto inicial.
- Reduzir partículas e distância das linhas abaixo de `768px`.
- Respeitar `prefers-reduced-motion` com velocidade quase nula ou animação desativada.
- Evitar glow externo agressivo; o design system prioriza brilho interno e contraste controlado.
