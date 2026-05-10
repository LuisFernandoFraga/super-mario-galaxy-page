# Especificação — Seção Estreia / Contador

## 1) Objetivo

Documentar a seção `#estreia` com base exclusiva no print da seção Estréia / Contador e no mapeamento visual já levantado.

A seção deve apresentar uma área cinematográfica espacial com chamada de estreia, contador regressivo central, data de lançamento e rodapé legal. O contador deve ser funcional via contrato JS, mas esta especificação não contém implementação de código.

A seção deve respeitar o sistema visual existente do projeto, usando apenas tokens definidos em `DESIGN.md`, `tokens.css` e estilos-base já existentes.

## 2) Inventário visual

### 2.1 Estrutura geral visível

- Faixa superior azul/roxa escura parcialmente visível no topo do print.
- Indicadores pequenos de navegação/carrossel centralizados dentro da faixa superior.
- Seção principal com fundo espacial escuro.
- Nebulosas coloridas nas bordas:
  - rosa/magenta no canto superior esquerdo;
  - roxa/azul no canto inferior esquerdo;
  - roxa no canto superior direito;
  - galáxia espiral no canto inferior direito.
- Estrelas decorativas amarelas com rosto distribuídas pelas laterais.
- Brilhos/estrelas brancas espalhadas no fundo.
- Bloco textual central:
  - título principal em duas linhas;
  - subtítulo pequeno;
  - chamada pequena acima do contador.
- Container central do contador.
- Data abaixo do contador.
- Faixa inferior escura com título legal e aviso legal.

### 2.2 Texto literal visível

Título principal:

- `Cada estrela guarda uma história. A sua começa agora.`

Subtítulo:

- `SUPER MARIO GALAXY: O FILME`

Chamada do contador:

- `ESTREIA NOS CINEMAS EM`

Data abaixo do contador:

- `Dia 26 de Dezembro, 2026`

Texto legal inferior:

- `Super Mario Galaxy: O Filme`
- `Projeto conceitual sem fins educacionais. Nintendo, Mario e personagens relacionados são marcas registradas da Nintendo Co., Ltd.`

### 2.3 Contador visível no print

Valores exibidos no print:

- `244` — `DIAS`
- `10` — `HORAS`
- `09` — `MIN`
- `09` — `SEG`

Contrato de implementação:

- Os valores iniciais no HTML devem ser `00`.
- O JS deve preencher os valores reais usando o atributo `data-target-date="[DATA_DA_ESTREIA]"`.
- Cada unidade deve ter um `span` próprio com `data-countdown`.

Unidades obrigatórias:

- `days` com label visual `DIAS`
- `hours` com label visual `HORAS`
- `minutes` com label visual `MIN`
- `seconds` com label visual `SEG`

Divisores visíveis:

- Separadores `:` entre dias/horas, horas/minutos e minutos/segundos.
- Os divisores aparecem pequenos, verticais, azulados/cianos e centralizados na altura dos números.

## 3) HTML — estrutura semântica esperada

### 3.1 Localização

A seção deve existir como seção própria dentro de `main`, após as seções anteriores do fluxo da landing page.

Identificador obrigatório:

- `id="estreia"`

Classe-base esperada:

- usar a classe global de seção existente quando aplicável;
- adicionar classe específica para permitir composição visual da seção de contador.

### 3.2 Árvore estrutural descritiva

A estrutura deve conter, nesta ordem hierárquica:

1. Seção `#estreia`.
2. Camada de fundo espacial da seção.
3. Camadas decorativas de nebulosas/galáxia/estrelas, quando os assets existirem.
4. Container interno centralizado.
5. Bloco de cabeçalho da estreia.
6. Título principal.
7. Subtítulo `SUPER MARIO GALAXY: O FILME`.
8. Chamada `ESTREIA NOS CINEMAS EM`.
9. Contador com `data-target-date="[DATA_DA_ESTREIA]"`.
10. Quatro grupos de tempo, cada um com:
    - valor numérico inicial `00`;
    - `span` com `data-countdown` correspondente;
    - label textual da unidade.
11. Separadores `:` entre os grupos.
12. Data textual abaixo do contador.
13. Rodapé legal interno da seção.

### 3.3 Contrato de atributos do contador

O elemento raiz do contador deve possuir:

- `data-target-date="[DATA_DA_ESTREIA]"`

Cada valor numérico deve ser um `span` com um destes atributos:

- `data-countdown="days"`
- `data-countdown="hours"`
- `data-countdown="minutes"`
- `data-countdown="seconds"`

Cada `span` deve iniciar com texto `00` no HTML base.

Labels visuais obrigatórios:

- `DIAS`
- `HORAS`
- `MIN`
- `SEG`

## 4) Camadas

### 4.1 Ordem de empilhamento

A seção deve usar empilhamento controlado para manter legibilidade:

1. Fundo base escuro.
2. Campo estelar/arte espacial.
3. Nebulosas, galáxia e estrelas decorativas.
4. Scrim/gradiente escuro de legibilidade, se necessário.
5. Conteúdo textual e contador.
6. Faixa inferior escura com copy legal.

### 4.2 Fundo

O fundo deve manter predominância preta/cósmica e alto contraste no centro.

Elementos de fundo visíveis no print:

- nebulosa rosa/magenta no canto superior esquerdo;
- nebulosa roxa/azul no canto inferior esquerdo;
- nebulosa roxa no canto superior direito;
- galáxia espiral no canto inferior direito;
- estrelas e brilhos brancos espalhados.

Caso o fundo seja implementado por imagem única, a composição deve preservar as posições relativas acima.

Caso o fundo seja implementado por camadas separadas, cada camada deve ser puramente decorativa e não deve introduzir elementos além dos mapeados.

### 4.3 Decorações

Estrelas amarelas com rosto visíveis:

- uma no canto superior esquerdo;
- uma no lado direito superior;
- uma no lado direito médio;
- uma no canto inferior esquerdo;
- uma pequena próxima à área inferior direita.

Essas estrelas devem ser tratadas como imagens decorativas.

Acessibilidade:

- elementos puramente decorativos devem usar `aria-hidden="true"` quando renderizados como elementos próprios;
- não devem entrar na ordem de foco.

### 4.4 Conteúdo central

O conteúdo principal deve estar centralizado horizontalmente.

Ordem visual:

1. Título principal.
2. Subtítulo pequeno.
3. Chamada do contador.
4. Container do contador.
5. Data.

### 4.5 Rodapé interno

A faixa inferior escura deve ficar dentro da seção de estreia, abaixo da data, centralizada horizontalmente.

Deve conter apenas:

- `Super Mario Galaxy: O Filme`
- aviso legal mapeado no print.

Não adicionar links, botões, logos, ícones ou CTAs.

## 5) Tokens e diretrizes visuais

### 5.1 Cores

Usar apenas tokens existentes:

- Fundo base: `--bg-deep`.
- Fundo/superfície do contador: `--bg-surface` ou variação translúcida baseada no mesmo papel visual.
- Texto principal: `--text-primary`.
- Texto secundário/metadados: `--text-muted`.
- Destaques amarelos do título e chamada: `--accent-star`.
- Detalhes ciano dos divisores/glows internos: `--cosmic-cyan`.
- Bordas sutis do container: `--border-subtle` ou `--border-strong`.
- Scrim escuro: `--overlay-scrim`, se necessário.

Não usar branco puro `#FFFFFF` como texto padrão.
Não criar cinzas, roxos, amarelos ou cianos fora dos tokens.

### 5.2 Tipografia

Fonte:

- `--font-body` / Outfit.

Título principal:

- peso alto, entre `--font-weight-bold` e `--font-weight-black`;
- cor base `--text-primary`;
- palavras destacadas em `--accent-star`: `estrela` e `agora.`;
- quebra visual em duas linhas conforme print.

Subtítulo e chamada do contador:

- caixa alta;
- tamanho pequeno/overline;
- tracking amplo usando tokens de tracking;
- chamada do contador em `--accent-star`.

Números do contador:

- peso alto;
- grande destaque visual;
- cor `--text-primary`;
- labels menores em `--text-muted`.

Texto legal:

- pequeno;
- centralizado;
- hierarquia inferior;
- cor `--text-primary` para o título legal e `--text-muted` para o aviso.

### 5.3 Espaçamento e layout

Usar tokens de espaçamento existentes.

A seção deve manter:

- respiro vertical amplo;
- conteúdo central alinhado em eixo estável;
- contador com largura menor que a largura total da seção;
- margens laterais responsivas;
- sem overflow horizontal.

A largura do container do contador no desktop deve aproximar a proporção visual do print:

- cerca de metade da largura total do viewport capturado;
- altura baixa em relação ao bloco central;
- cantos arredondados.

### 5.4 Bordas, radius e sombras

Container do contador:

- borda sutil;
- radius moderado, compatível com `--radius-xl` ou `--radius-2xl`;
- superfície escura com brilho interno contido;
- usar sombras/tokens existentes como `--shadow-elevated`, `--shadow-inset-soft` e/ou `--shadow-cyan-inner` quando necessário.

Não aplicar glow externo agressivo.

### 5.5 Movimento

A seção pode usar reveal discreto se o projeto já aplicar animações em cascata.

Regras:

- usar `opacity` e `transform`;
- usar `--ease-out-expo`;
- respeitar `prefers-reduced-motion`;
- não animar layout;
- não introduzir interações visuais não presentes no print.

## 6) Suposições a confirmar

- A faixa azul/roxa no topo pode pertencer à seção anterior, não necessariamente à seção de estreia.
- Os indicadores de navegação/carrossel no topo podem pertencer à seção anterior ou a um componente global.
- O fundo espacial pode ser uma imagem única ou uma composição de múltiplos assets.
- A leitura do aviso legal é provável, mas o texto é muito pequeno no print.
- A data abaixo do contador parece ser `Dia 26 de Dezembro, 2026`; confirmar se `[DATA_DA_ESTREIA]` deve corresponder exatamente a essa data.
- O subtítulo `SUPER MARIO GALAXY: O FILME` é muito pequeno no print, mas está visualmente consistente com essa leitura.
- O ano do contador exibido no print deve ser tratado como visual de referência, não como valor inicial hardcoded.
- As estrelas amarelas parecem ter rosto, mas alguns detalhes internos não são confirmáveis em baixa escala.

## 7) Responsividade

### 7.1 Desktop

- Manter composição central como no print.
- Título em duas linhas.
- Contador em linha única com quatro grupos e três divisores.
- Nebulosas e galáxia permanecem nas bordas sem cobrir o texto.
- Rodapé legal centralizado na faixa inferior escura.

### 7.2 Tablet

- Preservar contador em linha única enquanto houver largura suficiente.
- Reduzir escala dos números e espaçamentos com `clamp(...)`.
- Garantir que os labels continuem legíveis.
- Manter fundo decorativo nas bordas sem competir com o conteúdo central.

### 7.3 Mobile

- Colapso obrigatório sem overflow horizontal.
- O título pode quebrar em mais linhas se necessário, mantendo a copy literal.
- O contador pode reduzir espaçamentos e largura.
- Se a largura não comportar quatro grupos em linha com legibilidade, permitir adaptação para grade compacta de duas colunas, mantendo a ordem:
  1. dias;
  2. horas;
  3. minutos;
  4. segundos.
- Em layout mobile com grade, divisores `:` podem ser ocultados se prejudicarem a leitura, desde que as unidades e valores permaneçam claros.
- Texto legal deve continuar centralizado e não deve extrapolar a largura da tela.

## 8) Contrato JS do contador

### 8.1 Fonte da data

O JS deve ler a data-alvo exclusivamente do atributo:

- `data-target-date="[DATA_DA_ESTREIA]"`

Não hardcodar a data no script se o atributo estiver presente.

### 8.2 Seleção dos campos

O JS deve localizar os campos por:

- `data-countdown="days"`
- `data-countdown="hours"`
- `data-countdown="minutes"`
- `data-countdown="seconds"`

### 8.3 Valores iniciais

No HTML inicial, todos os valores numéricos devem ser:

- `00`

O valor `244 / 10 / 09 / 09` é apenas o estado visível do print e não deve ser usado como estado inicial fixo.

### 8.4 Cálculo esperado

O contador deve calcular diferença entre o momento atual e `[DATA_DA_ESTREIA]`.

Unidades:

- dias totais restantes;
- horas restantes após subtrair dias;
- minutos restantes após subtrair horas;
- segundos restantes após subtrair minutos.

Formatação:

- horas, minutos e segundos devem ter dois dígitos.
- dias podem ter dois ou mais dígitos, conforme necessário.

### 8.5 Estado expirado

Quando a data-alvo for atingida ou ultrapassada:

- todos os valores devem permanecer em `00`;
- não exibir valores negativos;
- não adicionar mensagem, CTA ou elemento extra que não exista no mapeamento.

### 8.6 Robustez

Se `data-target-date` estiver ausente, inválido ou vazio:

- manter valores `00`;
- não quebrar a página;
- registrar erro apenas em ambiente de desenvolvimento, se houver padrão do projeto para isso.

### 8.7 Performance

- Atualização máxima: uma vez por segundo.
- Evitar recriar nós de DOM a cada tick.
- Atualizar apenas o texto dos spans necessários.
- Pausar/limpar intervalo quando aplicável ao ciclo de vida do projeto.

## 9) Checklist de implementação

- [ ] Criar seção com `id="estreia"`.
- [ ] Usar apenas elementos visíveis no mapeamento.
- [ ] Inserir título literal `Cada estrela guarda uma história. A sua começa agora.`.
- [ ] Destacar apenas `estrela` e `agora.` no título.
- [ ] Inserir subtítulo literal `SUPER MARIO GALAXY: O FILME`.
- [ ] Inserir chamada literal `ESTREIA NOS CINEMAS EM`.
- [ ] Criar container do contador centralizado.
- [ ] Aplicar `data-target-date="[DATA_DA_ESTREIA]"` no elemento raiz do contador.
- [ ] Criar quatro spans com `data-countdown` para `days`, `hours`, `minutes`, `seconds`.
- [ ] Definir todos os valores iniciais como `00`.
- [ ] Inserir labels `DIAS`, `HORAS`, `MIN`, `SEG`.
- [ ] Inserir divisores `:` entre os grupos no layout desktop.
- [ ] Inserir data literal `Dia 26 de Dezembro, 2026` abaixo do contador.
- [ ] Inserir rodapé interno com título legal e aviso legal literal.
- [ ] Usar somente tokens do projeto para cores, tipografia, spacing, borda, radius e motion.
- [ ] Garantir contraste alto entre texto e fundo.
- [ ] Garantir que elementos decorativos não entrem na ordem de foco.
- [ ] Garantir responsividade sem overflow horizontal.
- [ ] Garantir comportamento estável quando a data expirar ou for inválida.

## 10) Critérios visuais de aceitação

- A seção deve reproduzir a hierarquia do print: título, subtítulo, chamada, contador, data e rodapé legal.
- O título deve estar centralizado e em duas linhas no desktop.
- As palavras `estrela` e `agora.` devem aparecer com destaque amarelo/Power Star.
- O contador deve estar centralizado em um container escuro arredondado com borda sutil.
- Os números do contador devem ser o elemento de maior destaque depois do título.
- Os labels das unidades devem ser pequenos, em caixa alta e visualmente subordinados aos números.
- A data deve aparecer pequena e centralizada abaixo do contador.
- O rodapé legal deve aparecer pequeno, centralizado e dentro da faixa inferior escura.
- As nebulosas, galáxia e estrelas decorativas devem ficar nas bordas, sem cobrir o conteúdo central.
- Não deve haver botões, CTAs, links, badges, logos extras, cards adicionais ou textos não mapeados.
- Não deve haver cores, fontes ou glows fora do sistema definido.
- Em mobile, a seção deve continuar legível e sem rolagem horizontal.
