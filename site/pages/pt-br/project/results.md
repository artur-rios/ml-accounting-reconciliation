---
title: Resultados
description: Tabelas e gráficos dos três experimentos, com a estatística da comparação.
---

Os números abaixo são os da monografia e dos artefatos versionados em `data/results/`. Cada conceito citado
(F1-macro, ROC-AUC, PR-AUC, Friedman, Holm…) está explicado em [Conceitos para estudar](/pt-br/study/concepts/).

## Experimento 1: um resultado bom demais

Cenário `exact`, conjunto de teste com 1.504 registros.

| Métrica | Random Forest | SVM | Regressão Logística |
| --- | ---: | ---: | ---: |
| F1-macro | 1,0000 | 0,8892 | 0,8892 |
| Acurácia | 1,0000 | 0,9149 | 0,9149 |
| Validação cruzada (F1-macro) | 1,0000 ± 0,0000 | 0,9061 ± 0,0072 | 0,9081 ± 0,0089 |
| ROC-AUC | 1,0000 | 0,9824 | 0,9877 |

Acerto de 100% com desvio-padrão zero não é normal: é sinal de **vazamento de rótulo**. A importância dos
atributos da Random Forest mostra por quê: cerca de **87%** está nas duas variáveis que definem o rótulo.

![Importância dos atributos da Random Forest no cenário exact: delta_valor_pct e delta_days concentram quase toda a importância](../../../../data/results/exact/feature_importance_rf.png)

SVM e Regressão Logística cometeram **128 falsos positivos e nenhum falso negativo**, e todos os 128 eram
divergências de **data**: aprovaram divergências que deveriam ter ido para revisão.

![Matriz de confusão do SVM no cenário exact](../../../../data/results/exact/confusion_matrix_svm.png)

## Experimento 2: o que a ablação revelou

Mesmos dados, mesma divisão, mesmos hiperparâmetros; só muda a representação. F1-macro no cenário `exact`:

| Configuração | Random Forest | SVM | Regressão Logística |
| --- | ---: | ---: | ---: |
| `full` (os 7 atributos originais) | 1,0000 | 0,8892 | 0,8892 |
| `sentinel_fixed` (indicador no lugar da sentinela) | 1,0000 | 1,0000 | 1,0000 |
| `no_leak` (sem Δ dias e Δ valor) | 0,7630 | **0,7837** | 0,6815 |
| `no_leak_strict` (também sem os campos de ISS) | 0,4976 | 0,4111 | 0,4608 |

![F1-macro por configuração de atributos e algoritmo no cenário exact (Figura 6 da monografia)](../../../../data/results/figuras/figura6_ablacao_exact.png)

- **A vantagem da Random Forest era artefato.** Pagamentos sem nota recebiam Δ dias = 9.999. Na padronização,
  isso comprimiu toda a faixa útil de 0 a 30 dias em **0,0084 desvio-padrão**. Trocando a sentinela por um
  indicador explícito, os três algoritmos chegam a 1,0000.
- **Sem o vazamento, não sobra sinal.** Os modelos só detectam pagamentos sem nota (208 de 208), o que uma
  junção SQL já faz, e ficam praticamente cegos às divergências de data e valor.

## Experimento 3: a comparação válida

Média de 10 execuções independentes, 7.500 pagamentos cada, rótulo vindo da verdade do gerador. O guarda
anti-vazamento aprovou a base: a melhor variável isolada acertou 0,8173, abaixo do teto de 0,95.

| Indicador | Random Forest | SVM | Regressão Logística |
| --- | ---: | ---: | ---: |
| **Recall da exceção** | **0,8216** | 0,8002 | 0,7698 |
| Desvio-padrão entre execuções | 0,0169 | 0,0191 | 0,0251 |
| Precisão da exceção (teste) | 0,8931 | 0,8996 | 0,9030 |
| Taxa de encaminhamento à revisão | 27,62% | 26,71% | 25,59% |
| PR-AUC | 0,9356 | 0,9258 | 0,9153 |

![Curvas de precisão e recall da classe de exceção dos três algoritmos](../../../../data/results/comparison/pr_curves.png)

![Recall da classe de exceção por semente e por algoritmo, sob piso de precisão de 0,90 (Figura 7 da monografia)](../../../../data/results/figuras/figura7_recall_por_semente.png)

### A estatística

| Teste | Resultado |
| --- | --- |
| Friedman, recall | χ² = 18,20; p = 0,00011 — rejeita a equivalência; ranks médios RF 1,0 / SVM 2,1 / RL 2,9 |
| Friedman, PR-AUC | χ² = 18,20; p = 0,00011 — mesma ordem, sem depender de limiar |
| Friedman, precisão | χ² = 4,20; p = 0,1225 — os três são equivalentes na precisão |
| Wilcoxon + Holm, recall | RF–SVM +1,44 p.p.; RF–RL +4,56 p.p.; SVM–RL +3,00 p.p. (diferenças medianas); todos com p corrigido = 0,0059 |

A Random Forest venceu nas **10** execuções, e a vantagem não veio de operar com precisão mais baixa. Mas a
margem é estreita: em uma carteira de 7.500 pagamentos, 1,44 p.p. são cerca de 32 divergências a mais.

### Em unidades de controle interno

Somando os 15.000 pares de teste das 10 execuções (4.500 exceções):

| | Random Forest | SVM | Regressão Logística |
| --- | ---: | ---: | ---: |
| Exceções detectadas | 3.697 | 3.601 | 3.464 |
| **Divergências silenciadas** | **803** | 899 | 1.036 |
| Revisões redundantes | 446 | 405 | 374 |

Trocar a Random Forest pela Regressão Logística silencia **233** divergências a mais para poupar **72**
revisões manuais. Interpretabilidade e custo continuam sendo critérios legítimos de escolha.

## Os dados por trás

Os CSVs completos estão no repositório: [`data/results/comparison/`](../../../../data/results/comparison),
[`data/results/ablation/`](../../../../data/results/ablation) e
[`data/results/exact/`](../../../../data/results/exact).
