# Synthetic Alpha Experiment

## Research Contract

- Date: 2026-01-01
- Researcher: Example Researcher
- Objective: Test whether a slow-moving balance-sheet signal predicts relative returns
- Formula provenance: original synthetic example
- Economic risk cluster: fundamental quality
- Distinction from existing portfolio: no short-horizon price-pressure component
- Complexity budget: one field, one time transform, one cross-sectional control
- Simulation budget: one baseline and two justified variants
- Preregistered stop conditions: stop if baseline is clearly weak or multiple years disagree
- Region: example-region
- Universe: example-universe
- Delay: example-delay
- Language: Fast Expression
- Alpha type: Regular
- Neutralization: example-group
- Decay: not captured
- Truncation: not captured
- Pasteurization: not captured
- NaN handling: not captured
- Test period: not captured
- Settings not captured: listed above

## Economic Hypothesis

1. Raw information source: anonymized fundamental field
2. Why the market may underreact or misprice it: slow information diffusion
3. Expected long side: firms with improving quality
4. Expected short side: firms with deteriorating quality
5. Intended horizon: medium term
6. Alternative interpretations: financing or accounting effects
7. Failure conditions: unstable yearly direction or poor coverage

## Baseline Expression

```text
anonymized_expression
```

- Raw information: anonymized field
- Time transform: historical ranking
- Cross-sectional control: group ranking
- Primary return source: fundamental quality
- Field count: 1
- Operator count: 2
- Economic-leg count: 1

## Candidate Log

| ID | Parent | Single Change | Expression | Settings | Sharpe | Fitness | Returns | Turnover | Drawdown | Year/Recent Notes | Checks | Decision |
|---|---|---|---|---|---:|---:|---:|---:|---:|---|---|---|
| synthetic-1 | baseline | minimum baseline | redacted | fixed | 1.10 | 0.88 | 7.10% | 20.00% | 6.00% | one weak year | not run | retain only for one robustness test |

## Combination Ablation

Not applicable; this is a one-leg baseline.

## Robustness Matrix

| Test | Baseline | Variant | Result | Interpretation | Decision |
|---|---|---|---|---|---|
| Yearly/recent stability | baseline | yearly view | mixed | one weak year | investigate once |
| Window sensitivity | baseline | not run | not captured | incomplete | required before review |
| Universe sensitivity | baseline | not run | not captured | incomplete | required before review |
| Group/neutralization | baseline | not run | not captured | incomplete | optional if economically meaningful |
| Data coverage | baseline | coverage view | acceptable | no obvious structural bias | retain |
| Missing/negative values | baseline | data review | acceptable | no obvious issue | retain |
| Numerical correlation | baseline | not run | not captured | incomplete | required before review |
| Economic-cluster overlap | baseline | portfolio review | low | distinct source | retain |

## Submission Decision

- Selected candidate: synthetic-1
- Why it wins: only tested candidate
- Stop-rule status: one additional robustness round allowed
- Platform checks: not run
- Known weaknesses: narrow evidence
- Simulations run: 1
- Independent hypotheses tested: 1
- Search-space penalty considered: minimal search
- Portfolio marginal contribution: potentially distinct, not verified
- Tests not completed: window, Universe, numerical correlation, current checks
- Explicit user approval received: no
- Final status: retained

## Reproducibility Checklist

- [x] Complete expression saved privately
- [x] Exact settings saved
- [x] Metrics and drawdown saved
- [x] Yearly/recent behavior saved
- [ ] Platform checks saved
- [x] Formula provenance disclosed
- [x] Duplicate runs identified
- [x] Rejected candidates retained with reasons
- [x] Stop conditions recorded before testing
- [x] Independent hypotheses separated from variants
- [x] Combination legs tested independently
- [x] Economic overlap reviewed
- [x] Robustness claims match completed tests
- [x] Missing evidence clearly labeled
