# Hero Section Spec — Super Mario Galaxy

## 1) Objetivo

Construir a seção `#hero` como uma Hero full-screen cinematográfica, centralizada e não poluída, reproduzindo apenas os elementos visíveis nos prints anexados.

A Hero deve funcionar como abertura visual da página, com composição espacial de alto impacto, contraste alto, fundo cósmico escuro, título central dominante, vídeos decorativos flutuantes e três lumas/estrelas posicionadas conforme o print.

Regras de contrato visual:

- Os prints anexados são o único source-of-truth da Hero.
- Nenhum elemento fora do inventário visual desta especificação pode aparecer no HTML da Hero.
- Nenhum texto pode ser inventado ou completado quando estiver ilegível no print.
- Nenhum asset diferente dos listados em **Assets mapeados** pode ser usado.
- A Hero deve respeitar o `DESIGN.md`, especialmente a atmosfera cósmica, contraste alto, brilho controlado, uso de `Outfit`, tokens do `:root`, motion fluido e ausência de glows agressivos.

## 2) Inventário visual

Se um elemento não está listado aqui, ele não deve aparecer na estrutura HTML da Hero.

### 2.1 Textos visíveis

1. **1 badge/pill superior central**
   - Texto: `NOS CINEMAS AGORA`
   - Posição: acima do título principal, centralizado.
   - Visual: pill pequeno, arredondado, fundo escuro/amarelado translúcido, texto em amarelo.

2. **1 título principal central em duas linhas**
   - Linha 1: `Super Mario.`
   - Linha 2: `Galaxy: O Filme`
   - Posição: centro visual da Hero, sobreposto à parte superior do planeta.
   - Visual: linha 1 clara; linha 2 amarela.

3. **1 subtítulo central abaixo do título**
   - Texto: `UMA AVENTURA ÉPICA PELO COSMOS`
   - Posição: logo abaixo da linha `Galaxy: O Filme`.
   - Visual: caixa alta, pequeno, espaçamento entre letras, cor clara/mutada.

4. **1 botão CTA central**
   - Texto: `Assistir Trailer`
   - Posição: abaixo do subtítulo.
   - Visual: botão roxo arredondado, texto claro, ícone circular à direita.
   - Observação: este é o único CTA visível no print. Não adicionar outros botões, links ou CTAs.

5. **1 microtexto inferior central**
   - Texto: `[texto a confirmar]`
   - Suposição visual: aparenta ser `ROLE PARA EXPLORAR`, mas está pequeno/desfocado no print.
   - Posição: abaixo do CTA, próximo à luma central sobre o planeta.
   - Implementação: não preencher a copy final sem confirmar no Figma.

### 2.2 Mídias e elementos decorativos visíveis

1. **1 vídeo/personagem Mario à esquerda**
   - Posição: lado esquerdo superior/médio da Hero.
   - Aparência: Mario em traje espacial, flutuando, inclinado levemente.
   - Asset obrigatório: vídeo com alpha + fallback MP4, conforme seção 6.

2. **1 vídeo/personagem Yoshi à direita**
   - Posição: lado direito superior da Hero.
   - Aparência: personagem em traje espacial, flutuando.
   - Transformação: espelhado horizontalmente via CSS.
   - Asset obrigatório: vídeo com alpha + fallback MP4, conforme seção 6.
   - Observação do print: no print há um retângulo escuro atrás do personagem direito; tratar como possível artefato/estado do asset no Figma e confirmar antes de reproduzir como fundo real.

3. **1 vídeo de planeta central/baixo**
   - Posição: centro inferior, grande, parcialmente cortado pela borda inferior da viewport.
   - Aparência: planeta com áreas verdes, azuis e nuvens brancas.
   - Asset obrigatório: vídeo com alpha + fallback MP4, conforme seção 6.

4. **3 lumas/estrelas decorativas**
   - Todas usam o mesmo asset `assets/images/estrela-min.webp`.
   - Luma 1: lado inferior esquerdo, próxima à margem esquerda, acima da base da Hero.
   - Luma 2: centro inferior, sobre o planeta, abaixo do CTA/microtexto.
   - Luma 3: lado direito inferior/médio, próxima à margem direita.
   - Contagem fixa: exatamente 3 unidades.

5. **Fundo cósmico escuro com pontos estelares discretos**
   - Posição: ocupa toda a viewport atrás da Hero.
   - Visual: fundo preto/cósmico com poucos pontos de luz discretos.
   - Implementação: usar tokens/estrutura global já existente. Não criar ornamentos extras dentro da Hero além dos elementos listados.

6. **Fragmento visual parcialmente cortado no topo central**
   - Aparência: pequeno recorte arredondado escuro/azulado no topo do print.
   - Suposição a confirmar: provavelmente pertence à navegação flutuante ou a outro componente externo, não à Hero.
   - Implementação: não incluir dentro da Hero até confirmação.

## 3) Estrutura HTML — árvore e classes

A estrutura deve espelhar o inventário acima. Abaixo está a árvore sem código final de implementação:

- `section#hero.hero`
  - `.hero__media.hero__media--planet`
    - `video.hero__video.hero__video--planet`
      - sources obrigatórios do planeta
  - `.hero__media.hero__media--mario`
    - `video.hero__video.hero__video--mario`
      - sources obrigatórios do Mario
  - `.hero__media.hero__media--yoshi`
    - `video.hero__video.hero__video--yoshi`
      - sources obrigatórios do Yoshi
  - `.hero__luma.hero__luma--left`
    - `img` usando `assets/images/estrela-min.webp`
  - `.hero__luma.hero__luma--center`
    - `img` usando `assets/images/estrela-min.webp`
  - `.hero__luma.hero__luma--right`
    - `img` usando `assets/images/estrela-min.webp`
  - `.hero__content`
    - `.hero__eyebrow`
      - texto `NOS CINEMAS AGORA`
    - `h1.hero__title`
      - `.hero__title-line.hero__title-line--primary`
        - texto `Super Mario.`
      - `.hero__title-line.hero__title-line--accent`
        - texto `Galaxy: O Filme`
    - `.hero__subtitle`
      - texto `UMA AVENTURA ÉPICA PELO COSMOS`
    - `.hero__cta`
      - texto `Assistir Trailer`
      - `.hero__cta-icon`
    - `.hero__scroll-label`
      - texto `[texto a confirmar]`

Notas de estrutura:

- A Hero deve usar `id="hero"` para compatibilidade com âncoras e `scroll-margin-top` já previsto no CSS existente.
- Os vídeos decorativos devem ser tratados como mídia visual da Hero, não como conteúdo textual.
- Os lumas decorativos devem ter texto alternativo vazio se forem puramente ornamentais.
- O botão CTA é o único elemento acionável visível no print.
- Não adicionar `nav`, cards, countdown, logos, selo de classificação, data de estreia, links extras ou qualquer conteúdo não listado no inventário.

## 4) Camadas visuais

Ordem de camadas recomendada, de trás para frente:

1. **Fundo global cósmico**
   - Fundo base da página com `--bg-deep`, `--gradient-star-field` e `--gradient-cosmic`.
   - Deve permanecer atrás da Hero.

2. **Planeta**
   - Camada de mídia central inferior.
   - Deve ficar atrás do bloco textual.
   - Deve ser grande o suficiente para ser cortado pela borda inferior da viewport.

3. **Personagens flutuantes**
   - Mario à esquerda.
   - Yoshi à direita, espelhado horizontalmente.
   - Ambos devem ficar acima do fundo e independentes do fluxo textual.

4. **Lumas decorativas**
   - 3 imagens posicionadas individualmente.
   - Devem ficar acima do fundo e do planeta quando sobrepostas, respeitando o print.

5. **Conteúdo textual central**
   - Badge, título, subtítulo, CTA e microtexto.
   - Deve ficar no topo da pilha visual para preservar legibilidade.

6. **Ícone interno do CTA**
   - Parte do próprio CTA.
   - Não deve ser tratado como elemento decorativo extra fora do botão.

## 5) Tokens

Usar apenas tokens do `:root` e regras do `DESIGN.md`.

### Cores

- Fundo base: `--bg-deep`.
- Fundo intermediário/gradiente global: `--gradient-star-field`, `--gradient-cosmic`.
- Texto principal: `--text-primary`.
- Texto secundário/microcopy: `--text-muted`.
- Amarelo do título/acento: `--accent-star`.
- Fundo sutil do badge: `--accent-star-dim`.
- Roxo do CTA: `--cosmic-purple`.
- Ring/foco: `--focus-ring`.

### Tipografia

- Família: `--font-body` / `Outfit`.
- Título: peso entre `--font-weight-extrabold` e `--font-weight-black`.
- Badge, subtítulo e microtexto: caixa alta, `--tracking-wide` ou `--tracking-overline`.
- O título deve preservar a hierarquia visual vista no print: grande, compacto e centralizado.

### Espaçamento e layout

- Container: respeitar `--container-max` quando aplicável.
- Padding lateral: usar escala `--space-*`.
- Altura da seção: mínimo `100dvh`.
- Espaçamentos verticais: usar `--space-*` e `--space-hero-pad`, sem valores arbitrários fora da escala quando possível.

### Radius e sombras

- Badge e CTA: `--radius-full`.
- Sombras/brilhos: usar apenas sombras/tokens existentes e com brilho contido.
- Não aplicar glow externo agressivo.

### Motion/easing

- Easing principal: `--ease-out-expo`.
- Easing elástico, se necessário para microinterações leves: `--ease-spring`.
- Durações: `--duration-fast`, `--duration-base`, `--duration-slow`.
- Respeitar `prefers-reduced-motion`.

## 6) Assets mapeados

Usar exatamente os assets abaixo. Não usar outros arquivos e não inventar paths.

### Mario — esquerda do Hero, flutuando

- Elemento: `<video>` decorativo.
- Sources, nesta ordem:
  1. `assets/images/mario-clip-alpha.webm` com `type="video/webm"` — possui canal alpha.
  2. `assets/images/mario-clip-min.mp4` com `type="video/mp4"` — fallback.
- Flags obrigatórias: `autoplay`, `loop`, `muted`, `playsinline`.
- Sem `controls`.
- Posição: lado esquerdo superior/médio, conforme print.

### Yoshi — direita do Hero, flutuando, espelhado

- Elemento: `<video>` decorativo.
- Sources, nesta ordem:
  1. `assets/images/yoshi-video-alpha.webm` com `type="video/webm"` — possui canal alpha.
  2. `assets/images/yoshi-video-min.mp4` com `type="video/mp4"` — fallback.
- Flags obrigatórias: `autoplay`, `loop`, `muted`, `playsinline`.
- Sem `controls`.
- Transformação: espelhar horizontalmente via CSS.
- Posição: lado direito superior, conforme print.

### Planeta — centro/baixo, girando

- Elemento: `<video>` decorativo.
- Sources, nesta ordem:
  1. `assets/images/planet-3d-alpha.webm` com `type="video/webm"` — possui canal alpha.
  2. `assets/images/planet-3d-min.mp4` com `type="video/mp4"` — fallback.
- Flags obrigatórias: `autoplay`, `loop`, `muted`, `playsinline`.
- Sem `controls`.
- Posição: centro inferior, grande, parcialmente cortado pela viewport.

### Lumas/estrelas decorativas — 3 unidades

- Elemento: `<img>`.
- Source: `assets/images/estrela-min.webp`.
- Reutilização: uma única imagem usada nas 3 posições.
- Posições:
  1. esquerda inferior;
  2. centro inferior sobre o planeta;
  3. direita inferior/média.
- Contagem fixa: exatamente 3 imagens.

## 7) Suposições a confirmar

1. **Microtexto inferior**
   - O texto está pequeno/desfocado no print.
   - Parece ser `ROLE PARA EXPLORAR`, mas deve permanecer como `[texto a confirmar]` até validação no Figma.

2. **Retângulo escuro atrás do personagem direito**
   - O print mostra um bloco escuro atrás do personagem direito.
   - Pode ser fundo residual do asset, estado de exportação ou layer temporária do Figma.
   - Não reproduzir como elemento separado sem confirmação.

3. **Fragmento arredondado no topo central**
   - O print mostra apenas uma pequena parte de um elemento no topo.
   - Provável navegação flutuante ou componente externo à Hero.
   - Não incluir dentro de `#hero` até confirmação.

4. **Pequenos pontos/brilhos no fundo**
   - Existem pontos estelares discretos no print.
   - Confirmar se vêm do `#starfield` global, do background CSS ou de layers do Figma.
   - Não adicionar novas partículas internas na Hero sem confirmação.

5. **Tamanho/posição final das mídias**
   - As posições devem ser calibradas visualmente contra o print em desktop.
   - Usar os prints como contrato, não propor redistribuição criativa.

## 8) Responsividade

A responsividade deve preservar a mesma contagem de elementos, sem inserir ou remover copy/ornamentos.

### Desktop

- Hero ocupa `100dvh`.
- Conteúdo textual centralizado.
- Planeta grande no centro inferior, parcialmente cortado.
- Mario à esquerda superior/médio.
- Yoshi à direita superior.
- 3 lumas mantidas nas posições relativas do print.

### Tablet

- Reduzir escala dos vídeos e lumas proporcionalmente.
- Manter o título central e legível.
- Evitar sobreposição destrutiva entre personagens e texto.
- Preservar o planeta como massa visual inferior.

### Mobile abaixo de 768px

- Colapso visual deve manter coluna central de texto sem overflow horizontal.
- Planeta pode continuar cortado na base, mas não deve impedir leitura do título/CTA.
- Mario, Yoshi e lumas devem reduzir escala e/ou reposicionar dentro da viewport.
- Não remover elementos sem decisão explícita; se algum asset precisar ser ocultado por limitação de espaço, documentar como exceção antes de implementar.
- Garantir que o CTA seja tocável e mantenha foco visível.

## 9) Comportamentos

### Estado base

- Hero estática em estrutura.
- Vídeos decorativos executam automaticamente com `autoplay`, `loop`, `muted` e `playsinline`.
- Sem controles visíveis nos vídeos.
- CTA visualmente clicável, mas sem adicionar novos CTAs ou links não presentes no print.

### Pronto para parallax

A estrutura deve permitir parallax futuro sem exigir alteração de HTML:

- Cada mídia principal deve ter classe própria:
  - `.hero__media--planet`
  - `.hero__media--mario`
  - `.hero__media--yoshi`
- Cada luma deve ter classe própria:
  - `.hero__luma--left`
  - `.hero__luma--center`
  - `.hero__luma--right`
- O parallax futuro deve operar apenas com `transform` e `opacity`, respeitando performance e `prefers-reduced-motion`.
- Não implementar parallax obrigatório neste spec; apenas deixar a arquitetura pronta.

### Acessibilidade e motion

- Vídeos decorativos não devem competir com conteúdo textual.
- Respeitar `prefers-reduced-motion`: reduzir ou pausar efeitos não essenciais quando aplicável.
- CTA deve ter `focus-visible` usando `--focus-ring`.
- Elementos puramente decorativos devem ser ignorados por leitores de tela.

## 10) Checklist de implementação

- [ ] Confirmar os paths dos `<source>` antes de testar.
- [ ] Confirmar que os arquivos `.webm` com alpha carregam antes dos fallbacks `.mp4`.
- [ ] Confirmar que os vídeos usam `autoplay`, `loop`, `muted`, `playsinline` e não usam `controls`.
- [ ] Confirmar que apenas os assets listados na seção 6 são usados.
- [ ] Confirmar que existem exatamente 3 lumas usando `assets/images/estrela-min.webp`.
- [ ] Confirmar que a copy do badge é `NOS CINEMAS AGORA`.
- [ ] Confirmar que a linha 1 do título é `Super Mario.`.
- [ ] Confirmar que a linha 2 do título é `Galaxy: O Filme`.
- [ ] Confirmar que o subtítulo é `UMA AVENTURA ÉPICA PELO COSMOS`.
- [ ] Confirmar que o CTA é `Assistir Trailer`.
- [ ] Confirmar a copy do microtexto inferior no Figma antes de substituir `[texto a confirmar]`.
- [ ] Não adicionar data de estreia, countdown, logos, botões extras, cards, navegação, selo ou qualquer elemento não visível no print.
- [ ] Usar apenas tokens do `:root` para cores, fonte, espaçamentos, radius, shadows e motion.
- [ ] Validar desktop primeiro contra o print anexado.
- [ ] Validar mobile sem overflow horizontal.
- [ ] Validar foco do CTA com `focus-visible`.
- [ ] Validar `prefers-reduced-motion`.

## 11) Critérios de aceitação visuais

A Hero será considerada correta quando:

1. A tela desktop reproduzir a composição do print: título central, planeta inferior grande, Mario à esquerda, Yoshi à direita e 3 lumas posicionadas nas mesmas regiões visuais.
2. O inventário visual tiver correspondência 1:1 com o HTML implementado.
3. Não existir nenhum elemento adicional fora do inventário desta especificação.
4. A copy visível corresponder exatamente ao print nos textos legíveis.
5. Textos ambíguos permanecerem marcados como `[texto a confirmar]` até validação no Figma.
6. O título tiver hierarquia forte: `Super Mario.` claro e `Galaxy: O Filme` em amarelo/acento.
7. O CTA roxo aparecer centralizado abaixo do subtítulo, com apenas o texto `Assistir Trailer` e o ícone circular à direita.
8. O planeta permanecer atrás do conteúdo textual e parcialmente cortado na parte inferior.
9. As mídias decorativas não prejudicarem legibilidade do título, subtítulo ou CTA.
10. O visual respeitar o DESIGN.md: fundo profundo, acentos estelares, Outfit, contraste alto, brilho controlado e sem ornamentos inventados.
11. A seção não gerar overflow horizontal em nenhuma largura testada.
12. A estrutura permitir parallax futuro sem alterar HTML, mas não implementar comportamento extra além do necessário neste spec.
