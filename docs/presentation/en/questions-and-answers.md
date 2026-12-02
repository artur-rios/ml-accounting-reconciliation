# Likely committee questions and prepared answers

> This is the English translation of [`perguntas-e-respostas.md`](../perguntas-e-respostas.md). The
> defense itself is held in Brazilian Portuguese.
>
> Preparation for the defense of the TCC (undergraduate thesis) *Data representation determines
> algorithm performance in automated accounting reconciliation*. The figures cited come from the
> monograph ([`monography.md`](../../monography/monography.md)), from the discussion document
> ([`discussao-limitacoes-contribuicoes.md`](../../discussao-limitacoes-contribuicoes.md) (in Portuguese))
> and from the artifacts in `data/results/`. For quick reference during the presentation, use the
> [study material](study-material.md). Every acronym and every concept used here is explained in
> [Part II of the study material](study-material.md#part-ii-concepts-to-study).

## How to use this document

Each question has three parts:

- **Short answer**: what to say first, in 30 seconds or less. Always start with it.
- **If they ask for more**: arguments and figures to go deeper, in case the committee presses.
- **Where it is**: the table, figure or section that supports the answer, to point to if they ask for
  evidence.

Three principles apply to every answer:

1. **Acknowledge the limitation before defending it.** The whole work is about finding its own errors,
   and recognizing a limit with a number in hand shows rigor, not weakness.
2. **Answer with a number.** "It dropped a lot" is weak; "it dropped from 1.0000 to 0.7630" is strong.
3. **Do not stretch the conclusion.** If the question goes beyond what the data show, say so clearly and
   point out which experiment would answer it. For example: "that was not tested; the experiment that
   would answer it is X".

---

## Contents

- [A. Motivation and problem](#a-motivation-and-problem)
- [B. Simulated data and research design](#b-simulated-data-and-research-design)
- [C. Experiment 1 and the label leakage](#c-experiment-1-and-the-label-leakage)
- [D. Experiment 2: ablation and the sentinel value](#d-experiment-2-ablation-and-the-sentinel-value)
- [E. Evaluation metric and the cost of errors](#e-evaluation-metric-and-the-cost-of-errors)
- [F. Experiment 3: the corrected design](#f-experiment-3-the-corrected-design)
- [G. Statistics](#g-statistics)
- [H. Interpreting the results](#h-interpreting-the-results)
- [I. Choice of algorithms and alternatives](#i-choice-of-algorithms-and-alternatives)
- [J. Software engineering](#j-software-engineering)
- [K. Accounting and tax domain](#k-accounting-and-tax-domain)
- [L. Limitations, ethics and future work](#l-limitations-ethics-and-future-work)
- [M. Difficult questions](#m-difficult-questions)

---

## A. Motivation and problem

### A1. Why did you choose this topic?

**Short answer.** Because I ran into the same problem twice at large financial institutions, and in both
cases the solution was a hand-written rule that failed whenever reality departed from the pattern. I
wanted to know whether machine learning would solve it better.

**If they ask for more.**
- Case 1: Swift messages with a free-text key, reconciled by a fixed similarity threshold.
- Case 2: files from B3 (the Brazilian stock exchange) and CETIP (a securities custody and registration
  center) in several formats, with an ETL that depended on a fixed layout.
- What they had in common: the reconciliation logic was a fragile rule. The natural question is whether
  a model would learn a more robust rule.

**Where it is:** slides 2 to 5; *Introduction*.

### A2. What is accounting reconciliation, in one sentence?

**Short answer.** It is checking whether what is recorded in the accounts matches external documents and
records. In this work, specifically, whether each payment to a supplier corresponds to a legitimate
service invoice.

**If they ask for more.** It serves to identify errors, detect fraud, ensure reliable records and make
auditing possible (Mahmud and Fitriani, 2025).

### A3. What exactly is the research question?

**Short answer.** Which algorithm (Random Forest, SVM or Logistic Regression) best automates the
reconciliation between payments and NFS-e (Brazilian electronic service invoices), and to what extent
the observed performance comes from the algorithm or from the representation given to the data.

**If they ask for more.** The second half of the question turned out to be the more important one. It
made it into the title because the experiment showed that representation weighed more than the
algorithm.

### A4. What was the hypothesis, and was it confirmed?

**Short answer.** The hypothesis was that ML with ETL would not only automate reconciliation but also
improve its quality relative to rules. It was **partially** confirmed.

**If they ask for more.**
- **Where the rule is known**, it was not confirmed: the models merely reproduced the rule, at higher
  cost and with less transparency than an SQL query.
- **Where the evidence is ambiguous** (experiment 3), the models automated the triage: they detected
  about 4 in every 5 divergences, with precision around 0.90.
- **What was not tested**: in experiment 3 I did not compare against a rule-based baseline. Therefore,
  the superiority of ML over rules **was not demonstrated**. It is the next experiment I would run
  (agenda, item 16).

**Where it is:** slide 16; *Conclusion*; limitation 36.

### A5. What is the main contribution of the work?

**Short answer.** Showing, with numbers, that in automated reconciliation the way the data are
represented and the origin of the label weigh more than the choice of algorithm, and turning that into
practical checks.

**If they ask for more.**
1. Measurement of the leakage caused by rule-based labelling: F1 of 1.0000 → 0.7630 → 0.4976.
2. Demonstration that the 11 pp difference between the algorithms was an artifact of the sentinel.
3. Cost asymmetry as a property of the domain, anchored in NBC TA 530 (the Brazilian auditing standard
   on audit sampling), with the metric derived from it: exception recall under a precision floor.
4. Reusable artifacts: a synthetic generator of Brazilian tax reconciliation data, a leakage guard and a
   14-item checklist (Appendix A).

---

## B. Simulated data and research design

### B1. Why did you use simulated data rather than real data?

**Short answer.** There is no public accounting dataset with audited labels, and data from the
institutions where I worked are confidential. The course manual accepts simulation for implementation
work, as long as the generation criteria are described in detail, and that is what I did.

**If they ask for more.**
- Banking data are subject to bank secrecy (LC 105/2001, the Brazilian bank secrecy law) and to the LGPD
  (the Brazilian General Data Protection Law).
- Simulation has a methodological advantage: the generator **knows the truth**. That is what made
  experiment 3 possible, with a label independent of the features, which with real data would require
  expert labelling.
- The limitation is real and is rated **High** (Table 24): the joint distribution reflects my decisions
  in the generator, not reality.

### B2. Aren't the results just a consequence of the choices in your generator?

**Short answer.** Partly, yes, and I say so in the text. The absolute numbers depend on the generator.
What transfers to practice are the **mechanisms**: leakage from a rule-based label, a sentinel breaking
standardization, a symmetric metric silencing exceptions.

**If they ask for more.**
- The difficulty of experiment 3 is a parameter (`hard_negative_rate = 0.30`). A different value would
  shift the three means and could change the ranking (limitation rated **High**).
- That is why I do not claim that "Random Forest is better for reconciliation" in general, but rather
  that it was better **in this design**, by a narrow margin.
- The mechanisms do not depend on the generator: any organization that labels with its own rule and
  feeds the model the quantities of that rule will have the same leakage.

### B3. How were the data generated?

**Short answer.** Two sources with independent formats: an Excel spreadsheet with 7,500 payments and the
corresponding NFS-e in XML following the ABRASF standard (the national NFS-e layout), with CNPJs
(Brazilian company tax IDs) with computed check digits, IBGE municipality codes, the service-list item
and computed ISS (the municipal service tax).

**If they ask for more.**
- Experiment 1: 70% reconciled and 30% with a divergence: no match (non-existent CNPJ or invoice without
  payment), date shifted by 6 to 30 days, or amount altered by 3% to 20%.
- Experiment 3: payment derived from the invoice through statutory withholdings and a characteristic
  payment term per supplier; 1,500 suppliers with 5 invoices each.

**Where it is:** Table 1; section *Generation of the simulated data*.

### B4. Why 7,500 records and 70% reconciliation?

**Short answer.** They are parameters from the research proposal, chosen to have enough volume for
stratified cross-validation and a plausible exception rate. Both are in `config.yaml` and can be changed.

**If they ask for more.** I did not build a learning curve. That limitation is recorded (severity
**Low**): I do not know the minimum volume required. The 30% rate has no empirical basis, and on a real
dataset it would be measured, not chosen.

### B5. Why three experiments? Wouldn't it be cleaner to present only the last one?

**Short answer.** Because the path is the finding. Experiment 1 reproduces exactly the mistake an
organization would make by training on labels from its own rules. Hiding it would erase the main
contribution of the work.

**If they ask for more.** Each experiment was motivated by the previous one: experiment 1 gave a
suspicious result, experiment 2 measured the cause and experiment 3 corrected the design to answer the
question. The repository README makes it clear that only experiment 3 answers the research question.

### B6. What is the nature of the research?

**Short answer.** Applied, with a quantitative approach, under the design of implementing machine
learning algorithms, in three chained stages.

### B7. Did the *fuzzy* scenario test tolerance to small divergences?

**Short answer.** No, and I acknowledge that in the text. The generated divergences (6 to 30 days, 3% to
20%) all fall outside the scenario's tolerances (5 days, 2%). The tolerance window was empty.

**If they ask for more.**
- Empirical check: the 5,250 "fully reconciled" records in *fuzzy* have a date difference and an amount
  difference of exactly zero.
- What *fuzzy* actually tested was the increase in label granularity (2 to 3 classes), which hurt SVM
  and LR (F1 0.8892 → 0.8672 for SVM) and did not affect RF.
- Planned correction: calibrate the generator to include divergences of 0 to 5 days and 0% to 2%
  (agenda, item 3).

---

## C. Experiment 1 and the label leakage

### C1. Why did Random Forest get 100% right?

**Short answer.** Because the label was a deterministic function of two variables that the model also
received as input. That is label leakage: the model was not learning to reconcile, it was merely
rediscovering the rule that generated the label.

**If they ask for more.**
- Rule: reconciled ⟺ Δ days ≤ tolerance **and** Δ amount ≤ tolerance.
- Features provided: the same Δ days and Δ amount (plus five others).
- Δ amount and Δ days concentrated about 0.44 + 0.43 ≈ **87%** of the impurity-based importance.
- A conjunction of two axis-aligned thresholds is exactly what a tree learns perfectly.
- The classic symptom, described by Kaufman et al. (2012), is implausibly high **and stable**
  performance: CV 1.0000 ± 0.0000.

**Where it is:** Figure 1; Table 8; section *Circularity between the labelling rule and the attributes*.

### C2. How did you notice there was a problem?

**Short answer.** 100% accuracy with zero standard deviation in cross-validation does not happen in a
real problem. I treated it as an alarm and went to audit the labelling and feature code.

**If they ask for more.** That is item 2 of the checklist: accuracy above 0.98 in reconciliation is a
leakage hypothesis until proven otherwise.

### C3. Why didn't you fix the leakage and redo experiment 1, instead of keeping it?

**Short answer.** Because that is exactly the scenario in practice: organizations almost always have
only labels produced by their own rules. Keeping the experiment and **measuring** the leakage is more
useful than hiding it. The correction was made in experiment 3, by construction.

### C4. Did the ISS variables leak too?

**Short answer.** Yes, indirectly. The ISS amount and rate are zero exactly when there is no invoice, so
they worked as an "invoice exists or not" indicator.

**If they ask for more.** With those variables also removed, the RF F1 dropped to 0.4976 and the SVM
degenerated into the trivial classifier (accuracy 0.6981, exactly the proportion of reconciled
records).

### C5. And the other variables, `cnpj_match` and `descricao_similarity`?

**Short answer.** They were inert. `cnpj_match` equals 1 in 100% of the dataset (zero importance), and
the description similarity was noise, because the two descriptions came from independent calls to Faker
(importance ≈ 0.002).

**If they ask for more.** In practice, the model had two real variables, both derived from the target.
This was corrected in experiment 3: the payment description became derived from the invoice's service
description, with abbreviation, character transposition and loss of accents, and it became the
third most informative variable.

---

## D. Experiment 2: ablation and the sentinel value

### D1. What is an ablation experiment?

**Short answer.** It means holding everything constant (data, train/test split, seed, hyperparameters,
validation protocol) and varying only one thing, here the feature representation, to measure the
effect of that one thing in isolation.

**Where it is:** Table 5 (four configurations: `full`, `sentinel_fixed`, `no_leak`, `no_leak_strict`).

### D2. What did the ablation show?

**Short answer.** Two things. Without the rule's variables, performance dropped and the ranking of the
algorithms flipped. And Random Forest's 11 pp advantage disappeared with a single preprocessing change.

**If they ask for more (F1-macro, exact scenario).**

| Configuration | RF | SVM | LR |
| --- | ---: | ---: | ---: |
| full | 1.0000 | 0.8892 | 0.8892 |
| sentinel_fixed | 1.0000 | 1.0000 | 1.0000 |
| no_leak | 0.7630 | **0.7837** | 0.6815 |
| no_leak_strict | 0.4976 | 0.4111 | 0.4608 |

**Where it is:** Table 11; Figure 6.

### D3. Explain the sentinel value problem.

**Short answer.** Payments without an invoice received Δ days = 9,999. Under z-score standardization,
that value inflated the mean to 1,490 and the standard deviation to 3,558, and the entire useful range
of 0 to 30 days fit into 0.0084 standard deviations. For SVM and LR, paying on the right day or 30 days
later became indistinguishable.

**If they ask for more.**
- 0 days → −0.4188; 30 days → −0.4103; 9,999 → +2.3913.
- RF does not suffer because it is invariant to monotonic transformations: only the order matters for
  the splits.
- Exact proof: of the 128 false positives of SVM and LR, **all 128** were date divergences. The models
  got 208/208 missing invoices and 115/115 amount divergences right, and let through 128 of 131 date
  divergences.
- SVM and LR produced **identical** confusion matrices, a sign that they collapsed into the same
  univariate decision.

**Where it is:** Table 10; slide 11.

### D4. How did you fix the sentinel?

**Short answer.** I replaced the sentinel with an explicit "has invoice" indicator and imputed the
differences with the median of the matched records. With that, all three algorithms reached 1.0000,
with a perfect and identical confusion matrix.

**If they ask for more.** Without the sentinel, the reconciled records sit exactly at the origin of the
(Δ days, Δ amount) plane, and the class becomes linearly separable. What was holding LR back was not
being linear: it was the scale squashing.

### D5. Without the leakage, what were the models still detecting?

**Short answer.** Only the absence of an invoice, which an SQL `JOIN` already does. They were
practically blind to date and amount divergences.

**If they ask for more.** In the `no_leak` configuration (exact), all three detected 208/208 payments
without an invoice, but only 1/246 (RF), 22/246 (SVM) and 65/246 (LR) of the divergences. Conclusion:
once the leakage is discounted, the experiment 1 dataset had no learnable signal.

**Where it is:** Table 12.

---

## E. Evaluation metric and the cost of errors

### E1. Why not use accuracy or F1-macro?

**Short answer.** Because they treat both types of error as equal, and in reconciliation they are not.
Letting a divergence through compromises internal control; sending a correct payment to review only
creates work.

**If they ask for more.**
- **False positive** (divergence approved): the exception is silenced and nobody looks at it again. It
  affects **effectiveness**.
- **False negative** (correct payment sent to review): operational cost, control intact. It affects
  **efficiency**.
- NBC TA 530 (CFC Resolution No. 1,222/2009; CFC is the Brazilian Federal Accounting Council) draws this
  same hierarchy for sampling risk in auditing.
- Underlying theory: cost-sensitive learning (Elkan, 2001).

### E2. So what is the right metric?

**Short answer.** Recall of the exception class, subject to a minimum precision on that same class
(0.90), always reported together with the rate of referral to manual review, which is the cost of the
gain.

### E3. Why is the precision floor 0.90?

**Short answer.** It is a policy parameter, configurable. It means that, out of every 10 items sent to
review, at most 1 is a false alarm, a level that keeps the review queue useful. In a real organization,
this value would be set together with the internal controls function.

**If they ask for more.** I did not sweep different floors. With another floor, the operating point and
the recall would change, but the PR-AUC, which does not depend on a threshold, shows the same ranking.

### E4. Why was the ROC-AUC high and the F1 low in experiment 1?

**Short answer.** With imbalanced classes, the ROC curve gives an optimistic impression. SVM had a
ROC-AUC of 0.9824 with an F1-macro of 0.8892. That is why experiment 3 uses the precision-recall curve
(Saito and Rehmsmeier, 2015).

### E5. Why did the models' errors always go in the bad direction?

**Short answer.** Because of the combination of imbalanced classes (≈70% reconciled) with a symmetric
selection metric. The model leans towards the majority class, which is "reconciled", that is, approve.

**If they ask for more.** In the ablation without leakage, RF made 245 false positives and no false
negatives. In *fuzzy*, 107 of the 226 partially reconciled records (47.3%) were classified as fully
reconciled.

---

## F. Experiment 3: the corrected design

### F1. What changed in experiment 3?

**Short answer.** Three things. The label comes from the generator, which knows which payment settles
which invoice. True pairs stopped being copies and now carry tax withholdings and a payment term. And
selection is now by exception recall under a minimum precision of 0.90.

**If they ask for more.**
- 14 features (Table 7), none of which takes part in defining the label.
- Leakage guard before each training run.
- 10 seeds, Friedman and Wilcoxon with Holm.
- 60/20/20 split (train/validation/test), stratified.
- There are no longer payments without a candidate invoice, so the sentinel disappears by construction.

### F2. Why include tax withholdings?

**Short answer.** So that an amount difference is no longer automatically a divergence. An amount ratio
of 0.9535 now means "consistent with a 4.65% CSRF withholding". The model has to learn which differences
are legitimate.

**If they ask for more.** Since CSRF (the combined PIS/COFINS/CSLL federal withholding) only applies
above R$ 5,000 in the generator, a genuine non-linear interaction arises between the invoice amount and
the expected difference. That is exactly the kind of structure in which trees, SVM with an RBF kernel
and a linear boundary have different capabilities.

### F3. How did you make sure the task did not become trivial again?

**Short answer.** I built deliberate overlap between the classes and an automated guard that checks for
it on every run.

**If they ask for more.**
- 30% of the non-pairs are *hard negatives*: the amount difference matches a statutory withholding.
- 10% of the true pairs fall outside the typical payment term; 12% have an unrelated description; there
  is cent rounding in the ISS.
- The non-pairs corrupt a randomly drawn subset of the evidence dimensions, not a fixed dimension.
- Result: the best single variable reaches ≈0.82 accuracy, far from the 0.95 ceiling.

### F4. How does the leakage guard work?

**Short answer.** Before training, it fits a depth-1 tree (a "stump") on each feature in isolation,
measures its accuracy by cross-validation and **stops the pipeline with an error** if any of them
exceeds 0.95.

**If they ask for more.** In practice, the top six were between 0.74 and 0.81 (`razao_valor` 0.8131,
`similaridade_descricao` 0.7852, `mesmo_municipio` 0.7750...). Seven features scored exactly 0.70, the
majority-class rate.

**Where it is:** Figure 3; Table 14.

### F5. Why is the guard's threshold 0.95?

**Short answer.** It is a configurable heuristic. Features with genuine signal sat at around 0.74 to
0.82, and a feature that reconstructs the label sits close to 1.0. The value 0.95 lies between the two
with room to spare.

**If they ask for more.** It is not a theoretical limit. On another dataset, the range of genuine
features would be different, and the threshold should be revisited. See also question M2, on what the
guard does **not** detect.

### F6. How does the per-supplier median payment term avoid leakage?

**Short answer.** It is estimated only on the training partition and applied to the others, with the
global training median for absent suppliers. That way, the test set does not contaminate the statistic
(transductive leakage).

**If they ask for more.** There is an acknowledged residue: a training row contributes to its own
supplier's median, so its deviation is shrunk (standard deviation ≈13.8 in training versus 18.5 in
test). The correction is a *leave-one-out* median (agenda, item 12).

### F7. Do the "non-pairs" represent real reconciliation errors?

**Short answer.** Only partially, and that is declared as a **High** limitation. A non-pair is the same
payment with corrupted evidence, not a payment to another counterparty. The algorithms discriminate
corrupted evidence, not the wrong counterparty.

**If they ask for more.** The wrong counterparty requires generating candidates among several open
invoices, which is the *record linkage* problem (Fellegi-Sunter) and was out of scope (agenda, items 5
and 15).

---

## G. Statistics

### G1. Why Wilcoxon and not a paired t-test?

**Short answer.** With 10 paired observations, I cannot guarantee normality of the differences. The
Wilcoxon signed-rank test does not require that assumption and is the one recommended by Demšar (2006)
for comparing classifiers.

### G2. Why the Friedman test first?

**Short answer.** With three algorithms, I first test whether there is any overall difference (omnibus).
Only afterwards, if equivalence is rejected, do I run the pairwise comparisons. That is Demšar's (2006)
protocol, and the first version of the analysis did not follow it; I corrected that.

**If they ask for more.** Recall: χ² = 18.20, p = 0.00011, mean ranks RF 1.0 / SVM 2.1 / LR 2.9. A mean
rank of 1.0 means that RF was the best in **all** 10 seeds.

### G3. Why the Holm correction?

**Short answer.** There are three pairwise comparisons, so I control the family-wise error rate. Holm is
uniformly more powerful than Bonferroni and keeps the same control.

### G4. Why are all the corrected p-values exactly 0.0059?

**Short answer.** Because, with 10 pairs, the smallest possible two-sided p in the exact Wilcoxon test is
2/2¹⁰ ≈ 0.0020, and that is what happens when one algorithm wins in all 10 seeds. Holm multiplies the
smallest by 3, which gives 0.0059, and the method's monotonicity brings the others to the same value.

**If they ask for more.** SVM versus LR had a raw p of 0.0039 because LR beat SVM in one seed (seed 5:
0.809 versus 0.802). In other words, with 10 seeds the test is at the limit of its resolution. More
seeds would give smaller p-values, but would not change the magnitude of the difference.

### G5. The differences are statistically significant. Are they relevant in practice?

**Short answer.** Significance is not relevance, and I report both. RF beats SVM by 1.44 pp (median
difference across seeds), which, in a portfolio of 7,500 payments with 30% exceptions, amounts to about
32 more divergences detected. The test detects it because the ranking repeats, not because the
difference is large.

**If they ask for more.** Between the best and the worst, the median difference is 4.56 pp (by the
difference of the means, 5.2 pp, which is the script's "a little over 5 points"). Summing the 15,000 test
pairs of the 10 seeds, swapping RF for LR silences 233 more divergences and saves 72 manual reviews.

### G6. Are ten seeds ten independent datasets?

**Short answer.** They are ten independent samples from **a single** generating process, not ten
datasets with different distributions. The tests measure the stability of the ranking under
resampling, not generalization across regimes.

**If they ask for more.** For generalization, one would need to vary the regime, for example by
sweeping the *hard negative* rate (agenda, item 11). With a little over 5 pp between the best and the
worst, it is plausible that the ranking changes in another regime.

### G7. Didn't RF win only because it operated at lower precision?

**Short answer.** That is the right objection, and I tested the two things that answer it. The ranking
holds on PR-AUC, which does not depend on a threshold (same p = 0.0059). And the precision differences
are not significant: Friedman p = 0.1225, and no pairwise comparison survives Holm.

**If they ask for more.** Test precisions: RF 0.893, SVM 0.900, LR 0.903. Without these two pieces of
evidence, I could not attribute the difference to the algorithm; it would be a threshold effect.

**Where it is:** Tables 17 and 18.

---

## H. Interpreting the results

### H1. So, which is the best algorithm?

**Short answer.** Random Forest, with an independent label and a control criterion, but by a narrow
margin: 82.2% exception recall, against 80.0% for SVM and 77.0% for LR, referring 27.6% of the records
to review.

**If they ask for more.** The significance comes from consistency (it won in all 10 seeds), not from
magnitude. The choice may legitimately rest on interpretability and cost.

**Where it is:** Table 15; slide 14.

### H2. If the margin is so small, which would you recommend to a company?

**Short answer.** It depends on what the company needs to justify. If each exception has to be explained
to an auditor, I would seriously consider Logistic Regression, because its coefficients are directly
interpretable (Rudin, 2019). If the goal is to maximize detection, Random Forest.

**If they ask for more.** Before choosing the algorithm, I would check whether the reconciliation rule is
known. If it is, implement the rule, without ML.

### H3. Why did RF's test precision come out below 0.90, if that was the floor?

**Short answer.** The floor is guaranteed on validation, where the threshold is chosen, and approximated
on test. If the test landed exactly on the floor, that would be a sign that it took part in the
calibration.

**If they ask for more.** There is also a selection bias, the "winner's curse": choosing the
highest-recall threshold among thousands that pass the floor favors points that passed by luck. The code
already has the correction (`precision_margin`), switched off because turning it on would change all
the published metrics. The deviation is about 0.007.

### H4. What does the 27.6% referral rate mean?

**Short answer.** It is the fraction of payments that the model sends for human review. In other words,
about 72% are approved automatically. Since the dataset has 30% exceptions, referring 27.6% with a
precision of ≈0.89 means that the review queue consists mostly of real problems.

### H5. The title says that representation "determines" performance. Isn't that too strong?

**Short answer.** In experiment 1, it is not too strong: the 11 pp difference between the algorithms
disappeared entirely with a change of representation. In experiment 3, the more exact wording is the one
in the conclusion: representation and the origin of the label **weighed more** than the algorithm.

**If they ask for more.** Even in experiment 3, the largest effects came from representation: the
constant feature dragged SVM down to 0.221 recall, 51.9 pp behind the leader; once corrected, it went
to 0.800, 1.4 pp from the leader.
The difference between algorithms, on the other hand, with the correct representation, is at most about
5 pp (4.56 pp median difference; 5.2 pp by the difference of the means).

### H6. Are the results of experiment 3 right, if the earlier ones were wrong?

**Short answer.** I cannot guarantee that they are right. I can say that they survived three audits that
brought down earlier versions, and that I documented every defect found, including within experiment 3
itself.

**If they ask for more.** Two defects penalized SVM in experiment 3: the *scorer* optimized the wrong
class (recall 0.088 → 0.312 once corrected) and a feature that was constant in training collapsed the
RBF kernel (0.221 → 0.800). Neither showed up as an error; both produced plausible tables.

---

## I. Choice of algorithms and alternatives

### I1. Why did you choose these three algorithms?

**Short answer.** Because each one represents a different family of classifiers, with its own way of
drawing the boundary between the classes: Random Forest divides the space with splits on each variable,
SVM looks for the maximum-margin boundary and Logistic Regression draws a linear boundary with
interpretable coefficients. Comparing different families is what makes the question "algorithm or
representation?" answerable.

**If they ask for more.**
- **Different inductive biases.** *Inductive bias* is the set of assumptions an algorithm makes about the
  shape of the solution. RF assumes that the answer is well described by splits of the form "variable >
  threshold"; SVM with an RBF kernel assumes that nearby points share the same class and accepts curved
  boundaries; LR assumes that the boundary is a straight line (a hyperplane). If the three reach
  different results, one can ask whether the cause lies in the algorithm or in the data.
- **They react differently to representation.** RF does not depend on the scale of the variables; SVM
  and LR do (which is why they use standardization). It was exactly this difference that revealed the
  problem with the 9999 sentinel: it brought down SVM and LR and did not affect RF.
- **They cover the spectrum between flexibility and interpretability.** LR is the most transparent (each
  coefficient can be read directly), RF is the most flexible and SVM sits in between. In
  reconciliation, where an auditor may ask for the justification of each exception, this weighs on the
  choice.
- **They are well established and suited to the problem.** All three are classics (Breiman, 2001; Cortes
  and Vapnik, 1995), are available in scikit-learn, work well on tabular data of moderate size (7,500
  rows and 7 to 14 variables), train in seconds and appear frequently in the literature on ML applied to
  accounting and auditing.
- **They were defined in the research proposal.** The choice was made before the experiments, which
  avoids choosing the algorithm after seeing the results.

**Where it is:** *Introduction*; Table 4; Figure 2.

### I2. Explain how each of these algorithms works.

**Short answer.** Random Forest trains many decision trees, each on a different sample of the data, and
decides by voting. SVM looks for the boundary that separates the classes with the largest possible
margin, using a kernel to allow curved boundaries. Logistic Regression adds up the variables with
weights and turns that sum into a probability.

**If they ask for more.**

**Random Forest.**
- The basic building block is the **decision tree**: a sequence of questions of the form "Δ days ≤ 0?".
  At each node, the algorithm chooses the variable and threshold that best separate the classes,
  measuring this by the reduction in **impurity** (in scikit-learn, the Gini index: 0 when the node has
  a single class, larger when the classes are mixed). It repeats the process until the leaves are pure
  or the maximum depth is reached.
- A single tree memorizes the training data (overfitting). The forest solves this with two sources of
  randomness: each tree is trained on a **bootstrap sample** (rows drawn with replacement) and, at each
  node, considers only a **randomly drawn subset of variables**. The trees end up different from one
  another, and the errors of one tend to be offset by the others.
- The prediction is the average of the trees' probabilities (in practice, a vote).
- Properties that mattered in this work: the splits depend only on the **order** of the values, so RF
  does not need standardization and is not affected by extreme values such as the 9999 sentinel. And
  splits of the form "variable ≤ threshold" combined with "and" perfectly reproduce a two-threshold
  rule, which is why it reached 1.0000 in experiment 1.
- Tuned hyperparameters: number of trees (100 or 200) and maximum depth (unlimited or 10).

**SVM (support vector machine).**
- With two linearly separable classes, there are infinitely many lines that separate the points. SVM
  chooses the one with the **maximum margin**: the one that lies as far as possible from the closest
  points of each class. The points that "hold up" the boundary are the **support vectors**.
- Since real data overlap, a **soft margin** is used: some points may fall on the wrong side, with a
  penalty. The hyperparameter **C** controls this trade-off: a large C penalizes errors heavily (narrow
  margin, risk of overfitting); a small C tolerates more errors (wide margin, simpler model). The values
  0.1, 1 and 10 were tested.
- The **kernel trick** allows curved boundaries without explicitly computing new variables. The **RBF**
  (radial basis function) kernel measures the similarity between two points as exp(−γ·distance²): it
  equals 1 for identical points and falls to 0 as they move apart. The resulting boundary curves around
  the groups of points.
- Since everything depends on **distances**, the scale of the variables matters a great deal: a variable
  measured in thousands dominates one measured in tenths. That is why SVM uses standardization, and why
  the 9999 sentinel hurt it.
- SVM does not produce probabilities, only a side of the boundary. To choose thresholds and draw
  precision-recall curves, it was wrapped in a **calibrator** (`CalibratedClassifierCV`), which converts
  the distance to the boundary into a probability.

**Logistic Regression.**
- It computes a weighted sum of the variables, z = b₀ + w₁x₁ + w₂x₂ + …, and passes the result through
  the **sigmoid** function, σ(z) = 1 / (1 + e⁻ᶻ), which turns any number into a value between 0 and 1,
  interpreted as the probability of the class.
- The decision boundary (probability = 0.5, or the chosen threshold) is where z is constant, that is, a
  **line** in two variables, a plane in three, a hyperplane in more. That is why it is a **linear**
  model.
- The weights are learned by maximizing the likelihood, that is, by making the predicted probabilities
  as close as possible to the real labels. **Regularization** penalizes very large weights to avoid
  overfitting; the hyperparameter C is the inverse of the strength of that penalty (small C = more
  regularization). The values 0.01, 0.1, 1 and 10 were tested.
- **Interpretability:** each weight says how much the variable pushes the decision. With standardized
  variables, increasing a variable by one standard deviation multiplies the *odds* of the class by e^w.
- It also uses standardization, because regularization compares weights across variables and is only
  fair if the variables are on the same scale.

**A detail common to all three:** all were trained with **class weighting** (`class_weight`), which gives
more weight to errors on the minority class to compensate for the imbalance (≈70% reconciled).

**Where it is:** Table 4; Figure 2; Breiman (2001); Cortes and Vapnik (1995). Longer explanations in the
[concepts part of the study material](study-material.md#part-ii-concepts-to-study).

### I3. Why didn't you use XGBoost, LightGBM or neural networks?

**Short answer.** They were outside the scope defined in the research proposal. The work's own result
suggests that switching algorithms would have a smaller effect than correcting the representation.

**If they ask for more.** *Gradient boosting* belongs to the same family as RF (trees) and would
probably perform similarly. Neural networks on tabular data with 7,500 rows and 14 features would hardly
outperform trees, and they would lose interpretability. It is a valid extension for future work.

### I4. What about LLMs or generative AI? Wouldn't they solve reconciliation?

**Short answer.** They could help with the textual part, such as the free-text key in the Swift case or
reading documents in varied formats in the B3/CETIP case. But the decision to reconcile has to be
auditable and reproducible, and the lessons of the work apply equally: an LLM evaluated with labels
generated by the rule itself would also only rediscover the rule.

### I5. Aren't the hyperparameter grids too small?

**Short answer.** They are small, and that is a deliberate choice: the grid is the same in all three
experiments (Figure 2), to isolate the effect of representation. A larger grid could reduce the
difference between the algorithms, especially for SVM, where only C was tuned.

**If they ask for more.** Grids: RF with n_estimators {100, 200} and max_depth {unlimited, 10}; SVM with
C {0.1; 1; 10}; LR with C {0.01; 0.1; 1; 10}. All with class weighting. I did not record this as a
limitation in the monograph; I acknowledge that it is a valid limitation.

### I6. Why didn't you use anomaly detection (unsupervised)?

**Short answer.** Because the question was about supervised classification. But it is one of the most
promising extensions: methods such as *Isolation Forest* do not depend on a label and are therefore
immune to the leakage I documented (agenda, item 10).

---

## J. Software engineering

### J1. How was the project organized from an engineering standpoint?

**Short answer.** A Python package (`reconciliacao`) in layers: simulation, ETL, models and utilities.
All parameterization lives in `config.yaml`, with no hard-coded values in the code. Each experiment has
its own *runner* and writes its artifacts to separate directories.

**If they ask for more.** The architecture mitigates the technical debt typical of ML systems described
by Sculley et al. (2015): externalized configuration, persisted artifacts and a single code path for
each computation.

### J2. How did you ensure reproducibility?

**Short answer.** An explicit seed in every layer, parameters in a single file and a date window anchored
to a fixed date in the configuration, not to the clock. The ablation reproduced the numbers of
experiment 1 to the fourth decimal place, even with newer libraries.

**If they ask for more.** I found two reproducibility defects: CNPJs generated via `list(set(...))`,
whose order depends on the process's *hash* seed, and the date window tied to the clock. Both were
fixed, and a test runs the generator in two processes with different `PYTHONHASHSEED` values.

### J3. How is the code tested?

**Short answer.** An automated suite with about 165 tests in the format
`given_<context>_when_<action>_then_<result>`, a minimum branch coverage of 97% enforced in CI, and
integration tests that run the pipelines end to end on small configurations.

**If they ask for more.**
- The suite includes regression tests for the failure modes found: leakage in a circular dataset, a
  constant column in training, comparable scales between training and test, reproducibility across
  processes, a threshold never calibrated on test and undeclared perfect collinearity.
- CI has two checks: *lint* and *build* (packages, installs the *wheel* in an isolated environment and
  runs the suite with coverage).
- Note: the monograph mentions 140 tests; the suite grew afterwards, in the test review (PR #3).

### J4. A reproducibility test was passing and yet the code was not reproducible. How?

**Short answer.** The test called the generator twice **in the same process**, in which the *hash* seed
is fixed for the entire run. It measured internal consistency, not reproducibility, and would have
passed with any ordering.

**If they ask for more.** That is a central lesson: a test can attest to less than its name promises.
The correct check requires two processes with different *hash* seeds.

### J5. What is the sixth failure mode, "two code paths"?

**Short answer.** The pipeline built the feature matrix from the in-memory *DataFrame*, and the
ablation from the saved CSV. The round trip through the CSV changed values by 10⁻¹⁴, which altered a
metric in the fourth decimal place. Today there is a single path: the pipeline reads back the CSV it
writes.

### J6. How would you put this into production?

**Short answer.** As batch triage: first, deterministic rules resolve what is unambiguous, such as a
missing invoice (a `JOIN`). Then the model scores the ambiguous cases and sends those above the
threshold to human review. Human review feeds new labels.

**If they ask for more.** Precautions the work points out:
- Calibrate the threshold with a margin above the precision floor.
- Monitor drift, since the work did not test regime change over time.
- Fit the TF-IDF vectorizer once and persist it: today it is refitted on every call and cannot score a
  single new record in isolation.
- Be careful about using only the reviewed cases as labels, because that creates selection bias.

### J7. Did you use AI tools during development?

**Guidance.** Answer transparently about your actual use. A structure that works: what the tool did,
what you decided and verified, and how you ensured correctness (tests, critical review, reproducing the
numbers). The work itself is an argument in your favor here: no result was accepted without an audit.

---

## K. Accounting and tax domain

### K1. What are the NFS-e and the ABRASF standard?

**Short answer.** The NFS-e is the electronic service invoice, under municipal jurisdiction and tied to
the ISS. ABRASF (the Brazilian association of municipal finance secretaries) publishes the conceptual
model and the national XML layout that the generator follows.

### K2. Which withholdings were modeled, and where do the rates come from?

**Short answer.** IRRF (withholding income tax) of 1.50% (professional services), CSRF of 4.65% (PIS
0.65% + COFINS 3% + CSLL 1%), INSS (social security contribution) of 11% and ISS withheld by the service
taker, at a rate of 2% to 5%, alone or combined.

**If they ask for more.** The rates are current. They are parameters of the generator, not a normative
statement.

**Where it is:** Table 6.

### K3. Does the R$ 5,000 threshold for CSRF still apply?

**Short answer.** No, and that is declared. It comes from the wording of art. 31 of Law 10,833/2003 prior
to Law 13,137/2015. Today, the withholding applies regardless of the amount and is waived only when the
amount withheld is R$ 10.00 or less. I kept the threshold because it creates the conditional interaction
that the experiment explores, not because it describes the law in force.

**If they ask for more.** I rated this limitation as **High**: the generator describes a regime that is
not the current one. For real use, the generator would need to follow the current rule.

### K4. Does the alphanumeric CNPJ affect the work?

**Short answer.** The simulator generates and validates only the numeric format. IN RFB 2,229/2024 (a
Federal Revenue Service normative instruction) introduced the alphanumeric format for new registrations
from July 2026, and existing numbers remain valid. Adapting the validator is a localized change in
`utils/cnpj.py`.

### K5. Real reconciliation involves professional judgment. Does a model replace the accountant?

**Short answer.** No, and the work does not propose that. The model does triage: it approves what has
strong evidence and refers the rest to the professional. Operationalizing reconciliation as a threshold
rule is a **High** construct limitation that I acknowledge in the text.

---

## L. Limitations, ethics and future work

### L1. What is the biggest limitation of the work?

**Short answer.** The data are simulated and the matching is one-to-one. In practice, one payment can
settle several invoices and one invoice can be paid in instalments, and candidate generation, which is
the core of *record linkage*, was left out.

**If they ask for more.** The other most citable "High" limitations: the lack of a rule-based baseline in
experiment 3, the absence of expert labelling, non-pairs as corrupted evidence (rather than the wrong
counterparty) and task difficulty as a chosen parameter.

### L2. What would you do next, if you had six more months?

**Short answer.** In order of return: (1) a rule-based baseline in experiment 3, which would directly
answer the hypothesis; (2) vary the task difficulty to see whether the ranking of the algorithms
changes; (3) extend to many-to-many matching with candidate generation; (4) validate on a real dataset
labelled by experts.

### L3. Were there ethical issues? Did it need to go through an ethics committee?

**Short answer.** There were no human participants and no real personal data: all the data are
synthetic. The ethics screening form (FDE) indicated exemption from submission to the CEP (the research
ethics committee).

### L4. Why didn't you use temporal validation?

**Short answer.** Stratified cross-validation shuffles records that have a temporal dimension, and that
is declared as a limitation of medium severity. On real data, validation should be temporal: train on
the past and test on the future (checklist, item 8).

### L5. Two features of experiment 3 are collinear. Doesn't that invalidate the result?

**Short answer.** No. `retencao_implicita_pct` is an affine transformation of `razao_valor`, so the matrix
has 14 columns and 13 directions. The effect is neutral for RF and penalizes SVM and LR, that is, it
works **against** the conclusion, never in its favor. It is documented and pinned down in a test.

### L6. Would the TF-IDF similarity work in production?

**Short answer.** Not in its current form: the vectorizer is refitted on every call, so it cannot score a
single new record in isolation. In production, it would be fitted on training and persisted together
with the model. It is recorded as a medium limitation.

---

## M. Difficult questions

### M1. Didn't you create the problem and then solve it? Isn't that a convenient narrative?

**Short answer.** The leakage in experiment 1 was not planned: it was a design error, which I discovered
while auditing a result that was too good. What I did deliberately was not to hide it and to measure it.
And that error is the same one a company would make by training on the labels of its own rules.

### M2. Would your leak guard have caught the leak in experiment 1?

> A point worked out while preparing for the defense. **It is not in the monograph.** Worth knowing,
> because an attentive examiner may raise it.

**Short answer.** No, and that confirms the lesson of the work. In experiment 1, the label is a
**conjunction** of two variables. Each one alone gets only about 92.5% right (Δ days 0.9246; Δ amount
0.9256 on the *exact* dataset), below the 0.95 ceiling. The guard sees univariate leakage, not leakage
through a combination of features.

**If they ask for more.**
- In experiment 3, the guard is the **second** line of defense. The first is the design: the label comes
  from the generator, so no combination of features reconstructs it, by construction.
- The signal that experiment 1 gave was a different one: the full model itself at 1.0000 with zero
  deviation (item 2 of the checklist).
- Natural extension: also apply the guard to pairs of features (depth-2 trees), which for 14 features is
  91 pairs, a low cost.
- Consistent with the monograph's conclusion: "each instrument only sees the failure mode it was built
  for". The guard would not have detected five of the six failure modes, and we now know it would not
  have detected the conjunction in experiment 1 either.

### M3. If, without the leakage, there was no learnable signal, what was experiment 1 for?

**Short answer.** To measure the cost of ignoring circularity, with numbers that serve as a reference: F1
of 1.0000 → 0.7630 → 0.4976. And to produce the two discoveries that motivated experiment 3: the
sentinel and the wrong metric.

### M4. With so many defects found, why trust any number in the work?

**Short answer.** Because the defects were found, fixed, tested and documented, and the artifacts were
regenerated. What I claim is limited to what survived the audits, and I declare what may still be wrong
(scale residue, threshold bias, collinearity).

**If they ask for more.** Everything is reproducible: anyone can run `run_comparison.py` and get the same
numbers. Five of the six defects were found through critical code review, not through the metrics.

### M5. Does your work conclude that ML is not worth using in reconciliation?

**Short answer.** No. It concludes that **where the rule is known**, ML adds nothing: implement the rule.
ML is justified where the rule is unknown, unstable or hard to write, such as free text (the Swift
case), many-to-many matching and risk-based prioritization of exceptions.

### M6. What is the difference between reconciliation and *record linkage*, and why does it matter?

**Short answer.** *Record linkage* decides which records from two sources refer to the same entity, and
the central problem is generating the candidate pairs, because the space grows quadratically. My design
is one-to-one by construction, so it eliminated that step. That is where the work departs most from real
reconciliation (Fellegi and Sunter, 1969; Christen, 2012).

### M7. If the committee asks something you do not know

**Guidance.** Do not improvise a number or a reference. Safe structures:

- "I did not measure that. What I can state is X, and the experiment that would answer it is Y."
- "I don't have that number off the top of my head. It is in Table N of the monograph." (Check the study
  material.)
- "That is a good question, and a limitation I did not record. I will incorporate it."
