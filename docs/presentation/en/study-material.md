# Defense study material

> Full answers to the committee's questions are in [`questions-and-answers.md`](questions-and-answers.md);
> the spoken script is in [`script.md`](script.md).
>
> The document has two parts:
>
> - **[Part I. Quick reference](#part-i-quick-reference)**: numbers, tables and alerts to consult
>   during the presentation. It starts with an [acronyms table](#0-acronyms-and-abbreviations).
> - **[Part II. Concepts to study](#part-ii-concepts-to-study)**: an explanation of every concept
>   used in Part I and in the answers, with examples taken from the project itself. No term in Part I
>   is left unexplained in Part II.

## Contents

**Part I. Quick reference**

0. [Acronyms and abbreviations](#0-acronyms-and-abbreviations)
1. [The message in three sentences](#1-the-message-in-three-sentences)
2. [Fact sheet](#2-fact-sheet)
3. [The three experiments in one table](#3-the-three-experiments-in-one-table)
4. [Numbers you need to know](#4-numbers-you-need-to-know)
5. [Experiment 3: design in detail](#5-experiment-3-design-in-detail)
6. [The six silent failure modes](#6-the-six-silent-failure-modes-table-22)
7. ["High" limitations, with a one-line answer](#7-high-limitations-with-a-one-line-answer)
8. [Practical checklist](#8-practical-checklist-appendix-a-summarized)
9. [Map: slide → evidence](#9-map-slide--evidence-in-the-monograph)
10. [Watch out: points not to trip over](#10-watch-out-points-not-to-trip-over)
11. [Key references](#11-key-references-and-what-each-one-supports)
12. [Bridge phrases](#12-bridge-phrases)

**Part II. Concepts to study**

- [A. Machine learning fundamentals](#a-machine-learning-fundamentals)
- [B. The three algorithms, in detail](#b-the-three-algorithms-in-detail)
- [C. Data representation](#c-data-representation)
- [D. Leakage and verification](#d-leakage-and-verification)
- [E. Evaluation metrics](#e-evaluation-metrics)
- [F. Statistics](#f-statistics)
- [G. Record linkage](#g-record-linkage)
- [H. Accounting, tax and regulatory domain](#h-accounting-tax-and-regulatory-domain)
- [I. Software engineering and reproducibility](#i-software-engineering-and-reproducibility)
- [J. Alternatives cited in the answers](#j-alternatives-cited-in-the-answers)

---

# Part I. Quick reference

## 0. Acronyms and abbreviations

| Acronym | Meaning | In one line |
| --- | --- | --- |
| ML | Machine Learning | Algorithms that learn patterns from examples. |
| AI | Artificial intelligence | Broad field of which ML is a part. |
| RF | Random Forest | An ensemble of decision trees that vote. |
| SVM | Support Vector Machine | Maximum-margin boundary between the classes. |
| LR | Logistic Regression | Linear boundary that produces probabilities. |
| RBF | Radial Basis Function | SVM kernel that allows curved boundaries. |
| CV | Cross-validation | Training and evaluating on several splits of the data. |
| TP / TN | True positive / true negative | The model's correct answers, in each class. |
| FP / FN | False positive / false negative | The model's errors, in each direction. |
| F1 | Harmonic mean of precision and recall | Summarizes the two metrics in one number. |
| F1-macro | Simple average of the F1 of each class | Gives the same weight to every class. |
| ROC | Receiver Operating Characteristic | Curve of hits × false alarms across all thresholds. |
| AUC | Area Under the Curve | Summarizes a curve in a number between 0 and 1. |
| ROC-AUC | Area under the ROC curve | Ranking quality, optimistic under imbalance. |
| PR | Precision-Recall | Curve of precision × recall across all thresholds. |
| PR-AUC | Area under the PR curve | Ranking quality, focused on the rare class. |
| TF-IDF | Term Frequency–Inverse Document Frequency | Represents a text by the weights of its words. |
| p | p-value | Probability of a result this extreme if there is no real difference. |
| α | Significance level (0.05) | Threshold below which the p-value is considered significant. |
| χ² | Chi-square | Statistic of the Friedman test. |
| pp | Percentage points | Difference between two percentages (82% − 80% = 2 pp). |
| z | z-score | Standardized value: (value − mean) / standard deviation. |
| ETL | Extract, Transform, Load | Reading, cleaning and unifying data sources. |
| CSV | Comma-Separated Values | Text file holding a table, with columns separated by commas. |
| XML | eXtensible Markup Language | Structured text format with markup tags; used by the NFS-e. |
| SQL | Structured Query Language | Query language for relational databases. |
| JOIN | Join (SQL) | Combines two tables by a common key, such as the CNPJ. |
| N:M / 1:1 | Many-to-many / one-to-one | How many records on each side can correspond to each other. |
| CI | Continuous Integration | Automatic checks on every code change. |
| PR (Git) | Pull Request | Request to merge a change into the main code. Not to be confused with the PR curve. |
| LLM | Large Language Model | Generative AI models for text. |
| NFS-e | Nota Fiscal de Serviços Eletrônica (electronic service invoice) | Municipal tax document for the provision of a service. |
| ABRASF | Associação Brasileira das Secretarias de Finanças das Capitais (Brazilian Association of State-Capital Finance Departments) | Publishes the national XML layout of the NFS-e. |
| CNPJ | Cadastro Nacional da Pessoa Jurídica (National Registry of Legal Entities) | The company's federal registration number. |
| IBGE | Instituto Brasileiro de Geografia e Estatística (Brazilian Institute of Geography and Statistics) | Maintains the official table of municipality codes. |
| ISS | Imposto Sobre Serviços de Qualquer Natureza (Tax on Services of Any Nature) | Municipal tax on services (2% to 5%). |
| IRRF | Imposto de Renda Retido na Fonte (Income Tax Withheld at Source) | Federal withholding of 1.5% on professional services. |
| CSRF | Contribuições Sociais Retidas na Fonte (Social Contributions Withheld at Source) | PIS + COFINS + CSLL = 4.65%. |
| PIS | Programa de Integração Social (Social Integration Program) | Federal contribution (0.65% within the CSRF). |
| COFINS | Contribuição para o Financiamento da Seguridade Social (Contribution for Social Security Financing) | Federal contribution (3% within the CSRF). |
| CSLL | Contribuição Social sobre o Lucro Líquido (Social Contribution on Net Profit) | Federal contribution (1% within the CSRF). |
| INSS | Instituto Nacional do Seguro Social (National Social Security Institute) | Social security withholding of 11%. |
| IN RFB | Instrução Normativa da Receita Federal do Brasil (Normative Instruction of the Federal Revenue Service) | Sub-statutory regulation issued by the Federal Revenue Service. |
| LC | Lei Complementar (Complementary Law) | E.g.: LC 116/2003 (ISS) and LC 105/2001 (bank secrecy). |
| NBC TA 530 | Norma Brasileira de Contabilidade, Técnica de Auditoria 530 (Brazilian Accounting Standard, Auditing Standard 530) | Audit sampling; ranks the two types of error. |
| CFC | Conselho Federal de Contabilidade (Federal Accounting Council) | Issues the NBC standards. |
| LGPD | Lei Geral de Proteção de Dados (General Data Protection Law, Law 13,709/2018) | Regulates the processing of personal data. |
| CEP | Comitê de Ética em Pesquisa (Research Ethics Committee) | Reviews research involving human beings. |
| FDE | The course's ethics classification form | Indicated that the work does not require CEP review. |
| B3 | Brasil, Bolsa, Balcão | The Brazilian stock exchange (case 2 of the motivation). |
| CETIP | Central de Custódia e Liquidação Financeira de Títulos (Central Securities Custody and Financial Settlement) | Securities registrar, now part of B3. |
| Swift | Society for Worldwide Interbank Financial Telecommunication | Messaging network between banks (case 1). |
| TCC | Trabalho de Conclusão de Curso (final course thesis) | — |
| MBA | Master of Business Administration | Postgraduate program (*lato sensu*). |
| USP/ESALQ | Universidade de São Paulo / Escola Superior de Agricultura "Luiz de Queiroz" (University of São Paulo / "Luiz de Queiroz" College of Agriculture) | The institution offering the MBA. |
| exp. | Experiment | — |

---

## 1. The message in three sentences

1. **Which algorithm?** Random Forest, with an independent label and a control criterion, by a narrow
   margin (82.2% exception recall versus 80.0% for SVM and 77.0% for LR).
2. **Algorithm or representation?** Data representation and the origin of the label weighed more. In
   experiment 1, the entire difference between the algorithms came from the 9999 sentinel.
3. **Was the hypothesis confirmed?** In part. With a known rule, ML only reproduced it. With ambiguous
   evidence, it automated the triage, but I did not compare it with a rule-based solution.

---

## 2. Fact sheet

| Item | Value |
| --- | --- |
| Title | Data representation determines algorithm performance in automated accounting reconciliation (original: *Representação de dados determina o desempenho de algoritmos na conciliação contábil automatizada*) |
| Program | MBA in Software Engineering, USP/ESALQ |
| Advisor | Emerson Aparecido Mouco Júnior |
| Nature | Applied, quantitative, implementation of ML algorithms |
| Algorithms | Random Forest, SVM (RBF kernel, calibrated), Logistic Regression |
| Data | Synthetic: Excel spreadsheet of payments + NFS-e in XML (ABRASF standard) |
| Libraries | Python, scikit-learn, pandas, numpy, scipy, Faker (pt_BR), lxml, openpyxl (see [I3](#i3-libraries-used)) |
| Tests | ≈165 tests (the monograph says 140; they grew later), minimum branch coverage of 97% |
| Ethics | No human participants; the FDE indicated exemption from CEP review |

---

## 3. The three experiments in one table

| | Experiment 1 (main) | Experiment 2 (ablation) | Experiment 3 (comparison) |
| --- | --- | --- | --- |
| Runner (the script that runs it) | `run_pipeline.py` | `run_ablation.py` | `run_comparison.py` |
| Label | Threshold rule on Δ days and Δ amount | Same as 1 | Generator's truth (ground truth) |
| Features | 7 | 7, in 4 configurations | 14 (`features_v2.py`) |
| Split | 80% train / 20% test + 5-fold CV | Identical to 1 | 60% train / 20% validation / 20% test + 5-fold CV |
| Selection | F1-macro | F1-macro | Exception recall under precision ≥ 0.90 |
| Repetitions | 1 seed (42) | 1 seed (42) | 10 seeds |
| What it shows | RF = 1.0000: a **diagnosis**, not a result | Leakage measured; RF's advantage was an artifact | **Answers the question** |

*Δ days* = difference in days between the payment and the invoice's issue date. *Δ amount* = relative
difference between the amount paid and the invoice amount, in %.

---

## 4. Numbers you need to know

### Experiment 1 (exact scenario, test set with 1,504 records)

| Metric | RF | SVM | LR |
| --- | ---: | ---: | ---: |
| F1-macro | 1.0000 | 0.8892 | 0.8892 |
| Accuracy | 1.0000 | 0.9149 | 0.9149 |
| CV (F1-macro, mean ± std. dev. over 5 folds) | 1.0000 ± 0.0000 | 0.9061 ± 0.0072 | 0.9081 ± 0.0089 |
| ROC-AUC | 1.0000 | 0.9824 | 0.9877 |

- **87%** of RF's importance in Δ amount (≈0.44) and Δ days (≈0.43).
- **7,518** rows from 7,500 payments (18 CNPJ collisions, 12 with contradictory labels).
- **1,119** records without an invoice (14.9%).
- Negatives (not reconciled) in the test set: **454** = 208 without invoice + 115 amount + 131 date.
- SVM and LR: **128 FP, 0 FN**. All 128 were **date** divergences. Here "positive" = reconciled, so
  an FP is an approved divergence.
- Fuzzy scenario: 107 of 226 partial matches (47.3%) were classified as fully reconciled.

### Sentinel (z-score of Δ days, exact scenario)

| Value | z-score |
| --- | ---: |
| 0 days | −0.4188 |
| 30 days | −0.4103 |
| 9,999 (sentinel) | +2.3913 |

Mean 1,490.05, standard deviation 3,558.25. The range from 0 to 30 days fits in **0.0084 standard
deviation**.

### Experiment 2: ablation (F1-macro)

| Configuration | Exact RF | Exact SVM | Exact LR | Fuzzy RF | Fuzzy SVM | Fuzzy LR |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| full (the original 7) | 1.0000 | 0.8892 | 0.8892 | 1.0000 | 0.8672 | 0.8791 |
| sentinel_fixed (indicator in place of the sentinel) | 1.0000 | 1.0000 | 1.0000 | 1.0000 | 1.0000 | 1.0000 |
| no_leak (without Δ days and Δ amount) | 0.7630 | **0.7837** | 0.6815 | 0.6526 | 0.6334 | 0.6540 |
| no_leak_strict (also without ISS) | 0.4976 | 0.4111 | 0.4608 | 0.3313 | 0.2741 | 0.2618 |

- `no_leak`: detects 208/208 without invoice; divergences detected: RF 1/246, SVM 22/246, LR 65/246.
- `no_leak_strict`: SVM becomes a trivial classifier (accuracy 0.6981 = proportion of reconciled).
- `no_leak`: RF with 245 FP and 0 FN.

### Experiment 3: comparison (mean of 10 seeds × 7,500 payments)

| Indicator | RF | SVM | LR |
| --- | ---: | ---: | ---: |
| **Exception recall** | **0.8216** | 0.8002 | 0.7698 |
| Standard deviation across seeds | 0.0169 | 0.0191 | 0.0251 |
| Exception precision (test) | 0.8931 | 0.8996 | 0.9030 |
| Referral rate | 27.62% | 26.71% | 25.59% |
| PR-AUC | 0.9356 | 0.9258 | 0.9153 |

**Statistics**

| Test | Result |
| --- | --- |
| Friedman, recall | χ² = 18.20; p = 0.00011; mean ranks RF 1.0 / SVM 2.1 / LR 2.9 |
| Friedman, PR-AUC | χ² = 18.20; p = 0.00011 (same order) |
| Friedman, precision | χ² = 4.20; **p = 0.1225** (does not reject equivalence) |
| Wilcoxon + Holm, recall | Median difference: RF–SVM +1.44 pp; RF–LR +4.56 pp; SVM–LR +3.00 pp; all with corrected p = 0.0059 |
| Wilcoxon + Holm, precision | No significant comparison (corrected p from 0.25 to 0.56) |

**Confusion matrix of the exception class, summed (15,000 test pairs, 4,500 exceptions)**

| | RF | SVM | LR |
| --- | ---: | ---: | ---: |
| Exceptions detected | 3,697 | 3,601 | 3,464 |
| **Silenced divergences** | **803** | 899 | 1,036 |
| Redundant reviews | 446 | 405 | 374 |
| Pairs correctly approved | 10,054 | 10,095 | 10,126 |

- RF → LR: **+233** silenced divergences to save **72** reviews.
- 1.44 pp ≈ **32 more divergences** in a portfolio of 7,500 with 30% exceptions (2,250 × 1.44%).
- Best → worst: median difference of 4.56 pp; difference of means of 5.2 pp.
- Guard: best single feature **0.8173** (maximum); mean for `razao_valor` 0.8131; ceiling 0.95.

**Recall per seed** (RF won in all 10; LR beat SVM only in seed 5)

| Seed | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RF | 0.829 | 0.820 | 0.829 | 0.840 | 0.811 | 0.851 | 0.802 | 0.796 | 0.813 | 0.824 |
| SVM | 0.793 | 0.791 | 0.824 | 0.827 | 0.764 | 0.802 | 0.793 | 0.789 | 0.798 | 0.820 |
| LR | 0.738 | 0.742 | 0.789 | 0.776 | 0.738 | 0.809 | 0.780 | 0.764 | 0.764 | 0.798 |

---

## 5. Experiment 3: design in detail

**Parameters** (`config.yaml`, `comparison` section)

| Parameter | Value |
| --- | --- |
| Payments / suppliers / invoices per supplier | 7,500 / 1,500 / 5 |
| True pairs | 70% |
| Hard negatives (fraction of non-pairs) | 30% |
| Pairs with atypical payment term / unrelated description | 10% / 12% |
| Pairs in the same municipality | 85% |
| Possible payment terms | 0, 15, 30, 45, 60 days |
| Invoice amount | R$ 500 to R$ 50,000 |
| ISS rate | 2% to 5% |
| Tolerance of the `compat_*` indicators | 0.05 pp |
| Precision floor / margin | 0.90 / 0.0 |
| Leak guard ceiling | 0.95 |

**Withholdings (Table 6)**

| Combination | Withholding | Condition |
| --- | --- | --- |
| None | 0% | — |
| IRRF | 1.50% | — |
| CSRF (PIS 0.65% + COFINS 3% + CSLL 1%) | 4.65% | services > R$ 5,000 |
| IRRF + CSRF | 6.15% | services > R$ 5,000 |
| ISS withheld | 2% to 5% | — |
| IRRF + ISS | 1.50% + rate | — |
| IRRF + CSRF + ISS | 6.15% + rate | services > R$ 5,000 |
| INSS | 11% | — |

> The R$ 5,000 threshold comes from the wording **repealed** by Law 13,137/2015. It was kept for the
> conditional interaction it creates. Today, withholding is waived only if the amount withheld is up to
> R$ 10.00.

**14 features (Table 7)**

| Feature | What it measures |
| --- | --- |
| `delta_dias` | Days between the invoice's issue and the payment, signed |
| `razao_valor` | Amount paid ÷ services amount (0.9535 = paid 95.35% of the invoice) |
| `retencao_implicita_pct` | (1 − razao_valor) × 100: how much "was missing", in %. **Collinear** with `razao_valor` |
| `valor_retido_brl` | Services amount − amount paid, in reais |
| `compat_irrf`, `compat_csrf`, `compat_irrf_csrf`, `compat_iss`, `compat_combo_iss`, `compat_inss` | Closeness of the implied withholding to each legal combination (tolerance of 0.05 pp) |
| `acima_limite_csrf` | 1 if the services amount exceeds R$ 5,000 |
| `desvio_prazo_fornecedor` | Observed payment term − the supplier's median term (median computed on the training set only) |
| `similaridade_descricao` | Cosine similarity between the TF-IDF vectors of the payment description and the invoice description |
| `mesmo_municipio` | 1 if the payment's cost center is in the invoice's municipality |

---

## 6. The six silent failure modes (Table 22)

*Silent failure mode* = a defect that raises no error or alert, but produces a wrong conclusion with
normal-looking numbers.

| # | Mode | Symptom | False conclusion it would support |
| --- | --- | --- | --- |
| 1 | Label leakage (exp. 1) | Accuracy 1.0000 with zero deviation | "RF solves reconciliation" |
| 2 | Scorer on the wrong class (exp. 3) | SVM exception recall at 0.088 | "SVM is useless" |
| 3 | Constant feature in training (exp. 3) | SVM recall at 0.221, bimodal | "SVM is unstable" |
| 4 | Same seed for both sources (exp. 1) | 7,518 rows; 277 invoices with taker = supplier | "The sources are independent" |
| 5 | `set()` and the clock (exp. 1) | None; the existing test passed | "It is reproducible" |
| 6 | Two code paths (exp. 1/2) | Tables diverging at the 4th decimal place | "The ablation reproduces exactly" |

- **2 and 3 compounded in the SVM**: 0.088 → 0.312 (after fixing the scorer, the function that scores
  the models in the grid search) → 0.800 (after fixing the generator).
- Constant feature: standard deviation 0 in training and 25.48 in testing; 83.75% of test rows with
  |z| > 5, maximum of 90. With zero variance, the scaler keeps scale 1, the test values go in
  unnormalized and the RBF kernel collapses (all similarities become practically zero).
- 5 of the 6 were found by **critical code review**, not by the metrics.
- The guard would **not** have detected 5 of the 6. Slide 18 speaks of "two other defects": those are
  modes 2 and 3, which happened inside experiment 3. Both statements are true.

---

## 7. "High" limitations, with a one-line answer

| Limitation | Ready answer |
| --- | --- |
| Simulated data | Mechanisms transfer, numbers do not; the next step is a real dataset labeled by an expert. |
| 1:1 matching | Removed candidate generation; N:M extension with Fellegi-Sunter as the baseline. |
| No rule-based baseline in exp. 3 | That is why the hypothesis was only partly confirmed; it is the experiment with the highest return. |
| Non-pairs = corrupted evidence | Discriminates corrupted evidence, not the wrong counterparty. |
| Difficulty is a parameter | A different hard-negative rate could change the order; a sweep is on the agenda. |
| Fuzzy with empty windows | Tested label granularity, not tolerance. |
| No human labeling | Does not measure agreement with accounting judgment. |
| Repealed CSRF threshold | Kept for the interaction; declared. |
| Guard sees only one failure mode | Each instrument only sees what it was built to see. |
| Reconciliation as a threshold rule | In practice it involves judgment; the model does triage, it does not replace. |

**Medium and low ones that may come up:** non-temporal validation; scale residue in the payment-term
deviation (standard deviation 13.8 in training × 18.5 in testing); TF-IDF refitted on every call;
threshold selection bias (RF test precision 0.893); 10 seeds ≠ 10 datasets; collinearity (14 columns,
13 directions); no learning curve.

---

## 8. Practical checklist (Appendix A, summarized)

1. No feature may take part in the rule that generated the label, not even indirectly.
2. Accuracy > 0.98 in reconciliation = leakage hypothesis.
3. Progressive ablation of the suspicious features.
4. Explicit missingness indicator instead of a sentinel.
5. No constant column in training; comparable scales between training and test.
6. Exception recall under a precision floor, with the threshold calibrated on validation.
7. Full confusion matrix, broken down by type of divergence.
8. Temporal validation when there is a time dimension.
9. Adversarial code review, not just automated checking.
10. Reproducibility tested across separate processes.
11. Time windows anchored to an explicit date, never to the clock.
12. Distinct seeds for distinct sources.
13. Also compare on a threshold-free metric (PR-AUC).
14. A margin above the floor when calibrating the threshold.

---

## 9. Map: slide → evidence in the monograph

| Slide | Topic | Where the evidence is |
| --- | --- | --- |
| 2–5 | Motivation (Swift, B3/CETIP) | Personal experience; *Introduction* |
| 6 | Question and hypothesis | *Introduction*, last paragraph |
| 7 | Building the project | Table 1; generation and ETL sections |
| 8 | RF = 1.0000 | Tables 8 and 9 |
| 9 | Leakage | Figure 1; *Circularity* section |
| 10 | Ablation | Table 11; Figure 6 |
| 11 | Sentinel | Table 10 |
| 12 | Cost of errors | Table 13; NBC TA 530 |
| 13 | Experiment 3 | Tables 6, 7 and 14; Figures 3 and 4 |
| 14 | Recall by algorithm | Tables 15, 16 and 17 |
| 15 | Control units | Table 19 |
| 16 | Answers | *Conclusion* |
| 17 | Practice | *Contributions*; Appendix A |
| 18 | Limitations | Tables 23 to 25 |

---

## 10. Watch out: points not to trip over

- **"p < 0.001" on slide 14 is the Friedman test** (0.00011). The corrected pairwise p-values are
  **0.0059**. Do not mix them up.
- **0.0059 is the smallest possible value** with 10 seeds: the exact Wilcoxon test has a minimum p of
  2/2¹⁰ ≈ 0.002, which Holm multiplies by 3. In other words, RF won in every seed.
- **1.44 and 4.56 pp are median differences**, not differences of means. By the means: RF − SVM =
  2.1 pp and RF − LR = 5.2 pp (the script's "a little over 5 points"). See
  [F9](#f9-effect-size-and-median-difference).
- **"15,000 payments"** are the test pairs **summed** over the 10 seeds (1,500 per seed), not a single
  batch.
- **"10 independent datasets"** are 10 samples from the **same** generator. Say "ten independent runs".
- **RF's test precision is 0.893, below the floor.** The floor applies on validation; the explanation is
  the winner's curse, and the fix (`precision_margin`) exists but is turned off.
- **"SVM pulled ahead" without leakage** holds for the **exact** scenario. In fuzzy, LR (0.6540) was
  slightly ahead of RF (0.6526).
- **Number of tests:** the monograph says 140; the repository has about 165 after the suite review.
- **The guard would not have detected the leakage in experiment 1**: the best stumps reach 0.9246 (Δ
  days) and 0.9256 (Δ amount), below 0.95, because the label is a conjunction. This is not in the
  monograph; the prepared answer is in [M2](questions-and-answers.md#m2-would-your-leak-guard-have-caught-the-leak-in-experiment-1).
- **"Positive" changes meaning between the experiments.** In experiment 1, positive = reconciled (FP =
  approved divergence). In experiment 3, the metrics are computed on the **exception class**.
  See [E1](#e1-confusion-matrix).
- **Do not say that ML "is better than rules".** That was not tested in experiment 3.
- **"Determines" in the title**: support it with experiment 1/2; for 3, say "weighed more".

---

## 11. Key references and what each one supports

| Reference | Supports |
| --- | --- |
| Kaufman et al. (2012) | Definition of leakage; symptom of high and stable performance |
| Breiman (2001) | Random Forest |
| Cortes and Vapnik (1995) | SVM |
| Demšar (2006) | Friedman + post-hoc protocol; effect size alongside the p-value |
| Wilcoxon (1945); Holm (1979) | Paired test and correction for multiple comparisons |
| Elkan (2001) | Cost-sensitive learning |
| CFC (2009), NBC TA 530 | Effectiveness × efficiency hierarchy in audit sampling risk |
| Saito and Rehmsmeier (2015) | The PR curve is more informative than ROC under imbalance |
| Strobl et al. (2007) | Bias of impurity-based importance |
| Wolpert (1996); Fernández-Delgado et al. (2014) | Relative performance depends on the problem and the representation |
| Fellegi and Sunter (1969); Christen (2012) | Record linkage; candidate generation |
| Rudin (2019) | Prefer interpretable models in high-stakes decisions |
| Sculley et al. (2015) | Technical debt in ML systems |
| Peng (2011) | Reproducible computational research |
| Patki et al. (2016) | Value of synthetic data |
| Pedregosa et al. (2011) | The scikit-learn library |

---

## 12. Bridge phrases

- **To buy time:** "Good question. Let me separate what the experiment shows from what it does not
  show." (*"Boa pergunta. Deixe-me separar o que o experimento mostra do que ele não mostra."*)
- **To acknowledge a limit:** "That was not tested. The experiment that would answer it is…" (*"Isso
  não foi testado. O experimento que responderia seria…"*)
- **To bring it back to the thesis:** "And that reinforces the central finding: representation weighed
  more than the algorithm." (*"E isso reforça o achado central: a representação pesou mais que o
  algoritmo."*)
- **To ask for time to check:** "The exact number is in Table N; may I check?" (*"O número exato está
  na Tabela N; posso conferir?"*)
- **To close an answer:** "In short: [one sentence with a number]." (*"Em resumo: [uma frase com um
  número]."*)

---

# Part II. Concepts to study

> Each concept gives **what it is** and, where it applies, **where it appears in the project**. The
> numerical examples use the work's actual results, so that studying also serves as a review of the
> numbers.

## A. Machine learning fundamentals

### A1. Machine learning

**What it is.** A set of techniques in which the computer learns a pattern from examples, instead of
following hand-written rules. The result of learning is a **model**, a function that receives input data
and returns an answer.

**In the project.** Instead of writing the rule "reconciled if date and amount match", the model
receives examples of already classified payments and learns to classify new ones.

### A2. Supervised and unsupervised learning

**What it is.** In **supervised** learning, each training example comes with the correct answer (the
label), and the model learns to reproduce it. In **unsupervised** learning, there is no label: the
algorithm looks for structure in the data on its own, such as groups or anomalous points.

**In the project.** The three algorithms are supervised. Anomaly detection, cited as future work, is
unsupervised: it needs no label and, therefore, does not suffer from label leakage.

### A3. Classification, class and label

**What it is.** **Classification** is predicting which category an example belongs to. Each category is
a **class**. The **label** is the correct class of an example, used for training and evaluation.
**Binary** classification has two classes; **multiclass**, more than two.

**In the project.** Exact scenario: binary (reconciled / not reconciled). Fuzzy scenario: three classes
(reconciled / partially / not reconciled). Experiment 3: binary (genuine pair / exception).

### A4. Feature

**What it is.** Each input variable the model uses to decide. An example is described by a feature
vector.

**In the project.** Experiment 1: 7 features (Δ days, Δ amount, amount paid, ISS, tax rate, description
similarity, `cnpj_match`). Experiment 3: 14 features (see [section 5](#5-experiment-3-design-in-detail)).

### A5. Training, parameter and hyperparameter

**What it is.** **Training** is fitting the model to the examples. **Parameters** are the values that
training itself learns (the LR weights, the tree splits). **Hyperparameters** are choices made **before**
training, which training does not adjust on its own (number of trees, value of C). Choosing them well
requires testing several options.

### A6. Overfitting and generalization

**What it is.** **Generalizing** is getting new data right, data not seen in training. **Overfitting**
is when the model memorizes the training examples, noise included, and fails on new data. That is why
performance is always measured on data held apart from training.

### A7. Train / validation / test split

**What it is.** The data is split into parts with different roles:
- **Training**: used to fit the model.
- **Validation**: used to make decisions (choose hyperparameters, choose the threshold).
- **Test**: kept until the end and used **only once** to measure final performance. If the test set
  influences any decision, the result becomes optimistic.

**In the project.** Experiments 1 and 2: 80% training / 20% test. Experiment 3: 60% / 20% / 20%,
because it needed validation to choose the threshold without touching the test set.

### A8. Stratification

**What it is.** Splitting the data while keeping the same class proportion in each part. Without it, by
bad luck, the test set could have far fewer exceptions than the training set.

**In the project.** All splits are stratified (≈70% reconciled in each part).

### A9. Cross-validation (*k-fold*)

**What it is.** Instead of a single split, the training data is divided into *k* parts (folds). The
model is trained *k* times, each time leaving one fold out for evaluation. The result is the mean (and
the standard deviation) of the *k* evaluations. It gives a more stable estimate than a single split.

**In the project.** 5 stratified folds. "CV 1.0000 ± 0.0000" for RF means it got everything right in
all 5 folds, with no variation at all, an alarm signal for leakage.

### A10. Grid search

**What it is.** Testing every combination of a list of hyperparameters, each one evaluated by
cross-validation, and keeping the best according to a chosen metric (the scorer). In scikit-learn, this
is `GridSearchCV`.

**In the project.** RF: number of trees {100, 200} × depth {unlimited, 10} = 4 combinations. SVM:
C {0.1, 1, 10}. LR: C {0.01, 0.1, 1, 10}. The metric was F1-macro in experiments 1 and 2, and average
precision of the exception class in 3.

### A11. Scorer

**What it is.** The function that scores each combination in the grid search. If the scorer measures
the wrong thing, the search picks the wrong model.

**In the project.** Failure mode 2: scikit-learn's default `average_precision` scorer measures class 1
(genuine pair), but the target was class 0 (exception). Once corrected, SVM recall went from 0.088 to
0.312.

### A12. Class imbalance

**What it is.** When one class is much more frequent than the other. Models tend to favor the majority
class, and metrics such as accuracy become misleadingly high.

**In the project.** ≈70% reconciled and ≈30% exceptions. That is why the models erred in the direction
of "approve".

### A13. Class weighting (*class weight*)

**What it is.** Giving greater weight to errors on the minority class during training. With the
`balanced` option, each class's weight is inversely proportional to its frequency: weight = n / (k ×
n_class).

**In the project.** With 70/30: weight ≈ 0.71 for reconciled and ≈ 1.67 for exception, i.e., missing an
exception "costs" about 2.3 times more in training. RF uses `balanced_subsample`, which recomputes the
weights on each tree's sample.

### A14. Trivial classifier (majority class)

**What it is.** A "model" that always answers the most common class. It is the minimum baseline: any
useful model must beat it. Its accuracy equals the proportion of the majority class.

**In the project.** In the `no_leak_strict` ablation, the SVM degenerated into this: accuracy 0.6981,
exactly the proportion of reconciled records in the test set (1,050 / 1,504).

### A15. Inductive bias

**What it is.** The assumptions an algorithm makes about the shape of the solution. Without assumptions
no algorithm generalizes, and different assumptions work better on different problems.

**In the project.** RF: the answer is described by "variable ≤ threshold" splits. SVM with RBF: nearby
points have the same class. LR: the boundary is linear. The no free lunch theorem
([J8](#j8-no-free-lunch-theorem)) says that no bias is the best on every problem.

### A16. Random seed

**What it is.** A number that initializes the pseudorandom number generator. With the same seed, the
same sequence of "draws" repeats, which makes the experiment reproducible.

**In the project.** Seed 42 in experiments 1 and 2; seeds 0 to 9 in experiment 3, each generating a
different complete dataset.

### A17. Pipeline

**What it is.** In the general sense, the sequence of steps leading from the raw data to the result. In
scikit-learn, `Pipeline` chains preprocessing and model into a single object, ensuring that
preprocessing is fitted only on the training part of each fold.

**In the project.** SVM and LR: `StandardScaler` (standardization) → classifier. RF: just the
classifier.

---

## B. The three algorithms, in detail

### B1. Decision tree

**What it is.** A model that decides through a sequence of questions of the form "feature ≤ threshold?".
Each question is a **node**, and each final answer is a **leaf** with a class. During training, at each
node, the algorithm tests every feature and threshold and picks the one that most reduces **impurity**.

**Impurity and the Gini index.** Impurity measures how much a group of examples mixes classes. The Gini
index is 1 − Σ pᵢ², where pᵢ is the proportion of class i in the node. A node with only reconciled
records has Gini 0 (pure); a 50/50 node has Gini 0.5 (the most mixed possible with two classes).

**Important property.** The splits depend only on the **order** of the values, not on the distance
between them.

### B2. Decision stump

**What it is.** A tree of depth 1: a single question, about a single feature. It is the simplest
classifier that uses a feature.

**In the project.** It is the building block of the leak guard: if a single split on a single feature
gets more than 95% right, that feature practically contains the label.

### B3. Random Forest

**What it is.** An **ensemble** of many decision trees, each different from the others, whose final
prediction is the average of the individual predictions (in practice, a vote). Proposed by Breiman
(2001).

**How the trees become different:**
- **Bootstrap / bagging:** each tree is trained on a sample drawn **with replacement** from the training
  rows, of the same size as the original. Some rows appear repeated and others are left out. *Bagging*
  (*bootstrap aggregating*) is training several models this way and aggregating the results.
- **Feature subset:** at each node, the tree can only choose among a few randomly drawn features (in
  scikit-learn, by default, the square root of the total).

**Why it works.** A single tree overfits. Different trees err in different places, and averaging
cancels out part of those errors.

**Properties that mattered in the work:**
- It needs no standardization and is unaffected by monotonic transformations
  ([C5](#c5-monotonic-transformation)), which is why the 9999 sentinel did not harm it.
- Splits "Δ days ≤ 0" **and** "Δ amount ≤ 0" perfectly reproduce the rule of experiment 1, which is why
  it reached 1.0000.
- Indifferent to collinearity between features.

**Hyperparameters in the project:** number of trees (100 or 200), maximum depth (unlimited or 10),
`class_weight = balanced_subsample`.

### B4. Impurity-based feature importance

**What it is.** A measure RF computes by summing, over all trees, how much each feature reduced impurity
at the nodes where it was used. The importances sum to 1.

**Caution.** It is biased in favor of continuous features with many distinct values (Strobl et al.,
2007), so the absolute values should be read with caution.

**In the project.** Δ amount ≈ 0.44 and Δ days ≈ 0.43 (≈87% of the total); `cnpj_match` = 0.

### B5. SVM (support vector machine)

**What it is.** A classifier that looks for the boundary separating the classes with the **largest
possible margin**. Proposed by Cortes and Vapnik (1995).

**Margin and support vectors.** If two classes can be separated by a straight line, there are infinitely
many possible lines. The SVM picks the one whose distance to the nearest points on each side is the
largest. That distance is the **margin**, and the points lying on the edge of the margin that "hold up"
the boundary are the **support vectors**. The other points do not influence the boundary.

**Soft margin and the hyperparameter C.** Real data overlaps, so some points are allowed to fall inside
the margin or on the wrong side, with a penalty. **C** is the weight of that penalty:
- **Large C**: barely tolerates training errors → narrow margin, more complex boundary, risk of
  overfitting.
- **Small C**: tolerates more errors → wide margin, simpler boundary.

**In the project:** C ∈ {0.1, 1, 10}.

### B6. Kernel and RBF kernel

**What it is.** The **kernel trick** lets the SVM draw curved boundaries. Instead of explicitly creating
new variables, the SVM uses a similarity function between pairs of points (the kernel), which is
equivalent to working in a higher-dimensional space, where a straight boundary corresponds to a curve in
the original space.

**RBF kernel (radial basis function).** Similarity = exp(−γ × distance²). It equals 1 for identical
points and drops toward 0 as they move apart. **γ (gamma)** controls how fast it drops: large γ = only
very close points look alike (very jagged boundary); small γ = broader influence (smoother boundary). In
the project, γ stayed at scikit-learn's default (`scale`), computed from the number of features and the
variance of the data, and was not tuned.

**Consequence.** Since everything depends on **distances**, the scale of the features is critical. That
is why the SVM uses standardization, and why the sentinel and the constant feature hurt it so much: in
failure mode 3, test values with |z| of up to 90 were so "distant" from everything that all the RBF
similarities went to zero (the kernel "collapsed").

### B7. Probability calibration

**What it is.** The SVM returns only a score (which side of the boundary and how far), not a
probability. **Calibration** fits a function that converts that score into a probability, using separate
data.

**In the project.** `CalibratedClassifierCV` wraps the SVM. Probabilities are needed to choose the
decision threshold and to draw the PR curve.

### B8. Logistic Regression

**What it is.** A linear model for classification. It computes a weighted sum of the features and turns
it into a probability.

**Step by step:**
1. **Weighted sum:** z = b₀ + w₁x₁ + w₂x₂ + … + wₙxₙ. b₀ is the intercept; each wᵢ is the weight of
   feature xᵢ.
2. **Sigmoid (logistic) function:** σ(z) = 1 / (1 + e⁻ᶻ). It turns any number into a value between 0
   and 1: z = 0 → 0.5; very positive z → close to 1; very negative z → close to 0.
3. **Decision:** if the probability exceeds the threshold, it predicts the class.

**Why it is "linear".** The boundary (where the probability equals the threshold) is where z is
constant, that is, a line in 2 dimensions, a plane in 3, a **hyperplane** in more.

**Training: likelihood and logistic loss.** The weights are chosen so that the predicted probabilities
are as close as possible to the real labels (maximum likelihood, equivalent to minimizing the logistic
loss, or *log-loss*). The optimizer repeats adjustments until the improvement falls below a
**convergence tolerance** (in the project, up to 1,000 iterations).

**Regularization and C.** A penalty on the size of the weights keeps the model from depending too much on
one feature (overfitting). C is the **inverse** of the penalty's strength: small C = more
regularization. In the project: C ∈ {0.01, 0.1, 1, 10}.

**Interpretability and odds.** *Odds* = p / (1 − p); p = 0.75 → odds = 3 ("3 to 1"). In LR,
increasing xᵢ by one unit multiplies the odds by e^wᵢ. With standardized features, "one unit" is one
standard deviation. That is why each coefficient has a direct reading, which matters to an auditor.

**Why it needs standardization.** Regularization compares weights across features and is only fair if
they are all on the same scale; the optimizer's convergence also improves.

### B9. Summary comparison of the three

| | Random Forest | SVM (RBF) | Logistic Regression |
| --- | --- | --- | --- |
| Shape of the boundary | Axis-aligned steps | Free curve | Line / hyperplane |
| Needs standardization? | No | Yes | Yes |
| Affected by the sentinel? | No | Yes | Yes |
| Produces a probability? | Yes (average of the trees) | Only with calibration | Yes (sigmoid) |
| Interpretability | Medium (importances) | Low | High (coefficients) |
| Hyperparameters tuned | No. of trees, depth | C | C |
| Exception recall (exp. 3) | 0.8216 | 0.8002 | 0.7698 |

---

## C. Data representation

### C1. Data representation

**What it is.** The way reality is translated into numbers for the model: which features exist, how they
are computed, how missing values are encoded, what scale they are on. It is the central theme of the
work.

### C2. Mean, median and standard deviation

**What it is.**
- **Mean**: sum of the values ÷ count. Sensitive to extreme values.
- **Median**: the middle value when the data is sorted. Resistant to extreme values.
- **Standard deviation**: a measure of how much the values spread around the mean. Also sensitive to
  extremes.

**In the project.** The 9999 sentinel in 14.9% of the rows pushed the mean of Δ days to 1,490 and the
standard deviation to 3,558, although the real values ranged from 0 to 30. The median would not be so
affected, which is why it was used for imputation in the ablation and for the per-supplier payment term.

### C3. Standardization (z-score)

**What it is.** Transforming each feature to mean 0 and standard deviation 1: z = (value − mean) /
standard deviation. It puts all features on the same scale. The mean and standard deviation are
computed **on the training set only** and applied to the test set. In scikit-learn, `StandardScaler`.

**Example from the project.** z of 0 days = (0 − 1,490.05) / 3,558.25 = −0.4188. z of 9,999 = (9,999 −
1,490.05) / 3,558.25 = +2.3913.

**Technical detail (failure mode 3).** If a column has zero standard deviation in training, the
division would be by zero. `StandardScaler` then uses scale 1, and the test values pass through
practically unnormalized.

### C4. Sentinel value

**What it is.** An arbitrary number used to mark "does not exist" or "not applicable", such as 9999 or
−1. It is a common and dangerous practice: to the model, the number is treated as a real value.

**In the project.** Δ days = 9999 and Δ amount = 100 for payments without an invoice. In
standardization, 9999 inflated the mean and the standard deviation and compressed the useful range (0 to
30 days) into 0.0084 standard deviation.

### C5. Monotonic transformation

**What it is.** A transformation that preserves the order of the values: if a < b before, a < b after.
Examples: standardization, logarithm, replacing 9999 with 31. Tree-based models are **invariant** to
them, because they only look at the order.

**In the project.** This is why RF was not affected by the sentinel, while SVM and LR were.

### C6. Missingness indicator and imputation

**What it is.** **Missingness indicator**: a binary column that says explicitly "this value does not
exist" (e.g., `tem_nota` = 0 or 1). **Imputation**: filling the missing value with a neutral value, such
as the median. Together, they replace the sentinel: the model knows the value is missing, and the
filling does not distort the scale.

**In the project.** `sentinel_fixed` configuration: indicator + imputation by the median of the matched
records. All three algorithms reached 1.0000.

### C7. Scale artifact

**What it is.** A distorted result caused not by the content of the data, but by the numerical scale it
is on. There were two in the project: the sentinel (experiment 1) and the constant feature in training
(experiment 3).

### C8. Constant variable and inert variable

**What it is.** **Constant**: has the same value in every row and carries no information. **Inert**: does
not help predict the label, either because it is constant or because it is noise.

**In the project.** `cnpj_match` was 1 in 100% of the rows; description similarity was noise in
experiment 1. In experiment 3, `desvio_prazo_fornecedor` was constant (zero) in training when each
supplier had a single payment.

### C9. Collinearity and affine redundancy

**What it is.** Two features are **collinear** when one is a linear function of the other (correlation
±1). **Affine transformation**: multiplying and adding constants, as in y = a·x + b. Such a feature adds
no new information; the matrix ends up with more columns than independent "directions".

**In the project.** `retencao_implicita_pct` = (1 − `razao_valor`) × 100. There are 14 columns and 13
directions. RF is indifferent; SVM and LR give double weight to that direction, which penalizes them.
The effect works against the conclusion, never in its favor.

### C10. TF-IDF and cosine similarity

**What it is.**
- **TF-IDF** represents a text as a vector of weights, one per word. **TF** (term frequency): how often
  the word appears in the text. **IDF** (inverse document frequency): words that appear in almost every
  text get a low weight; rare words, a high weight. The weight is TF × IDF.
- **Cosine similarity** measures the angle between two vectors: 1 = same direction (texts with the same
  words in the same proportions), 0 = nothing in common.

**In the project.** It compares the payment description with the invoice's service description. In
experiment 3 it became the third most informative variable (stump 0.7852). Limitation: the vectorizer is
refitted on every call, so it cannot score a single new record in isolation.

### C11. Bimodality

**What it is.** A distribution with two "peaks", meaning the results cluster around two different
values. It usually indicates two distinct regimes, not noise.

**In the project.** Before the fix, SVM recall in experiment 3 had four seeds near 0.08 and the rest well
above: a sign that something broke in some seeds (the constant feature).

---

## D. Leakage and verification

### D1. Data leakage / label leakage

**What it is.** When the model receives, among its features, information that would not be available at
the real moment of the decision or that derives from the label itself. The model looks excellent, but it
is "cheating". Classic symptom: implausibly high and stable performance (Kaufman et al., 2012).

**In the project.** The label was "Δ days ≤ tolerance **and** Δ amount ≤ tolerance", and Δ days and Δ
amount were features. The model only had to rediscover the rule.

### D2. Circularity

**What it is.** A situation in which the target is defined from the inputs, so that predicting the target
is trivial. It is the mechanism of the leakage in experiment 1.

### D3. Indirect leakage (*proxy*)

**What it is.** A feature that is not the label, but carries the same information by another route
(*proxy* = substitute).

**In the project.** ISS and the tax rate were 0 exactly when there was no invoice, so they worked as a
"has invoice" indicator.

### D4. Transductive leakage

**What it is.** Computing an aggregate statistic (mean, median) using the test data as well. The model
"sees" a bit of the test set before the evaluation.

**In the project.** Avoided: the per-supplier median payment term is computed on the training set only.

### D5. Ablation

**What it is.** An experiment that removes or alters **a single component** and keeps everything else
constant, to measure how much that component contributes. The name comes from medicine (removal of
tissue).

**In the project.** Four feature configurations, with the same data, split, seed, grid and validation.

### D6. Leak guard

**What it is.** An automatic check that trains a stump ([B2](#b2-decision-stump)) on each feature in
isolation and **stops the program with an error** if any of them exceeds 0.95 accuracy.

**Limit.** It only detects leakage in **one** feature. It does not detect leakage through a combination
of features (as in experiment 1, where the stumps stayed at ≈0.925), nor constant features (which give
exactly the majority class rate).

### D7. Ground truth

**What it is.** The correct answer, known independently of the model and the features.

**In the project.** In experiment 3, the generator knows which payment settles which invoice and records
it in a separate table; the label comes from there, not from a rule on the features.

### D8. Synthetic data

**What it is.** Data generated by a program, following statistical rules defined by the researcher,
instead of collected from the real world. Advantage: the truth is known and there is no sensitive data.
Disadvantage: the patterns reflect the choices of whoever generated it.

### D9. Adversarial code review

**What it is.** Reading the code with the attitude of someone hunting for the error: "what would make
this number wrong?", instead of "does the code look right?".

**In the project.** It found 5 of the 6 failure modes, which no metric revealed.

---

## E. Evaluation metrics

### E1. Confusion matrix

**What it is.** A table that crosses the actual class with the predicted class. In binary
classification, with one class called "positive":

| | Predicted positive | Predicted negative |
| --- | --- | --- |
| **Actual positive** | TP (true positive) | FN (false negative) |
| **Actual negative** | FP (false positive) | TN (true negative) |

**Mind the project's convention.**
- **Experiment 1 (Table 13):** positive = **reconciled**. An **FP** is a divergence predicted as
  reconciled, that is, **wrongly approved** (the serious error). An **FN** is a correct payment sent to
  review (the cheap error). SVM: TN 326, FP 128, FN 0, TP 1,050.
- **Experiment 3 (Table 19):** the metrics are computed on the **exception class**. The table uses
  operational names: exceptions detected, silenced divergences, redundant reviews, pairs correctly
  approved.

### E2. Accuracy

**What it is.** The fraction of correct answers: (TP + TN) / total.

**Problem.** Under imbalance, it misleads: the trivial classifier has 0.698 accuracy without detecting a
single exception.

**Example (SVM, exp. 1, exact).** (326 + 1,050) / 1,504 = 0.9149.

### E3. Precision

**What it is.** Of those the model **said** belong to the class, how many really do: TP / (TP + FP).
It answers: "when the model flags something, how much can I trust it?"

**Example (RF, exp. 3, exception class).** 3,697 / (3,697 + 446) = 0.892: of every 100 payments sent to
review, about 89 were real exceptions.

### E4. Recall (sensitivity)

**What it is.** Of those that **really are** in the class, how many the model found: TP / (TP + FN). It
answers: "of everything that exists, how much was found?"

**Example (RF, exp. 3).** 3,697 / 4,500 = 0.8216: of every 100 real divergences, RF found 82.

**Trade-off between precision and recall.** Lowering the threshold makes the model flag more cases:
recall goes up and precision tends to go down. Raising the threshold does the opposite.

### E5. F1 and F1-macro

**What it is.**
- **F1** = harmonic mean of precision and recall: 2 × P × R / (P + R). The harmonic mean punishes
  imbalances: P = 1 and R = 0 gives F1 = 0, whereas the simple average would give 0.5.
- **F1-macro** = computes the F1 of **each class** separately and takes the simple average. All classes
  weigh the same, regardless of size, which keeps the majority class from dominating the score.

**Full example (SVM, exp. 1, exact; TN 326, FP 128, FN 0, TP 1,050):**
- Reconciled class: P = 1,050 / 1,178 = 0.8913; R = 1,050 / 1,050 = 1.0000; F1 = 0.9426.
- Not-reconciled class: P = 326 / 326 = 1.0000; R = 326 / 454 = 0.7181; F1 = 0.8359.
- **F1-macro** = (0.9426 + 0.8359) / 2 = **0.8892**, the number in Table 8.
- Macro precision = (0.8913 + 1) / 2 = 0.9457; macro recall = (1 + 0.7181) / 2 = 0.8590.

**Limitation in this domain.** F1-macro is **symmetric**: it treats the two types of error as
equivalent, while in reconciliation they have very different costs. That is why it was replaced in
experiment 3.

### E6. Decision threshold and operating point

**What it is.** The model produces a probability; the **threshold** is the value from which it becomes
a "yes". The default is 0.5, but it can be any value. Each threshold gives a (precision, recall) pair;
the chosen pair is the **operating point**.

**In the project.** In experiment 3, each algorithm's threshold is chosen on validation: the one with
the highest exception recall among those reaching precision ≥ 0.90. It is then applied to the test set
without readjustment.

### E7. ROC curve and ROC-AUC

**What it is.** The ROC curve plots, for **every** possible threshold:
- on the vertical axis, the **true positive rate** (TPR, equal to recall): TP / (TP + FN);
- on the horizontal axis, the **false positive rate** (FPR): FP / (FP + TN), the fraction of negatives
  that were wrongly flagged.

**ROC-AUC** is the area under this curve. Interpretation: the probability that a randomly drawn
positive example receives a higher score than a randomly drawn negative one. 0.5 = coin toss; 1.0 =
perfect ranking.

**Why it is optimistic under imbalance.** The FPR denominator is the total number of negatives. When
there are many of them, even a large number of false positives becomes a small FPR, and the curve looks
good.

**In the project.** SVM in exp. 1: ROC-AUC 0.9824 with an F1-macro of only 0.8892 (Saito and
Rehmsmeier, 2015).

### E8. PR curve and PR-AUC (average precision)

**What it is.** The precision-recall curve plots precision (vertical) × recall (horizontal) for every
threshold. **PR-AUC** summarizes the curve in a number; in the project, it is computed as **average
precision**: the mean of the precisions at each recall point, weighted by the gain in recall.

**Why it is better here.** It focuses on the class of interest and does not use the true negatives, so
it is not inflated by the majority class. The baseline is the class's **prevalence**, that is, the
fraction of examples that belong to it: since 30% of the pairs are exceptions, a model scoring at random
would have PR-AUC ≈ 0.30.

**Why it matters in the comparison.** It is **threshold-free**: it summarizes ranking quality across all
points. Since RF also won on PR-AUC, its advantage is not an effect of the chosen threshold.

### E9. Exception class and exception recall

**What it is.** The **exception class** is that of the pairs that do **not** reconcile, what the control
needs to detect. **Exception recall** is the fraction of real divergences that the model detects. It is
the primary metric of experiment 3.

### E10. Precision floor and margin

**What it is.** The **floor** is the minimum precision required on the exception class (0.90): at most 1
false alarm for every 10 items sent to review. The **margin** (`precision_margin`) requires a value
slightly above the floor on validation, to compensate for the winner's curse; it is implemented and
turned off (0.0).

### E11. Referral rate

**What it is.** The fraction of payments the model sends to human review: (TP + FP) / total on the
exception class. It is the **operational cost** of the gain in detection.

**Example (RF).** (3,697 + 446) / 15,000 = 27.62%.

### E12. Winner's curse (selection bias)

**What it is.** When you pick the best among many candidates measured with noise, the one chosen tends to
be one that got lucky in the measurement. Out of sample, its performance drops.

**In the project.** The threshold is the best among thousands that pass the floor on validation, so it
tends to be one that passed "narrowly and by luck". Result: RF precision of 0.893 on the test set, below
the floor.

### E13. Cost-sensitive learning

**What it is.** An approach in which different errors have different costs and the model, or its
decision rule, is tuned to minimize the total cost, not the number of errors (Elkan, 2001).

**In the project.** Implemented indirectly: instead of a cost matrix in reais (which would require values
with no empirical basis), it uses exception recall under a precision floor.

---

## F. Statistics

### F1. Null hypothesis and p-value

**What it is.** The **null hypothesis** (H₀) is the statement of "no difference" (e.g., the three
algorithms have the same performance). The **p-value** is the probability of observing a result as
extreme as the one obtained **if H₀ were true**. Small p-value = result unlikely under H₀ = evidence
against it.

**What the p-value is not.** It is not the probability that H₀ is true, nor does it measure the size of
the difference.

### F2. Significance level (α)

**What it is.** The threshold agreed before the test: if p < α, H₀ is rejected. In the project, α =
0.05, that is, a 5% chance of declaring a difference where there is none is accepted.

### F3. Parametric and nonparametric tests

**What it is.** **Parametric**: assumes a shape for the data's distribution, usually normal (e.g., the t
test). **Nonparametric**: assumes no shape; it works with the **order** (ranks) of the values (e.g.,
Wilcoxon, Friedman). With few observations, normality cannot be checked reliably, and the nonparametric
test is safer.

### F4. Paired t test

**What it is.** Compares the means of two measurements taken on the same units (here, the same seeds),
assuming the differences follow a normal distribution. **Not used** in the project; the Wilcoxon test is
the nonparametric alternative.

### F5. Wilcoxon signed-rank test

**What it is.** A nonparametric test for comparing two algorithms measured on the same units (paired).

**How it works:**
1. Compute the difference in each seed (e.g., RF recall − SVM recall).
2. Sort the differences by absolute value and assign ranks (1 for the smallest, 10 for the largest).
3. Sum the ranks of the positive differences and those of the negative ones.
4. If one algorithm wins almost always, and by large differences, one of the sums is much smaller than
   the other, and the p-value is small.

**Minimum p-value with 10 seeds.** If the algorithm wins in all 10, no more extreme result is possible.
There are 2¹⁰ = 1,024 equally likely sign combinations under H₀, and only 2 are this extreme (all
positive or all negative), so p = 2 / 1,024 ≈ **0.0020**. This is the raw p for RF × SVM and RF × LR.

### F6. Friedman test and omnibus test

**What it is.** A nonparametric test for comparing **three or more** algorithms measured on the same
units. It is an **omnibus** test ("for all"): it asks whether **there is any difference** among them,
without saying which.

**How it works:**
1. In each seed, rank the algorithms (1 = best, 3 = worst).
2. Compute each algorithm's **mean rank** over the 10 seeds.
3. If all were equivalent, the mean ranks would be similar (≈2). The further apart they are, the larger
   the **χ²** (chi-square) statistic.

**Project calculation (recall).** Mean ranks: RF 1.0, SVM 2.1, LR 2.9. χ² = [12N / (k(k+1))] × [Σ R² −
k(k+1)²/4] = 10 × (1 + 4.41 + 8.41 − 12) = **18.20**, with k − 1 = 2 degrees of freedom → p = 0.00011.

**Degrees of freedom.** The number of values that can vary freely; here, k − 1 = 2 (with three mean
ranks, the third is determined by the other two).

### F7. Post-hoc test

**What it is.** A test run **after** the omnibus test rejects equivalence, to find out **which** pairs
differ. Running the post-hoc test without the omnibus raises the risk of false findings. Protocol
recommended by Demšar (2006): Friedman first, then pairwise comparisons.

**In the project.** Pairwise Wilcoxon, with Holm's correction.

### F8. Multiple comparisons, Bonferroni and Holm

**What it is.** Each test has a 5% chance of a false alarm. Running three tests, the chance of **at least
one** false alarm rises (family-wise error rate). The corrections adjust the p-values to keep that rate
at 5%.
- **Bonferroni**: multiplies each p by the number of tests (m). Simple and conservative.
- **Holm**: sorts the p-values from smallest to largest and multiplies the smallest by m, the second by
  m − 1, and so on, without letting an adjusted p be smaller than the previous one. It controls the same
  error with more power than Bonferroni.

**Project calculation (recall).** Raw p-values: 0.0020, 0.0020, 0.0039.
- 1st: 0.00195 × 3 = 0.0059.
- 2nd: 0.00195 × 2 = 0.0039 → raised to 0.0059 (it cannot be smaller than the previous one).
- 3rd: 0.0039 × 1 = 0.0039 → raised to 0.0059.

That is why all three end up at 0.0059.

### F9. Effect size and median difference

**What it is.** **Effect size** measures **how large** the difference is, independently of significance.
A small p says the difference is consistent, not that it is large. Demšar (2006) recommends reporting
both.

**In the project.** The effect size is the **paired median difference**: compute the difference in each
seed and take the median. RF − SVM: the 10 differences, sorted, are 0.4, 0.5, 0.7, 0.9, 1.3, 1.5, 2.9,
3.6, 4.7, 4.9 pp → median ≈ **1.44 pp**. The difference of the means (0.8216 − 0.8002 = 2.1 pp) is a
different number, pulled up by the seeds with a large difference.

### F10. Percentage points × percentage

**What it is.** From 80% to 82% is **2 percentage points** (absolute difference), but an increase of
**2.5%** (relative difference: 2 / 80). The work always uses pp.

### F11. Statistical significance × practical relevance

**What it is.** A difference can be statistically significant and too small to matter. Relevance is
judged by translating the difference into consequences.

**In the project.** RF × SVM: significant (p = 0.0059), but 1.44 pp ≈ 32 more divergences in 7,500
payments. That is why interpretability and cost may weigh more in the choice.

### F12. Stability and resampling

**What it is.** **Resampling** is repeating the experiment with new samples from the same process.
**Stability** is the result holding across the repetitions.

**In the project.** The 10 seeds are 10 samples from the **same** generator: the tests show that the
order is stable, not that it generalizes to other kinds of data.

---

## G. Record linkage

### G1. Record linkage

**What it is.** The field that studies how to decide which records from two sources refer to the same
entity (same person, same transaction). Reconciliation is a particular case.

### G2. Candidate pair and candidate generation (*blocking*)

**What it is.** The object of the decision is the **pair** (record i from source A, record j from
source B). Comparing everything with everything grows **quadratically** (10,000 × 10,000 = 100 million
pairs). **Blocking** is restricting the comparisons to plausible pairs (e.g., same CNPJ, same month),
which is the computational core of the problem.

**In the project.** Removed: the design is 1:1, each payment already comes with its candidate invoice.

### G3. Fellegi-Sunter model

**What it is.** A classic probabilistic record linkage model (1969). For each candidate pair, it compares
the fields (name, date, amount) and combines the evidence into a score; above one threshold it is a
pair, below another it is not, and in between it goes to human review. Suggested as the baseline for the
N:M extension.

### G4. 1:1 and N:M matching

**What it is.** **1:1**: each payment corresponds to exactly one invoice. **N:M**: one payment may settle
several invoices (bundled payment) and one invoice may be paid in several installments. In practice, N:M
is common.

### G5. Hard negatives and soft negatives

**What it is.** **Hard negative**: a non-pair that closely resembles a true pair. **Soft negative**: an
obvious non-pair.

**In the project.** 30% of the non-pairs have an amount difference equal to a legal withholding; they
cannot be resolved by the amount and require other evidence (payment term, text, municipality).

### G6. Corrupted evidence × wrong counterparty

**What it is.** In the project, a non-pair is the **same** payment with some of its evidence altered. In
real reconciliation, the typical error also includes the payment being compared with the invoice of
**another** supplier. These are different problems, and only the first was tested.

---

## H. Accounting, tax and regulatory domain

### H1. Accounting reconciliation

**What it is.** Checking whether the accounting records match external documents and records (bank
statements, invoices, contracts), to identify errors and fraud and to ensure correct balances.

**In the project.** Payments to suppliers × service invoices.

### H2. Internal control

**What it is.** The set of procedures an organization uses to ensure that its operations are correct,
authorized and recorded. Reconciliation is an internal control.

### H3. Auditing and NBC TA 530

**What it is.** **Auditing** is the independent examination of records to give an opinion on their
reliability. **NBC TA 530** (CFC Resolution No. 1,222/2009) deals with **audit sampling** and defines
**sampling risk**: reaching a wrong conclusion because only a sample was examined. It distinguishes the
two errors:
- Concluding that there is **no** material misstatement when there **is**: affects the **effectiveness**
  of the audit (the problem slips through).
- Concluding that there **is** a misstatement when there is **not**: affects only **efficiency** (it
  creates extra work).

**In the project.** Silenced divergence = effectiveness error; redundant review = efficiency error. It
is the normative basis for prioritizing exception recall.

### H4. NFS-e, ABRASF and XML

**What it is.** The **NFS-e** is the electronic service invoice, under municipal jurisdiction. **ABRASF**
publishes the national model and XML layout that municipalities follow. **XML** is a text format in which
each piece of data sits between markup tags (`<ValorServicos>1000.00</ValorServicos>`).

### H5. CNPJ and check digit

**What it is.** The **CNPJ** has 14 positions: 8 for the root (company), 4 for the branch and 2 **check
digits**, computed from the first 12 to detect typing errors. IN RFB 2,229/2024 created an alphanumeric
format for new registrations starting in July 2026; the simulator uses only the numeric one.

**In the project.** Generated with computed (not random) digits, so that validation during cleaning was
real.

### H6. Municipality code (IBGE) and service list item

**What it is.** **Municipality code**: the official 7-digit IBGE number that identifies each
municipality. **Service list item**: the classification of the service according to the list annexed to
LC 116/2003, which defines what is taxed by the ISS.

### H7. Provider, taker and accrual period

**What it is.** **Provider** (*prestador*): whoever provides the service and issues the invoice (the
supplier). **Taker** (*tomador*): whoever contracts and pays. **Accrual period** (*competência*): the
period the event refers to (month the service was provided), which may differ from the payment date.

**In the project.** Failure mode 4 generated 277 invoices in which the taker was one of the suppliers, a
situation impossible in the simulated scenario.

### H8. Withholding at source

**What it is.** The obligation of the **taker** to deduct part of the service amount and pay it directly
to the tax authority, on the provider's behalf. That is why the amount paid is **lower** than the invoice
amount, legitimately.

**In the project.** It is what makes experiment 3 hard: an amount difference may be a legal withholding.

### H9. ISS

**What it is.** **Imposto Sobre Serviços de Qualquer Natureza** (Tax on Services of Any Nature),
municipal (LC 116/2003), with a rate of 2% to 5%. It can be withheld by the taker.

### H10. IRRF

**What it is.** **Imposto de Renda Retido na Fonte** (Income Tax Withheld at Source). On professional
services, a rate of 1.5% (Decree 9,580/2018, the Income Tax Regulation).

### H11. CSRF (PIS, COFINS, CSLL)

**What it is.** **Contribuições Sociais Retidas na Fonte** (Social Contributions Withheld at Source),
provided for in art. 30 of Law 10,833/2003:
- **PIS** (Programa de Integração Social, Social Integration Program): 0.65%;
- **COFINS** (Contribuição para o Financiamento da Seguridade Social, Contribution for Social Security
  Financing): 3%;
- **CSLL** (Contribuição Social sobre o Lucro Líquido, Social Contribution on Net Profit): 1%;
- Total: **4.65%**.

**R$ 5,000 threshold.** The exemption for amounts up to R$ 5,000 was introduced by Law 10,925/2004 and
**repealed** by Law 13,137/2015. Today withholding applies regardless of the amount and is waived only
when the amount withheld is up to R$ 10.00. The simulator keeps the old threshold because it creates a
nonlinear interaction (the expected withholding depends on the invoice amount).

### H12. INSS (social security withholding)

**What it is.** Withholding of **11%** for Social Security on services provided through the assignment
of labor or under a works contract (Law 8,212/1991).

### H13. Supplier payment term

**What it is.** The number of days a company usually takes between receiving the invoice and paying a
supplier. Each supplier tends to have a characteristic term.

**In the project.** Drawn once per supplier from 0, 15, 30, 45 and 60 days; 10% of the pairs deviate
from it.

### H14. Bank secrecy, LGPD, CEP and FDE

**What it is.**
- **Bank secrecy** (LC 105/2001): financial institutions may not disclose their customers' transactions.
- **LGPD** (Law 13,709/2018): regulates the processing of personal data.
- **CEP**: the committee that reviews research involving human beings.
- **FDE**: the course's form that classifies the project ethically; in this work, it indicated exemption
  from CEP review (no participants, synthetic data).

**In the project.** They explain why real data from the institutions was not used.

### H15. Swift, B3 and CETIP (motivation)

**What it is.** **Swift**: the global network of standardized messages between banks (international
transfers). **B3**: the Brazilian stock exchange. **CETIP**: the former registrar and custodian of
fixed-income securities, merged into B3 in 2017.

---

## I. Software engineering and reproducibility

### I1. ETL (extract, transform, load)

**What it is.** A process that **extracts** data from several sources, **transforms** it (cleans,
standardizes, joins) and **loads** it into a single format for use.

**In the project.** Extraction: reads the Excel spreadsheet and the XML files. Transformation: removes
the CNPJ mask, validates check digits, converts dates and amounts, joins the sources by CNPJ, labels.
Load: writes CSV to `data/processed/`.

### I2. Data formats and structures

**What it is.**
- **CSV**: a table in text, one line per record, columns separated by commas.
- **Excel (.xlsx)**: an electronic spreadsheet.
- **YAML** (`config.yaml`): a human-readable text format for configuration.
- **DataFrame**: a pandas in-memory table, with named rows and columns.
- **Set (`set`) in Python**: a collection without repetition and **without guaranteed order**.

### I3. Libraries used

| Library | What for |
| --- | --- |
| Python | The project's language |
| scikit-learn | Algorithms, standardization, grid search, metrics (Pedregosa et al., 2011) |
| pandas | Tables (DataFrames), reading and writing CSV |
| numpy | Numerical computing with vectors and matrices |
| scipy | Statistical tests (Friedman, Wilcoxon) |
| Faker (pt_BR) | Generating realistic fictitious data in Portuguese (names, texts) |
| lxml | Reading and generating XML |
| openpyxl | Reading and generating Excel spreadsheets |
| matplotlib, seaborn | Charts |
| joblib | Saving trained models and parallelizing training |
| pytest, pytest-cov | Running tests and measuring coverage |

### I4. Runner

**What it is.** An entry-point script that runs an entire experiment at once (`run_pipeline.py`,
`run_ablation.py`, `run_comparison.py`, `run_figures.py`).

### I5. Externalized configuration

**What it is.** Keeping all parameters in a file separate from the code, instead of hard-coded numbers
scattered across the modules. Changing an experiment does not require changing code, and the file
documents exactly what was run.

### I6. Reproducibility

**What it is.** The ability to obtain **the same results** by running the same code with the same
configuration, at another time or on another machine (Peng, 2011).

**In the project.** Fixed seeds, a single configuration, a fixed reference date. The ablation reproduced
experiment 1 to the 4th decimal place even with newer libraries.

### I7. Pseudorandom generator and hash seed

**What it is.**
- **Pseudorandom generator**: an algorithm that produces random-looking numbers from a seed. Two
  instances with the same seed produce the **same** sequence (failure mode 4: the two sources shared the
  sequence).
- **Hash seed**: Python internally scrambles the order of sets of strings with a seed drawn **on every
  run of the interpreter** (`PYTHONHASHSEED`). That is why `list(set(...))` can give different orders on
  different runs (failure mode 5).

### I8. Clock-anchored date window

**What it is.** Generating dates relative to "today" makes the data change depending on the day it is
run. The fix is to anchor on a fixed date from the configuration (`reference_date: 2026-06-14`).

### I9. Automated tests

**What it is.**
- **Unit test**: checks an isolated function.
- **Integration test**: checks several parts working together (here, the end-to-end pipelines on small
  configurations).
- **Regression test**: ensures that a defect already fixed does not come back.
- **GWT pattern** (*given-when-then*): a test name in the format
  `test_given_<context>_when_<action>_then_<result>`, which describes the scenario.

### I10. Branch coverage

**What it is.** The percentage of the code's decision paths (each side of each `if`) that the tests
execute. The project requires at least 97%; below that, the check fails.

### I11. Continuous integration: lint and build

**What it is.** **Continuous integration (CI)**: automatic checks on every change. **Lint**: static
analysis that points out style problems and likely errors without running the code. **Build**: packaging
the project. In the project, the build produces the source package (*sdist*) and the installable
package (*wheel*), installs the wheel in an isolated environment and runs the whole suite with coverage.

### I12. Version control: Git, pull request, Forgejo and GitHub

**What it is.** **Git** records the history of changes. A **pull request** (PR) is a request to merge a
change into the main branch, with review. **Forgejo** is the platform where the repository lives;
**GitHub** is a read-only mirror.

### I13. Technical debt in ML

**What it is.** The future cost created by today's shortcuts. Sculley et al. (2015) show that ML systems
accumulate specific debt: scattered configuration, hidden data dependencies, several code paths for the
same calculation (failure mode 6).

### I14. SQL and JOIN

**What it is.** **SQL** is the query language for relational databases. **JOIN** combines two tables by a
common key. A "LEFT JOIN payments × invoices on CNPJ" shows, in one line, which payments have no invoice.

**In the project.** Without leakage, the models of experiment 1 only detected the absence of an invoice,
which a JOIN already does.

### I15. Temporal validation and drift

**What it is.** **Temporal validation**: training on past data and testing on later data, as happens in
production. Ordinary cross-validation shuffles everything and may train on the future. **Drift**: a
change in the distribution of the data over time (new tax rules, new suppliers), which degrades the
model.

### I16. Leave-one-out median

**What it is.** Computing a group's statistic **excluding** the row itself. For the supplier payment
term, each payment would be compared with the median of the **other** payments of the same supplier. It
would eliminate the scale residue that persists in experiment 3.

---

## J. Alternatives cited in the answers

### J1. Gradient boosting, XGBoost and LightGBM

**What it is.** An ensemble of trees trained **in sequence**, each one correcting the errors of the
previous ones (unlike RF, in which the trees are independent). XGBoost and LightGBM are popular, fast
implementations. They are usually very strong on tabular data.

### J2. Neural networks

**What it is.** Models made of layers of units that compute weighted sums followed by nonlinear
functions. Very strong on images, audio and text; on small tabular datasets, they usually do not beat
trees and are less interpretable.

### J3. Generative AI and LLM

**What it is.** Models that generate new content (text, images). An **LLM** is a language model trained
on large volumes of text. Useful for reading documents and free text, but the decision to reconcile
must be auditable.

### J4. Anomaly detection, Isolation Forest and autoencoder

**What it is.** **Anomaly detection**: finding records that deviate from the pattern, without a label
(unsupervised). **Isolation Forest**: isolates points with random splits; anomalies are isolated with
few splits. **Autoencoder**: a neural network that learns to reconstruct normal data; poorly
reconstructed records are suspicious.

### J5. Rule-based baseline

**What it is.** A reference solution made only of explicit rules, to compare against ML. In the project,
it would be: withholding within a legal combination, payment term within the supplier's norm, matching
municipality, similarity above a threshold. It is the missing experiment needed to test the hypothesis.

### J6. Learning curve

**What it is.** A chart of performance as a function of training set size. It shows how much data is
needed and whether more data would still help. It was not done.

### J7. Interpretability

**What it is.** The ability to understand and explain why the model made a decision. Rudin (2019) argues
for using interpretable models in high-stakes decisions, instead of explaining opaque models afterward.

### J8. No free lunch theorem

**What it is.** A theoretical result (Wolpert, 1996): considering all possible problems, no algorithm is
better than another on average. An algorithm is only better **for a type of problem and
representation**. Fernández-Delgado et al. (2014) tested 179 classifiers on 121 datasets and reached a
compatible conclusion in practice.
