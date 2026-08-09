---
name: worldquant-alpha-research-playbook
description: Research, compare, falsify, document, and review WorldQuant BRAIN Fast Expression Alpha candidates using economic hypotheses, controlled experiments, stop rules, ablation, robustness tests, and reproducible evidence. Use when designing or reviewing Alpha research, diagnosing Sharpe/Fitness/Turnover patterns, building experiment logs, or deciding whether a candidate deserves further testing.
---

# WorldQuant Alpha Research Playbook

## Goal

Turn Alpha development into an auditable falsification funnel rather than random expression search. Optimize for evidence quality, economic distinctness, robustness, and reproducibility—not the highest isolated backtest.

## Operating Rules

- Use the current platform UI and checks as the source of truth.
- Respect platform terms, rate limits, authentication, and competition rules.
- Never bypass access controls or automatically submit without explicit user approval.
- Preserve exact expressions and settings in private research records, but redact them from public examples.
- Treat the economic hypothesis and dominant return source as the research unit.
- Start from a simple baseline with one primary information source, one necessary time transform, and one cross-sectional control.
- Change one conceptual variable at a time.
- Stop weak families early; do not rescue them with unrelated fields or large parameter grids.
- Test each leg independently before combining signals.
- Distinguish platform eligibility, saved drafts, submitted status, and actual score contribution.
- Mark unavailable evidence as `not captured`; never reconstruct it from memory.

## Workflow

### 1. Define the Research Contract

Record:

- region, universe, delay, language, and Alpha type;
- neutralization, decay, truncation, NaN handling, and test period;
- economic hypothesis, expected direction, and intended horizon;
- dominant economic risk cluster;
- formula provenance;
- complexity budget;
- preregistered stop conditions;
- current platform checks when visible.

### 2. Build the Minimum Baseline

Express the hypothesis in three layers:

```text
raw information -> time transformation -> cross-sectional control
```

Explain what causes the signal to rise, which securities are expected to be long or short, and why the relationship may persist.

### 3. Run a Controlled Funnel

For every candidate, record:

- candidate ID;
- parent candidate;
- the single conceptual change;
- complete expression and settings;
- Sharpe, Fitness, Returns, Turnover, Drawdown, and yearly behavior;
- platform failures and research decision.

Do not count duplicate runs or cosmetic variants as independent hypotheses.

### 4. Diagnose Metrics Jointly

- High Sharpe + high Turnover + weak Fitness usually indicates poor trading efficiency.
- High Returns + weak Sharpe often indicates concentrated or unstable paths.
- Strong aggregate metrics + one dominant year require subperiod review.
- Smaller-universe deterioration indicates possible edge-stock or capacity dependence.
- Low numerical correlation does not prove economic independence.

### 5. Apply Stop Rules

Stop a family when the baseline is clearly weak, multiple years disagree in direction, the recent/test period collapses, the signal has only an isolated parameter peak, coverage is structurally poor, or further improvement requires unrelated extra legs.

### 6. Run Robustness Tests

Only for near-threshold or stronger candidates, test:

1. yearly and recent behavior;
2. neighboring windows;
3. adjacent eligible universes;
4. adjacent neutralization or grouping choices;
5. data coverage and long/short balance;
6. numerical correlation;
7. economic-cluster overlap;
8. current platform submission checks.

### 7. Review Combination Candidates

Run three experiments:

```text
main leg
supporting leg
main leg + supporting leg
```

Reject the combination when the supporting leg lacks independent value and only decorates turnover, correlation, or checks.

### 8. Make the Decision

Choose one of:

- reject the family;
- retain as an unsubmitted research candidate;
- run specified robustness tests;
- prepare for submission review;
- submit only after explicit approval and current platform verification.

## Output Contract

Produce a research record containing:

1. research contract;
2. economic hypothesis and provenance;
3. minimum baseline;
4. complete candidate funnel;
5. joint metric diagnosis;
6. stop-rule decisions;
7. completed and missing robustness tests;
8. combination ablation when applicable;
9. final decision and reproducibility gaps.

Use `templates/experiment-log.md` for the canonical record structure. Read `docs/failure-atlas.md` when diagnosing a failed family and `docs/robustness-protocol.md` before spending simulations on variants.
