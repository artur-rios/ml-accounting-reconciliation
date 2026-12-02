# Material de apoio para a defesa

> Respostas completas às perguntas da banca estão em [`perguntas-e-respostas.md`](perguntas-e-respostas.md);
> o roteiro falado, em [`roteiro.md`](roteiro.md).
>
> O documento tem duas partes:
>
> - **[Parte I. Consulta rápida](#parte-i-consulta-rápida)**: números, tabelas e alertas para consultar
>   durante a apresentação. Começa por uma [tabela de siglas](#0-siglas-e-abreviações).
> - **[Parte II. Conceitos para estudar](#parte-ii-conceitos-para-estudar)**: explicação de cada conceito
>   usado na Parte I e nas respostas, com exemplos tirados do próprio projeto. Nenhum termo da Parte I
>   fica sem explicação na Parte II.

## Sumário

**Parte I. Consulta rápida**

0. [Siglas e abreviações](#0-siglas-e-abreviações)
1. [A mensagem em três frases](#1-a-mensagem-em-três-frases)
2. [Ficha técnica](#2-ficha-técnica)
3. [Os três experimentos em uma tabela](#3-os-três-experimentos-em-uma-tabela)
4. [Números que você precisa saber](#4-números-que-você-precisa-saber)
5. [Experimento 3: desenho em detalhe](#5-experimento-3-desenho-em-detalhe)
6. [Os seis modos de falha silenciosa](#6-os-seis-modos-de-falha-silenciosa-tabela-22)
7. [Limitações "Altas", com resposta de uma linha](#7-limitações-altas-com-resposta-de-uma-linha)
8. [Checklist prático](#8-checklist-prático-apêndice-a-resumido)
9. [Mapa: slide → evidência](#9-mapa-slide--evidência-na-monografia)
10. [Atenção: pontos para não tropeçar](#10-atenção-pontos-para-não-tropeçar)
11. [Referências-chave](#11-referências-chave-e-o-que-cada-uma-sustenta)
12. [Frases-ponte](#12-frases-ponte)

**Parte II. Conceitos para estudar**

- [A. Fundamentos de aprendizado de máquina](#a-fundamentos-de-aprendizado-de-máquina)
- [B. Os três algoritmos, em detalhe](#b-os-três-algoritmos-em-detalhe)
- [C. Representação dos dados](#c-representação-dos-dados)
- [D. Vazamento e verificação](#d-vazamento-e-verificação)
- [E. Métricas de avaliação](#e-métricas-de-avaliação)
- [F. Estatística](#f-estatística)
- [G. Pareamento de registros](#g-pareamento-de-registros-record-linkage)
- [H. Domínio contábil, fiscal e regulatório](#h-domínio-contábil-fiscal-e-regulatório)
- [I. Engenharia de software e reprodutibilidade](#i-engenharia-de-software-e-reprodutibilidade)
- [J. Alternativas citadas nas respostas](#j-alternativas-citadas-nas-respostas)

---

# Parte I. Consulta rápida

## 0. Siglas e abreviações

| Sigla | Significado | Em uma linha |
| --- | --- | --- |
| ML | *Machine Learning*, aprendizado de máquina | Algoritmos que aprendem padrões a partir de exemplos. |
| IA | Inteligência artificial | Campo amplo do qual o ML faz parte. |
| RF | *Random Forest*, floresta aleatória | Conjunto de árvores de decisão que votam. |
| SVM | *Support Vector Machine*, máquina de vetores de suporte | Fronteira de margem máxima entre as classes. |
| RL | Regressão Logística | Fronteira linear que produz probabilidades. |
| RBF | *Radial Basis Function*, função de base radial | Núcleo do SVM que permite fronteiras curvas. |
| CV | *Cross-validation*, validação cruzada | Treinar e avaliar em várias divisões dos dados. |
| VP / VN | Verdadeiro positivo / verdadeiro negativo | Acertos do modelo, em cada classe. |
| FP / FN | Falso positivo / falso negativo | Erros do modelo, em cada direção. |
| F1 | Média harmônica de precisão e recall | Resume as duas métricas num número. |
| F1-macro | Média simples do F1 de cada classe | Dá o mesmo peso a todas as classes. |
| ROC | *Receiver Operating Characteristic* | Curva de acertos × alarmes falsos em todos os limiares. |
| AUC | *Area Under the Curve*, área sob a curva | Resume uma curva num número entre 0 e 1. |
| ROC-AUC | Área sob a curva ROC | Qualidade da ordenação, otimista com desbalanceamento. |
| PR | *Precision-Recall*, precisão-recall | Curva de precisão × recall em todos os limiares. |
| PR-AUC | Área sob a curva PR | Qualidade da ordenação, focada na classe rara. |
| TF-IDF | *Term Frequency–Inverse Document Frequency* | Representa um texto pelos pesos das palavras. |
| p | Valor-p | Probabilidade de um resultado tão extremo se não houver diferença real. |
| α | Nível de significância (0,05) | Limite abaixo do qual o valor-p é considerado significativo. |
| χ² | Qui-quadrado | Estatística do teste de Friedman. |
| p.p. | Pontos percentuais | Diferença entre duas porcentagens (82% − 80% = 2 p.p.). |
| z | Escore z | Valor padronizado: (valor − média) / desvio-padrão. |
| ETL | *Extract, Transform, Load*: extração, transformação e carga | Ler, limpar e unificar fontes de dados. |
| CSV | *Comma-Separated Values* | Arquivo de texto com uma tabela, colunas separadas por vírgula. |
| XML | *eXtensible Markup Language* | Formato de texto estruturado com marcações; usado pela NFS-e. |
| SQL | *Structured Query Language* | Linguagem de consulta a bancos de dados relacionais. |
| JOIN | Junção (SQL) | Combina duas tabelas por uma chave comum, como o CNPJ. |
| N:M / 1:1 | Muitos-para-muitos / um-para-um | Quantos registros de cada lado podem se corresponder. |
| CI | *Continuous Integration*, integração contínua | Verificações automáticas a cada alteração do código. |
| PR (Git) | *Pull Request* | Pedido de incorporação de uma alteração ao código principal. Não confundir com a curva PR. |
| LLM | *Large Language Model*, grande modelo de linguagem | Modelos de IA generativa de texto. |
| NFS-e | Nota Fiscal de Serviços Eletrônica | Documento fiscal municipal de prestação de serviço. |
| ABRASF | Associação Brasileira das Secretarias de Finanças das Capitais | Publica o leiaute XML nacional da NFS-e. |
| CNPJ | Cadastro Nacional da Pessoa Jurídica | Número de inscrição federal da empresa. |
| IBGE | Instituto Brasileiro de Geografia e Estatística | Mantém a tabela oficial de códigos de município. |
| ISS | Imposto Sobre Serviços de Qualquer Natureza | Imposto municipal sobre serviços (2% a 5%). |
| IRRF | Imposto de Renda Retido na Fonte | Retenção federal de 1,5% sobre serviços profissionais. |
| CSRF | Contribuições Sociais Retidas na Fonte | PIS + COFINS + CSLL = 4,65%. |
| PIS | Programa de Integração Social | Contribuição federal (0,65% na CSRF). |
| COFINS | Contribuição para o Financiamento da Seguridade Social | Contribuição federal (3% na CSRF). |
| CSLL | Contribuição Social sobre o Lucro Líquido | Contribuição federal (1% na CSRF). |
| INSS | Instituto Nacional do Seguro Social | Retenção previdenciária de 11%. |
| IN RFB | Instrução Normativa da Receita Federal do Brasil | Norma infralegal da Receita. |
| LC | Lei Complementar | Ex.: LC 116/2003 (ISS) e LC 105/2001 (sigilo bancário). |
| NBC TA 530 | Norma Brasileira de Contabilidade, Técnica de Auditoria 530 | Amostragem em auditoria; hierarquiza os dois tipos de erro. |
| CFC | Conselho Federal de Contabilidade | Edita as NBC. |
| LGPD | Lei Geral de Proteção de Dados (Lei 13.709/2018) | Regula o tratamento de dados pessoais. |
| CEP | Comitê de Ética em Pesquisa | Avalia pesquisas com seres humanos. |
| FDE | Formulário de enquadramento ético do curso | Indicou que o trabalho dispensa o CEP. |
| B3 | Brasil, Bolsa, Balcão | Bolsa de valores brasileira (caso 2 da motivação). |
| CETIP | Central de Custódia e Liquidação Financeira de Títulos | Registradora de títulos, hoje parte da B3. |
| Swift | *Society for Worldwide Interbank Financial Telecommunication* | Rede de mensagens entre bancos (caso 1). |
| TCC | Trabalho de Conclusão de Curso | — |
| MBA | *Master of Business Administration* | Pós-graduação *lato sensu*. |
| USP/ESALQ | Universidade de São Paulo / Escola Superior de Agricultura "Luiz de Queiroz" | Instituição do MBA. |
| exp. | Experimento | — |

---

## 1. A mensagem em três frases

1. **Qual algoritmo?** Random Forest, com rótulo independente e critério de controle, por margem
   estreita (82,2% de recall de exceção contra 80,0% do SVM e 77,0% da RL).
2. **Algoritmo ou representação?** A representação dos dados e a origem do rótulo pesaram mais. No
   experimento 1, toda a diferença entre os algoritmos vinha da sentinela 9999.
3. **A hipótese se confirmou?** Em parte. Com regra conhecida, o ML só a reproduziu. Com evidência
   ambígua, automatizou a triagem, mas não comparei com uma solução baseada em regras.

---

## 2. Ficha técnica

| Item | Valor |
| --- | --- |
| Título | Representação de dados determina o desempenho de algoritmos na conciliação contábil automatizada |
| Curso | MBA em Engenharia de Software, USP/ESALQ |
| Orientador | Emerson Aparecido Mouco Júnior |
| Natureza | Aplicada, quantitativa, implementação de algoritmos de ML |
| Algoritmos | Random Forest, SVM (núcleo RBF, calibrado), Regressão Logística |
| Dados | Sintéticos: planilha Excel de pagamentos + NFS-e em XML (padrão ABRASF) |
| Bibliotecas | Python, scikit-learn, pandas, numpy, scipy, Faker (pt_BR), lxml, openpyxl (ver [I3](#i3-bibliotecas-usadas)) |
| Testes | ≈165 testes (a monografia diz 140; cresceram depois), cobertura de ramos mínima de 97% |
| Ética | Sem participantes humanos; o FDE indicou dispensa de CEP |

---

## 3. Os três experimentos em uma tabela

| | Experimento 1 (principal) | Experimento 2 (ablação) | Experimento 3 (comparação) |
| --- | --- | --- | --- |
| *Runner* (script que executa) | `run_pipeline.py` | `run_ablation.py` | `run_comparison.py` |
| Rótulo | Regra de limiar sobre Δ dias e Δ valor | O mesmo do 1 | Verdade do gerador (*ground truth*) |
| Atributos | 7 | 7, em 4 configurações | 14 (`features_v2.py`) |
| Partição | 80% treino / 20% teste + CV de 5 dobras | Idêntica ao 1 | 60% treino / 20% validação / 20% teste + CV de 5 dobras |
| Seleção | F1-macro | F1-macro | Recall de exceção sob precisão ≥ 0,90 |
| Repetições | 1 semente (42) | 1 semente (42) | 10 sementes |
| O que mostra | RF = 1,0000: **diagnóstico**, não resultado | Vazamento medido; vantagem da RF era artefato | **Responde à pergunta** |

*Δ dias* = diferença em dias entre pagamento e emissão da nota. *Δ valor* = diferença relativa entre
valor pago e valor da nota, em %.

---

## 4. Números que você precisa saber

### Experimento 1 (cenário exact, teste com 1.504 registros)

| Métrica | RF | SVM | RL |
| --- | ---: | ---: | ---: |
| F1-macro | 1,0000 | 0,8892 | 0,8892 |
| Acurácia | 1,0000 | 0,9149 | 0,9149 |
| CV (F1-macro, média ± desvio em 5 dobras) | 1,0000 ± 0,0000 | 0,9061 ± 0,0072 | 0,9081 ± 0,0089 |
| ROC-AUC | 1,0000 | 0,9824 | 0,9877 |

- **87%** da importância da RF em Δ valor (≈0,44) e Δ dias (≈0,43).
- **7.518** linhas a partir de 7.500 pagamentos (18 colisões de CNPJ, 12 com rótulos contraditórios).
- **1.119** registros sem nota (14,9%).
- Negativos (não conciliados) no teste: **454** = 208 sem nota + 115 de valor + 131 de data.
- SVM e RL: **128 FP, 0 FN**. Todos os 128 eram divergências de **data**. Aqui "positivo" =
  conciliado, então um FP é uma divergência aprovada.
- Cenário fuzzy: 107 de 226 parciais (47,3%) foram classificados como plenamente conciliados.

### Sentinela (escore z de Δ dias, cenário exact)

| Valor | Escore z |
| --- | ---: |
| 0 dia | −0,4188 |
| 30 dias | −0,4103 |
| 9.999 (sentinela) | +2,3913 |

Média 1.490,05, desvio-padrão 3.558,25. A faixa de 0 a 30 dias cabe em **0,0084 desvio-padrão**.

### Experimento 2: ablação (F1-macro)

| Configuração | Exact RF | Exact SVM | Exact RL | Fuzzy RF | Fuzzy SVM | Fuzzy RL |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| full (os 7 originais) | 1,0000 | 0,8892 | 0,8892 | 1,0000 | 0,8672 | 0,8791 |
| sentinel_fixed (indicador no lugar da sentinela) | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 1,0000 |
| no_leak (sem Δ dias e Δ valor) | 0,7630 | **0,7837** | 0,6815 | 0,6526 | 0,6334 | 0,6540 |
| no_leak_strict (também sem ISS) | 0,4976 | 0,4111 | 0,4608 | 0,3313 | 0,2741 | 0,2618 |

- `no_leak`: detecta 208/208 sem nota; divergências detectadas: RF 1/246, SVM 22/246, RL 65/246.
- `no_leak_strict`: SVM vira classificador trivial (acurácia 0,6981 = proporção de conciliados).
- `no_leak`: RF com 245 FP e 0 FN.

### Experimento 3: comparação (média de 10 sementes × 7.500 pagamentos)

| Indicador | RF | SVM | RL |
| --- | ---: | ---: | ---: |
| **Recall da exceção** | **0,8216** | 0,8002 | 0,7698 |
| Desvio-padrão entre sementes | 0,0169 | 0,0191 | 0,0251 |
| Precisão da exceção (teste) | 0,8931 | 0,8996 | 0,9030 |
| Taxa de encaminhamento | 27,62% | 26,71% | 25,59% |
| PR-AUC | 0,9356 | 0,9258 | 0,9153 |

**Estatística**

| Teste | Resultado |
| --- | --- |
| Friedman, recall | χ² = 18,20; p = 0,00011; ranks médios RF 1,0 / SVM 2,1 / RL 2,9 |
| Friedman, PR-AUC | χ² = 18,20; p = 0,00011 (mesma ordem) |
| Friedman, precisão | χ² = 4,20; **p = 0,1225** (não rejeita equivalência) |
| Wilcoxon + Holm, recall | Diferença mediana: RF–SVM +1,44 p.p.; RF–RL +4,56 p.p.; SVM–RL +3,00 p.p.; todos com p corrigido = 0,0059 |
| Wilcoxon + Holm, precisão | Nenhuma comparação significativa (p corrigido de 0,25 a 0,56) |

**Matriz de confusão da classe de exceção, somada (15.000 pares de teste, 4.500 exceções)**

| | RF | SVM | RL |
| --- | ---: | ---: | ---: |
| Exceções detectadas | 3.697 | 3.601 | 3.464 |
| **Divergências silenciadas** | **803** | 899 | 1.036 |
| Revisões redundantes | 446 | 405 | 374 |
| Pares aprovados corretamente | 10.054 | 10.095 | 10.126 |

- RF → RL: **+233** divergências silenciadas para poupar **72** revisões.
- 1,44 p.p. ≈ **32 divergências** a mais numa carteira de 7.500 com 30% de exceções (2.250 × 1,44%).
- Melhor → pior: diferença mediana de 4,56 p.p.; diferença das médias de 5,2 p.p.
- Guarda: melhor atributo isolado **0,8173** (máximo); média de `razao_valor` 0,8131; teto 0,95.

**Recall por semente** (RF venceu nas 10; RL venceu o SVM só na semente 5)

| Semente | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RF | 0,829 | 0,820 | 0,829 | 0,840 | 0,811 | 0,851 | 0,802 | 0,796 | 0,813 | 0,824 |
| SVM | 0,793 | 0,791 | 0,824 | 0,827 | 0,764 | 0,802 | 0,793 | 0,789 | 0,798 | 0,820 |
| RL | 0,738 | 0,742 | 0,789 | 0,776 | 0,738 | 0,809 | 0,780 | 0,764 | 0,764 | 0,798 |

---

## 5. Experimento 3: desenho em detalhe

**Parâmetros** (`config.yaml`, seção `comparison`)

| Parâmetro | Valor |
| --- | --- |
| Pagamentos / fornecedores / notas por fornecedor | 7.500 / 1.500 / 5 |
| Pares verdadeiros | 70% |
| *Hard negatives* (fração dos não-pares) | 30% |
| Pares com prazo atípico / descrição não relacionada | 10% / 12% |
| Pares no mesmo município | 85% |
| Prazos de pagamento possíveis | 0, 15, 30, 45, 60 dias |
| Valor das notas | R$ 500 a R$ 50.000 |
| Alíquota de ISS | 2% a 5% |
| Tolerância dos indicadores `compat_*` | 0,05 p.p. |
| Piso de precisão / margem | 0,90 / 0,0 |
| Teto do guarda anti-vazamento | 0,95 |

**Retenções (Tabela 6)**

| Combinação | Retenção | Condição |
| --- | --- | --- |
| Nenhuma | 0% | — |
| IRRF | 1,50% | — |
| CSRF (PIS 0,65% + COFINS 3% + CSLL 1%) | 4,65% | serviços > R$ 5.000 |
| IRRF + CSRF | 6,15% | serviços > R$ 5.000 |
| ISS retido | 2% a 5% | — |
| IRRF + ISS | 1,50% + alíquota | — |
| IRRF + CSRF + ISS | 6,15% + alíquota | serviços > R$ 5.000 |
| INSS | 11% | — |

> O limite de R$ 5.000 vem da redação **revogada** pela Lei 13.137/2015. Foi mantido pela interação
> condicional que cria. Hoje, a retenção só é dispensada se o valor retido for de até R$ 10,00.

**14 atributos (Tabela 7)**

| Atributo | O que mede |
| --- | --- |
| `delta_dias` | Dias entre emissão da nota e pagamento, com sinal |
| `razao_valor` | Valor pago ÷ valor dos serviços (0,9535 = pagou 95,35% da nota) |
| `retencao_implicita_pct` | (1 − razao_valor) × 100: quanto "faltou", em %. **Colinear** com `razao_valor` |
| `valor_retido_brl` | Valor dos serviços − valor pago, em reais |
| `compat_irrf`, `compat_csrf`, `compat_irrf_csrf`, `compat_iss`, `compat_combo_iss`, `compat_inss` | Proximidade da retenção implícita a cada combinação legal (tolerância de 0,05 p.p.) |
| `acima_limite_csrf` | 1 se o valor dos serviços passa de R$ 5.000 |
| `desvio_prazo_fornecedor` | Prazo observado − mediana de prazo do fornecedor (mediana calculada só no treino) |
| `similaridade_descricao` | Similaridade do cosseno entre os TF-IDF da descrição do pagamento e da nota |
| `mesmo_municipio` | 1 se o centro de custo do pagamento fica no município da nota |

---

## 6. Os seis modos de falha silenciosa (Tabela 22)

*Modo de falha silenciosa* = defeito que não gera erro nem alerta, mas produz uma conclusão errada com
números de aparência normal.

| # | Modo | Sintoma | Conclusão falsa que sustentaria |
| --- | --- | --- | --- |
| 1 | Vazamento de rótulo (exp. 1) | Acurácia 1,0000 com desvio zero | "A RF resolve a conciliação" |
| 2 | *Scorer* na classe errada (exp. 3) | Recall de exceção do SVM em 0,088 | "O SVM não serve" |
| 3 | Atributo constante no treino (exp. 3) | Recall do SVM em 0,221, bimodal | "O SVM é instável" |
| 4 | Mesma semente nas duas fontes (exp. 1) | 7.518 linhas; 277 notas com tomador = fornecedor | "As fontes são independentes" |
| 5 | `set()` e relógio (exp. 1) | Nenhum; o teste existente passava | "É reproduzível" |
| 6 | Dois caminhos de código (exp. 1/2) | Tabelas divergindo na 4ª casa decimal | "A ablação reproduz exatamente" |

- **2 e 3 se acumulavam no SVM**: 0,088 → 0,312 (corrigido o *scorer*, a função que pontua os modelos
  na busca em grade) → 0,800 (corrigido o gerador).
- Atributo constante: desvio-padrão 0 no treino e 25,48 no teste; 83,75% das linhas de teste com
  |z| > 5, máximo de 90. Com variância zero, o padronizador mantém escala 1, os valores de teste entram
  sem normalizar e o núcleo RBF colapsa (todas as semelhanças viram praticamente zero).
- 5 dos 6 foram encontrados por **revisão crítica do código**, não pelas métricas.
- O guarda **não** teria detectado 5 dos 6. O slide 18 fala em "outros dois defeitos": são os modos 2 e
  3, que aconteceram dentro do experimento 3. As duas formulações são verdadeiras.

---

## 7. Limitações "Altas", com resposta de uma linha

| Limitação | Resposta pronta |
| --- | --- |
| Dados simulados | Mecanismos transferem, números não; próximo passo é base real rotulada por especialista. |
| Pareamento 1:1 | Eliminou a geração de candidatos; extensão N:M com Fellegi-Sunter como linha de base. |
| Sem linha de base por regras no exp. 3 | Por isso a hipótese foi confirmada só em parte; é o experimento de maior retorno. |
| Não-pares = evidência corrompida | Discrimina evidência corrompida, não contraparte errada. |
| Dificuldade é parâmetro | Outra taxa de *hard negatives* poderia mudar a ordem; varredura está na agenda. |
| Fuzzy com janelas vazias | Testou granularidade do rótulo, não tolerância. |
| Sem rotulagem humana | Não mede concordância com o julgamento contábil. |
| Limite da CSRF revogado | Mantido pela interação; declarado. |
| Guarda vê só um modo de falha | Cada instrumento só enxerga o que foi construído para ver. |
| Conciliação como regra de limiar | Na prática envolve julgamento; o modelo faz triagem, não substitui. |

**Médias e baixas que podem surgir:** validação não temporal; resíduo de escala no desvio de prazo
(desvio-padrão 13,8 no treino × 18,5 no teste); TF-IDF reajustado a cada chamada; viés de seleção do
limiar (precisão da RF no teste 0,893); 10 sementes ≠ 10 conjuntos de dados; colinearidade (14 colunas,
13 direções); sem curva de aprendizado.

---

## 8. Checklist prático (Apêndice A, resumido)

1. Nenhum atributo pode participar da regra que gerou o rótulo, nem indiretamente.
2. Acurácia > 0,98 em conciliação = hipótese de vazamento.
3. Ablação progressiva dos atributos suspeitos.
4. Indicador explícito de ausência em vez de sentinela.
5. Nenhuma coluna constante no treino; escalas comparáveis entre treino e teste.
6. Recall de exceção sob piso de precisão, com limiar calibrado na validação.
7. Matriz de confusão completa, decomposta por tipo de divergência.
8. Validação temporal quando houver dimensão temporal.
9. Revisão adversarial de código, não só verificação automatizada.
10. Reprodutibilidade testada entre processos distintos.
11. Janelas de tempo ancoradas em data explícita, nunca no relógio.
12. Sementes distintas para fontes distintas.
13. Comparar também em métrica livre de limiar (PR-AUC).
14. Margem acima do piso ao calibrar o limiar.

---

## 9. Mapa: slide → evidência na monografia

| Slide | Assunto | Onde está a evidência |
| --- | --- | --- |
| 2–5 | Motivação (Swift, B3/CETIP) | Experiência pessoal; *Considerações Iniciais* |
| 6 | Pergunta e hipótese | *Considerações Iniciais*, último parágrafo |
| 7 | Construção do projeto | Tabela 1; seções de geração e ETL |
| 8 | RF = 1,0000 | Tabelas 8 e 9 |
| 9 | Vazamento | Figura 1; seção *Circularidade* |
| 10 | Ablação | Tabela 11; Figura 6 |
| 11 | Sentinela | Tabela 10 |
| 12 | Custo dos erros | Tabela 13; NBC TA 530 |
| 13 | Experimento 3 | Tabelas 6, 7 e 14; Figuras 3 e 4 |
| 14 | Recall por algoritmo | Tabelas 15, 16 e 17 |
| 15 | Unidades de controle | Tabela 19 |
| 16 | Respostas | *Conclusão* |
| 17 | Prática | *Contribuições*; Apêndice A |
| 18 | Limitações | Tabelas 23 a 25 |

---

## 10. Atenção: pontos para não tropeçar

- **"p < 0,001" no slide 14 é o Friedman** (0,00011). Os p par a par corrigidos são **0,0059**. Não
  confunda os dois.
- **0,0059 é o menor valor possível** com 10 sementes: o Wilcoxon exato tem p mínimo de 2/2¹⁰ ≈ 0,002,
  que o Holm multiplica por 3. Ou seja, a RF venceu em todas as sementes.
- **1,44 e 4,56 p.p. são diferenças medianas**, não diferenças das médias. Pelas médias: RF − SVM =
  2,1 p.p. e RF − RL = 5,2 p.p. (o "pouco mais de 5 pontos" do roteiro). Ver
  [F9](#f9-tamanho-de-efeito-e-diferença-mediana).
- **"15.000 pagamentos"** são os pares de teste **somados** nas 10 sementes (1.500 por semente), não um
  único lote.
- **"10 bases independentes"** são 10 amostras do **mesmo** gerador. Diga "dez execuções independentes".
- **Precisão da RF no teste é 0,893, abaixo do piso.** O piso vale na validação; a explicação é a
  maldição do vencedor, e a correção (`precision_margin`) existe mas está desligada.
- **"O SVM passou à frente" sem vazamento** vale para o cenário **exact**. No fuzzy, a RL (0,6540) ficou
  ligeiramente à frente da RF (0,6526).
- **Número de testes:** a monografia diz 140; o repositório tem cerca de 165 após a revisão da suíte.
- **O guarda não teria detectado o vazamento do experimento 1**: os melhores tocos ficam em 0,9246 (Δ
  dias) e 0,9256 (Δ valor), abaixo de 0,95, porque o rótulo é uma conjunção. Não está na monografia;
  resposta preparada em [M2](perguntas-e-respostas.md#m2-seu-guarda-anti-vazamento-teria-detectado-o-vazamento-do-experimento-1).
- **"Positivo" muda de sentido entre os experimentos.** No experimento 1, positivo = conciliado (FP =
  divergência aprovada). No experimento 3, as métricas são calculadas sobre a **classe de exceção**.
  Ver [E1](#e1-matriz-de-confusão).
- **Não diga que o ML "é melhor que regras".** Isso não foi testado no experimento 3.
- **"Determina" no título**: sustente-o com o experimento 1/2; para o 3, use "pesou mais".

---

## 11. Referências-chave e o que cada uma sustenta

| Referência | Sustenta |
| --- | --- |
| Kaufman et al. (2012) | Definição de vazamento; sintoma de desempenho alto e estável |
| Breiman (2001) | Random Forest |
| Cortes e Vapnik (1995) | SVM |
| Demšar (2006) | Protocolo Friedman + post-hoc; tamanho de efeito ao lado do valor-p |
| Wilcoxon (1945); Holm (1979) | Teste pareado e correção para comparações múltiplas |
| Elkan (2001) | Aprendizado sensível a custo |
| CFC (2009), NBC TA 530 | Hierarquia eficácia × eficiência no risco de amostragem em auditoria |
| Saito e Rehmsmeier (2015) | Curva PR é mais informativa que a ROC com desbalanceamento |
| Strobl et al. (2007) | Viés da importância por impureza |
| Wolpert (1996); Fernández-Delgado et al. (2014) | Desempenho relativo depende do problema e da representação |
| Fellegi e Sunter (1969); Christen (2012) | Pareamento de registros; geração de candidatos |
| Rudin (2019) | Preferir modelos interpretáveis em decisões de alto impacto |
| Sculley et al. (2015) | Débito técnico em sistemas de ML |
| Peng (2011) | Pesquisa computacional reprodutível |
| Patki et al. (2016) | Valor de dados sintéticos |
| Pedregosa et al. (2011) | Biblioteca scikit-learn |

---

## 12. Frases-ponte

- **Para ganhar tempo:** "Boa pergunta. Deixe-me separar o que o experimento mostra do que ele não
  mostra."
- **Para assumir um limite:** "Isso não foi testado. O experimento que responderia seria…"
- **Para trazer de volta à tese:** "E isso reforça o achado central: a representação pesou mais que o
  algoritmo."
- **Para pedir tempo para consultar:** "O número exato está na Tabela N; posso conferir?"
- **Para encerrar uma resposta:** "Em resumo: [uma frase com um número]."

---

# Parte II. Conceitos para estudar

> Cada conceito traz **o que é** e, quando se aplica, **onde aparece no projeto**. Os exemplos numéricos
> usam os resultados reais do trabalho, para que o estudo sirva também de revisão dos números.

## A. Fundamentos de aprendizado de máquina

### A1. Aprendizado de máquina

**O que é.** Conjunto de técnicas em que o computador aprende um padrão a partir de exemplos, em vez de
seguir regras escritas à mão. O resultado do aprendizado é um **modelo**, uma função que recebe dados de
entrada e devolve uma resposta.

**No projeto.** Em vez de escrever a regra "conciliado se data e valor batem", o modelo recebe exemplos
de pagamentos já classificados e aprende a classificar novos.

### A2. Aprendizado supervisionado e não supervisionado

**O que é.** No **supervisionado**, cada exemplo de treino vem com a resposta certa (o rótulo), e o
modelo aprende a reproduzi-la. No **não supervisionado**, não há rótulo: o algoritmo procura estrutura
nos dados por conta própria, como grupos ou pontos anômalos.

**No projeto.** Os três algoritmos são supervisionados. A detecção de anomalias, citada como trabalho
futuro, é não supervisionada: não precisa de rótulo e, por isso, não sofre vazamento de rótulo.

### A3. Classificação, classe e rótulo

**O que é.** **Classificação** é prever a qual categoria um exemplo pertence. Cada categoria é uma
**classe**. O **rótulo** (*label*) é a classe correta de um exemplo, usada para treinar e avaliar.
Classificação **binária** tem duas classes; **multiclasse**, mais de duas.

**No projeto.** Cenário exact: binária (conciliado / não conciliado). Cenário fuzzy: três classes
(conciliado / parcialmente / não conciliado). Experimento 3: binária (par genuíno / exceção).

### A4. Atributo (*feature*)

**O que é.** Cada variável de entrada que o modelo usa para decidir. Um exemplo é descrito por um vetor
de atributos.

**No projeto.** Experimento 1: 7 atributos (Δ dias, Δ valor, valor pago, ISS, alíquota, similaridade de
descrição, `cnpj_match`). Experimento 3: 14 atributos (ver [seção 5](#5-experimento-3-desenho-em-detalhe)).

### A5. Treinamento, parâmetro e hiperparâmetro

**O que é.** **Treinar** é ajustar o modelo aos exemplos. **Parâmetros** são os valores que o próprio
treino aprende (os pesos da RL, os cortes das árvores). **Hiperparâmetros** são escolhas feitas **antes**
do treino, que o treino não ajusta sozinho (número de árvores, valor de C). Escolhê-los bem exige testar
várias opções.

### A6. Sobreajuste (*overfitting*) e generalização

**O que é.** **Generalizar** é acertar em dados novos, não vistos no treino. **Sobreajuste** é quando o
modelo decora os exemplos de treino, inclusive o ruído, e erra em dados novos. Por isso o desempenho é
sempre medido em dados separados do treino.

### A7. Partição treino / validação / teste

**O que é.** Os dados são divididos em partes com funções diferentes:
- **Treino**: usado para ajustar o modelo.
- **Validação**: usado para tomar decisões (escolher hiperparâmetros, escolher o limiar).
- **Teste**: guardado até o fim e usado **uma única vez** para medir o desempenho final. Se o teste
  influenciar qualquer decisão, o resultado fica otimista.

**No projeto.** Experimentos 1 e 2: 80% treino / 20% teste. Experimento 3: 60% / 20% / 20%, porque
precisava de validação para escolher o limiar sem tocar no teste.

### A8. Estratificação

**O que é.** Dividir os dados mantendo a mesma proporção de classes em cada parte. Sem isso, por azar, o
teste poderia ter muito menos exceções que o treino.

**No projeto.** Todas as divisões são estratificadas (≈70% conciliados em cada parte).

### A9. Validação cruzada (*k-fold*)

**O que é.** Em vez de uma única divisão, os dados de treino são divididos em *k* partes (dobras). O
modelo é treinado *k* vezes, cada vez deixando uma dobra de fora para avaliar. O resultado é a média (e o
desvio-padrão) das *k* avaliações. Dá uma estimativa mais estável do que uma única divisão.

**No projeto.** 5 dobras estratificadas. "CV 1,0000 ± 0,0000" na RF significa que ela acertou tudo nas 5
dobras, sem nenhuma variação, sinal de alarme de vazamento.

### A10. Busca em grade (*grid search*)

**O que é.** Testar todas as combinações de uma lista de hiperparâmetros, cada uma avaliada por validação
cruzada, e ficar com a melhor segundo uma métrica escolhida (o *scorer*). No scikit-learn, é o
`GridSearchCV`.

**No projeto.** RF: número de árvores {100, 200} × profundidade {sem limite, 10} = 4 combinações. SVM:
C {0,1; 1; 10}. RL: C {0,01; 0,1; 1; 10}. A métrica foi F1-macro nos experimentos 1 e 2, e precisão
média da classe de exceção no 3.

### A11. *Scorer*

**O que é.** A função que dá nota a cada combinação na busca em grade. Se o *scorer* mede a coisa
errada, a busca escolhe o modelo errado.

**No projeto.** Modo de falha 2: o *scorer* `average_precision` padrão do scikit-learn mede a classe 1
(par genuíno), mas o objetivo era a classe 0 (exceção). Corrigido, o recall do SVM foi de 0,088 para
0,312.

### A12. Desbalanceamento de classes

**O que é.** Quando uma classe é muito mais frequente que a outra. Modelos tendem a favorecer a classe
majoritária, e métricas como a acurácia ficam enganosamente altas.

**No projeto.** ≈70% conciliados e ≈30% exceções. Por isso os modelos erravam na direção de "aprovar".

### A13. Ponderação de classes (*class weight*)

**O que é.** Dar peso maior aos erros na classe minoritária durante o treino. Na opção `balanced`, o peso
de cada classe é inversamente proporcional à sua frequência: peso = n / (k × n_classe).

**No projeto.** Com 70/30: peso ≈ 0,71 para conciliado e ≈ 1,67 para exceção, ou seja, errar uma
exceção "custa" cerca de 2,3 vezes mais no treino. A RF usa `balanced_subsample`, que recalcula os pesos
na amostra de cada árvore.

### A14. Classificador trivial (classe majoritária)

**O que é.** Um "modelo" que sempre responde a classe mais comum. É a linha de base mínima: qualquer
modelo útil precisa superá-lo. Sua acurácia é igual à proporção da classe majoritária.

**No projeto.** Na ablação `no_leak_strict`, o SVM degenerou nisso: acurácia 0,6981, exatamente a
proporção de conciliados no teste (1.050 / 1.504).

### A15. Viés indutivo

**O que é.** As suposições que um algoritmo faz sobre a forma da solução. Sem suposições nenhum algoritmo
generaliza, e suposições diferentes funcionam melhor em problemas diferentes.

**No projeto.** RF: a resposta se descreve por cortes "variável ≤ limiar". SVM com RBF: pontos próximos
têm a mesma classe. RL: a fronteira é linear. O teorema da inexistência de almoço grátis
([J8](#j8-teorema-da-inexistência-de-almoço-grátis-no-free-lunch)) diz que nenhum viés é o melhor em
todos os problemas.

### A16. Semente aleatória (*random seed*)

**O que é.** Número que inicializa o gerador de números pseudoaleatórios. Com a mesma semente, a mesma
sequência de "sorteios" se repete, o que torna o experimento reproduzível.

**No projeto.** Semente 42 nos experimentos 1 e 2; sementes 0 a 9 no experimento 3, cada uma gerando
uma base completa diferente.

### A17. *Pipeline* (fluxo de processamento)

**O que é.** No sentido geral, a sequência de etapas que leva dos dados brutos ao resultado. No
scikit-learn, `Pipeline` encadeia pré-processamento e modelo num só objeto, garantindo que o
pré-processamento seja ajustado só no treino de cada dobra.

**No projeto.** SVM e RL: `StandardScaler` (padronização) → classificador. RF: só o classificador.

---

## B. Os três algoritmos, em detalhe

### B1. Árvore de decisão

**O que é.** Modelo que decide por uma sequência de perguntas do tipo "atributo ≤ limiar?". Cada pergunta
é um **nó**, e cada resposta final é uma **folha** com uma classe. No treino, em cada nó, o algoritmo
testa todos os atributos e limiares e escolhe o que mais reduz a **impureza**.

**Impureza e índice de Gini.** A impureza mede o quanto um grupo de exemplos mistura classes. O índice
de Gini é 1 − Σ pᵢ², em que pᵢ é a proporção da classe i no nó. Um nó só com conciliados tem Gini 0
(puro); um nó 50/50 tem Gini 0,5 (o mais misturado possível em duas classes).

**Propriedade importante.** Os cortes só dependem da **ordem** dos valores, não da distância entre eles.

### B2. Toco de decisão (*decision stump*)

**O que é.** Uma árvore de profundidade 1: uma única pergunta, sobre um único atributo. É o classificador
mais simples que usa um atributo.

**No projeto.** É a peça do guarda anti-vazamento: se um único corte num único atributo acerta mais de
95%, esse atributo praticamente contém o rótulo.

### B3. Random Forest (floresta aleatória)

**O que é.** Um **conjunto** (*ensemble*) de muitas árvores de decisão, cada uma diferente das outras,
cuja previsão final é a média das previsões individuais (na prática, uma votação). Proposta por Breiman
(2001).

**Como as árvores ficam diferentes:**
- **Bootstrap / bagging:** cada árvore é treinada com uma amostra sorteada **com reposição** das linhas
  de treino, do mesmo tamanho do original. Algumas linhas aparecem repetidas e outras ficam de fora.
  *Bagging* (*bootstrap aggregating*) é treinar vários modelos assim e agregar os resultados.
- **Subconjunto de atributos:** em cada nó, a árvore só pode escolher entre alguns atributos sorteados
  (no scikit-learn, por padrão, a raiz quadrada do total).

**Por que funciona.** Uma árvore sozinha sobreajusta. Árvores diferentes erram em lugares diferentes, e
a média cancela parte desses erros.

**Propriedades que importaram no trabalho:**
- Não precisa de padronização e não é afetada por transformações monotônicas
  ([C5](#c5-transformação-monotônica)), por isso a sentinela 9999 não a prejudicou.
- Cortes "Δ dias ≤ 0" **e** "Δ valor ≤ 0" reproduzem perfeitamente a regra do experimento 1, por isso
  ela chegou a 1,0000.
- Indiferente à colinearidade entre atributos.

**Hiperparâmetros no projeto:** número de árvores (100 ou 200), profundidade máxima (sem limite ou 10),
`class_weight = balanced_subsample`.

### B4. Importância de atributos por impureza

**O que é.** Medida que a RF calcula somando, em todas as árvores, quanto cada atributo reduziu a
impureza nos nós em que foi usado. As importâncias somam 1.

**Cuidado.** É enviesada a favor de atributos contínuos com muitos valores distintos (Strobl et al.,
2007), então os valores absolutos devem ser lidos com cautela.

**No projeto.** Δ valor ≈ 0,44 e Δ dias ≈ 0,43 (≈87% do total); `cnpj_match` = 0.

### B5. SVM (máquina de vetores de suporte)

**O que é.** Classificador que procura a fronteira que separa as classes com a **maior margem
possível**. Proposto por Cortes e Vapnik (1995).

**Margem e vetores de suporte.** Se duas classes podem ser separadas por uma reta, existem infinitas
retas possíveis. O SVM escolhe aquela cuja distância aos pontos mais próximos de cada lado é a maior.
Essa distância é a **margem**, e os pontos que ficam na borda da margem e "seguram" a fronteira são os
**vetores de suporte**. Os demais pontos não influenciam a fronteira.

**Margem suave e o hiperparâmetro C.** Dados reais se sobrepõem, então se permite que alguns pontos
fiquem dentro da margem ou do lado errado, com uma penalidade. **C** é o peso dessa penalidade:
- **C grande**: quase não tolera erros de treino → margem estreita, fronteira mais complexa, risco de
  sobreajuste.
- **C pequeno**: tolera mais erros → margem larga, fronteira mais simples.

**No projeto:** C ∈ {0,1; 1; 10}.

### B6. Núcleo (*kernel*) e núcleo RBF

**O que é.** O **truque do núcleo** permite ao SVM traçar fronteiras curvas. Em vez de criar
explicitamente novas variáveis, o SVM usa uma função de semelhança entre pares de pontos (o núcleo), que
equivale a trabalhar num espaço de mais dimensões, onde uma fronteira reta corresponde a uma curva no
espaço original.

**Núcleo RBF (função de base radial).** Semelhança = exp(−γ × distância²). Vale 1 para pontos idênticos
e cai para perto de 0 conforme eles se afastam. **γ (gama)** controla a rapidez dessa queda: γ grande =
só pontos muito próximos se parecem (fronteira muito recortada); γ pequeno = influência mais ampla
(fronteira mais suave). No projeto, γ ficou no padrão do scikit-learn (`scale`), calculado a partir do
número de atributos e da variância dos dados, e não foi ajustado.

**Consequência.** Como tudo depende de **distâncias**, a escala dos atributos é crítica. Por isso o SVM
usa padronização, e por isso a sentinela e o atributo constante o prejudicaram tanto: no modo de falha
3, valores de teste com |z| de até 90 ficavam tão "distantes" de tudo que todas as semelhanças RBF iam
a zero (o núcleo "colapsava").

### B7. Calibração de probabilidades

**O que é.** O SVM devolve só uma pontuação (de que lado da fronteira e a que distância), não uma
probabilidade. A **calibração** ajusta uma função que converte essa pontuação em probabilidade, usando
dados separados.

**No projeto.** `CalibratedClassifierCV` envolve o SVM. Probabilidades são necessárias para escolher o
limiar de decisão e traçar a curva PR.

### B8. Regressão Logística

**O que é.** Modelo linear para classificação. Calcula uma soma ponderada dos atributos e a transforma em
probabilidade.

**Passo a passo:**
1. **Soma ponderada:** z = b₀ + w₁x₁ + w₂x₂ + … + wₙxₙ. b₀ é o intercepto; cada wᵢ é o peso do atributo
   xᵢ.
2. **Função sigmoide (logística):** σ(z) = 1 / (1 + e⁻ᶻ). Transforma qualquer número num valor entre 0
   e 1: z = 0 → 0,5; z muito positivo → perto de 1; z muito negativo → perto de 0.
3. **Decisão:** se a probabilidade passa do limiar, prevê a classe.

**Por que é "linear".** A fronteira (onde a probabilidade é igual ao limiar) é onde z é constante, ou
seja, uma reta em 2 dimensões, um plano em 3, um **hiperplano** em mais.

**Treino: verossimilhança e perda logística.** Os pesos são escolhidos para que as probabilidades
previstas fiquem o mais próximas possível dos rótulos reais (máxima verossimilhança, equivalente a
minimizar a perda logística, ou *log-loss*). O otimizador repete ajustes até a melhora ficar abaixo de
uma **tolerância de convergência** (no projeto, até 1.000 iterações).

**Regularização e C.** Uma penalidade sobre o tamanho dos pesos evita que o modelo dependa demais de um
atributo (sobreajuste). C é o **inverso** da força da penalidade: C pequeno = mais regularização. No
projeto: C ∈ {0,01; 0,1; 1; 10}.

**Interpretabilidade e *odds*.** *Odds* (chance) = p / (1 − p); p = 0,75 → odds = 3 ("3 para 1"). Na RL,
aumentar xᵢ em uma unidade multiplica as odds por e^wᵢ. Com atributos padronizados, "uma unidade" é um
desvio-padrão. Por isso cada coeficiente tem leitura direta, o que interessa a um auditor.

**Por que precisa de padronização.** A regularização compara pesos entre atributos e só é justa se todos
estiverem na mesma escala; a convergência do otimizador também melhora.

### B9. Comparação resumida dos três

| | Random Forest | SVM (RBF) | Regressão Logística |
| --- | --- | --- | --- |
| Forma da fronteira | Degraus alinhados aos eixos | Curva livre | Reta / hiperplano |
| Precisa de padronização? | Não | Sim | Sim |
| Afetada pela sentinela? | Não | Sim | Sim |
| Produz probabilidade? | Sim (média das árvores) | Só com calibração | Sim (sigmoide) |
| Interpretabilidade | Média (importâncias) | Baixa | Alta (coeficientes) |
| Hiperparâmetros ajustados | Nº de árvores, profundidade | C | C |
| Recall de exceção (exp. 3) | 0,8216 | 0,8002 | 0,7698 |

---

## C. Representação dos dados

### C1. Representação dos dados

**O que é.** A forma como a realidade é traduzida em números para o modelo: quais atributos existem, como
são calculados, como ausências são codificadas, em que escala estão. É o tema central do trabalho.

### C2. Média, mediana e desvio-padrão

**O que é.**
- **Média**: soma dos valores ÷ quantidade. Sensível a valores extremos.
- **Mediana**: valor do meio quando os dados são ordenados. Resistente a valores extremos.
- **Desvio-padrão**: medida de quanto os valores se espalham em torno da média. Também sensível a
  extremos.

**No projeto.** A sentinela 9999 em 14,9% das linhas levou a média de Δ dias para 1.490 e o desvio para
3.558, embora os valores reais fossem de 0 a 30. A mediana não seria tão afetada, e por isso foi usada
na imputação da ablação e no prazo por fornecedor.

### C3. Padronização (escore z)

**O que é.** Transformar cada atributo para média 0 e desvio-padrão 1: z = (valor − média) / desvio.
Coloca todos os atributos na mesma escala. A média e o desvio são calculados **só no treino** e aplicados
ao teste. No scikit-learn, `StandardScaler`.

**Exemplo do projeto.** z de 0 dia = (0 − 1.490,05) / 3.558,25 = −0,4188. z de 9.999 = (9.999 −
1.490,05) / 3.558,25 = +2,3913.

**Detalhe técnico (modo de falha 3).** Se uma coluna tem desvio zero no treino, a divisão seria por zero.
O `StandardScaler` então usa escala 1, e os valores de teste passam praticamente sem normalização.

### C4. Valor-sentinela

**O que é.** Um número arbitrário usado para marcar "não existe" ou "não se aplica", como 9999 ou −1. É
uma prática comum e perigosa: para o modelo, o número é tratado como um valor real.

**No projeto.** Δ dias = 9999 e Δ valor = 100 para pagamentos sem nota. Na padronização, 9999 inflou a
média e o desvio e comprimiu a faixa útil (0 a 30 dias) em 0,0084 desvio-padrão.

### C5. Transformação monotônica

**O que é.** Transformação que preserva a ordem dos valores: se a < b antes, a < b depois. Exemplos:
padronização, logaritmo, trocar 9999 por 31. Modelos baseados em árvores são **invariantes** a elas,
porque só olham a ordem.

**No projeto.** É por isso que a RF não foi afetada pela sentinela, e SVM e RL foram.

### C6. Indicador de ausência e imputação

**O que é.** **Indicador de ausência**: coluna binária que diz explicitamente "este valor não existe"
(ex.: `tem_nota` = 0 ou 1). **Imputação**: preencher o valor ausente com um valor neutro, como a mediana.
Juntos, substituem a sentinela: o modelo sabe que o valor falta, e o preenchimento não distorce a escala.

**No projeto.** Configuração `sentinel_fixed`: indicador + imputação pela mediana dos pareados. Os três
algoritmos chegaram a 1,0000.

### C7. Artefato de escala

**O que é.** Resultado distorcido causado não pelo conteúdo dos dados, mas pela escala numérica em que
estão. No projeto houve dois: a sentinela (experimento 1) e o atributo constante no treino (experimento
3).

### C8. Variável constante e variável inerte

**O que é.** **Constante**: tem o mesmo valor em todas as linhas e não carrega informação. **Inerte**: não
ajuda a prever o rótulo, seja por ser constante, seja por ser ruído.

**No projeto.** `cnpj_match` era 1 em 100% das linhas; a similaridade de descrição era ruído no
experimento 1. No experimento 3, `desvio_prazo_fornecedor` era constante (zero) no treino quando cada
fornecedor tinha um único pagamento.

### C9. Colinearidade e redundância afim

**O que é.** Dois atributos são **colineares** quando um é função linear do outro (correlação ±1).
**Transformação afim**: multiplicar e somar constantes, como y = a·x + b. Um atributo assim não acrescenta
informação nova; a matriz fica com mais colunas do que "direções" independentes.

**No projeto.** `retencao_implicita_pct` = (1 − `razao_valor`) × 100. São 14 colunas e 13 direções. A RF
é indiferente; SVM e RL dão peso dobrado a essa direção, o que os penaliza. O efeito atua contra a
conclusão, nunca a favor.

### C10. TF-IDF e similaridade do cosseno

**O que é.**
- **TF-IDF** representa um texto como um vetor de pesos, um por palavra. **TF** (frequência do termo):
  quanto a palavra aparece no texto. **IDF** (frequência inversa nos documentos): palavras que aparecem
  em quase todos os textos ganham peso baixo; palavras raras, peso alto. O peso é TF × IDF.
- **Similaridade do cosseno** mede o ângulo entre dois vetores: 1 = mesma direção (textos com as mesmas
  palavras nas mesmas proporções), 0 = nada em comum.

**No projeto.** Compara a descrição do pagamento com a discriminação da nota. No experimento 3 virou a
terceira variável mais informativa (toco 0,7852). Limitação: o vetorizador é reajustado a cada chamada,
então não pontua um registro novo isolado.

### C11. Bimodalidade

**O que é.** Distribuição com dois "picos", ou seja, os resultados se concentram em dois valores
diferentes. Costuma indicar dois regimes distintos, e não ruído.

**No projeto.** Antes da correção, o recall do SVM no experimento 3 tinha quatro sementes perto de 0,08 e
as demais bem acima: sinal de que algo quebrava em algumas sementes (o atributo constante).

---

## D. Vazamento e verificação

### D1. Vazamento de dados / vazamento de rótulo (*data leakage* / *label leakage*)

**O que é.** Quando o modelo recebe, entre os atributos, informação que não estaria disponível no
momento real da decisão ou que deriva do próprio rótulo. O modelo parece excelente, mas está "colando".
Sintoma clássico: desempenho implausivelmente alto e estável (Kaufman et al., 2012).

**No projeto.** O rótulo era "Δ dias ≤ tolerância **e** Δ valor ≤ tolerância", e Δ dias e Δ valor eram
atributos. O modelo só precisava redescobrir a regra.

### D2. Circularidade

**O que é.** Situação em que o alvo é definido a partir das entradas, de modo que prever o alvo é
trivial. É o mecanismo do vazamento no experimento 1.

### D3. Vazamento indireto (*proxy*)

**O que é.** Um atributo que não é o rótulo, mas que carrega a mesma informação por outro caminho
(*proxy* = substituto).

**No projeto.** ISS e alíquota eram 0 exatamente quando não havia nota, então funcionavam como indicador
de "tem nota".

### D4. Vazamento transdutivo

**O que é.** Calcular uma estatística agregada (média, mediana) usando também os dados de teste. O
modelo "vê" um pouco do teste antes da avaliação.

**No projeto.** Evitado: a mediana de prazo por fornecedor é calculada só no treino.

### D5. Ablação

**O que é.** Experimento que remove ou altera **um único componente** e mantém todo o resto constante,
para medir quanto aquele componente contribui. O nome vem da medicina (remoção de tecido).

**No projeto.** Quatro configurações de atributos, com os mesmos dados, divisão, semente, grade e
validação.

### D6. Guarda anti-vazamento

**O que é.** Verificação automática que treina um toco ([B2](#b2-toco-de-decisão-decision-stump)) em cada
atributo isolado e **interrompe o programa com erro** se algum passar de 0,95 de acurácia.

**Limite.** Só detecta vazamento em **um** atributo. Não detecta vazamento por combinação de atributos
(como no experimento 1, em que os tocos ficavam em ≈0,925), nem atributos constantes (que dão
exatamente a taxa da classe majoritária).

### D7. Verdade de referência (*ground truth*)

**O que é.** A resposta correta conhecida de forma independente do modelo e dos atributos.

**No projeto.** No experimento 3, o gerador sabe qual pagamento quita qual nota e grava isso numa tabela
separada; o rótulo vem dali, não de uma regra sobre os atributos.

### D8. Dados sintéticos

**O que é.** Dados gerados por programa, seguindo regras estatísticas definidas pelo pesquisador, em vez
de coletados do mundo real. Vantagem: a verdade é conhecida e não há dados sensíveis. Desvantagem: os
padrões refletem as escolhas de quem gerou.

### D9. Revisão adversarial de código

**O que é.** Ler o código com a postura de quem procura o erro: "o que faria este número estar errado?",
em vez de "o código parece certo?".

**No projeto.** Encontrou 5 dos 6 modos de falha, que nenhuma métrica denunciava.

---

## E. Métricas de avaliação

### E1. Matriz de confusão

**O que é.** Tabela que cruza a classe real com a classe prevista. Em classificação binária, com uma
classe chamada "positiva":

| | Previsto positivo | Previsto negativo |
| --- | --- | --- |
| **Real positivo** | VP (verdadeiro positivo) | FN (falso negativo) |
| **Real negativo** | FP (falso positivo) | VN (verdadeiro negativo) |

**Atenção à convenção do projeto.**
- **Experimento 1 (Tabela 13):** positivo = **conciliado**. Um **FP** é uma divergência prevista como
  conciliada, ou seja, **aprovada indevidamente** (o erro grave). Um **FN** é um pagamento correto
  enviado à revisão (o erro barato). SVM: VN 326, FP 128, FN 0, VP 1.050.
- **Experimento 3 (Tabela 19):** as métricas são calculadas sobre a **classe de exceção**. A tabela
  usa nomes operacionais: exceções detectadas, divergências silenciadas, revisões redundantes, pares
  aprovados corretamente.

### E2. Acurácia

**O que é.** Fração de acertos: (VP + VN) / total.

**Problema.** Com desbalanceamento, engana: o classificador trivial tem 0,698 de acurácia sem detectar
nenhuma exceção.

**Exemplo (SVM, exp. 1, exact).** (326 + 1.050) / 1.504 = 0,9149.

### E3. Precisão

**O que é.** Dos que o modelo **disse** que são da classe, quantos realmente são: VP / (VP + FP).
Responde: "quando o modelo aponta, quanto posso confiar?"

**Exemplo (RF, exp. 3, classe de exceção).** 3.697 / (3.697 + 446) = 0,892: de cada 100 pagamentos
enviados à revisão, cerca de 89 eram exceções reais.

### E4. Recall (revocação, sensibilidade)

**O que é.** Dos que **realmente são** da classe, quantos o modelo encontrou: VP / (VP + FN). Responde:
"de tudo que existe, quanto foi achado?"

**Exemplo (RF, exp. 3).** 3.697 / 4.500 = 0,8216: de cada 100 divergências reais, a RF encontrou 82.

**Troca entre precisão e recall.** Baixar o limiar faz o modelo apontar mais casos: o recall sobe e a
precisão tende a cair. Subir o limiar faz o contrário.

### E5. F1 e F1-macro

**O que é.**
- **F1** = média harmônica de precisão e recall: 2 × P × R / (P + R). A média harmônica pune
  desequilíbrios: P = 1 e R = 0 dá F1 = 0, enquanto a média simples daria 0,5.
- **F1-macro** = calcula o F1 de **cada classe** separadamente e tira a média simples. Todas as classes
  pesam igual, independentemente do tamanho, o que impede a classe majoritária de dominar a nota.

**Exemplo completo (SVM, exp. 1, exact; VN 326, FP 128, FN 0, VP 1.050):**
- Classe conciliado: P = 1.050 / 1.178 = 0,8913; R = 1.050 / 1.050 = 1,0000; F1 = 0,9426.
- Classe não conciliado: P = 326 / 326 = 1,0000; R = 326 / 454 = 0,7181; F1 = 0,8359.
- **F1-macro** = (0,9426 + 0,8359) / 2 = **0,8892**, o número da Tabela 8.
- Precisão-macro = (0,8913 + 1) / 2 = 0,9457; recall-macro = (1 + 0,7181) / 2 = 0,8590.

**Limitação no domínio.** O F1-macro é **simétrico**: trata como equivalentes os dois tipos de erro, que
em conciliação têm custos muito diferentes. Por isso foi trocado no experimento 3.

### E6. Limiar de decisão e ponto de operação

**O que é.** O modelo produz uma probabilidade; o **limiar** é o valor a partir do qual ela vira "sim".
O padrão é 0,5, mas pode ser qualquer valor. Cada limiar dá um par (precisão, recall); o par escolhido é
o **ponto de operação**.

**No projeto.** No experimento 3, o limiar de cada algoritmo é escolhido na validação: o de maior recall
de exceção entre os que atingem precisão ≥ 0,90. Depois é aplicado ao teste sem reajuste.

### E7. Curva ROC e ROC-AUC

**O que é.** A curva ROC traça, para **todos** os limiares possíveis:
- no eixo vertical, a **taxa de verdadeiros positivos** (TPR, igual ao recall): VP / (VP + FN);
- no eixo horizontal, a **taxa de falsos positivos** (FPR): FP / (FP + VN), a fração dos negativos que
  foram alarmados indevidamente.

A **ROC-AUC** é a área sob essa curva. Interpretação: a probabilidade de que um exemplo positivo sorteado
receba pontuação maior que um negativo sorteado. 0,5 = sorteio; 1,0 = ordenação perfeita.

**Por que é otimista com desbalanceamento.** O denominador da FPR é o total de negativos. Quando eles são
muitos, mesmo um número grande de falsos positivos vira uma FPR pequena, e a curva parece boa.

**No projeto.** SVM no exp. 1: ROC-AUC 0,9824 com F1-macro de só 0,8892 (Saito e Rehmsmeier, 2015).

### E8. Curva PR e PR-AUC (precisão média)

**O que é.** A curva precisão-recall traça precisão (vertical) × recall (horizontal) para todos os
limiares. A **PR-AUC** resume a curva num número; no projeto, é calculada como **precisão média**
(*average precision*): a média das precisões em cada ponto de recall, ponderada pelo ganho de recall.

**Por que é melhor aqui.** Foca na classe de interesse e não usa os verdadeiros negativos, então não é
inflada pela classe majoritária. A linha de base é a **prevalência** da classe, isto é, a fração de
exemplos que pertencem a ela: como 30% dos pares são exceções, um modelo que pontuasse ao acaso teria
PR-AUC ≈ 0,30.

**Por que importa na comparação.** É **livre de limiar**: resume a qualidade da ordenação em todos os
pontos. Como a RF também venceu na PR-AUC, sua vantagem não é efeito do limiar escolhido.

### E9. Classe de exceção e recall de exceção

**O que é.** A **classe de exceção** é a dos pares que **não** se conciliam, aquilo que o controle
precisa detectar. O **recall de exceção** é a fração das divergências reais que o modelo detecta. É a
métrica primária do experimento 3.

### E10. Piso de precisão e margem

**O que é.** O **piso** é a precisão mínima exigida na classe de exceção (0,90): no máximo 1 alarme falso
em cada 10 itens enviados à revisão. A **margem** (`precision_margin`) exige um valor um pouco acima do
piso na validação, para compensar a maldição do vencedor; está implementada e desligada (0,0).

### E11. Taxa de encaminhamento

**O que é.** Fração dos pagamentos que o modelo envia para revisão humana: (VP + FP) / total na classe de
exceção. É o **custo operacional** do ganho de detecção.

**Exemplo (RF).** (3.697 + 446) / 15.000 = 27,62%.

### E12. Maldição do vencedor (viés de seleção)

**O que é.** Quando se escolhe o melhor entre muitos candidatos medidos com ruído, o escolhido tende a
ser um que teve sorte na medição. Fora da amostra, seu desempenho cai.

**No projeto.** O limiar é o melhor entre milhares que passam no piso na validação, então tende a ser um
que passou "por pouco e por sorte". Resultado: precisão da RF de 0,893 no teste, abaixo do piso.

### E13. Aprendizado sensível a custo

**O que é.** Abordagem em que os diferentes erros têm custos diferentes e o modelo, ou sua regra de
decisão, é ajustado para minimizar o custo total, não o número de erros (Elkan, 2001).

**No projeto.** Implementado de forma indireta: em vez de uma matriz de custos em reais (que exigiria
valores sem base empírica), usa-se recall de exceção sob piso de precisão.

---

## F. Estatística

### F1. Hipótese nula e valor-p

**O que é.** A **hipótese nula** (H₀) é a afirmação de "nenhuma diferença" (ex.: os três algoritmos têm o
mesmo desempenho). O **valor-p** é a probabilidade de observar um resultado tão extremo quanto o obtido
**se H₀ fosse verdadeira**. Valor-p pequeno = resultado improvável sob H₀ = evidência contra ela.

**O que o valor-p não é.** Não é a probabilidade de H₀ ser verdadeira, nem mede o tamanho da diferença.

### F2. Nível de significância (α)

**O que é.** O limite combinado antes do teste: se p < α, rejeita-se H₀. No projeto, α = 0,05, ou seja,
aceita-se 5% de chance de declarar diferença onde não há.

### F3. Teste paramétrico e não paramétrico

**O que é.** **Paramétrico**: supõe uma forma para a distribuição dos dados, geralmente normal (ex.:
teste t). **Não paramétrico**: não supõe forma; trabalha com a **ordem** (postos) dos valores (ex.:
Wilcoxon, Friedman). Com poucas observações, não dá para verificar a normalidade com segurança, e o
não paramétrico é mais seguro.

### F4. Teste t pareado

**O que é.** Compara as médias de duas medições feitas nas mesmas unidades (aqui, as mesmas sementes),
supondo que as diferenças sigam distribuição normal. **Não usado** no projeto; o Wilcoxon é a alternativa
não paramétrica.

### F5. Teste de Wilcoxon de postos sinalizados

**O que é.** Teste não paramétrico para comparar dois algoritmos medidos nas mesmas unidades (pareado).

**Como funciona:**
1. Calcula a diferença em cada semente (ex.: recall da RF − recall do SVM).
2. Ordena as diferenças pelo valor absoluto e dá postos (1 para a menor, 10 para a maior).
3. Soma os postos das diferenças positivas e os das negativas.
4. Se um algoritmo vence quase sempre, e por diferenças grandes, uma das somas fica muito menor que a
   outra, e o valor-p é pequeno.

**Valor-p mínimo com 10 sementes.** Se o algoritmo vence nas 10, não há resultado mais extremo possível.
São 2¹⁰ = 1.024 combinações de sinais igualmente prováveis sob H₀, e só 2 são tão extremas (todas
positivas ou todas negativas), então p = 2 / 1.024 ≈ **0,0020**. É o p bruto de RF × SVM e RF × RL.

### F6. Teste de Friedman e teste omnibus

**O que é.** Teste não paramétrico para comparar **três ou mais** algoritmos medidos nas mesmas
unidades. É um teste **omnibus** ("para todos"): pergunta se **há alguma diferença** entre eles, sem dizer
qual.

**Como funciona:**
1. Em cada semente, ordena os algoritmos (1 = melhor, 3 = pior).
2. Calcula o **rank médio** de cada algoritmo nas 10 sementes.
3. Se todos fossem equivalentes, os ranks médios seriam parecidos (≈2). Quanto mais se afastam, maior a
   estatística **χ²** (qui-quadrado).

**Cálculo do projeto (recall).** Ranks médios: RF 1,0; SVM 2,1; RL 2,9. χ² = [12N / (k(k+1))] × [Σ R² −
k(k+1)²/4] = 10 × (1 + 4,41 + 8,41 − 12) = **18,20**, com k − 1 = 2 graus de liberdade → p = 0,00011.

**Graus de liberdade.** Número de valores que podem variar livremente; aqui, k − 1 = 2 (com três ranks
médios, o terceiro é determinado pelos outros dois).

### F7. Teste *post-hoc*

**O que é.** Teste feito **depois** de o omnibus rejeitar a equivalência, para descobrir **quais** pares
diferem. Fazer o *post-hoc* sem o omnibus aumenta o risco de falsos achados. Protocolo recomendado por
Demšar (2006): Friedman primeiro, depois comparações par a par.

**No projeto.** Wilcoxon par a par, com correção de Holm.

### F8. Comparações múltiplas, Bonferroni e Holm

**O que é.** Cada teste tem 5% de chance de falso alarme. Fazendo três testes, a chance de **pelo menos
um** falso alarme sobe (taxa de erro familiar). As correções ajustam os valores-p para manter essa taxa
em 5%.
- **Bonferroni**: multiplica cada p pelo número de testes (m). Simples e conservador.
- **Holm**: ordena os p do menor para o maior e multiplica o menor por m, o segundo por m − 1, e assim
  por diante, sem deixar um p ajustado ficar menor que o anterior. Controla o mesmo erro com mais
  poder que Bonferroni.

**Cálculo do projeto (recall).** p brutos: 0,0020; 0,0020; 0,0039.
- 1º: 0,00195 × 3 = 0,0059.
- 2º: 0,00195 × 2 = 0,0039 → sobe para 0,0059 (não pode ser menor que o anterior).
- 3º: 0,0039 × 1 = 0,0039 → sobe para 0,0059.

Por isso os três ficam em 0,0059.

### F9. Tamanho de efeito e diferença mediana

**O que é.** **Tamanho de efeito** mede **quão grande** é a diferença, independentemente da
significância. Um p pequeno diz que a diferença é consistente, não que é grande. Demšar (2006) recomenda
reportar os dois.

**No projeto.** O tamanho de efeito é a **diferença mediana pareada**: calcula-se a diferença em cada
semente e toma-se a mediana. RF − SVM: as 10 diferenças, ordenadas, são 0,4; 0,5; 0,7; 0,9; 1,3; 1,5;
2,9; 3,6; 4,7; 4,9 p.p. → mediana ≈ **1,44 p.p.** A diferença das médias (0,8216 − 0,8002 = 2,1 p.p.)
é outro número, puxado pelas sementes com diferença grande.

### F10. Pontos percentuais × porcentagem

**O que é.** De 80% para 82% são **2 pontos percentuais** (diferença absoluta), mas um aumento de **2,5%**
(diferença relativa: 2 / 80). O trabalho usa sempre p.p.

### F11. Significância estatística × relevância prática

**O que é.** Uma diferença pode ser estatisticamente significativa e pequena demais para importar. A
relevância se julga traduzindo a diferença em consequências.

**No projeto.** RF × SVM: significativa (p = 0,0059), mas 1,44 p.p. ≈ 32 divergências a mais em 7.500
pagamentos. Por isso interpretabilidade e custo podem pesar mais na escolha.

### F12. Estabilidade e reamostragem

**O que é.** **Reamostragem** é repetir o experimento com novas amostras do mesmo processo. **Estabilidade**
é o resultado se manter entre as repetições.

**No projeto.** As 10 sementes são 10 amostras do **mesmo** gerador: os testes mostram que a ordem é
estável, não que se generaliza para outros tipos de dados.

---

## G. Pareamento de registros (*record linkage*)

### G1. Pareamento de registros

**O que é.** Área que estuda como decidir quais registros de duas fontes se referem à mesma entidade
(mesma pessoa, mesma transação). A conciliação é um caso particular.

### G2. Par candidato e geração de candidatos (*blocking*)

**O que é.** O objeto de decisão é o **par** (registro i da fonte A, registro j da fonte B). Comparar
todos com todos cresce **quadraticamente** (10.000 × 10.000 = 100 milhões de pares). **Blocking** é
restringir as comparações a pares plausíveis (ex.: mesmo CNPJ, mesmo mês), o que é o núcleo computacional
do problema.

**No projeto.** Eliminado: o desenho é 1:1, cada pagamento já vem com sua nota candidata.

### G3. Modelo de Fellegi-Sunter

**O que é.** Modelo probabilístico clássico de pareamento (1969). Para cada par candidato, compara os
campos (nome, data, valor) e combina as evidências num escore; acima de um limiar é par, abaixo não é,
e no meio vai para revisão humana. Sugerido como linha de base para a extensão N:M.

### G4. Correspondência 1:1 e N:M

**O que é.** **1:1**: cada pagamento corresponde a exatamente uma nota. **N:M**: um pagamento pode quitar
várias notas (pagamento agrupado) e uma nota pode ser paga em várias vezes (parcelas). Na prática, N:M é
comum.

### G5. *Hard negatives* e *soft negatives*

**O que é.** **Negativo difícil** (*hard negative*): não-par que se parece muito com um par verdadeiro.
**Negativo fácil** (*soft*): não-par óbvio.

**No projeto.** 30% dos não-pares têm diferença de valor igual a uma retenção legal; não se resolvem pelo
valor e exigem outras evidências (prazo, texto, município).

### G6. Evidência corrompida × contraparte errada

**O que é.** No projeto, um não-par é o **mesmo** pagamento com algumas evidências alteradas. Na
conciliação real, o erro típico também inclui o pagamento ser comparado com a nota de **outro**
fornecedor. São problemas diferentes, e só o primeiro foi testado.

---

## H. Domínio contábil, fiscal e regulatório

### H1. Conciliação contábil

**O que é.** Conferir se os registros da contabilidade batem com documentos e registros externos
(extratos, notas, contratos), para identificar erros, fraudes e garantir saldos corretos.

**No projeto.** Pagamentos a fornecedores × notas fiscais de serviço.

### H2. Controle interno

**O que é.** Conjunto de procedimentos de uma organização para garantir que as operações estejam
corretas, autorizadas e registradas. A conciliação é um controle interno.

### H3. Auditoria e NBC TA 530

**O que é.** **Auditoria** é o exame independente dos registros para opinar sobre sua confiabilidade. A
**NBC TA 530** (Resolução CFC nº 1.222/2009) trata de **amostragem em auditoria** e define o **risco de
amostragem**: chegar a uma conclusão errada por examinar só uma amostra. Ela distingue os dois erros:
- Concluir que **não há** distorção relevante quando **há**: afeta a **eficácia** da auditoria (o
  problema passa).
- Concluir que **há** distorção quando **não há**: afeta só a **eficiência** (gera trabalho extra).

**No projeto.** Divergência silenciada = erro de eficácia; revisão redundante = erro de eficiência. É a
base normativa para priorizar o recall de exceção.

### H4. NFS-e, ABRASF e XML

**O que é.** A **NFS-e** é a nota fiscal eletrônica de prestação de serviços, de competência municipal.
A **ABRASF** publica o modelo e o leiaute XML nacional que os municípios seguem. **XML** é um formato de
texto em que cada dado fica entre marcações (`<ValorServicos>1000.00</ValorServicos>`).

### H5. CNPJ e dígito verificador

**O que é.** O **CNPJ** tem 14 posições: 8 da raiz (empresa), 4 da filial e 2 **dígitos verificadores**,
calculados a partir dos 12 primeiros para detectar erros de digitação. A IN RFB 2.229/2024 criou um
formato alfanumérico para novas inscrições a partir de julho de 2026; o simulador usa só o numérico.

**No projeto.** Gerados com dígitos calculados (e não sorteados), para que a validação na limpeza fosse
real.

### H6. Código de município (IBGE) e item da lista de serviços

**O que é.** **Código de município**: número oficial de 7 dígitos do IBGE que identifica cada município.
**Item da lista de serviços**: classificação do serviço segundo a lista anexa à LC 116/2003, que define
o que é tributado pelo ISS.

### H7. Prestador, tomador e competência

**O que é.** **Prestador**: quem presta o serviço e emite a nota (o fornecedor). **Tomador**: quem
contrata e paga. **Competência**: o período a que o fato se refere (mês da prestação), que pode diferir
da data de pagamento.

**No projeto.** O modo de falha 4 gerou 277 notas em que o tomador era um dos fornecedores, situação
impossível no cenário simulado.

### H8. Retenção na fonte

**O que é.** Obrigação de o **tomador** descontar parte do valor do serviço e recolher diretamente ao
fisco, em nome do prestador. Por isso o valor pago é **menor** que o valor da nota, legitimamente.

**No projeto.** É o que torna o experimento 3 difícil: uma diferença de valor pode ser retenção legal.

### H9. ISS

**O que é.** **Imposto Sobre Serviços de Qualquer Natureza**, municipal (LC 116/2003), com alíquota de
2% a 5%. Pode ser retido pelo tomador.

### H10. IRRF

**O que é.** **Imposto de Renda Retido na Fonte**. Sobre serviços profissionais, alíquota de 1,5%
(Decreto 9.580/2018, o Regulamento do Imposto de Renda).

### H11. CSRF (PIS, COFINS, CSLL)

**O que é.** **Contribuições Sociais Retidas na Fonte**, previstas no art. 30 da Lei 10.833/2003:
- **PIS** (Programa de Integração Social): 0,65%;
- **COFINS** (Contribuição para o Financiamento da Seguridade Social): 3%;
- **CSLL** (Contribuição Social sobre o Lucro Líquido): 1%;
- Total: **4,65%**.

**Limite de R$ 5.000.** A dispensa para valores até R$ 5.000 foi incluída pela Lei 10.925/2004 e
**revogada** pela Lei 13.137/2015. Hoje a retenção incide independentemente do valor e só é dispensada
quando o valor retido for de até R$ 10,00. O simulador mantém o limite antigo porque ele cria uma
interação não linear (a retenção esperada depende do valor da nota).

### H12. INSS (retenção previdenciária)

**O que é.** Retenção de **11%** para a Previdência Social sobre serviços prestados mediante cessão de
mão de obra ou empreitada (Lei 8.212/1991).

### H13. Prazo de pagamento do fornecedor

**O que é.** Número de dias que uma empresa costuma levar entre receber a nota e pagar um fornecedor.
Cada fornecedor tende a ter um prazo característico.

**No projeto.** Sorteado uma vez por fornecedor entre 0, 15, 30, 45 e 60 dias; 10% dos pares fogem dele.

### H14. Sigilo bancário, LGPD, CEP e FDE

**O que é.**
- **Sigilo bancário** (LC 105/2001): instituições financeiras não podem divulgar operações de clientes.
- **LGPD** (Lei 13.709/2018): regula o tratamento de dados pessoais.
- **CEP**: comitê que avalia pesquisas com seres humanos.
- **FDE**: formulário do curso que enquadra eticamente o projeto; neste trabalho, indicou dispensa do
  CEP (sem participantes, dados sintéticos).

**No projeto.** Explicam por que não foram usados dados reais das instituições.

### H15. Swift, B3 e CETIP (motivação)

**O que é.** **Swift**: rede global de mensagens padronizadas entre bancos (transferências
internacionais). **B3**: a bolsa de valores brasileira. **CETIP**: antiga registradora e custodiante de
títulos de renda fixa, incorporada à B3 em 2017.

---

## I. Engenharia de software e reprodutibilidade

### I1. ETL (extração, transformação e carga)

**O que é.** Processo que **extrai** dados de várias fontes, **transforma** (limpa, padroniza, une) e
**carrega** num formato único para uso.

**No projeto.** Extração: lê a planilha Excel e os XML. Transformação: remove a máscara do CNPJ, valida
dígitos, converte datas e valores, une as fontes pelo CNPJ, rotula. Carga: grava CSV em
`data/processed/`.

### I2. Formatos e estruturas de dados

**O que é.**
- **CSV**: tabela em texto, uma linha por registro, colunas separadas por vírgula.
- **Excel (.xlsx)**: planilha eletrônica.
- **YAML** (`config.yaml`): formato de texto legível para configurações.
- **DataFrame**: tabela em memória do pandas, com linhas e colunas nomeadas.
- **Conjunto (`set`) em Python**: coleção sem repetição e **sem ordem garantida**.

### I3. Bibliotecas usadas

| Biblioteca | Para quê |
| --- | --- |
| Python | Linguagem do projeto |
| scikit-learn | Algoritmos, padronização, busca em grade, métricas (Pedregosa et al., 2011) |
| pandas | Tabelas (DataFrames), leitura e escrita de CSV |
| numpy | Cálculo numérico com vetores e matrizes |
| scipy | Testes estatísticos (Friedman, Wilcoxon) |
| Faker (pt_BR) | Gerar dados fictícios realistas em português (nomes, textos) |
| lxml | Ler e gerar XML |
| openpyxl | Ler e gerar planilhas Excel |
| matplotlib, seaborn | Gráficos |
| joblib | Salvar modelos treinados e paralelizar o treino |
| pytest, pytest-cov | Rodar testes e medir cobertura |

### I4. *Runner*

**O que é.** Script de entrada que executa um experimento inteiro de uma vez (`run_pipeline.py`,
`run_ablation.py`, `run_comparison.py`, `run_figures.py`).

### I5. Configuração externalizada

**O que é.** Manter todos os parâmetros num arquivo separado do código, em vez de números fixos espalhados
nos módulos. Mudar um experimento não exige mudar código, e o arquivo documenta exatamente o que foi
rodado.

### I6. Reprodutibilidade

**O que é.** Capacidade de obter **os mesmos resultados** rodando o mesmo código com a mesma configuração,
em outro momento ou máquina (Peng, 2011).

**No projeto.** Sementes fixas, configuração única, data de referência fixa. A ablação reproduziu o
experimento 1 até a 4ª casa decimal mesmo com bibliotecas mais novas.

### I7. Gerador pseudoaleatório e semente de *hash*

**O que é.**
- **Gerador pseudoaleatório**: algoritmo que produz números com aparência aleatória a partir de uma
  semente. Duas instâncias com a mesma semente produzem a **mesma** sequência (modo de falha 4: as duas
  fontes compartilhavam a sequência).
- **Semente de *hash***: o Python embaralha internamente a ordem de conjuntos de texto com uma semente
  sorteada **a cada execução do interpretador** (`PYTHONHASHSEED`). Por isso `list(set(...))` pode dar
  ordens diferentes em execuções diferentes (modo de falha 5).

### I8. Janela de datas ancorada no relógio

**O que é.** Gerar datas relativas a "hoje" faz os dados mudarem conforme o dia de execução. A correção é
ancorar numa data fixa da configuração (`reference_date: 2026-06-14`).

### I9. Testes automatizados

**O que é.**
- **Teste unitário**: verifica uma função isolada.
- **Teste de integração**: verifica várias partes funcionando juntas (aqui, os pipelines de ponta a
  ponta em configurações pequenas).
- **Teste de regressão**: garante que um defeito já corrigido não volte.
- **Padrão GWT** (*given-when-then*, dado-quando-então): nome do teste no formato
  `test_given_<contexto>_when_<ação>_then_<resultado>`, que descreve o cenário.

### I10. Cobertura de ramos

**O que é.** Percentual de caminhos de decisão do código (cada lado de cada `if`) que os testes
executam. O projeto exige no mínimo 97%; abaixo disso, a verificação falha.

### I11. Integração contínua: *lint* e *build*

**O que é.** **Integração contínua (CI)**: verificações automáticas a cada alteração. **Lint**: análise
estática que aponta problemas de estilo e erros prováveis sem executar o código. **Build**: empacotar o
projeto. No projeto, o *build* gera o pacote-fonte (*sdist*) e o pacote instalável (*wheel*), instala a
*wheel* num ambiente isolado e roda toda a suíte com cobertura.

### I12. Controle de versão: Git, *pull request*, Forgejo e GitHub

**O que é.** **Git** registra o histórico de alterações. Um ***pull request*** (PR) é um pedido para
incorporar uma alteração ao ramo principal, com revisão. **Forgejo** é a plataforma onde o repositório
vive; o **GitHub** é um espelho somente leitura.

### I13. Débito técnico em ML

**O que é.** Custo futuro gerado por atalhos de hoje. Sculley et al. (2015) mostram que sistemas de ML
acumulam débito específico: configurações espalhadas, dependências ocultas de dados, vários caminhos de
código para o mesmo cálculo (modo de falha 6).

### I14. SQL e JOIN

**O que é.** **SQL** é a linguagem de consulta a bancos relacionais. **JOIN** combina duas tabelas por uma
chave comum. Um "LEFT JOIN pagamentos × notas por CNPJ" mostra, numa linha, quais pagamentos não têm nota.

**No projeto.** Sem vazamento, os modelos do experimento 1 só detectavam ausência de nota, o que um JOIN
já faz.

### I15. Validação temporal e deriva

**O que é.** **Validação temporal**: treinar com dados do passado e testar com dados posteriores, como
acontece em produção. A validação cruzada comum embaralha tudo e pode treinar com o futuro. **Deriva**
(*drift*): mudança na distribuição dos dados ao longo do tempo (novas regras fiscais, novos
fornecedores), que degrada o modelo.

### I16. Mediana *leave-one-out*

**O que é.** Calcular a estatística de um grupo **excluindo** a própria linha. Para o prazo do fornecedor,
cada pagamento seria comparado com a mediana dos **outros** pagamentos do mesmo fornecedor. Eliminaria o
resíduo de escala que persiste no experimento 3.

---

## J. Alternativas citadas nas respostas

### J1. *Gradient boosting*, XGBoost e LightGBM

**O que é.** Conjunto de árvores treinadas **em sequência**, cada uma corrigindo os erros das anteriores
(diferente da RF, em que as árvores são independentes). XGBoost e LightGBM são implementações
populares e rápidas. Costumam ser muito fortes em dados tabulares.

### J2. Redes neurais

**O que é.** Modelos formados por camadas de unidades que fazem somas ponderadas seguidas de funções não
lineares. Muito fortes em imagem, áudio e texto; em dados tabulares pequenos, costumam não superar
árvores e são menos interpretáveis.

### J3. IA generativa e LLM

**O que é.** Modelos que geram conteúdo novo (texto, imagem). Um **LLM** é um modelo de linguagem treinado
em grandes volumes de texto. Úteis para ler documentos e textos livres, mas a decisão de conciliar precisa
ser auditável.

### J4. Detecção de anomalias, *Isolation Forest* e *autoencoder*

**O que é.** **Detecção de anomalias**: encontrar registros que fogem do padrão, sem rótulo
(não supervisionado). ***Isolation Forest***: isola pontos com cortes aleatórios; anomalias são isoladas
com poucos cortes. ***Autoencoder***: rede neural que aprende a reconstruir os dados normais; registros
mal reconstruídos são suspeitos.

### J5. Linha de base por regras

**O que é.** Uma solução de referência feita só de regras explícitas, para comparar com o ML. No projeto,
seria: retenção dentro de combinação legal, prazo dentro da norma do fornecedor, município coincidente,
similaridade acima de um limiar. É o experimento que falta para testar a hipótese.

### J6. Curva de aprendizado

**O que é.** Gráfico do desempenho em função do tamanho do treino. Mostra quantos dados são necessários e
se mais dados ainda ajudariam. Não foi feita.

### J7. Interpretabilidade

**O que é.** Capacidade de entender e explicar por que o modelo tomou uma decisão. Rudin (2019) defende
usar modelos interpretáveis em decisões de alto impacto, em vez de explicar modelos opacos depois.

### J8. Teorema da inexistência de almoço grátis (*no free lunch*)

**O que é.** Resultado teórico (Wolpert, 1996): considerando todos os problemas possíveis, nenhum
algoritmo é melhor que outro em média. Um algoritmo só é melhor **para um tipo de problema e de
representação**. Fernández-Delgado et al. (2014) testaram 179 classificadores em 121 conjuntos de dados e
chegaram a conclusão compatível na prática.
