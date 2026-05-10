# Spec — Seção Personagens

## 1) Objetivo

Criar a seção `#personagens` conforme o print anexado da seção Personagens do Figma.

A seção deve apresentar um bloco textual centralizado no topo e uma composição livre de 6 personagens flutuando sobre fundo cósmico escuro. A composição deve funcionar como uma vitrine visual do elenco, sem cards, sem grid, sem botões, sem CTAs, sem links, sem descrições individuais e sem qualquer elemento não visível no print.

A implementação deve respeitar o `DESIGN.md` e os tokens definidos em `:root`, especialmente fundo cósmico, tipografia `Outfit`, texto principal em starlight, texto secundário com baixa opacidade e acento amarelo/dourado para microcopy superior.

A seção também deve ter altura suficiente para servir como alvo do trilho de scroll usado pelo parallax da Hero.

---

## 2) Inventário visual — elementos vistos nos prints

Tudo que aparece abaixo é o inventário permitido. Se um elemento não está listado aqui, ele não deve aparecer no HTML final desta seção.

### 2.1 Estrutura da seção

- Uma seção vertical de fundo escuro/cósmico.
- Conteúdo centralizado horizontalmente.
- Bloco textual no topo.
- Personagens distribuídos em composição livre, assimétrica, com sensação de flutuação no espaço.
- Não há cards.
- Não há botões.
- Não há CTAs.
- Não há links visíveis.
- Não há tabs.
- Não há carrossel.
- Não há indicadores de paginação.
- Não há estatísticas.
- Não há descrições individuais dos personagens.

### 2.2 Fundo

- Fundo base escuro, entre preto e roxo muito profundo.
- Gradiente/halo roxo sutil concentrado na área central da seção.
- Bordas mais escuras que o centro.
- Pequenos pontos estelares muito discretos espalhados no fundo.
- Linha fina roxa no topo da captura.
- Faixa/linha horizontal acinzentada/azulada na base da captura.

Observação: os pontos estelares aparecem como parte da atmosfera global/fundo. Não adicionar partículas, glows ou ornamentos extras além do que já existir como camada global do projeto. Se o starfield/canvas global já existir em outra seção, esta seção deve apenas conviver com ele, sem criar um novo sistema visual próprio.

### 2.3 Bloco textual superior

#### Overline

Texto exato:

`CONHEÇA O ELENCO`

Características visuais:

- Centralizado.
- Caixa alta.
- Muito pequeno.
- Cor amarelo/dourado.
- Letter-spacing perceptível.
- Posicionado acima do título.

#### Título

Texto exato:

`Personagens`

Características visuais:

- Centralizado.
- Grande.
- Cor branco/creme.
- Peso alto.
- Aparência arredondada compatível com `Outfit`.
- É o texto dominante da seção.

#### Subtítulo

Texto exato:

`OS HERÓIS E VILÕES DESTA AVENTURA GALÁCTICA`

Características visuais:

- Centralizado.
- Caixa alta.
- Pequeno.
- Cor branco/creme com opacidade menor que o título.
- Letter-spacing discreto.
- Posicionado abaixo do título.

### 2.4 Personagens e labels

A contagem fixa desta seção é de 6 personagens com label visível.

#### Mario

Asset obrigatório:

`assets/images/mario-original.webp`

Label exato:

`Mario`

Características visuais:

- Posição: quadrante superior esquerdo da composição de personagens.
- Render 3D em pose de voo/flutuação.
- Corpo inclinado em direção ao observador.
- Boné vermelho com símbolo “M”.
- Roupa clássica vermelha e azul.
- Luvas brancas abertas.
- Label abaixo do personagem.
- Escala grande em relação a Peach, Rosalina e Bowser Jr.

#### Peach

Asset obrigatório:

`assets/images/peach.webp`

Label exato:

`Peach`

Características visuais:

- Posição: região central-esquerda, abaixo de Mario.
- Render 3D em pé/flutuando.
- Vestido rosa.
- Cabelo loiro.
- Coroa pequena.
- Guarda-sol/sombrinha rosa visível acima/próximo dela.
- Label abaixo do personagem.
- Escala menor que Mario e Yoshi/Bowser.

#### Luigi

Asset obrigatório:

`assets/images/luigi.webp`

Label exato:

`Luigi`

Características visuais:

- Posição: quadrante superior direito.
- Render 3D de cabeça para baixo.
- Boné verde com símbolo “L”.
- Roupa azul e verde.
- Luvas brancas abertas.
- Label abaixo/próximo ao personagem.
- Escala média/grande.
- Deve manter a rotação/inversão visual vista no print.

#### Rosalina

Asset obrigatório:

`assets/images/rosalina.webp`

Label exato:

`Rosalina`

Características visuais:

- Posição: lado direito, abaixo de Luigi.
- Render 3D vertical.
- Vestido longo verde-água/turquesa.
- Cabelo claro/prateado.
- Varinha com estrela amarela.
- Pequena estrela/Luma amarela próxima à varinha.
- Label abaixo/próximo ao personagem.
- Escala média.

#### Yoshi

Asset obrigatório:

`assets/images/yoshi-perso.webp`

Label exato:

`Yoshi`

Características visuais:

- Posição: quadrante inferior esquerdo.
- Render 3D do Yoshi verde.
- Yoshi aparece com Bowser sobre ele no mesmo render/asset visual.
- Pose dinâmica/inclinada.
- Label abaixo do personagem.
- Escala grande.

Observação: Bowser aparece visualmente junto de Yoshi no render do print, mas não existe label independente `Bowser`. Não criar item separado para Bowser no HTML.

#### Bowser Jr.

Asset obrigatório:

`assets/images/bowser-jr.webp`

Label exato:

`Bowser Jr.`

Características visuais:

- Posição: região inferior central-direita.
- Render 3D dentro do veículo/Koopa Clown Car.
- Segura um pincel grande.
- Cabelo vermelho/alaranjado.
- Clown Car branco/cinza com boca pintada.
- Label abaixo do personagem.
- Escala menor que Mario e Yoshi/Bowser, próxima de Peach/Rosalina.

---

## 3) Estrutura HTML — árvore + classes

A estrutura deve espelhar exatamente o inventário acima.

Árvore estrutural esperada, em forma descritiva:

- `section#personagens.personagens-section`
  - container interno de seção, por exemplo `personagens-section__inner`
    - cabeçalho textual, por exemplo `personagens-section__header`
      - overline com texto `CONHEÇA O ELENCO`
      - título `h2` com texto `Personagens`
      - subtítulo com texto `OS HERÓIS E VILÕES DESTA AVENTURA GALÁCTICA`
    - palco visual livre, por exemplo `personagens-section__stage`
      - item livre `personagens-section__character personagens-section__character--mario`
        - imagem `assets/images/mario-original.webp`
        - label `Mario`
      - item livre `personagens-section__character personagens-section__character--peach`
        - imagem `assets/images/peach.webp`
        - label `Peach`
      - item livre `personagens-section__character personagens-section__character--luigi`
        - imagem `assets/images/luigi.webp`
        - label `Luigi`
      - item livre `personagens-section__character personagens-section__character--rosalina`
        - imagem `assets/images/rosalina.webp`
        - label `Rosalina`
      - item livre `personagens-section__character personagens-section__character--yoshi`
        - imagem `assets/images/yoshi-perso.webp`
        - label `Yoshi`
      - item livre `personagens-section__character personagens-section__character--bowser-jr`
        - imagem `assets/images/bowser-jr.webp`
        - label `Bowser Jr.`

Regras obrigatórias de HTML/mídia:

- Cada personagem deve usar exatamente um `<img>`.
- Não usar `<video>` nesta seção.
- Não reutilizar `mario-clip-alpha.webm` nem `yoshi-video-alpha.webm`.
- Cada `<img>` deve usar o asset obrigatório correspondente.
- Cada `<img>` deve ter `alt` descritivo com o nome do personagem.
- Cada `<img>` deve ter `loading="lazy"`.
- Não criar item HTML separado para Bowser, pois no print ele aparece junto ao Yoshi e sem label própria.
- Não criar wrappers de card, botões, âncoras ou áreas clicáveis.
- O palco dos personagens não deve usar `display: grid`.
- O palco dos personagens não deve ser uma lista visual regular em linhas/colunas.

---

## 4) Camadas visuais

### 4.1 Camada 1 — fundo da seção

- Fundo escuro usando tokens cósmicos do `:root`.
- Base recomendada: `--bg-deep` e/ou `--bg-mid`.
- Pode usar gradiente cósmico já existente em token, como `--gradient-star-field`, se isso já fizer parte do sistema visual do projeto.
- Não criar novas cores fora dos tokens.
- Não adicionar glows externos agressivos.

### 4.2 Camada 2 — atmosfera estelar existente

- O print mostra pontos estelares discretos.
- A seção pode ficar sobre o starfield global, se ele já existir no projeto.
- Não criar novo canvas específico para personagens.
- Não adicionar nova camada de partículas própria da seção.
- Qualquer estrela visível deve ser discreta, de baixa densidade e subordinada ao fundo.

### 4.3 Camada 3 — cabeçalho textual

- Cabeçalho centralizado acima dos personagens.
- Overline em amarelo/dourado.
- Título branco/creme dominante.
- Subtítulo branco/creme com opacidade reduzida.
- O bloco deve permanecer limpo, sem badges ou ornamentos laterais.

### 4.4 Camada 4 — palco de personagens

- Área visual livre abaixo do cabeçalho.
- Personagens posicionados individualmente por coordenadas independentes.
- Usar posicionamento absoluto ou técnica equivalente de freeform layout.
- Não usar grid para posicionamento dos personagens.
- Variação obrigatória de escala entre personagens.
- Variação obrigatória de altura/top entre personagens.
- Manter sensação de personagens flutuando no espaço.

### 4.5 Camada 5 — labels dos personagens

- Labels brancos/creme, pequenos e legíveis.
- Cada label aparece próximo ao respectivo personagem, geralmente abaixo.
- Labels devem acompanhar a posição visual do personagem.
- Não transformar labels em links.
- Não adicionar descrições abaixo dos labels.

---

## 5) Tokens

Usar apenas tokens existentes no `:root` e regras do `DESIGN.md`.

### 5.1 Cores

- Fundo base: `--bg-deep`.
- Fundo intermediário/cósmico: `--bg-mid`.
- Texto principal/título/labels: `--text-primary`.
- Subtítulo/metadata: `--text-muted`.
- Overline/acento amarelo: `--accent-star`.
- Gradiente cósmico permitido se já estiver disponível no projeto: `--gradient-star-field` ou `--gradient-cosmic`.

Não usar:

- `#FFFFFF` como texto padrão.
- Cinzas novos fora da paleta oficial.
- Cores inferidas diretamente do print quando houver token equivalente.
- Gradientes novos fora do conjunto cósmico/Power Star já definido.

### 5.2 Tipografia

- Fonte: `--font-body` ou `--font-display`, ambos baseados em `Outfit`.
- Título: peso alto, entre `--font-weight-bold`, `--font-weight-extrabold` ou `--font-weight-black`.
- Overline: caixa alta, pequeno, com tracking compatível com `--tracking-overline`.
- Subtítulo: pequeno, caixa alta, tracking discreto.
- Labels: pequenos, peso médio/semibold, cor `--text-primary`.

### 5.3 Espaçamentos

- Usar escala de espaçamento do `:root`.
- Padding vertical da seção deve seguir `--space-section-y` ou valor fluido equivalente com tokens.
- Container deve respeitar `--container-max`.
- Espaço entre overline, título e subtítulo deve ser compacto, como no print.
- Espaço entre cabeçalho e palco deve permitir que os personagens ocupem a maior parte visual da seção.

### 5.4 Motion/easing

Esta spec não exige animações novas.

Se houver reveal já padronizado no projeto:

- Usar `--ease-out-expo`.
- Usar `--ease-spring` apenas para microvariações sutis compatíveis com o sistema.
- Animar apenas `transform` e `opacity`.
- Respeitar `prefers-reduced-motion`.

Não adicionar animações que alterem a composição visual do print de forma perceptível.

---

## 6) Suposições a confirmar

- O texto superior `CONHEÇA O ELENCO` está legível no print; confirmar se a copy final é exatamente esta.
- O subtítulo foi lido como `OS HERÓIS E VILÕES DESTA AVENTURA GALÁCTICA`; confirmar se não há acento, vírgula ou caractere diferente no Figma original.
- A linha fina roxa no topo pode ser borda/separador da seção anterior ou limite visual do print; confirmar se deve ser implementada nesta seção ou se pertence à transição global.
- A faixa/linha acinzentada/azulada na base pode ser limite da captura, borda de seção seguinte ou elemento global; confirmar antes de implementar como elemento próprio.
- Os pequenos pontos estelares podem vir de um starfield/canvas global; confirmar se esta seção deve apenas exibir o fundo global ou se há camada estática já existente.
- Bowser aparece junto com Yoshi, mas não possui label própria; confirmar que ele faz parte do asset `yoshi-perso.webp` e não deve ser tratado como personagem independente.
- Coordenadas exatas de cada personagem devem ser calibradas visualmente contra o print em viewport desktop semelhante ao print anexado.

---

## 7) Responsividade

### 7.1 Desktop

- Manter composição livre conforme print.
- Cabeçalho centralizado no topo.
- Personagens espalhados em quadrantes diferentes.
- Evitar alinhamento regular em linhas ou colunas.
- Manter variação de escala perceptível.
- Garantir que labels fiquem próximos aos respectivos personagens.
- Não permitir que personagens cubram o título/subtítulo.

### 7.2 Tablet

- Preservar a lógica freeform.
- Recalibrar coordenadas por breakpoint, se necessário.
- Reduzir escalas individualmente mantendo diferença visual entre personagens.
- Evitar que itens se sobreponham aos textos.
- Não converter para cards.
- Não converter para grid.

### 7.3 Mobile

- O `DESIGN.md` exige colapso sem overflow horizontal em telas menores que 768px, mas esta seção continua sendo uma composição livre, não uma lista de cards.
- Adaptar coordenadas para uma composição vertical livre, com personagens ainda espalhados e em alturas diferentes.
- Pode reduzir o palco e a escala dos assets, desde que os 6 personagens e labels continuem visíveis.
- Não esconder personagens sem confirmação.
- Não transformar em carrossel.
- Não transformar em grid/lista regular.
- Garantir que nenhum asset ultrapasse horizontalmente a viewport.

---

## 8) Trilho de scroll

A seção deve ser implementada como:

- `section#personagens`

Requisito de altura:

- Mínimo recomendado: `min-height: 100vh`.
- Ideal: o conteúdo real da seção já deve preencher aproximadamente uma tela inteira, como no print.
- A seção deve ter altura suficiente para servir como alvo do `extendedEndSelector` do parallax da Hero.
- Não encurtar a seção a ponto de o palco dos personagens ficar comprimido ou de o parallax perder espaço de transição.

---

## 9) Checklist de implementação

### Conteúdo

- [ ] A seção usa `id="personagens"`.
- [ ] O overline aparece exatamente como `CONHEÇA O ELENCO`.
- [ ] O título aparece exatamente como `Personagens`.
- [ ] O subtítulo aparece exatamente como `OS HERÓIS E VILÕES DESTA AVENTURA GALÁCTICA`.
- [ ] Existem exatamente 6 personagens com label visível.
- [ ] Os labels são exatamente `Mario`, `Peach`, `Luigi`, `Rosalina`, `Yoshi`, `Bowser Jr.`.
- [ ] Não há label independente para Bowser.

### Assets

- [ ] Mario usa `assets/images/mario-original.webp`.
- [ ] Luigi usa `assets/images/luigi.webp`.
- [ ] Peach usa `assets/images/peach.webp`.
- [ ] Yoshi usa `assets/images/yoshi-perso.webp`.
- [ ] Rosalina usa `assets/images/rosalina.webp`.
- [ ] Bowser Jr usa `assets/images/bowser-jr.webp`.
- [ ] Todos os personagens usam `<img>`.
- [ ] Nenhum personagem usa `<video>`.
- [ ] Nenhum vídeo da Hero é reutilizado nesta seção.
- [ ] Todos os `<img>` têm `alt` descritivo com o nome do personagem.
- [ ] Todos os `<img>` têm `loading="lazy"`.

### Layout

- [ ] A composição dos personagens é freeform.
- [ ] O palco não usa `display: grid`.
- [ ] O palco não parece uma lista ou mosaico regular.
- [ ] Cada personagem tem coordenadas independentes.
- [ ] Há variação clara de escala entre personagens.
- [ ] Há variação clara de altura/top entre personagens.
- [ ] O Luigi aparece invertido/de cabeça para baixo como no print.
- [ ] Mario fica no quadrante superior esquerdo.
- [ ] Luigi fica no quadrante superior direito.
- [ ] Peach fica na região central-esquerda.
- [ ] Rosalina fica na região direita/intermediária.
- [ ] Yoshi fica no quadrante inferior esquerdo.
- [ ] Bowser Jr. fica na região inferior central-direita.

### Visual

- [ ] Fundo escuro/cósmico usa tokens oficiais.
- [ ] Overline usa `--accent-star` ou equivalente oficial.
- [ ] Título e labels usam `--text-primary`.
- [ ] Subtítulo usa `--text-muted` ou opacidade equivalente com token.
- [ ] Não há cores novas fora do `:root`.
- [ ] Não há glows, partículas ou ornamentos extras adicionados.
- [ ] A densidade visual continua equilibrada, sem poluição.

### Acessibilidade e robustez

- [ ] Se a seção for puramente visual, os labels continuam visíveis como texto real.
- [ ] As imagens têm `alt` descritivo.
- [ ] Não há overflow horizontal em mobile.
- [ ] O layout respeita `prefers-reduced-motion` caso exista reveal/animação global.
- [ ] A seção preserva leitura do cabeçalho antes da composição visual.

---

## 10) Critérios de aceitação visuais

A seção será considerada correta quando, em viewport desktop semelhante ao print:

- O topo apresentar o bloco textual centralizado com overline, título e subtítulo na mesma ordem do print.
- O fundo parecer um espaço cósmico escuro, com centro levemente mais roxo e bordas mais profundas.
- Os 6 personagens aparecerem espalhados, sem cards e sem grid.
- Mario estiver no alto à esquerda.
- Luigi estiver no alto à direita, de cabeça para baixo.
- Peach estiver abaixo de Mario, na região central-esquerda.
- Rosalina estiver à direita, abaixo de Luigi.
- Yoshi estiver na parte inferior esquerda com Bowser integrado ao mesmo render.
- Bowser Jr. estiver na parte inferior central-direita.
- Os labels estiverem pequenos, brancos/creme e próximos dos personagens.
- A seção tiver sensação de pôster espacial/freeform, não de catálogo de cards.

### Anti-regressão de layout

- [ ] não está em grid/cards
- [ ] personagens distribuídos em quadrantes diferentes da seção
- [ ] há variação de escala (pelo menos 3 tamanhos perceptivelmente distintos)
- [ ] há variação vertical (diferença clara de altura entre topo/meio/base)
- [ ] composição geral bate com o print (mesma sensação de espalhamento)
