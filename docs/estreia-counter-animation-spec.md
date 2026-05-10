# estreia-counter-animation-spec.md

## Objetivo

Especificar a animação e o comportamento do contador regressivo da seção de estreia.

O contador deve exibir o tempo restante até a data de estreia do filme, atualizando em tempo real a cada segundo, com animação individual por unidade alterada.

A animação esperada é no estilo **flip clock**, semelhante a relógios mecânicos de aeroporto, onde uma placa numérica dobra ao meio e revela o novo valor.

---

## Escopo

Esta especificação cobre apenas:

- comportamento do contador regressivo;
- contrato HTML necessário para o JS;
- unidades exibidas;
- regras de cálculo;
- estado inicial;
- estado final;
- animação de troca numérica;
- responsividade do contador.

Esta especificação **não cobre**:

- implementação completa da seção visual de estreia;
- background espacial;
- estrelas decorativas;
- textos institucionais fora do contador;
- layout completo da página.

---

## Data-alvo

O contador deve ser regressivo até:

```text
25 de dezembro de 2026
```

No HTML, a data deve ser declarada com o atributo:

```html
 data-target-date="[DATA_DA_ESTREIA]"
```

Para esta implementação, o valor real de `[DATA_DA_ESTREIA]` deve representar:

```text
2026-12-25T00:00:00
```

Recomendação:

```html
data-target-date="2026-12-25T00:00:00"
```

A implementação JS deve ler a data diretamente do atributo `data-target-date`, sem hardcode interno da data no JavaScript.

---

## Estrutura visual do contador

O contador deve manter a ordem visual observada no print:

```text
DIAS : HORAS : MIN : SEG
```

Unidades obrigatórias:

| Unidade | Label visual | Atributo JS sugerido |
|---|---|---|
| Dias | `DIAS` | `data-countdown="days"` |
| Horas | `HORAS` | `data-countdown="hours"` |
| Minutos | `MIN` | `data-countdown="minutes"` |
| Segundos | `SEG` | `data-countdown="seconds"` |

Cada unidade deve possuir um elemento numérico independente, para permitir animar apenas a unidade cujo valor mudou.

---

## Contrato HTML

O container principal do contador deve possuir o atributo:

```html
data-target-date="[DATA_DA_ESTREIA]"
```

Cada valor numérico deve possuir `data-countdown` com uma das seguintes chaves:

```html
data-countdown="days"
data-countdown="hours"
data-countdown="minutes"
data-countdown="seconds"
```

Estrutura conceitual esperada:

```html
<div class="countdown" data-target-date="[DATA_DA_ESTREIA]">
  <div class="countdown__unit">
    <span class="countdown__value" data-countdown="days"></span>
    <span class="countdown__label">DIAS</span>
  </div>

  <span class="countdown__separator">:</span>

  <div class="countdown__unit">
    <span class="countdown__value" data-countdown="hours"></span>
    <span class="countdown__label">HORAS</span>
  </div>

  <span class="countdown__separator">:</span>

  <div class="countdown__unit">
    <span class="countdown__value" data-countdown="minutes"></span>
    <span class="countdown__label">MIN</span>
  </div>

  <span class="countdown__separator">:</span>

  <div class="countdown__unit">
    <span class="countdown__value" data-countdown="seconds"></span>
    <span class="countdown__label">SEG</span>
  </div>
</div>
```

Observação: este bloco é apenas referência estrutural. A implementação final pode adaptar classes, desde que preserve os atributos de contrato.

---

## Estado inicial

O contador **não deve exibir `00 : 00 : 00 : 00` antes do primeiro cálculo real**.

Comportamento obrigatório:

1. O HTML não deve trazer valores iniciais fixos `00` nos elementos numéricos.
2. Os elementos com `data-countdown` podem nascer vazios.
3. O contador deve permanecer invisível, oculto ou em estado visual neutro até o JS calcular o primeiro valor válido.
4. Após o primeiro cálculo, o JS deve preencher todas as unidades.
5. Só depois disso o contador deve entrar em estado pronto.

Estado sugerido:

```text
.countdown:not(.is-ready) → contador oculto ou sem opacidade
.countdown.is-ready       → contador visível
```

Critério de aceitação:

- O usuário nunca deve ver um flash inicial de `00 : 00 : 00 : 00` antes do valor real ser calculado.

---

## Cálculo regressivo

A cada segundo, o JS deve:

1. ler a data-alvo em `data-target-date`;
2. calcular a diferença entre a data-alvo e o horário atual;
3. converter a diferença em dias, horas, minutos e segundos;
4. impedir valores negativos;
5. comparar os novos valores com os valores anteriores;
6. animar somente as unidades alteradas;
7. atualizar o conteúdo visual.

Formato esperado dos valores:

| Unidade | Formatação |
|---|---|
| Dias | mínimo de 2 dígitos; pode ter 3 ou mais se necessário |
| Horas | sempre 2 dígitos, `00` a `23` |
| Minutos | sempre 2 dígitos, `00` a `59` |
| Segundos | sempre 2 dígitos, `00` a `59` |

Exemplos:

```text
244 : 10 : 09 : 09
010 : 03 : 05 : 48
000 : 00 : 00 : 00
```

---

## Estado final

Quando a data-alvo chegar ou já tiver passado, o contador deve travar em:

```text
00 : 00 : 00 : 00
```

Comportamento obrigatório:

- não exibir valores negativos;
- não continuar decrementando;
- parar o intervalo de atualização;
- manter o contador visível no estado final.

Critério de aceitação:

```text
Se Date.now() >= targetDate, exibir 00 : 00 : 00 : 00 e interromper atualizações.
```

---

## Regras da animação flip

A troca numérica deve usar animação estilo **flip clock**.

Descrição visual:

- cada número funciona como uma placa dividida horizontalmente ao meio;
- ao trocar o valor, a placa parece dobrar;
- o valor antigo sai através da dobra;
- o novo valor é revelado ao final do giro;
- a sensação deve lembrar um painel mecânico de aeroporto ou relógio flip antigo.

Direção recomendada:

```text
Flip vertical com eixo horizontal central.
```

Ou seja:

- a metade superior/inferior do número participa da dobra;
- o movimento ocorre no eixo X de rotação visual, como uma aba virando;
- a troca precisa parecer física, não apenas fade.

---

## Quando animar

A animação deve ser aplicada **apenas na unidade que mudou**.

Regras:

| Situação | Unidade animada |
|---|---|
| Apenas segundos mudam | `SEG` |
| Segundos viram de `00` para `59` | `SEG` e `MIN`, se o minuto também mudou |
| Minutos mudam de `00` para `59` | `SEG`, `MIN` e `HORAS`, se a hora também mudou |
| Horas mudam de `00` para `23` | `SEG`, `MIN`, `HORAS` e `DIAS`, se o dia também mudou |

Exemplo:

```text
244 : 10 : 09 : 09
244 : 10 : 09 : 08
```

Somente `SEG` anima.

Exemplo:

```text
244 : 10 : 09 : 00
244 : 10 : 08 : 59
```

`MIN` e `SEG` animam.

---

## Duração e timing da animação

Valores guia:

```text
Duração total do flip: 450ms a 650ms
Timing function: ease-in-out ou cubic-bezier mecânico
```

Recomendação:

```text
--countdown-flip-duration: 520ms;
```

A animação deve terminar antes da próxima atualização de segundo.

Critério de aceitação:

- a animação não pode acumular atrasos;
- o valor interno do contador deve continuar preciso mesmo se a animação estiver em andamento;
- em dispositivos lentos, o JS deve priorizar precisão do tempo sobre fidelidade da animação.

---

## Camadas internas sugeridas para o flip

Para obter o efeito flip, cada unidade numérica pode ser dividida em camadas internas:

```text
valor atual
metade superior
metade inferior
valor antigo
valor novo
camada animada superior
camada animada inferior
```

Estrutura conceitual possível:

```html
<span class="flip" data-countdown="seconds">
  <span class="flip__top"></span>
  <span class="flip__bottom"></span>
  <span class="flip__card flip__card--old"></span>
  <span class="flip__card flip__card--new"></span>
</span>
```

A estrutura exata pode variar, mas precisa permitir:

- exibir valor antigo durante o início do flip;
- exibir valor novo durante a revelação;
- ocultar overflow das metades;
- aplicar perspectiva 3D;
- rotacionar a placa no eixo horizontal.

---

## CSS esperado para o efeito

Características visuais esperadas:

- `perspective` no container da unidade;
- `transform-style: preserve-3d` nas placas animadas;
- `backface-visibility: hidden` quando necessário;
- `overflow: hidden` nas metades do número;
- sombra sutil durante a dobra;
- divisão horizontal discreta no meio do número;
- bordas internas compatíveis com o card escuro do print.

A animação não deve usar apenas:

- fade simples;
- troca instantânea;
- slide vertical puro;
- escala/bounce.

Esses efeitos não atendem ao contrato de flip clock.

---

## Precisão do relógio

O contador deve ser baseado no horário real, não apenas em decremento manual de estado.

Requisito:

```text
A cada tick, recalcular a diferença com base em Date.now().
```

Motivo:

- evita drift acumulado;
- mantém precisão se a aba ficar em segundo plano;
- corrige atrasos causados pelo navegador;
- garante que o estado final seja alcançado corretamente.

---

## JavaScript — contrato de implementação

A função de inicialização sugerida é:

```text
initCountdown()
```

Responsabilidades da função:

1. localizar o container com `data-target-date`;
2. validar a data-alvo;
3. localizar os elementos `[data-countdown]`;
4. executar o primeiro cálculo imediatamente;
5. preencher os valores iniciais reais;
6. aplicar `.is-ready` no container;
7. iniciar atualização a cada segundo;
8. comparar valores anteriores e novos;
9. disparar flip somente nos valores alterados;
10. parar em `00 : 00 : 00 : 00` quando a data chegar.

---

## Validação e fallback

Se `data-target-date` estiver ausente, inválido ou ilegível:

- não iniciar o intervalo;
- não exibir valores incorretos;
- registrar erro controlado no console;
- manter o contador oculto ou em estado fallback seguro.

Critério:

```text
Contador quebrado não deve mostrar data errada nem valores negativos.
```

---

## Responsividade

No mobile, o contador deve manter as quatro colunas lado a lado.

Não permitido:

- empilhar unidades verticalmente;
- transformar em duas linhas;
- ocultar unidades;
- remover separadores.

Permitido:

- reduzir tamanho dos números;
- reduzir espaçamento entre colunas;
- reduzir padding do card;
- reduzir tracking dos labels;
- ajustar largura do card para caber na tela.

Contrato mobile:

```text
DIAS : HORAS : MIN : SEG sempre em linha única.
```

Critério de aceitação:

- em telas pequenas, todas as quatro unidades continuam visíveis na mesma linha;
- os labels continuam legíveis;
- o flip continua funcionando sem quebrar layout.

---

## Acessibilidade

Recomendações:

- o contador pode usar `aria-live="polite"` com cuidado, para não gerar excesso de anúncios a cada segundo;
- preferir anunciar a região geral do contador, não cada flip individual;
- elementos puramente decorativos da animação devem ser `aria-hidden="true"`;
- o valor textual real deve permanecer disponível para tecnologias assistivas.

Sugestão:

```html
<div class="countdown" aria-label="Contagem regressiva para a estreia" data-target-date="[DATA_DA_ESTREIA]">
```

Para evitar leitura repetitiva, considerar uma string acessível atualizada com menor frequência ou apenas com o valor consolidado.

---

## Performance

Requisitos:

- usar apenas um intervalo para o contador;
- evitar múltiplos `setInterval` por unidade;
- não recalcular layout desnecessariamente;
- não animar unidades que não mudaram;
- limpar intervalo quando o contador terminar;
- respeitar `prefers-reduced-motion`.

Para `prefers-reduced-motion: reduce`:

- manter atualização numérica;
- remover ou simplificar a animação flip;
- evitar rotação 3D intensa.

---

## Tokens e estilo visual

A implementação deve respeitar os tokens já definidos no `:root` e no `DESIGN.md` do projeto.

Não introduzir cores soltas fora dos tokens existentes.

Mapeamento visual esperado:

- números: cor clara/branca do sistema;
- labels: cor clara secundária ou cinza/azulada do sistema;
- card: fundo escuro translúcido conforme tokens do projeto;
- borda: roxo/azul sutil conforme tokens do projeto;
- glow/sombra: usar tokens existentes de destaque frio, se disponíveis.

Caso o token exato não exista, documentar como pendência em vez de criar cor nova.

---

## Checklist de implementação

- [ ] Container do contador possui `data-target-date="[DATA_DA_ESTREIA]"`.
- [ ] Data real configurada como `2026-12-25T00:00:00`.
- [ ] Existem quatro unidades: `days`, `hours`, `minutes`, `seconds`.
- [ ] Labels visíveis são `DIAS`, `HORAS`, `MIN`, `SEG`.
- [ ] O HTML não exibe `00` antes do primeiro cálculo.
- [ ] JS calcula o primeiro valor imediatamente.
- [ ] Container só fica pronto/visível após cálculo inicial.
- [ ] Contador atualiza a cada segundo.
- [ ] Diferença de tempo é recalculada usando `Date.now()`.
- [ ] Apenas unidades alteradas recebem animação.
- [ ] Animação é estilo flip clock, não fade nem slide simples.
- [ ] Contador trava em `00 : 00 : 00 : 00` ao chegar na data.
- [ ] Intervalo é limpo ao terminar.
- [ ] Layout mobile mantém quatro colunas em linha única.
- [ ] `prefers-reduced-motion` é respeitado.
- [ ] Não são usadas cores fora dos tokens do projeto.

---

## Critérios de aceitação visual

A implementação será considerada correta se:

1. o contador aparecer já com o valor real, sem flash inicial de `00`;
2. os segundos forem atualizados a cada segundo;
3. minutos, horas e dias forem atualizados conforme a virada real do relógio;
4. apenas a unidade alterada animar;
5. a animação parecer uma placa flip dobrando ao meio;
6. a contagem for regressiva até 25 de dezembro de 2026;
7. ao chegar na data, o contador parar em `00 : 00 : 00 : 00`;
8. em mobile, as quatro unidades continuarem lado a lado;
9. o visual continuar coerente com o print e com o `DESIGN.md`.

---

## Critérios de rejeição

A implementação deve ser rejeitada se:

- exibir `00 : 00 : 00 : 00` antes do JS calcular o valor real;
- animar todas as unidades a cada segundo;
- usar slide, fade ou bounce no lugar de flip clock;
- permitir valores negativos após a data-alvo;
- empilhar o contador no mobile;
- hardcodar a data apenas dentro do JS;
- criar cores, fontes ou estilos fora do contrato visual do projeto;
- perder precisão por depender apenas de decremento manual.
