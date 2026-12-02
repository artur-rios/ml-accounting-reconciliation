# Material de apoio para a defesa

> Consulta rápida durante a apresentação. Respostas completas às perguntas da banca estão em
> [`perguntas-e-respostas.md`](perguntas-e-respostas.md); o roteiro falado, em [`roteiro.md`](roteiro.md).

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
| Stack | Python, scikit-learn, pandas, numpy, scipy, Faker (pt_BR), lxml, openpyxl |
| Testes | ≈165 testes (a monografia diz 140; cresceram depois), cobertura de ramos mínima de 97% |
| Ética | Sem participantes humanos; FDE indicou dispensa de CEP |

---

## 3. Os três experimentos em uma tabela

| | Experimento 1 (principal) | Experimento 2 (ablação) | Experimento 3 (comparação) |
| --- | --- | --- | --- |
| *Runner* | `run_pipeline.py` | `run_ablation.py` | `run_comparison.py` |
| Rótulo | Regra de limiar sobre Δ dias e Δ valor | O mesmo do 1 | Verdade do gerador |
| Atributos | 7 | 7 em 4 configurações | 14 (`features_v2.py`) |
| Partição | 80/20 + CV 5 dobras | Idêntica ao 1 | 60/20/20 + CV 5 dobras |
| Seleção | F1-macro | F1-macro | Recall de exceção sob precisão ≥ 0,90 |
| Repetições | 1 semente (42) | 1 semente (42) | 10 sementes |
| O que mostra | RF = 1,0000: **diagnóstico**, não resultado | Vazamento medido; vantagem da RF = artefato | **Responde à pergunta** |

---

## 4. Números que você precisa saber

### Experimento 1 (cenário exact, teste com 1.504 registros)

| Métrica | RF | SVM | RL |
| --- | ---: | ---: | ---: |
| F1-macro | 1,0000 | 0,8892 | 0,8892 |
| Acurácia | 1,0000 | 0,9149 | 0,9149 |
| CV (F1) | 1,0000 ± 0,0000 | 0,9061 ± 0,0072 | 0,9081 ± 0,0089 |
| ROC-AUC | 1,0000 | 0,9824 | 0,9877 |

- **87%** da importância da RF em Δ valor (≈0,44) e Δ dias (≈0,43).
- **7.518** linhas a partir de 7.500 pagamentos (18 colisões de CNPJ, 12 com rótulos contraditórios).
- **1.119** registros sem nota (14,9%).
- Negativos no teste: **454** = 208 sem nota + 115 de valor + 131 de data.
- SVM e RL: **128 FP, 0 FN**. Todos os 128 eram divergências de **data**.
- Fuzzy: 107 de 226 parciais (47,3%) foram classificados como plenamente conciliados.

### Sentinela (escore z de Δ dias, exact)

| Valor | Escore z |
| --- | ---: |
| 0 dia | −0,4188 |
| 30 dias | −0,4103 |
| 9.999 (sentinela) | +2,3913 |

Média 1.490,05, desvio 3.558,25. A faixa de 0 a 30 dias cabe em **0,0084 desvio-padrão**.

### Experimento 2: ablação (F1-macro)

| Configuração | Exact RF | Exact SVM | Exact RL | Fuzzy RF | Fuzzy SVM | Fuzzy RL |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| full | 1,0000 | 0,8892 | 0,8892 | 1,0000 | 0,8672 | 0,8791 |
| sentinel_fixed | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 1,0000 |
| no_leak | 0,7630 | **0,7837** | 0,6815 | 0,6526 | 0,6334 | 0,6540 |
| no_leak_strict | 0,4976 | 0,4111 | 0,4608 | 0,3313 | 0,2741 | 0,2618 |

- `no_leak`: detecta 208/208 sem nota; divergências detectadas: RF 1/246, SVM 22/246, RL 65/246.
- `no_leak_strict`: SVM vira classificador trivial (acurácia 0,6981 = proporção de conciliados).
- `no_leak`: RF com 245 FP e 0 FN.

### Experimento 3: comparação (média de 10 sementes × 7.500 pagamentos)

| Indicador | RF | SVM | RL |
| --- | ---: | ---: | ---: |
| **Recall da exceção** | **0,8216** | 0,8002 | 0,7698 |
| Desvio entre sementes | 0,0169 | 0,0191 | 0,0251 |
| Precisão da exceção (teste) | 0,8931 | 0,8996 | 0,9030 |
| Taxa de encaminhamento | 27,62% | 26,71% | 25,59% |
| PR-AUC | 0,9356 | 0,9258 | 0,9153 |

**Estatística**

| Teste | Resultado |
| --- | --- |
| Friedman, recall | χ² = 18,20; p = 0,00011; ranks RF 1,0 / SVM 2,1 / RL 2,9 |
| Friedman, PR-AUC | χ² = 18,20; p = 0,00011 (mesma ordem) |
| Friedman, precisão | χ² = 4,20; **p = 0,1225** (não rejeita equivalência) |
| Wilcoxon + Holm, recall | RF–SVM +1,44 p.p.; RF–RL +4,56 p.p.; SVM–RL +3,00 p.p.; todos p_Holm = 0,0059 |
| Wilcoxon + Holm, precisão | Nenhuma comparação significativa (p_Holm 0,25 a 0,56) |

**Matriz de confusão somada (15.000 pares de teste, 4.500 exceções)**

| | RF | SVM | RL |
| --- | ---: | ---: | ---: |
| Exceções detectadas | 3.697 | 3.601 | 3.464 |
| **Divergências silenciadas** | **803** | 899 | 1.036 |
| Revisões redundantes | 446 | 405 | 374 |
| Pares aprovados corretamente | 10.054 | 10.095 | 10.126 |

- RF → RL: **+233** divergências silenciadas para poupar **72** revisões.
- 1,44 p.p. ≈ **32 divergências** a mais numa carteira de 7.500 com 30% de exceções.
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
| Teto do guarda | 0,95 |

**Retenções (Tabela 6)**

| Combinação | Retenção | Condição |
| --- | --- | --- |
| Nenhuma | 0% | — |
| IRRF | 1,50% | — |
| CSRF (PIS 0,65 + COFINS 3 + CSLL 1) | 4,65% | serviços > R$ 5.000 |
| IRRF + CSRF | 6,15% | serviços > R$ 5.000 |
| ISS retido | 2% a 5% | — |
| IRRF + ISS | 1,50% + alíquota | — |
| IRRF + CSRF + ISS | 6,15% + alíquota | serviços > R$ 5.000 |
| INSS | 11% | — |

> O limite de R$ 5.000 vem da redação **revogada** pela Lei 13.137/2015. Foi mantido pela interação
> condicional que cria. Hoje, a retenção só é dispensada se o valor retido for de até R$ 10,00.

**14 atributos (Tabela 7):** `delta_dias`, `razao_valor`, `retencao_implicita_pct` (= colinear com
`razao_valor`), `valor_retido_brl`, `compat_irrf`, `compat_csrf`, `compat_irrf_csrf`, `compat_iss`,
`compat_combo_iss`, `compat_inss`, `acima_limite_csrf`, `desvio_prazo_fornecedor`,
`similaridade_descricao`, `mesmo_municipio`.

---

## 6. Os seis modos de falha silenciosa (Tabela 22)

| # | Modo | Sintoma | Conclusão falsa que sustentaria |
| --- | --- | --- | --- |
| 1 | Vazamento de rótulo (exp. 1) | Acurácia 1,0000 com desvio zero | "A RF resolve a conciliação" |
| 2 | *Scorer* na classe errada (exp. 3) | Recall de exceção do SVM em 0,088 | "O SVM não serve" |
| 3 | Atributo constante no treino (exp. 3) | Recall do SVM em 0,221, bimodal | "O SVM é instável" |
| 4 | Mesma semente nas duas fontes (exp. 1) | 7.518 linhas; 277 notas com tomador = fornecedor | "As fontes são independentes" |
| 5 | `set()` e relógio (exp. 1) | Nenhum; o teste existente passava | "É reproduzível" |
| 6 | Dois caminhos de código (exp. 1/2) | Tabelas divergindo na 4ª casa | "A ablação reproduz exatamente" |

- **2 e 3 se acumulavam no SVM**: 0,088 → 0,312 (corrigido o *scorer*) → 0,800 (corrigido o gerador).
- Atributo constante: desvio 0 no treino e 25,48 no teste; 83,75% das linhas de teste com |z| > 5,
  máximo de 90. O padronizador mantém escala 1 quando a variância é zero, e o núcleo RBF colapsa.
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
(13,8 treino × 18,5 teste); TF-IDF reajustado a cada chamada; viés de seleção do limiar (precisão RF no
teste 0,893); 10 sementes ≠ 10 *datasets*; colinearidade (14 colunas, 13 direções); sem curva de
aprendizado.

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
- **Não diga que o ML "é melhor que regras".** Isso não foi testado no experimento 3.
- **"Determina" no título**: sustente-o com o experimento 1/2; para o 3, use "pesou mais".

---

## 11. Glossário relâmpago

| Termo | Em uma linha |
| --- | --- |
| Vazamento de rótulo | Informação derivada do alvo entre os atributos; o modelo recupera a regra em vez de aprender. |
| Vazamento indireto (*proxy*) | Atributo que só existe ou só é zero quando há correspondência (ISS = 0 sem nota). |
| Vazamento transdutivo | Estatística agregada calculada com dados de teste. |
| Ablação | Variar um único fator mantendo todo o resto constante. |
| Valor-sentinela | Número arbitrário (9999) que marca ausência; distorce média e desvio. |
| Indicador de ausência | Coluna binária "tem nota" + imputação neutra; substitui a sentinela. |
| Escore z | (valor − média) / desvio; usado por SVM e RL. |
| Toco de decisão | Árvore de profundidade 1: um único corte num único atributo. |
| Guarda anti-vazamento | Falha o pipeline se algum toco passar de 0,95 de acurácia. |
| Classe de exceção | Par não genuíno (rótulo 0): o que o controle precisa detectar. |
| Recall de exceção | Fração das divergências reais que o modelo detecta. |
| Piso de precisão | Precisão mínima exigida na classe de exceção (0,90). |
| Taxa de encaminhamento | Fração dos pagamentos enviada à revisão manual. |
| PR-AUC | Área sob a curva precisão-recall; resume todos os limiares. |
| Maldição do vencedor | Escolher o melhor entre muitos candidatos favorece quem passou por sorte. |
| Friedman | Teste omnibus não paramétrico para k algoritmos em n execuções. |
| Wilcoxon | Teste pareado não paramétrico de postos sinalizados. |
| Holm | Correção sequencial para comparações múltiplas; mais poderosa que Bonferroni. |
| *Hard negative* | Não-par cuja diferença de valor imita uma retenção legal. |
| *Record linkage* | Pareamento de registros entre fontes; núcleo é gerar candidatos. |
| NFS-e / ABRASF | Nota fiscal de serviço eletrônica / leiaute XML nacional. |
| IRRF / CSRF / INSS / ISS | 1,5% / 4,65% / 11% / 2–5% (municipal). |

---

## 12. Referências-chave e o que cada uma sustenta

| Referência | Sustenta |
| --- | --- |
| Kaufman et al. (2012) | Definição de vazamento; sintoma de desempenho alto e estável |
| Breiman (2001) | Random Forest |
| Cortes e Vapnik (1995) | SVM |
| Demšar (2006) | Friedman + post-hoc; tamanho de efeito ao lado do p |
| Wilcoxon (1945); Holm (1979) | Testes pareados e correção |
| Elkan (2001) | Aprendizado sensível a custo |
| CFC (2009), NBC TA 530 | Hierarquia eficácia × eficiência no risco de auditoria |
| Saito e Rehmsmeier (2015) | PR é mais informativa que ROC com desbalanço |
| Strobl et al. (2007) | Viés da importância por impureza |
| Wolpert (1996); Fernández-Delgado et al. (2014) | Desempenho relativo depende do problema e da representação |
| Fellegi e Sunter (1969); Christen (2012) | *Record linkage*; geração de candidatos |
| Rudin (2019) | Preferir modelos interpretáveis em decisões de alto impacto |
| Sculley et al. (2015) | Débito técnico em sistemas de ML |
| Peng (2011) | Pesquisa computacional reprodutível |
| Patki et al. (2016) | Valor de dados sintéticos |

---

## 13. Frases-ponte

- **Para ganhar tempo:** "Boa pergunta. Deixe-me separar o que o experimento mostra do que ele não
  mostra."
- **Para assumir um limite:** "Isso não foi testado. O experimento que responderia seria…"
- **Para trazer de volta à tese:** "E isso reforça o achado central: a representação pesou mais que o
  algoritmo."
- **Para pedir tempo para consultar:** "O número exato está na Tabela N; posso conferir?"
- **Para encerrar uma resposta:** "Em resumo: [uma frase com um número]."
