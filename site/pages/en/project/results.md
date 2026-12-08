---
title: Results
description: Tables and charts of the three experiments, with the statistics of the comparison.
---

The numbers below are those of the monograph and of the versioned artifacts in `data/results/`. Every concept
mentioned (F1-macro, ROC-AUC, PR-AUC, Friedman, Holm…) is explained in [Concepts of the project](/en/study/concepts/).

## Experiment 1: a result that was too good

`exact` scenario, test set of 1,504 records.

| Metric | Random Forest | SVM | Logistic Regression |
| --- | ---: | ---: | ---: |
| F1-macro | 1.0000 | 0.8892 | 0.8892 |
| Accuracy | 1.0000 | 0.9149 | 0.9149 |
| Cross-validation (F1-macro) | 1.0000 ± 0.0000 | 0.9061 ± 0.0072 | 0.9081 ± 0.0089 |
| ROC-AUC | 1.0000 | 0.9824 | 0.9877 |

100% accuracy with zero standard deviation is not normal: it signals **label leakage**. Random Forest's feature
importance shows why: about **87%** of it sits on the two variables that define the label.

![Random Forest feature importance in the exact scenario: delta_valor_pct and delta_days hold almost all of it](../../../../data/results/exact/feature_importance_rf.png)

SVM and Logistic Regression made **128 false positives and no false negatives**, and all 128 were **date**
divergences: they approved divergences that should have gone to review.

![SVM confusion matrix in the exact scenario](../../../../data/results/exact/confusion_matrix_svm.png)

## Experiment 2: what the ablation revealed

Same data, same split, same hyperparameters; only the representation changes. F1-macro in the `exact` scenario:

| Configuration | Random Forest | SVM | Logistic Regression |
| --- | ---: | ---: | ---: |
| `full` (the 7 original features) | 1.0000 | 0.8892 | 0.8892 |
| `sentinel_fixed` (an indicator instead of the sentinel) | 1.0000 | 1.0000 | 1.0000 |
| `no_leak` (without Δ days and Δ amount) | 0.7630 | **0.7837** | 0.6815 |
| `no_leak_strict` (also without the ISS fields) | 0.4976 | 0.4111 | 0.4608 |

![F1-macro by feature configuration and algorithm in the exact scenario (Figure 6 of the monograph)](../../../../data/results/figuras/figura6_ablacao_exact.png)

- **Random Forest's advantage was an artifact.** Payments with no invoice got Δ days = 9,999. Under
  standardization, that squeezed the whole useful range of 0 to 30 days into **0.0084 standard deviations**.
  Replacing the sentinel with an explicit indicator brings all three algorithms to 1.0000.
- **Without the leakage, no signal is left.** The models only detect payments with no invoice (208 of 208),
  which a SQL join already does, and are practically blind to date and amount divergences.

## Experiment 3: the valid comparison

Mean of 10 independent runs of 7,500 payments each, with the label taken from the generator's ground truth. The
leakage guard approved the data: the best single feature reached 0.8173, under the 0.95 ceiling.

| Indicator | Random Forest | SVM | Logistic Regression |
| --- | ---: | ---: | ---: |
| **Exception recall** | **0.8216** | 0.8002 | 0.7698 |
| Standard deviation across runs | 0.0169 | 0.0191 | 0.0251 |
| Exception precision (test) | 0.8931 | 0.8996 | 0.9030 |
| Referral rate to manual review | 27.62% | 26.71% | 25.59% |
| PR-AUC | 0.9356 | 0.9258 | 0.9153 |

![Precision-recall curves of the exception class for the three algorithms](../../../../data/results/comparison/pr_curves.png)

![Exception-class recall by seed and algorithm, under a 0.90 precision floor (Figure 7 of the monograph)](../../../../data/results/figuras/figura7_recall_por_semente.png)

### The statistics

| Test | Result |
| --- | --- |
| Friedman, recall | χ² = 18.20; p = 0.00011 — rejects equivalence; mean ranks RF 1.0 / SVM 2.1 / LR 2.9 |
| Friedman, PR-AUC | χ² = 18.20; p = 0.00011 — same order, independent of any threshold |
| Friedman, precision | χ² = 4.20; p = 0.1225 — the three are equivalent in precision |
| Wilcoxon + Holm, recall | RF–SVM +1.44 pp; RF–LR +4.56 pp; SVM–LR +3.00 pp (median differences); every corrected p = 0.0059 |

Random Forest won in all **10** runs, and its advantage did not come from operating at a lower precision. But
the margin is narrow: in a portfolio of 7,500 payments, 1.44 pp is about 32 more divergences.

### In internal-control units

Summing the 15,000 test pairs of the 10 runs (4,500 exceptions):

| | Random Forest | SVM | Logistic Regression |
| --- | ---: | ---: | ---: |
| Exceptions detected | 3,697 | 3,601 | 3,464 |
| **Divergences silenced** | **803** | 899 | 1,036 |
| Redundant reviews | 446 | 405 | 374 |

Swapping Random Forest for Logistic Regression silences **233** more divergences to save **72** manual reviews.
Interpretability and cost remain legitimate criteria for the choice.

## The data behind it

The full CSVs are in the repository: [`data/results/comparison/`](../../../../data/results/comparison),
[`data/results/ablation/`](../../../../data/results/ablation) and
[`data/results/exact/`](../../../../data/results/exact).
