# Perguntas prováveis da banca e respostas preparadas

> Preparação para a defesa do TCC *Representação de dados determina o desempenho de algoritmos na
> conciliação contábil automatizada*. Os números citados vêm da monografia
> ([`monografia.md`](../monography/monografia.md)), do documento de discussão
> ([`discussao-limitacoes-contribuicoes.md`](../discussao-limitacoes-contribuicoes.md)) e dos artefatos em
> `data/results/`. Para consulta rápida durante a apresentação, use o
> [material de apoio](material-de-apoio.md). Todas as siglas e todos os conceitos usados aqui estão
> explicados na [Parte II do material de apoio](material-de-apoio.md#parte-ii-conceitos-para-estudar).

## Como usar este documento

Cada pergunta tem três partes:

- **Resposta curta**: o que dizer primeiro, em até 30 segundos. Comece sempre por ela.
- **Se pedirem mais**: argumentos e números para aprofundar, caso a banca insista.
- **Onde está**: tabela, figura ou seção que sustenta a resposta, para apontar se pedirem evidência.

Três princípios valem para todas as respostas:

1. **Assuma a limitação antes de defendê-la.** O trabalho inteiro é sobre achar os próprios erros, e
   reconhecer um limite com um número na mão mostra rigor, não fraqueza.
2. **Responda com número.** "Caiu bastante" é fraco; "caiu de 1,0000 para 0,7630" é forte.
3. **Não estique a conclusão.** Se a pergunta vai além do que os dados mostram, diga isso com clareza e
   aponte qual experimento responderia. Por exemplo: "isso não foi testado; o experimento que
   responderia seria X".

---

## Sumário

- [A. Motivação e problema](#a-motivação-e-problema)
- [B. Dados simulados e desenho da pesquisa](#b-dados-simulados-e-desenho-da-pesquisa)
- [C. Experimento 1 e o vazamento de rótulo](#c-experimento-1-e-o-vazamento-de-rótulo)
- [D. Experimento 2: ablação e o valor-sentinela](#d-experimento-2-ablação-e-o-valor-sentinela)
- [E. Métrica de avaliação e custo dos erros](#e-métrica-de-avaliação-e-custo-dos-erros)
- [F. Experimento 3: o desenho corrigido](#f-experimento-3-o-desenho-corrigido)
- [G. Estatística](#g-estatística)
- [H. Interpretação dos resultados](#h-interpretação-dos-resultados)
- [I. Escolha dos algoritmos e alternativas](#i-escolha-dos-algoritmos-e-alternativas)
- [J. Engenharia de software](#j-engenharia-de-software)
- [K. Domínio contábil e tributário](#k-domínio-contábil-e-tributário)
- [L. Limitações, ética e trabalhos futuros](#l-limitações-ética-e-trabalhos-futuros)
- [M. Perguntas difíceis](#m-perguntas-difíceis)

---

## A. Motivação e problema

### A1. Por que escolheu esse tema?

**Resposta curta.** Porque encontrei o mesmo problema duas vezes em grandes instituições financeiras, e
nas duas a solução era uma regra escrita à mão que falhava quando a realidade saía do padrão. Eu queria
saber se o aprendizado de máquina resolveria isso melhor.

**Se pedirem mais.**
- Caso 1: mensagens Swift com chave em texto livre, conciliadas por um limiar fixo de similaridade.
- Caso 2: arquivos da B3 e da CETIP em vários formatos, com um ETL que dependia de layout fixo.
- Em comum: a lógica de conciliação era uma regra frágil. A pergunta natural é se um modelo aprenderia
  uma regra mais robusta.

**Onde está:** slides 2 a 5; *Considerações Iniciais*.

### A2. O que é conciliação contábil, em uma frase?

**Resposta curta.** É conferir se o que está registrado na contabilidade bate com documentos e registros
externos. Neste trabalho, especificamente, se cada pagamento a fornecedor corresponde a uma nota fiscal
de serviço legítima.

**Se pedirem mais.** Serve para identificar erros, detectar fraudes, garantir registros confiáveis e
viabilizar auditoria (Mahmud e Fitriani, 2025).

### A3. Qual é exatamente a pergunta de pesquisa?

**Resposta curta.** Qual algoritmo (Random Forest, SVM ou Regressão Logística) melhor automatiza a
conciliação entre pagamentos e NFS-e, e em que medida o desempenho observado vem do algoritmo ou da
representação dada aos dados.

**Se pedirem mais.** A segunda metade da pergunta acabou sendo a mais importante. Ela entrou no título
porque o experimento mostrou que a representação pesou mais do que o algoritmo.

### A4. Qual era a hipótese, e ela se confirmou?

**Resposta curta.** A hipótese era que ML com ETL não só automatizaria a conciliação, mas melhoraria sua
qualidade em relação a regras. Ela se confirmou **em parte**.

**Se pedirem mais.**
- **Onde a regra é conhecida**, não se confirmou: os modelos apenas reproduziram a regra, com mais custo
  e menos transparência que uma consulta SQL.
- **Onde a evidência é ambígua** (experimento 3), os modelos automatizaram a triagem: detectaram cerca de
  4 em cada 5 divergências, com precisão em torno de 0,90.
- **O que não foi testado**: no experimento 3 não comparei com uma linha de base por regras. Portanto, a
  superioridade do ML sobre regras **não foi demonstrada**. É o próximo experimento que eu faria
  (agenda, item 16).

**Onde está:** slide 16; *Conclusão*; limitação 36.

### A5. Qual é a contribuição principal do trabalho?

**Resposta curta.** Mostrar, com números, que em conciliação automatizada a forma de representar os dados
e a origem do rótulo pesam mais do que a escolha do algoritmo, e transformar isso em verificações práticas.

**Se pedirem mais.**
1. Medição do vazamento por rotulagem baseada em regra: F1 de 1,0000 → 0,7630 → 0,4976.
2. Demonstração de que a diferença de 11 p.p. entre os algoritmos era artefato da sentinela.
3. A assimetria de custo como propriedade do domínio, ancorada na NBC TA 530, com a métrica derivada
   dela: recall de exceção sob piso de precisão.
4. Artefatos reutilizáveis: gerador sintético de conciliação fiscal brasileira, guarda anti-vazamento e
   checklist de 14 verificações (Apêndice A).

---

## B. Dados simulados e desenho da pesquisa

### B1. Por que usou dados simulados e não dados reais?

**Resposta curta.** Não existe base contábil pública com rótulos auditados, e dados das instituições
onde trabalhei são sigilosos. A simulação é aceita pelo manual do curso para trabalhos de implementação,
desde que os critérios de geração sejam descritos em detalhe, e foi o que fiz.

**Se pedirem mais.**
- Dados bancários estão sujeitos a sigilo (LC 105/2001) e à LGPD.
- A simulação tem uma vantagem metodológica: o gerador **conhece a verdade**. Foi isso que permitiu o
  experimento 3, com rótulo independente dos atributos, o que com dados reais exigiria rotulagem por
  especialista.
- A limitação é real e está classificada como **Alta** (Tabela 24): a distribuição conjunta reflete as
  minhas decisões no gerador, não a realidade.

### B2. Os resultados não são apenas consequência das escolhas do seu gerador?

**Resposta curta.** Em parte, sim, e eu digo isso no texto. Os números absolutos dependem do gerador. O
que transfere para a prática são os **mecanismos**: vazamento por rótulo de regra, sentinela quebrando a
padronização, métrica simétrica silenciando exceções.

**Se pedirem mais.**
- A dificuldade do experimento 3 é um parâmetro (`hard_negative_rate = 0,30`). Outro valor moveria as
  três médias e poderia mudar a ordem (limitação **Alta**).
- Por isso não afirmo que "a Random Forest é melhor para conciliação" em geral, mas sim que ela foi
  melhor **neste desenho**, por margem estreita.
- Os mecanismos não dependem do gerador: qualquer organização que rotule com a própria regra e entregue
  ao modelo as grandezas da regra terá o mesmo vazamento.

### B3. Como os dados foram gerados?

**Resposta curta.** Duas fontes independentes em formato: uma planilha Excel com 7.500 pagamentos e as
NFS-e correspondentes em XML no padrão ABRASF, com CNPJs com dígito verificador calculado, códigos de
município do IBGE, item da lista de serviços e ISS calculado.

**Se pedirem mais.**
- Experimento 1: 70% conciliados e 30% com divergência: sem correspondência (CNPJ inexistente ou nota
  sem pagamento), data deslocada de 6 a 30 dias ou valor alterado de 3% a 20%.
- Experimento 3: pagamento derivado da nota por retenções legais e prazo característico por fornecedor;
  1.500 fornecedores com 5 notas cada.

**Onde está:** Tabela 1; seção *Geração dos dados simulados*.

### B4. Por que 7.500 registros e 70% de conciliação?

**Resposta curta.** São parâmetros do projeto de pesquisa, escolhidos para ter volume suficiente para
validação cruzada estratificada e uma taxa de exceção plausível. Ambos estão em `config.yaml` e podem
ser alterados.

**Se pedirem mais.** Não fiz curva de aprendizado. Essa limitação está registrada (gravidade **Baixa**):
não sei o volume mínimo necessário. A taxa de 30% não tem base empírica, e numa base real ela seria
medida, não escolhida.

### B5. Por que três experimentos? Não seria mais limpo apresentar só o último?

**Resposta curta.** Porque o percurso é o achado. O experimento 1 reproduz exatamente o erro que uma
organização cometeria ao treinar com rótulos das próprias regras. Escondê-lo apagaria a principal
contribuição do trabalho.

**Se pedirem mais.** Cada experimento foi motivado pelo anterior: o 1 deu um resultado suspeito, o 2
mediu a causa e o 3 corrigiu o desenho para responder à pergunta. O README do repositório deixa claro
que só o experimento 3 responde à pergunta de pesquisa.

### B6. Qual é a natureza da pesquisa?

**Resposta curta.** Aplicada, com abordagem quantitativa, sob o delineamento de implementação de
algoritmos de aprendizado de máquina, em três etapas encadeadas.

### B7. O cenário *fuzzy* testou tolerância a pequenas divergências?

**Resposta curta.** Não, e reconheço isso no texto. As divergências geradas (6 a 30 dias, 3% a 20%)
ficam todas fora das tolerâncias do cenário (5 dias, 2%). A janela de tolerância ficou vazia.

**Se pedirem mais.**
- Verificação empírica: os 5.250 registros "plenamente conciliados" no *fuzzy* têm diferença de data e
  de valor exatamente zero.
- O que o *fuzzy* de fato testou foi o aumento de granularidade do rótulo (2 para 3 classes), que
  prejudicou SVM e RL (F1 0,8892 → 0,8672 no SVM) e não afetou a RF.
- Correção prevista: calibrar o gerador para incluir divergências de 0 a 5 dias e de 0% a 2% (agenda,
  item 3).

---

## C. Experimento 1 e o vazamento de rótulo

### C1. Por que a Random Forest acertou 100%?

**Resposta curta.** Porque o rótulo era uma função determinística de duas variáveis que o modelo também
recebia como entrada. Isso é vazamento de rótulo: o modelo não aprendia a conciliar, apenas redescobria a
regra que gerou o rótulo.

**Se pedirem mais.**
- Regra: conciliado ⟺ Δ dias ≤ tolerância **e** Δ valor ≤ tolerância.
- Atributos entregues: os mesmos Δ dias e Δ valor (mais outros cinco).
- Δ valor e Δ dias concentraram cerca de 0,44 + 0,43 ≈ **87%** da importância por impureza.
- Uma conjunção de dois limiares alinhados aos eixos é exatamente o que uma árvore aprende com
  perfeição.
- O sintoma clássico, descrito por Kaufman et al. (2012), é desempenho implausivelmente alto **e
  estável**: CV 1,0000 ± 0,0000.

**Onde está:** Figura 1; Tabela 8; seção *Circularidade entre a regra de rotulagem e os atributos*.

### C2. Como você percebeu que havia um problema?

**Resposta curta.** Acurácia de 100% com desvio-padrão zero na validação cruzada não acontece em
problema real. Tratei como alarme e fui auditar o código de rotulagem e de atributos.

**Se pedirem mais.** Esse é o item 2 do checklist: acurácia acima de 0,98 em conciliação é hipótese de
vazamento até prova em contrário.

### C3. Por que não corrigiu o vazamento e refez o experimento 1, em vez de mantê-lo?

**Resposta curta.** Porque esse é exatamente o cenário da prática: organizações quase sempre têm apenas
rótulos produzidos pelas próprias regras. Manter o experimento e **medir** o vazamento é mais útil do que
escondê-lo. A correção foi feita no experimento 3, por construção.

### C4. As variáveis de ISS também vazavam?

**Resposta curta.** Sim, de forma indireta. O valor e a alíquota do ISS são zero exatamente quando não
existe nota, então funcionavam como indicador de "nota existe ou não".

**Se pedirem mais.** Removidas também essas variáveis, o F1 da RF caiu para 0,4976 e o SVM degenerou no
classificador trivial (acurácia 0,6981, exatamente a proporção de conciliados).

### C5. E as outras variáveis, `cnpj_match` e `descricao_similarity`?

**Resposta curta.** Eram inertes. `cnpj_match` vale 1 em 100% da base (importância zero), e a
similaridade de descrição era ruído, porque as duas descrições vinham de chamadas independentes ao Faker
(importância ≈ 0,002).

**Se pedirem mais.** Na prática, o modelo tinha duas variáveis reais, ambas derivadas do alvo. Isso foi
corrigido no experimento 3: a descrição do pagamento passou a ser derivada da discriminação da nota, com
abreviação, transposição de caracteres e perda de acentos, e virou a terceira variável mais informativa.

---

## D. Experimento 2: ablação e o valor-sentinela

### D1. O que é um experimento de ablação?

**Resposta curta.** É manter tudo constante (dados, divisão treino/teste, semente, hiperparâmetros,
protocolo de validação) e variar só uma coisa, aqui a representação dos atributos, para medir o efeito
dessa coisa isoladamente.

**Onde está:** Tabela 5 (quatro configurações: `full`, `sentinel_fixed`, `no_leak`, `no_leak_strict`).

### D2. O que a ablação mostrou?

**Resposta curta.** Duas coisas. Sem as variáveis da regra, o desempenho caiu e a ordem dos algoritmos se
inverteu. E a vantagem de 11 p.p. da Random Forest desapareceu com uma única mudança de pré-processamento.

**Se pedirem mais (F1-macro, cenário exact).**

| Configuração | RF | SVM | RL |
| --- | ---: | ---: | ---: |
| full | 1,0000 | 0,8892 | 0,8892 |
| sentinel_fixed | 1,0000 | 1,0000 | 1,0000 |
| no_leak | 0,7630 | **0,7837** | 0,6815 |
| no_leak_strict | 0,4976 | 0,4111 | 0,4608 |

**Onde está:** Tabela 11; Figura 6.

### D3. Explique o problema do valor-sentinela.

**Resposta curta.** Pagamentos sem nota recebiam Δ dias = 9.999. Na padronização por escore z, esse
valor inflou a média para 1.490 e o desvio para 3.558, e toda a faixa útil de 0 a 30 dias coube em
0,0084 desvio-padrão. Para SVM e RL, pagar no dia certo ou 30 dias depois ficou indistinguível.

**Se pedirem mais.**
- 0 dia → −0,4188; 30 dias → −0,4103; 9.999 → +2,3913.
- A RF não sofre porque é invariante a transformações monotônicas: só a ordem importa para os cortes.
- Prova exata: dos 128 falsos positivos de SVM e RL, **todos os 128** eram divergências de data. Os
  modelos acertaram 208/208 ausências de nota e 115/115 divergências de valor, e deixaram passar 128 de
  131 divergências de data.
- SVM e RL produziram matrizes de confusão **idênticas**, sinal de que colapsaram para a mesma decisão
  univariada.

**Onde está:** Tabela 10; slide 11.

### D4. Como corrigiu a sentinela?

**Resposta curta.** Troquei a sentinela por um indicador explícito de "tem nota" e imputei as diferenças
pela mediana dos registros pareados. Com isso, os três algoritmos chegaram a 1,0000, com matriz de
confusão perfeita e idêntica.

**Se pedirem mais.** Sem a sentinela, os conciliados ficam exatamente na origem do plano (Δ dias, Δ
valor), e a classe fica linearmente separável. O que travava a RL não era ser linear: era o esmagamento
de escala.

### D5. Sem o vazamento, o que os modelos ainda detectavam?

**Resposta curta.** Apenas a ausência de nota fiscal, o que um `JOIN` em SQL já faz. Eram praticamente
cegos às divergências de data e valor.

**Se pedirem mais.** Na configuração `no_leak` (exact), as três detectaram 208/208 pagamentos sem nota,
mas só 1/246 (RF), 22/246 (SVM) e 65/246 (RL) das divergências. Conclusão: descontado o vazamento, a base
do experimento 1 não tinha sinal aprendível.

**Onde está:** Tabela 12.

---

## E. Métrica de avaliação e custo dos erros

### E1. Por que não usar acurácia ou F1-macro?

**Resposta curta.** Porque elas tratam os dois tipos de erro como iguais, e em conciliação eles não são.
Deixar passar uma divergência compromete o controle interno; mandar um pagamento correto para revisão só
gera trabalho.

**Se pedirem mais.**
- **Falso positivo** (divergência aprovada): a exceção é silenciada e ninguém mais olha para ela.
  Afeta a **eficácia**.
- **Falso negativo** (correto enviado à revisão): custo operacional, controle íntegro. Afeta a
  **eficiência**.
- A NBC TA 530 (Resolução CFC nº 1.222/2009) faz essa mesma hierarquia no risco de amostragem em
  auditoria.
- Teoria de base: aprendizado sensível a custo (Elkan, 2001).

### E2. Então qual é a métrica certa?

**Resposta curta.** Recall da classe de exceção, sujeito a uma precisão mínima nessa mesma classe
(0,90), sempre reportado junto com a taxa de encaminhamento à revisão manual, que é o custo do ganho.

### E3. Por que o piso de precisão é 0,90?

**Resposta curta.** É um parâmetro de política, configurável. Significa que, de cada 10 itens enviados à
revisão, no máximo 1 é alarme falso, um nível que mantém a fila de revisão útil. Numa organização real,
esse valor seria definido com a área de controles internos.

**Se pedirem mais.** Não fiz varredura de pisos diferentes. Com outro piso, o ponto de operação e o
recall mudariam, mas a PR-AUC, que não depende de limiar, mostra a mesma ordem.

### E4. Por que a ROC-AUC era alta e o F1 baixo no experimento 1?

**Resposta curta.** Com classes desbalanceadas, a curva ROC dá uma impressão otimista. O SVM teve
ROC-AUC 0,9824 com F1-macro 0,8892. Por isso o experimento 3 usa a curva precisão-recall (Saito e
Rehmsmeier, 2015).

### E5. Por que o erro dos modelos ia sempre na direção ruim?

**Resposta curta.** Por causa da combinação de classes desbalanceadas (≈70% conciliados) com uma métrica
de seleção simétrica. O modelo tende à classe majoritária, que é "conciliado", ou seja, aprovar.

**Se pedirem mais.** Na ablação sem vazamento, a RF cometeu 245 falsos positivos e nenhum falso negativo.
No *fuzzy*, 107 dos 226 parcialmente conciliados (47,3%) foram classificados como plenamente
conciliados.

---

## F. Experimento 3: o desenho corrigido

### F1. O que mudou no experimento 3?

**Resposta curta.** Três coisas. O rótulo vem do gerador, que sabe qual pagamento quita qual nota. Os
pares verdadeiros deixaram de ser cópias e passaram a ter retenções tributárias e prazo de pagamento. E a
seleção passou a ser por recall de exceção sob precisão mínima de 0,90.

**Se pedirem mais.**
- 14 atributos (Tabela 7), nenhum participa da definição do rótulo.
- Guarda anti-vazamento antes de cada treino.
- 10 sementes, Friedman e Wilcoxon com Holm.
- Partição 60/20/20 (treino/validação/teste), estratificada.
- Não há mais pagamentos sem nota candidata, então a sentinela desaparece por construção.

### F2. Por que incluir retenções tributárias?

**Resposta curta.** Para que uma diferença de valor deixe de ser automaticamente uma divergência. Uma
razão de valor de 0,9535 passa a significar "compatível com retenção de CSRF de 4,65%". O modelo
precisa aprender quais diferenças são legítimas.

**Se pedirem mais.** Como a CSRF só incide acima de R$ 5.000 no gerador, surge uma interação não linear
genuína entre o valor da nota e a diferença esperada. É exatamente o tipo de estrutura em que árvores,
SVM com núcleo RBF e fronteira linear têm capacidades diferentes.

### F3. Como garantiu que a tarefa não ficou trivial de novo?

**Resposta curta.** Construí sobreposição deliberada entre as classes e um guarda automatizado que
verifica isso a cada execução.

**Se pedirem mais.**
- 30% dos não-pares são *hard negatives*: a diferença de valor bate com uma retenção legal.
- 10% dos pares verdadeiros fogem do prazo típico; 12% têm descrição não relacionada; há arredondamento
  de centavos no ISS.
- Os não-pares corrompem um subconjunto sorteado das dimensões de evidência, não uma dimensão fixa.
- Resultado: a melhor variável isolada chega a ≈0,82 de acurácia, longe do teto de 0,95.

### F4. Como funciona o guarda anti-vazamento?

**Resposta curta.** Antes de treinar, ele ajusta uma árvore de profundidade 1 (um "toco") sobre cada
atributo isoladamente, mede a acurácia por validação cruzada e **interrompe o pipeline com erro** se
algum passar de 0,95.

**Se pedirem mais.** Na prática, as seis melhores ficaram entre 0,74 e 0,81 (`razao_valor` 0,8131,
`similaridade_descricao` 0,7852, `mesmo_municipio` 0,7750...). Sete atributos marcaram exatamente 0,70,
a taxa da classe majoritária.

**Onde está:** Figura 3; Tabela 14.

### F5. Por que o limite do guarda é 0,95?

**Resposta curta.** É uma heurística configurável. Atributos com sinal genuíno ficaram em torno de 0,74 a
0,82, e um atributo que reconstrói o rótulo fica perto de 1,0. O valor de 0,95 fica entre os dois com
folga.

**Se pedirem mais.** Não é um limite teórico. Em outra base, a faixa dos atributos genuínos seria outra,
e o limite deveria ser revisto. Ver também a pergunta M2, sobre o que o guarda **não** detecta.

### F6. Como a mediana de prazo por fornecedor evita vazamento?

**Resposta curta.** Ela é estimada apenas na partição de treino e aplicada às demais, com a mediana global
do treino para fornecedores ausentes. Assim, o teste não contamina a estatística (vazamento transdutivo).

**Se pedirem mais.** Há um resíduo reconhecido: uma linha de treino contribui para a mediana do próprio
fornecedor, então seu desvio fica encolhido (desvio-padrão ≈13,8 no treino contra 18,5 no teste). A
correção é a mediana *leave-one-out* (agenda, item 12).

### F7. Os "não-pares" representam o erro real de conciliação?

**Resposta curta.** Só parcialmente, e isso está declarado como limitação **Alta**. Um não-par é o mesmo
pagamento com evidências corrompidas, não um pagamento de outra contraparte. Os algoritmos discriminam
evidência corrompida, não contraparte errada.

**Se pedirem mais.** A contraparte errada exige gerar candidatos entre várias notas em aberto, que é o
problema de *record linkage* (Fellegi-Sunter) e ficou fora do escopo (agenda, itens 5 e 15).

---

## G. Estatística

### G1. Por que Wilcoxon e não teste t pareado?

**Resposta curta.** Com 10 observações pareadas, não tenho como garantir normalidade das diferenças. O
Wilcoxon de postos sinalizados não exige essa suposição e é o recomendado por Demšar (2006) para comparar
classificadores.

### G2. Por que o teste de Friedman antes?

**Resposta curta.** Com três algoritmos, primeiro testo se há alguma diferença global (omnibus). Só
depois, se ela for rejeitada, faço as comparações par a par. É o protocolo de Demšar (2006), e a primeira
versão da análise não o seguia; corrigi.

**Se pedirem mais.** Recall: χ² = 18,20, p = 0,00011, ranks médios RF 1,0 / SVM 2,1 / RL 2,9. Rank
médio 1,0 significa que a RF foi a melhor em **todas** as 10 sementes.

### G3. Por que correção de Holm?

**Resposta curta.** São três comparações par a par, então controlo a taxa de erro familiar. Holm é
uniformemente mais poderoso que Bonferroni e mantém o mesmo controle.

### G4. Por que todos os p corrigidos são exatamente 0,0059?

**Resposta curta.** Porque, com 10 pares, o menor p bilateral possível no Wilcoxon exato é
2/2¹⁰ ≈ 0,0020, e é isso que acontece quando um algoritmo vence nas 10 sementes. Holm multiplica o menor
por 3, o que dá 0,0059, e a monotonicidade do método leva os demais ao mesmo valor.

**Se pedirem mais.** SVM contra RL teve p bruto de 0,0039 porque a RL venceu o SVM numa semente (semente
5: 0,809 contra 0,802). Ou seja, com 10 sementes o teste está no limite da sua resolução. Mais sementes
dariam p menores, mas não mudariam a magnitude da diferença.

### G5. As diferenças são estatisticamente significativas. São relevantes na prática?

**Resposta curta.** Significância não é relevância, e eu reporto as duas coisas. A RF supera o SVM por
1,44 p.p. (diferença mediana entre as sementes), o que, numa carteira de 7.500 pagamentos com 30% de exceções, são cerca de 32 divergências a
mais detectadas. O teste detecta porque a ordem se repete, não porque a diferença seja grande.

**Se pedirem mais.** Entre o melhor e o pior, a diferença mediana é de 4,56 p.p. (pela diferença das médias, 5,2 p.p., que é o "pouco mais de 5 pontos" do roteiro). Somando os 15.000 pares de teste das 10
sementes, trocar a RF pela RL silencia 233 divergências a mais e poupa 72 revisões manuais.

### G6. Dez sementes são dez bases independentes?

**Resposta curta.** São dez amostras independentes de **um único** processo gerador, não dez conjuntos de
dados com distribuições diferentes. Os testes medem a estabilidade da ordem sob reamostragem, não a
generalização entre regimes.

**Se pedirem mais.** Para generalização, seria preciso variar o regime, por exemplo varrendo a taxa de
*hard negatives* (agenda, item 11). Com pouco mais de 5 p.p. entre o melhor e o pior, é plausível que a ordem mude em
outro regime.

### G7. A RF não ganhou só porque operou com precisão mais baixa?

**Resposta curta.** Essa é a objeção certa, e testei as duas coisas que a respondem. A ordem se mantém na
PR-AUC, que não depende de limiar (mesmo p = 0,0059). E as diferenças de precisão não são significativas:
Friedman p = 0,1225, e nenhuma comparação par a par sobrevive ao Holm.

**Se pedirem mais.** Precisões de teste: RF 0,893, SVM 0,900, RL 0,903. Sem essas duas evidências, eu não
poderia atribuir a diferença ao algoritmo; seria um efeito do limiar.

**Onde está:** Tabelas 17 e 18.

---

## H. Interpretação dos resultados

### H1. Afinal, qual é o melhor algoritmo?

**Resposta curta.** A Random Forest, com rótulo independente e critério de controle, mas por margem
estreita: 82,2% de recall de exceção, contra 80,0% do SVM e 77,0% da RL, encaminhando 27,6% dos
registros para revisão.

**Se pedirem mais.** A significância vem da consistência (venceu nas 10 sementes), não da magnitude. A
escolha pode legitimamente recair sobre interpretabilidade e custo.

**Onde está:** Tabela 15; slide 14.

### H2. Se a margem é tão pequena, qual você recomendaria para uma empresa?

**Resposta curta.** Depende do que a empresa precisa justificar. Se cada exceção precisa ser explicada a
um auditor, eu consideraria seriamente a Regressão Logística, porque os coeficientes são diretamente
interpretáveis (Rudin, 2019). Se o objetivo é maximizar a detecção, a Random Forest.

**Se pedirem mais.** Antes de escolher o algoritmo, eu verificaria se a regra de conciliação é conhecida.
Se for, implemente a regra, sem ML.

### H3. Por que a precisão da RF no teste ficou abaixo de 0,90, se esse era o piso?

**Resposta curta.** O piso é garantido na validação, onde o limiar é escolhido, e aproximado no teste. Se
o teste batesse exatamente no piso, seria sinal de que ele participou da calibração.

**Se pedirem mais.** Há também um viés de seleção, a "maldição do vencedor": escolher o limiar de maior
recall entre milhares que passam no piso favorece pontos que passaram por sorte. O código já tem a
correção (`precision_margin`), desligada porque ligá-la mudaria todas as métricas publicadas. O desvio é
de cerca de 0,007.

### H4. O que significa a taxa de encaminhamento de 27,6%?

**Resposta curta.** É a fração dos pagamentos que o modelo envia para revisão humana. Ou seja, cerca de
72% são aprovados automaticamente. Como a base tem 30% de exceções, encaminhar 27,6% com precisão de
≈0,89 significa que a fila de revisão é composta majoritariamente de problemas reais.

### H5. O título diz que a representação "determina" o desempenho. Não é forte demais?

**Resposta curta.** No experimento 1, não é forte: a diferença de 11 p.p. entre os algoritmos desapareceu
inteiramente com uma mudança de representação. No experimento 3, a formulação mais exata é a da
conclusão: a representação e a origem do rótulo **pesaram mais** que o algoritmo.

**Se pedirem mais.** Mesmo no experimento 3, os maiores efeitos vieram de representação: o atributo
constante derrubava o SVM para 0,221 de recall, 51,9 p.p. atrás do primeiro colocado; corrigido, ele foi
para 0,800, a 1,4 p.p. do primeiro.
Já a diferença entre algoritmos, com a representação correta, é de no máximo cerca de 5 p.p. (4,56 p.p. de diferença mediana; 5,2 p.p. pela diferença das médias).

### H6. Os resultados do experimento 3 estão certos, se os anteriores estavam errados?

**Resposta curta.** Não posso garantir que estão certos. Posso dizer que sobreviveram a três auditorias
que derrubaram versões anteriores, e que documentei cada defeito encontrado, inclusive dentro do próprio
experimento 3.

**Se pedirem mais.** Dois defeitos puniam o SVM no experimento 3: o *scorer* otimizava a classe errada
(recall 0,088 → 0,312 corrigido) e um atributo constante no treino colapsava o núcleo RBF (0,221 → 0,800).
Nenhum apareceu como erro, ambos produziam tabelas plausíveis.

---

## I. Escolha dos algoritmos e alternativas

### I1. Por que você escolheu esses três algoritmos?

**Resposta curta.** Porque cada um representa uma família diferente de classificadores, com uma forma
própria de traçar a fronteira entre as classes: a Random Forest divide o espaço com cortes em cada
variável, o SVM busca a fronteira de margem máxima e a Regressão Logística traça uma fronteira linear com
coeficientes interpretáveis. Comparar famílias diferentes é o que torna a pergunta "algoritmo ou
representação?" respondível.

**Se pedirem mais.**
- **Vieses indutivos diferentes.** *Viés indutivo* é o conjunto de suposições que um algoritmo faz sobre a
  forma da solução. A RF supõe que a resposta se descreve bem por cortes do tipo "variável > limiar"; o
  SVM com núcleo RBF supõe que pontos próximos têm a mesma classe e aceita fronteiras curvas; a RL supõe
  que a fronteira é uma reta (um hiperplano). Se os três chegam a resultados diferentes, dá para
  perguntar se a causa está no algoritmo ou nos dados.
- **Reagem de forma diferente à representação.** A RF não depende da escala das variáveis; SVM e RL
  dependem (por isso usam padronização). Foi exatamente essa diferença que revelou o problema da
  sentinela 9999: ele derrubou SVM e RL e não afetou a RF.
- **Cobrem o espectro entre flexibilidade e interpretabilidade.** A RL é a mais transparente (cada
  coeficiente tem leitura direta), a RF é a mais flexível e o SVM fica no meio. Em conciliação, em que um
  auditor pode pedir a justificativa de cada exceção, isso pesa na escolha.
- **São consolidados e adequados ao problema.** Os três são clássicos (Breiman, 2001; Cortes e Vapnik,
  1995), estão no scikit-learn, funcionam bem em dados tabulares de tamanho moderado (7.500 linhas e 7 a
  14 variáveis), treinam em segundos e aparecem com frequência na literatura de ML aplicado à
  contabilidade e à auditoria.
- **Estavam definidos no projeto de pesquisa.** A escolha foi feita antes dos experimentos, o que evita
  escolher o algoritmo depois de ver os resultados.

**Onde está:** *Considerações Iniciais*; Tabela 4; Figura 2.

### I2. Explique como cada um desses algoritmos funciona.

**Resposta curta.** A Random Forest treina muitas árvores de decisão, cada uma com uma amostra diferente
dos dados, e decide por votação. O SVM procura a fronteira que separa as classes com a maior folga
possível, usando um núcleo para permitir fronteiras curvas. A Regressão Logística soma as variáveis com
pesos e transforma essa soma numa probabilidade.

**Se pedirem mais.**

**Random Forest (floresta aleatória).**
- A peça básica é a **árvore de decisão**: uma sequência de perguntas do tipo "Δ dias ≤ 0?". Em cada nó,
  o algoritmo escolhe a variável e o limiar que melhor separam as classes, medindo isso pela redução de
  **impureza** (no scikit-learn, o índice de Gini: 0 quando o nó tem uma só classe, maior quando as
  classes estão misturadas). Ele repete o processo até as folhas ficarem puras ou atingir a profundidade
  máxima.
- Uma árvore sozinha decora os dados de treino (sobreajuste). A floresta resolve isso com duas fontes de
  aleatoriedade: cada árvore é treinada com uma **amostra bootstrap** (sorteio com reposição das linhas)
  e, em cada nó, só considera um **subconjunto sorteado de variáveis**. As árvores ficam diferentes entre
  si, e os erros de uma tendem a ser compensados pelas outras.
- A previsão é a média das probabilidades das árvores (na prática, uma votação).
- Propriedades que importaram no trabalho: os cortes só dependem da **ordem** dos valores, então a RF não
  precisa de padronização e não é afetada por valores extremos como a sentinela 9999. E cortes do tipo
  "variável ≤ limiar" combinados com "e" reproduzem perfeitamente uma regra de dois limiares, que é por
  isso que ela chegou a 1,0000 no experimento 1.
- Hiperparâmetros ajustados: número de árvores (100 ou 200) e profundidade máxima (sem limite ou 10).

**SVM (máquina de vetores de suporte).**
- Em duas classes linearmente separáveis, há infinitas retas que separam os pontos. O SVM escolhe a de
  **margem máxima**: a que fica o mais longe possível dos pontos mais próximos de cada classe. Esses
  pontos que "seguram" a fronteira são os **vetores de suporte**.
- Como dados reais se sobrepõem, usa-se **margem suave**: alguns pontos podem ficar do lado errado, com
  penalidade. O hiperparâmetro **C** controla essa troca: C grande penaliza muito os erros (margem
  estreita, risco de sobreajuste); C pequeno tolera mais erros (margem larga, modelo mais simples). Foram
  testados 0,1, 1 e 10.
- O **truque do núcleo** permite fronteiras curvas sem calcular explicitamente novas variáveis. O núcleo
  **RBF** (função de base radial) mede a semelhança entre dois pontos como exp(−γ·distância²): vale 1
  para pontos idênticos e cai para 0 conforme se afastam. A fronteira resultante se curva em torno dos
  grupos de pontos.
- Como tudo depende de **distâncias**, a escala das variáveis importa muito: uma variável medida em
  milhares domina outra medida em décimos. Por isso o SVM usa padronização, e por isso a sentinela 9999
  o prejudicou.
- O SVM não produz probabilidades, apenas um lado da fronteira. Para escolher limiares e traçar curvas
  precisão-recall, ele foi envolvido num **calibrador** (`CalibratedClassifierCV`), que converte a
  distância à fronteira em probabilidade.

**Regressão Logística.**
- Calcula uma soma ponderada das variáveis, z = b₀ + w₁x₁ + w₂x₂ + …, e passa o resultado pela função
  **sigmoide**, σ(z) = 1 / (1 + e⁻ᶻ), que transforma qualquer número num valor entre 0 e 1,
  interpretado como probabilidade da classe.
- A fronteira de decisão (probabilidade = 0,5, ou o limiar escolhido) é onde z é constante, ou seja, uma
  **reta** em duas variáveis, um plano em três, um hiperplano em mais. Por isso é um modelo **linear**.
- Os pesos são aprendidos maximizando a verossimilhança, isto é, tornando as probabilidades previstas o
  mais próximas possível dos rótulos reais. Uma **regularização** penaliza pesos muito grandes para
  evitar sobreajuste; o hiperparâmetro C é o inverso da força dessa penalidade (C pequeno = mais
  regularização). Foram testados 0,01, 0,1, 1 e 10.
- **Interpretabilidade:** cada peso diz quanto a variável empurra a decisão. Com variáveis padronizadas,
  aumentar uma variável em um desvio-padrão multiplica a chance (*odds*) da classe por e^w.
- Também usa padronização, porque a regularização compara pesos entre variáveis e só é justa se as
  variáveis estiverem na mesma escala.

**Detalhe comum aos três:** todos foram treinados com **ponderação de classes** (`class_weight`), que dá
mais peso aos erros na classe minoritária para compensar o desbalanceamento (≈70% conciliados).

**Onde está:** Tabela 4; Figura 2; Breiman (2001); Cortes e Vapnik (1995). Explicações mais longas na
[parte de conceitos do material de apoio](material-de-apoio.md#parte-ii-conceitos-para-estudar).

### I3. Por que não usou XGBoost, LightGBM ou redes neurais?

**Resposta curta.** Estavam fora do escopo definido no projeto de pesquisa. O próprio resultado do
trabalho sugere que trocar de algoritmo teria efeito menor que corrigir a representação.

**Se pedirem mais.** *Gradient boosting* é da mesma família da RF (árvores) e provavelmente teria
desempenho próximo. Redes neurais em dados tabulares de 7.500 linhas e 14 atributos dificilmente
superariam árvores, e perderiam interpretabilidade. É uma extensão válida para trabalhos futuros.

### I4. E LLMs ou IA generativa? Não resolveriam a conciliação?

**Resposta curta.** Poderiam ajudar na parte textual, como a chave em texto livre do caso Swift ou a
leitura de documentos em formatos variados do caso B3/CETIP. Mas a decisão de conciliar precisa ser
auditável e reprodutível, e as lições do trabalho valem igualmente: um LLM avaliado com rótulos gerados
pela própria regra também só redescobriria a regra.

### I5. As grades de hiperparâmetros não são pequenas demais?

**Resposta curta.** São pequenas, e isso é uma escolha consciente: a grade é a mesma nos três
experimentos (Figura 2), para isolar o efeito da representação. Uma grade maior poderia reduzir a
diferença entre os algoritmos, em especial para o SVM, em que só o C foi ajustado.

**Se pedirem mais.** Grades: RF com n_estimators {100, 200} e max_depth {sem limite, 10}; SVM com C {0,1;
1; 10}; RL com C {0,01; 0,1; 1; 10}. Todos com ponderação de classes. Não registrei isso como limitação
na monografia; reconheço que é uma limitação válida.

### I6. Por que não usou detecção de anomalias (não supervisionado)?

**Resposta curta.** Porque a pergunta era sobre classificação supervisionada. Mas é uma das extensões
mais promissoras: métodos como *Isolation Forest* não dependem de rótulo e, por isso, são imunes ao
vazamento que documentei (agenda, item 10).

---

## J. Engenharia de software

### J1. Como o projeto foi organizado do ponto de vista de engenharia?

**Resposta curta.** Um pacote Python (`reconciliacao`) em camadas: simulação, ETL, modelos e utilitários.
Toda a parametrização fica em `config.yaml`, sem valores fixos no código. Cada experimento tem um *runner*
próprio e grava seus artefatos em diretórios separados.

**Se pedirem mais.** A arquitetura mitiga o débito técnico típico de sistemas de ML descrito por Sculley et
al. (2015): configuração externalizada, artefatos persistidos e um único caminho de código para cada
cálculo.

### J2. Como garantiu a reprodutibilidade?

**Resposta curta.** Semente explícita em todas as camadas, parâmetros num único arquivo e janela de datas
ancorada numa data fixa da configuração, não no relógio. A ablação reproduziu os números do experimento 1
até a quarta casa decimal, mesmo com bibliotecas mais novas.

**Se pedirem mais.** Encontrei dois defeitos de reprodutibilidade: CNPJs gerados via `list(set(...))`,
cuja ordem depende da semente de *hash* do processo, e a janela de datas presa ao relógio. Os dois foram
corrigidos, e um teste roda o gerador em dois processos com `PYTHONHASHSEED` diferentes.

### J3. Como o código é testado?

**Resposta curta.** Uma suíte automatizada com cerca de 165 testes no formato
`given_<contexto>_when_<ação>_then_<resultado>`, cobertura de ramos mínima de 97% exigida na CI, e testes
de integração que rodam os pipelines de ponta a ponta em configurações pequenas.

**Se pedirem mais.**
- A suíte inclui regressões para os modos de falha encontrados: vazamento em base circular, coluna
  constante no treino, escalas comparáveis entre treino e teste, reprodutibilidade entre processos, limiar
  nunca calibrado no teste e colinearidade perfeita não declarada.
- A CI tem duas verificações: *lint* e *build* (empacota, instala a *wheel* num ambiente isolado e roda a
  suíte com cobertura).
- Atenção: a monografia fala em 140 testes; a suíte cresceu depois, na revisão de testes (PR #3).

### J4. Um teste de reprodutibilidade passava e mesmo assim o código não era reprodutível. Como?

**Resposta curta.** O teste chamava o gerador duas vezes **no mesmo processo**, em que a semente de *hash*
é fixa durante toda a execução. Ele media consistência interna, não reprodutibilidade, e passaria com
qualquer ordenação.

**Se pedirem mais.** Essa é uma lição central: um teste pode atestar menos do que o nome promete. A
verificação correta exige dois processos com semente de *hash* diferente.

### J5. O que é o sexto modo de falha, "dois caminhos de código"?

**Resposta curta.** O pipeline montava a matriz de atributos a partir do *DataFrame* em memória, e a
ablação, a partir do CSV gravado. A ida e volta pelo CSV mudava valores em 10⁻¹⁴, o que alterava uma
métrica na quarta casa decimal. Hoje há um único caminho: o pipeline lê de volta o CSV que grava.

### J6. Como colocaria isso em produção?

**Resposta curta.** Como uma triagem em lote: primeiro, regras determinísticas resolvem o que é
inequívoco, como a ausência de nota (um `JOIN`). Depois, o modelo pontua os casos ambíguos e envia para
revisão humana os que passam do limiar. A revisão humana alimenta novos rótulos.

**Se pedirem mais.** Cuidados que o trabalho aponta:
- Calibrar o limiar com margem acima do piso de precisão.
- Monitorar deriva, já que o trabalho não testou mudança de regime ao longo do tempo.
- Ajustar o vetorizador TF-IDF uma vez e persistir: hoje ele é reajustado a cada chamada e não pontua
  um registro novo isolado.
- Cuidado ao usar só os casos revisados como rótulo, porque isso cria viés de seleção.

### J7. Usou ferramentas de IA no desenvolvimento?

**Orientação.** Responda com transparência sobre o uso real. Uma estrutura que funciona: o que a
ferramenta fez, o que você decidiu e verificou, e como garantiu a correção (testes, revisão crítica,
reprodução dos números). O próprio trabalho é um argumento a seu favor aqui: nenhum resultado foi aceito
sem auditoria.

---

## K. Domínio contábil e tributário

### K1. O que é a NFS-e e o padrão ABRASF?

**Resposta curta.** A NFS-e é a nota fiscal eletrônica de serviços, de competência municipal, ligada ao
ISS. A ABRASF publica o modelo conceitual e o leiaute XML nacional que o gerador segue.

### K2. Quais retenções foram modeladas, e de onde vêm as alíquotas?

**Resposta curta.** IRRF de 1,50% (serviços profissionais), CSRF de 4,65% (PIS 0,65% + COFINS 3% + CSLL
1%), INSS de 11% e ISS retido pelo tomador, com alíquota de 2% a 5%, isolados ou combinados.

**Se pedirem mais.** As alíquotas estão vigentes. Elas são parâmetros do gerador, não afirmação
normativa.

**Onde está:** Tabela 6.

### K3. O limite de R$ 5.000 para a CSRF ainda vale?

**Resposta curta.** Não, e isso está declarado. Ele vem da redação do art. 31 da Lei 10.833/2003 anterior
à Lei 13.137/2015. Hoje, a retenção incide independentemente do valor e só é dispensada quando o valor
retido é de até R$ 10,00. Mantive o limite porque ele cria a interação condicional que o experimento
explora, não porque descreve a lei em vigor.

**Se pedirem mais.** Classifiquei essa limitação como **Alta**: o gerador descreve um regime que não é o
vigente. Para um uso real, o gerador precisaria seguir a regra atual.

### K4. O CNPJ alfanumérico afeta o trabalho?

**Resposta curta.** O simulador gera e valida apenas o formato numérico. A IN RFB 2.229/2024 introduziu o
formato alfanumérico para novas inscrições a partir de julho de 2026, e os números existentes continuam
válidos. Adaptar o validador é uma mudança localizada em `utils/cnpj.py`.

### K5. Conciliação real envolve julgamento profissional. Um modelo substitui o contador?

**Resposta curta.** Não, e o trabalho não propõe isso. O modelo faz triagem: aprova o que tem evidência
forte e encaminha o resto para o profissional. Operacionalizar a conciliação como regra de limiar é uma
limitação de construto **Alta** que reconheço no texto.

---

## L. Limitações, ética e trabalhos futuros

### L1. Qual é a maior limitação do trabalho?

**Resposta curta.** Os dados são simulados e o pareamento é um-para-um. Na prática, um pagamento pode
quitar várias notas e uma nota pode ser paga em parcelas, e a geração de candidatos, que é o núcleo do
*record linkage*, ficou de fora.

**Se pedirem mais.** As outras limitações "Altas" mais citáveis: falta de linha de base por regras no
experimento 3, ausência de rotulagem por especialista, não-pares como evidência corrompida (e não
contraparte errada) e a dificuldade da tarefa como parâmetro escolhido.

### L2. O que faria a seguir, se tivesse mais seis meses?

**Resposta curta.** Na ordem de retorno: (1) uma linha de base por regras no experimento 3, que
responderia diretamente à hipótese; (2) variar a dificuldade da tarefa para ver se a ordem dos
algoritmos muda; (3) estender para pareamento muitos-para-muitos com geração de candidatos; (4) validar
com base real rotulada por especialista.

### L3. Houve questões éticas? Precisou passar por comitê de ética?

**Resposta curta.** Não houve participantes humanos nem dados pessoais reais: todos os dados são
sintéticos. O formulário de enquadramento ético (FDE) indicou dispensa de submissão ao CEP.

### L4. Por que não usou validação temporal?

**Resposta curta.** A validação cruzada estratificada embaralha registros que têm dimensão temporal, e
isso está declarado como limitação de gravidade média. Em dados reais, a validação deveria ser temporal:
treinar no passado e testar no futuro (checklist, item 8).

### L5. Dois atributos do experimento 3 são colineares. Isso não invalida o resultado?

**Resposta curta.** Não. `retencao_implicita_pct` é transformação afim de `razao_valor`, então a matriz
tem 14 colunas e 13 direções. O efeito é neutro para a RF e penaliza SVM e RL, ou seja, atua **contra** a
conclusão, nunca a favor. Está documentado e fixado em teste.

### L6. A similaridade TF-IDF funcionaria em produção?

**Resposta curta.** Não na forma atual: o vetorizador é reajustado a cada chamada, então não pontua um
registro novo isolado. Em produção, seria ajustado no treino e persistido junto com o modelo. Está
registrado como limitação média.

---

## M. Perguntas difíceis

### M1. Você não criou o problema e depois o resolveu? Isso não é uma narrativa conveniente?

**Resposta curta.** O vazamento do experimento 1 não foi planejado: foi um erro de desenho, que descobri
ao auditar um resultado bom demais. O que fiz de deliberado foi não escondê-lo e medi-lo. E esse erro é
o mesmo que uma empresa cometeria ao treinar com os rótulos das próprias regras.

### M2. Seu guarda anti-vazamento teria detectado o vazamento do experimento 1?

> Ponto calculado na preparação para a defesa. **Não está na monografia.** Vale conhecer, porque um
> avaliador atento pode levantá-lo.

**Resposta curta.** Não, e isso confirma a lição do trabalho. No experimento 1, o rótulo é uma
**conjunção** de duas variáveis. Cada uma sozinha acerta só cerca de 92,5% (Δ dias 0,9246; Δ valor
0,9256 na base *exact*), abaixo do teto de 0,95. O guarda enxerga vazamento univariado, não vazamento
por combinação de atributos.

**Se pedirem mais.**
- No experimento 3, o guarda é a **segunda** linha de defesa. A primeira é o desenho: o rótulo vem do
  gerador, então nenhuma combinação de atributos o reconstrói por construção.
- O sinal que o experimento 1 deu foi outro: o próprio modelo completo com 1,0000 e desvio zero (item 2
  do checklist).
- Extensão natural: aplicar o guarda também a pares de atributos (árvores de profundidade 2), o que para
  14 atributos são 91 pares, custo baixo.
- Coerente com a conclusão da monografia: "cada instrumento só enxerga o modo de falha para o qual foi
  construído". O guarda não teria detectado cinco dos seis modos de falha, e agora sabemos que também
  não teria detectado a conjunção do experimento 1.

### M3. Se, sem o vazamento, não havia sinal aprendível, o experimento 1 serviu para quê?

**Resposta curta.** Para medir o custo de ignorar a circularidade, com números que servem de referência:
F1 de 1,0000 → 0,7630 → 0,4976. E para gerar as duas descobertas que motivaram o experimento 3: a
sentinela e a métrica errada.

### M4. Com tantos defeitos encontrados, por que confiar em qualquer número do trabalho?

**Resposta curta.** Porque os defeitos foram encontrados, corrigidos, testados e documentados, e os
artefatos foram regenerados. O que eu afirmo é limitado ao que sobreviveu às auditorias, e eu declaro o
que ainda pode estar errado (resíduo de escala, viés do limiar, colinearidade).

**Se pedirem mais.** Tudo é reproduzível: qualquer pessoa pode rodar `run_comparison.py` e obter os
mesmos números. Cinco dos seis defeitos foram encontrados por revisão crítica do código, não pelas
métricas.

### M5. Seu trabalho conclui que não vale a pena usar ML em conciliação?

**Resposta curta.** Não. Conclui que **onde a regra é conhecida**, ML não agrega: implemente a regra. ML
se justifica onde a regra é desconhecida, instável ou difícil de escrever, como texto livre (o caso Swift),
pareamento muitos-para-muitos e priorização de exceções por risco.

### M6. Qual é a diferença entre conciliação e *record linkage*, e por que isso importa?

**Resposta curta.** *Record linkage* decide quais registros de duas fontes se referem à mesma entidade, e
o problema central é gerar os pares candidatos, porque o espaço cresce de forma quadrática. Meu desenho é
um-para-um por construção, então eliminou essa etapa. É onde o trabalho mais se afasta da conciliação
real (Fellegi e Sunter, 1969; Christen, 2012).

### M7. Se a banca perguntar algo que você não sabe

**Orientação.** Não improvise número nem referência. Estruturas seguras:

- "Não medi isso. O que consigo afirmar é X, e o experimento que responderia seria Y."
- "Não tenho esse número de cabeça. Está na Tabela N da monografia." (Consulte o material de apoio.)
- "É uma boa pergunta, e uma limitação que eu não registrei. Vou incorporá-la."
