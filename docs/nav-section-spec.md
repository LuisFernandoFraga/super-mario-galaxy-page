# Especificação — Navegação Flutuante da Landing Page

## Referências usadas

- Print de referência: `desktop-print-menu.png`.
- Design system da pasta: `DESIGN.md`.
- Tokens reais disponíveis: `tokens.css`.
- Base global disponível: `base.css`.

## Suposições documentadas

- A navegação flutuante pertence à landing page principal do projeto Super Mario Galaxy.
- A nav aparece como um elemento fixo centralizado no topo da viewport após o usuário passar um threshold de scroll.
- No topo absoluto da página, antes do threshold, a nav deve ficar visualmente oculta para não competir com o hero.
- Os itens visíveis no print são exatamente: `SMG`, `PERSONAGENS`, `TRAILERS`, `ESTREIA`.
- `SMG` funciona como marca/atalho para o topo ou `#hero`.
- `PERSONAGENS`, `TRAILERS` e `ESTREIA` são âncoras internas para seções já existentes ou a serem criadas com ids compatíveis.
- O print mostra somente desktop. As regras mobile abaixo preservam o mesmo componente sem inventar um menu novo, drawer, hamburger ou dropdown.

---

## 1) Objetivo

Criar uma navegação fixa/flutuante para acesso rápido às principais seções da landing page.

A nav deve:

- Ficar fixa no topo da viewport, centralizada horizontalmente.
- Permanecer oculta enquanto o usuário está no topo/hero inicial.
- Ser revelada após o scroll ultrapassar um threshold calculado pela altura do `#hero`.
- Usar âncoras internas para navegação suave até as seções da página.
- Manter o visual cinematográfico/cósmico definido no `DESIGN.md`.
- Usar apenas tokens já definidos em `:root`.
- Usar motion baseado em `transform` e `opacity`, evitando propriedades que forcem layout.

Âncoras previstas:

- `SMG` → `#hero`
- `PERSONAGENS` → `#personagens`
- `TRAILERS` → `#trailers`
- `ESTREIA` → `#estreia`

---

## 2) Estrutura HTML

Estrutura semântica esperada, descrita em árvore:

- `nav`
  - Classe base: `floating-nav`
  - Classe de estado: `visible`, aplicada via JavaScript após threshold
  - Atributo de acessibilidade: `aria-label="Navegação principal"`
  - Filhos:
    - `a`
      - Classe: `floating-nav__brand`
      - Texto: `SMG`
      - Destino: `#hero`
      - Função visual: marca/atalho principal
    - Separador visual
      - Classe: `floating-nav__divider`
      - Deve ser ignorado por leitores de tela
      - Atributo esperado: `aria-hidden="true"`
    - Lista de links
      - Classe: `floating-nav__links`
      - Filhos:
        - Link `PERSONAGENS`, destino `#personagens`
        - Link `TRAILERS`, destino `#trailers`
        - Link `ESTREIA`, destino `#estreia`

Ids esperados nas seções de destino:

- `#hero`
- `#personagens`
- `#trailers`
- `#estreia`

Classes previstas:

- `floating-nav`
- `floating-nav.visible`
- `floating-nav__brand`
- `floating-nav__divider`
- `floating-nav__links`
- `floating-nav__link`

Observação: não criar componentes adicionais além da cápsula de navegação, links internos e separador exibidos no print.

---

## 3) Estados visuais

### Estado inicial — oculta no topo

Quando o scroll estiver antes do threshold:

- A nav existe no DOM, mas fica visualmente oculta.
- Deve estar deslocada levemente para cima, com opacidade zerada.
- Deve evitar interação acidental enquanto invisível.
- Deve usar `pointer-events: none` enquanto oculta.
- A transição deve parecer fluida e discreta, sem salto.

Comportamento visual esperado:

- Opacidade: invisível.
- Transformação: deslocamento vertical negativo leve.
- Interação: desativada.
- Layout: continua fora do fluxo por ser fixa.

### Estado revelado — `.visible`

Quando o scroll ultrapassar o threshold:

- A nav recebe a classe `.visible`.
- A cápsula aparece centralizada no topo.
- A opacidade vai para estado visível.
- O deslocamento vertical retorna para posição final.
- `pointer-events` passa a permitir clique e foco.

Comportamento visual esperado:

- A cápsula deve parecer suspensa sobre o fundo cósmico.
- O fundo deve ter contraste suficiente contra `--bg-deep`/gradientes globais.
- A borda deve ser sutil, não brilhante demais.
- O glow deve ser contido e interno/tonal, alinhado ao design system.

---

## 4) Estilos por bloco mapeados a tokens

### `floating-nav`

Função visual:

- Cápsula horizontal fixa, centralizada, com bordas totalmente arredondadas.
- Deve reproduzir a aparência do print: superfície escura azulada, borda sutil, sombra controlada e altura compacta.

Tokens obrigatórios:

- Fundo: `--bg-surface` ou `--bg-mid`.
- Borda: `--border-subtle` ou `--border-strong`.
- Raio: `--radius-full`.
- Sombra: `--shadow-surface` ou `--shadow-elevated`, sem glow externo agressivo.
- Tipografia: `--font-body`.
- Transições: `--transition-transform`, `--transition-opacity`, `--transition-color`, `--transition-shadow`.
- Easing: `--ease-out-expo`.
- Duração: `--duration-base` ou `--duration-slow`.

Regras visuais:

- Posição fixa no topo com espaçamento usando tokens de spacing.
- Largura deve se ajustar ao conteúdo em desktop.
- Padding horizontal e gap devem usar tokens de spacing.
- Não usar valores de cor literais.
- Não criar gradientes novos para a nav.

### `floating-nav__brand`

Função visual:

- Marca curta `SMG` em destaque.
- Deve usar o acento amarelo do projeto, como no print.

Tokens obrigatórios:

- Cor: `--accent-star`.
- Peso: `--font-weight-bold`, `--font-weight-extrabold` ou `--font-weight-black`.
- Letter-spacing: `--tracking-wide` ou `--tracking-overline`.
- Tamanho: `--text-small`, `--text-caption` ou escala equivalente já tokenizada.

Regras visuais:

- Texto em caixa alta.
- Deve ter presença superior aos links comuns.
- Hover/focus pode usar fundo sutil com `--accent-star-dim`.

### `floating-nav__divider`

Função visual:

- Separador vertical entre marca e links.
- Deve corresponder à linha sutil vista no print.

Tokens obrigatórios:

- Cor/borda: `--border-subtle` ou `--border-strong`.
- Espaçamento lateral: tokens `--space-*`.

Regras visuais:

- Deve ser decorativo e inacessível a leitores de tela.
- Não deve virar componente interativo.

### `floating-nav__links`

Função visual:

- Grupo horizontal de âncoras internas.
- Deve manter espaçamento consistente, compacto e legível.

Tokens obrigatórios:

- Gap: `--space-4`, `--space-5` ou `--space-6`, conforme ajuste visual final.
- Tipografia herdada de `--font-body`.

Regras visuais:

- Em desktop, os links permanecem em uma única linha.
- Não há dropdown, ícones ou menus adicionais.

### `floating-nav__link`

Função visual:

- Link de navegação em caixa alta, com baixo ruído visual e boa legibilidade.

Tokens obrigatórios:

- Cor padrão: `--text-muted`.
- Cor hover/focus/ativo: `--text-primary` ou `--accent-star` quando for necessário indicar seção ativa.
- Fundo hover/focus: `--accent-star-dim`, somente se o efeito permanecer discreto.
- Peso: `--font-weight-semibold` ou `--font-weight-bold`.
- Letter-spacing: `--tracking-wide` ou `--tracking-overline`.
- Tamanho: `--text-small`, `--text-caption` ou `--text-overline`.
- Raio interno: `--radius-full`.
- Motion: `--transition-color` e `--transition-transform`.

Regras visuais:

- Hover pode ter leve deslocamento vertical ou aumento de contraste.
- Active/pressed pode usar compressão vertical discreta, conforme regra de botões/interações do design system.
- Não usar underline padrão como principal feedback visual, a menos que seja necessário por acessibilidade em contexto específico.

---

## 5) Comportamento JS

A nav deve alternar a classe `.visible` com base no scroll vertical.

### Threshold principal

- Procurar o elemento `#hero`.
- Se `#hero` existir, calcular o threshold como: altura do `#hero` multiplicada por `0.6`.
- Quando `window.scrollY` for maior ou igual a esse threshold, aplicar `.visible` na nav.
- Quando `window.scrollY` for menor que esse threshold, remover `.visible`.

### Fallback sem `#hero`

Se `#hero` não existir:

- Usar um threshold fixo baseado na viewport.
- Fallback recomendado: `window.innerHeight * 0.45`.
- Esse fallback preserva a intenção de esconder a nav no topo e revelar após uma porção inicial da página.

### Eventos e performance

- O listener de scroll deve ser leve.
- Preferir cálculo controlado via `requestAnimationFrame` ou outra estratégia que evite trabalho repetido excessivo em scroll.
- Recalcular o threshold em resize, pois a altura do hero pode mudar em breakpoints diferentes.
- Não animar `top`, `height`, `width` ou propriedades que causem layout durante reveal; usar `opacity` e `transform`.

### Navegação por âncora

- Os links devem apontar para ids reais da página.
- A rolagem suave pode ser global, desde que respeite usuários com redução de movimento.
- Caso exista header fixo ou sobreposição relevante, as seções de destino devem prever compensação visual via offset/scroll-margin usando tokens de spacing.

---

## 6) Responsividade e foco

### Desktop

- Nav centralizada no topo.
- Cápsula em largura natural, ajustada ao conteúdo.
- Links em uma única linha.
- Altura compacta, semelhante ao print.
- Separador vertical visível entre `SMG` e os links.

### Tablet

- Manter a mesma estrutura.
- Reduzir gaps/padding usando tokens menores, se necessário.
- A cápsula não deve ultrapassar a largura útil da viewport.

### Mobile

- Não inventar menu hamburger, drawer, dropdown ou nova navegação.
- Manter a cápsula com os mesmos links, adaptando espaçamento e escala tipográfica.
- Permitir que a nav use largura máxima disponível com respiro lateral.
- Se o espaço ficar crítico, permitir rolagem horizontal interna discreta no grupo de links, sem overflow da página inteira.
- A página nunca deve criar overflow horizontal global.

### Foco e acessibilidade

- Todos os links devem ser acessíveis por teclado.
- Usar `:focus-visible` para exibir foco claro.
- O foco deve usar `--focus-ring` ou `--accent-star`.
- O estado de foco deve ter contraste suficiente contra a superfície da nav.
- O indicador de foco não deve depender apenas de mudança mínima de cor.
- A ordem de tab deve seguir a ordem visual: `SMG`, `PERSONAGENS`, `TRAILERS`, `ESTREIA`.
- O separador não deve receber foco.
- A nav deve ter `aria-label="Navegação principal"`.

### Redução de movimento

- Em `prefers-reduced-motion: reduce`, a nav ainda pode aparecer/desaparecer, mas sem deslocamento animado perceptível.
- Duração deve usar o token de redução ou um valor equivalente já previsto por `--motion-reduce`.
- Evitar scroll suave obrigatório para usuários com redução de movimento.

---

## 7) Checklist de implementação

- [ ] Criar `docs/nav-section-spec.md` com esta especificação.
- [ ] Confirmar que os arquivos `DESIGN.md`, `tokens.css` e `base.css` estão sendo respeitados.
- [ ] Verificar que todas as cores vêm de tokens em `:root`.
- [ ] Verificar que toda tipografia usa `--font-body`/Outfit já definido no design system.
- [ ] Criar a nav com `aria-label="Navegação principal"`.
- [ ] Criar links para `#hero`, `#personagens`, `#trailers` e `#estreia`.
- [ ] Garantir que o separador seja decorativo e `aria-hidden`.
- [ ] Implementar estado inicial oculto.
- [ ] Implementar classe `.visible` após threshold.
- [ ] Calcular threshold como `#hero.height * 0.6` quando `#hero` existir.
- [ ] Aplicar fallback `window.innerHeight * 0.45` quando `#hero` não existir.
- [ ] Recalcular threshold em resize.
- [ ] Usar `opacity` e `transform` para reveal.
- [ ] Evitar animações de propriedades de layout.
- [ ] Implementar `:focus-visible` claro e visível.
- [ ] Testar navegação por teclado.
- [ ] Testar mobile sem overflow horizontal global.
- [ ] Testar `prefers-reduced-motion`.
- [ ] Comparar visual final com o print `desktop-print-menu.png`.

---

## 8) Critérios de aceitação visuais

A implementação será aceita quando:

- A nav aparecer como uma cápsula horizontal centralizada no topo, equivalente ao print fornecido.
- A cápsula usar uma superfície cósmica escura, borda sutil e brilho/sombra controlados.
- `SMG` estiver visualmente destacado em `--accent-star`.
- Os links `PERSONAGENS`, `TRAILERS` e `ESTREIA` estiverem em caixa alta, com letter-spacing leve e cor secundária legível.
- O separador vertical entre marca e links estiver presente e discreto.
- A nav estiver oculta no topo/hero antes do threshold.
- A nav for revelada suavemente após cerca de 60% da altura do `#hero`.
- O reveal não causar salto de layout.
- Hover e focus forem discretos, perceptíveis e alinhados ao design system.
- O foco por teclado for visível em todos os links.
- Em mobile, a nav continuar usável sem criar overflow horizontal na página.
- Nenhuma cor literal fora dos tokens de `:root` for usada.
- Nenhuma fonte fora do token tipográfico oficial for introduzida.
- Nenhum componente não visível no print for adicionado.
