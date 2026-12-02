---
title: Overview
description: The problem, the research question, the hypothesis and the three experiments of the thesis.
---

**Data representation determines algorithm performance in automated accounting reconciliation** is the final
paper (TCC) of the MBA in Software Engineering at USP/ESALQ, by Artur Rios da Silva Oliveira, advised by
Emerson Aparecido Mouco Júnior.

## The problem

**Accounting reconciliation** checks that what is recorded in the books matches external documents and records.
Many companies still do it manually or semi-automatically: slowly, exposed to human error and hard to scale.
The motivation came from practice: at two large financial institutions, reconciliation was a hand-written rule
(a text-similarity threshold for Swift messages; a fixed file layout for files from B3 and CETIP) that failed
whenever reality departed from the rule.

## The question and the hypothesis

> **Research question.** Which algorithm — Random Forest, SVM or Logistic Regression — best automates the
> reconciliation of payments against electronic service invoices (NFS-e), and how much of the observed
> performance comes from the algorithm rather than from the representation given to the data?

> **Hypothesis.** Machine learning, together with an ETL process, would not only automate reconciliation but
> also improve its quality, finding inconsistencies that a rule-based approach would miss.

## How the work was built

There is no public accounting dataset with audited labels, so the data was **simulated**, in two heterogeneous
sources, as in practice:

1. An **Excel spreadsheet** with 7,500 supplier payments.
2. The matching **NFS-e** invoices, as XML in the ABRASF standard, with CNPJs whose check digits are computed,
   IBGE municipality codes and computed ISS tax.

The data went through an **ETL** pipeline (loading, cleaning and standardizing CNPJs, dates and amounts,
labelling), became **features**, and trained the three algorithms with hyperparameter search and 5-fold
cross-validation, in Python with scikit-learn. Every parameter lives in one configuration file and every seed
is fixed: the work is reproducible.

## Three experiments, each motivated by the previous one

| # | Experiment | What it establishes |
| --- | --- | --- |
| 1 | **Main** | Random Forest reaches 1.0000 on every metric, with zero spread. That is not success: it is **label leakage**. The label was a threshold rule over the day gap and the amount gap, and those two quantities were features of the model. |
| 2 | **Ablation** | Holding everything constant and changing only the representation, it measures the leakage (F1 1.0000 → 0.7630 → 0.4976) and shows that Random Forest's 11 pp advantage was an artifact of the 9999 sentinel value. |
| 3 | **Comparison** | Fixes the design: the label comes from the generator's ground truth, legitimate pairs carry real tax withholdings, a leakage guard runs before training, and models are selected by exception-class recall under precision ≥ 0.90, over 10 runs with Friedman and Wilcoxon tests. **This is the one that answers the question.** |

The numbers of each are in [Results](/en/project/results/).

## What carries over to practice

- If the reconciliation rule is known and deterministic, **implement the rule**. ML pays off where the rule is
  unknown, unstable or hard to write: free text, many-to-many matching, prioritizing exceptions by risk.
- Very high accuracy in reconciliation should trigger an **audit of the label**, not a celebration.
- No variable used to build the label may be used as a feature.
- Use an **explicit indicator** for "not found", not sentinel values.
- Choose the model by **exception recall under a precision floor**, and look at the full confusion matrix.

## Main limitations

- The data is **simulated**: the mechanisms carry over to practice, the numbers do not.
- Matching is **one-to-one**; in practice one payment may settle several invoices and vice versa.
- Experiment 3 **had no rule-based baseline**, so ML's superiority over rules was not tested.

The full list, with the severity of each, is in the [monograph](/en/monograph/#limitations-of-the-study) and in
the [quick reference](/en/study/quick-reference/).
