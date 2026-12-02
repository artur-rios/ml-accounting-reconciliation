# Presentation script

> This is the English translation of [`roteiro.md`](../roteiro.md), the script spoken in Portuguese at the
> defense.

## 1 - Problem definition

For most of my career as a software developer, I have worked at consultancies. Because of that, I had the opportunity to work at three of the largest financial institutions in the country. At two of them, I came across a similar problem: accounting reconciliation.

## 2 - What is accounting reconciliation?

Accounting reconciliation is the process of comparing and checking whether the balances recorded in a company's accounts agree with external statements, documents and records (such as those of banks, suppliers and customers).  
In simple terms: it is checking whether what is in the accounting books matches financial reality.  
It serves to:

- Identify errors or inconsistencies.
- Ensure that the records are correct and reliable.
- Support decision-making with accurate information.
- Make it possible to carry out audits.

## 3 - How is this problem being solved today?

### 3.1 - Case 1

In the first case I came across, it was necessary to reconcile messages from the Swift system with transactions recorded in the institution's system. However, the key used for reconciliation was not standardized, because it came from many different institutions around the world, and each one sent it in its own way. The challenge, then, was to identify these keys and compare them with the internal records. The keys were texts representing the name of the remittance's beneficiary, and a system was developed that compared the text with the internal records using a similarity algorithm, which produced a percentage. If the percentage reached a value considered sufficient, the record was reconciled.

### 3.2 - Case 2

In the second case, many records were periodically sent by institutions operating in the financial market, such as B3 and CETIP. These records came in many formats: Excel spreadsheets, text files, CSV files, PDFs, etc. An ETL system was then created, which standardized all these files into CSV, processed the data, performed the reconciliation and returned a result for each file. This system depended on the layout of the input files always following the same pattern, which did not always happen, and failures were frequent. I worked on a project that aimed to modernize this system, using metadata to standardize the data and perform the reconciliations. In the end, the existing system was prone to failures and the new solution had a cost to run in the cloud and high complexity.

In both cases, the reconciliation logic was a hand-written rule: a similarity threshold in the first, a fixed layout in the second. When reality departed from the rule, the system failed.

## 4 - What does this project aim to do?

The intention of this project is to bring a new approach to solving this problem. This approach is the application of an ETL pipeline combined with a Machine Learning algorithm. The project aims not only to demonstrate that this problem can be solved with this approach, but also to determine, among 3 different algorithms (Random Forest, SVM or Logistic Regression), which one is the most efficient at reaching this solution.

The research question was phrased like this: which algorithm best automates the reconciliation between payments and service invoices, and how much of the observed performance comes from the algorithm and how much from the way the data are represented?

And the hypothesis was that Machine Learning, together with an ETL process, would not only automate reconciliation but also improve its quality, finding inconsistencies that would escape a rule-based approach.

## 5 - How the project was built

Since there is no real, public accounting dataset with audited labels, the data were simulated. I simulated two different sources, as happens in practice:

- An Excel spreadsheet with 7,500 payments to suppliers.
- The corresponding electronic service invoices (NFS-e), in XML following the ABRASF standard, with valid CNPJs, IBGE municipality codes and ISS calculation.

About 70% of the payments had a matching invoice, and 30% had some problem: wrong CNPJ, non-existent invoice, date divergence or amount divergence.

These data went through an ETL pipeline: loading of the two sources, cleaning and standardization of CNPJs, dates and amounts, and labelling of each record as reconciled or not reconciled. From there, the features the model uses were created, such as the difference in days between payment and invoice and the percentage difference in amount.

The three algorithms were trained with hyperparameter search and 5-fold cross-validation, using the scikit-learn library. The whole project is reproducible: the parameters are kept in a configuration file and the random seed is fixed.

## 6 - First experiment: a result too good to be true

The first result looked excellent. Random Forest got 100% of the cases right, on every metric, in both scenarios tested. SVM and Logistic Regression were around 89% F1-macro.

The obvious reading would be: "Random Forest is the best algorithm for reconciliation". But 100% accuracy, with zero standard deviation in cross-validation, is not normal. It is a warning sign, not a success.

Investigating the code, I found the cause. The label was defined by a rule: the record is reconciled if the difference in days and the difference in amount are within tolerance. And those same two quantities were given to the model as features. In other words, the model was not learning to reconcile, it was merely rediscovering the rule that generated the label. This has a name in the literature: label leakage. Not by chance, these two variables accounted for about 87% of the model's importance.

## 7 - Second experiment: what the ablation revealed

To measure this problem, I ran an ablation experiment: I kept the data, the split and the hyperparameters, and changed only the representation of the variables.

There were two results:

- **Removing the rule's variables**, Random Forest's F1 dropped from 1.00 to 0.76, and the ranking of the algorithms flipped: SVM moved ahead. Also removing the ISS variables, which only indicated whether the invoice existed, performance dropped to near chance. Without the leakage, the models could only detect payments without an invoice, which a one-line SQL query already does.
- **The difference between the algorithms was an artifact.** Payments without an invoice received a sentinel value of 9999 days. In scale standardization, this value squashed the entire useful range of 0 to 30 days into less than 0.01 standard deviations. For SVM and Logistic Regression, paying on the right day or 30 days later became indistinguishable. I replaced the sentinel with an explicit "has invoice or not" indicator, and all three algorithms reached 100%. Random Forest's 11-point advantage disappeared with a single preprocessing change.

## 8 - The error that matters

This experiment also revealed something about the nature of the errors. SVM and Logistic Regression made 128 false positives and no false negatives, and all 128 were date divergences.

In reconciliation, these two errors do not carry the same weight:

- **False negative**: a correct payment goes to manual review. It creates work, but the control remains intact.
- **False positive**: a divergence is approved automatically and nobody ever looks at it again. The divergence is silenced.

The Brazilian auditing standard itself, NBC TA 530, makes this distinction: one error affects the effectiveness of the audit, the other only its efficiency. That is why the right metric for choosing a reconciliation model is not accuracy or F1, but the recall of the exception class, subject to a minimum precision.

## 9 - Third experiment: a fair comparison

With these lessons, I rebuilt the experiment to actually answer the research question. Three changes:

1. **The label comes from the generator, not from a rule over the features.** The simulator knows which payment settles which invoice, and the label only says whether that pair is a true one.
2. **True pairs are no longer copies.** The amount paid is derived from the invoice by applying real tax withholdings (IRRF, CSRF, ISS, INSS), and each supplier has a characteristic payment term. That way, an amount difference can be legitimate, and the model has to learn to tell them apart.
3. **The model is chosen by exception recall, with a minimum precision of 90%.**

In addition, I created a leakage guard: before training, it tests each variable on its own and stops the run if any of them separates the classes with more than 95% accuracy. In this experiment, the best single variable reached 82%, so the task was genuine. The experiment was repeated on 10 independent datasets, with statistical tests.

## 10 - Comparison results

Now, with a valid comparison, Random Forest won: it detected 82.2% of the exceptions, against 80.0% for SVM and 77.0% for Logistic Regression, referring about 27% of the records to manual review.

The difference is statistically significant: the Friedman test rejected equivalence among the three, and the pairwise comparisons confirmed the ranking in all 10 runs. And the advantage was not obtained at the expense of precision: on precision, the three are statistically equivalent.

Translated into units of internal control: in 15,000 payments, swapping Random Forest for Logistic Regression lets 233 more divergences through. But the margin is narrow: a little over 5 points separate the best from the worst. This means that criteria such as interpretability and cost can also legitimately weigh in the choice.

## 11 - Answering the question and the hypothesis

**Which algorithm?** With an independent label and the right criterion, Random Forest, by a narrow margin.

**Algorithm or representation?** The representation of the data and the origin of the label weighed more than the algorithm. In the first experiment, the entire difference between them came from the way the absence of an invoice was encoded.

**Was the hypothesis confirmed?** Partly. Where the reconciliation rule is known, Machine Learning improved nothing: it merely reproduced the rule, at higher cost and with less transparency. Where the evidence is ambiguous, the models automated the triage of exceptions with controlled precision. But since I did not compare directly against a rule-based solution in that scenario, superiority over it has not yet been demonstrated.

## 12 - What carries over into practice

Going back to the financial institutions from the beginning, these are the lessons I would take into a real project:

- If the reconciliation rule is known and deterministic, implement the rule. ML is only worthwhile where the rule is unknown, unstable or hard to write, such as free text (the Swift case), many-to-many matching and risk-based prioritization of exceptions.
- Very high accuracy in reconciliation should trigger an audit of the label, not a celebration.
- No variable used to generate the label may be used as a feature.
- Use an explicit indicator for "not found", not sentinel values.
- Choose the model by exception recall under a minimum precision.
- Look at the confusion matrix, not just the aggregate metrics.

The repository also delivers a synthetic data generator for Brazilian tax reconciliation and the leakage guard, which can be reused in other projects.

## 13 - Limitations and next steps

It is important to acknowledge the limits of the work:

- The data are simulated. The natural next step is to validate on a real dataset, labelled by experts.
- The matching is one-to-one. In practice, one payment can settle several invoices and one invoice can be paid in instalments.
- A comparison with a rule-based baseline and with unsupervised methods, such as anomaly detection, which do not depend on a label, was missing.

I also learned that each verification tool only sees the type of failure it was built for. The leakage guard, for example, did not detect two other defects I found over the course of the work. Critical code review remains irreplaceable.

## 14 - Conclusion

I started this work wanting to find out which algorithm solves accounting reconciliation. I finish with an answer, Random Forest, but with a more important lesson: in automated reconciliation, the way we represent the data and the origin of the label weigh more than the choice of algorithm.

Thank you for your attention.
