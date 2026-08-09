# Alpha Experiment Log

## Research Contract

- Date:
- Researcher:
- Objective:
- Formula provenance: original / adapted / public example
- Economic risk cluster:
- Distinction from existing portfolio:
- Complexity budget:
- Simulation budget:
- Preregistered stop conditions:
- Region:
- Universe:
- Delay:
- Language:
- Alpha type:
- Neutralization:
- Decay:
- Truncation:
- Pasteurization:
- NaN handling:
- Test period:
- Settings not captured:

## Economic Hypothesis

1. Raw information source:
2. Why the market may underreact or misprice it:
3. Expected long side:
4. Expected short side:
5. Intended horizon:
6. Alternative interpretations:
7. Failure conditions:

## Baseline Expression

```text
cross_section(time_transform(raw_information))
```

- Raw information:
- Time transform:
- Cross-sectional control:
- Primary return source:
- Field count:
- Operator count:
- Economic-leg count:

## Candidate Log

| ID | Parent | Single Change | Expression | Settings | Sharpe | Fitness | Returns | Turnover | Drawdown | Year/Recent Notes | Checks | Decision |
|---|---|---|---|---|---:|---:|---:|---:|---:|---|---|---|
| | | | | | | | | | | | | |

## Combination Ablation

| Variant | Expression | Sharpe | Fitness | Turnover | Independent Contribution | Decision |
|---|---|---:|---:|---:|---|---|
| Main leg | | | | | | |
| Supporting leg | | | | | | |
| Combined | | | | | | |

## Robustness Matrix

| Test | Baseline | Variant | Result | Interpretation | Decision |
|---|---|---|---|---|---|
| Yearly/recent stability | | | | | |
| Window sensitivity | | | | | |
| Universe sensitivity | | | | | |
| Group/neutralization | | | | | |
| Data coverage | | | | | |
| Missing/negative values | | | | | |
| Numerical correlation | | | | | |
| Economic-cluster overlap | | | | | |

## Submission Decision

- Selected candidate:
- Why it wins:
- Stop-rule status:
- Platform checks:
- Known weaknesses:
- Simulations run:
- Independent hypotheses tested:
- Search-space penalty considered:
- Portfolio marginal contribution:
- Tests not completed:
- Explicit user approval received: yes / no
- Final status: rejected / retained / review-ready / submitted

## Reproducibility Checklist

- [ ] Complete expression saved privately
- [ ] Exact settings saved
- [ ] Metrics and drawdown saved
- [ ] Yearly/recent behavior saved
- [ ] Platform checks saved
- [ ] Formula provenance disclosed
- [ ] Duplicate runs identified
- [ ] Rejected candidates retained with reasons
- [ ] Stop conditions recorded before testing
- [ ] Independent hypotheses separated from variants
- [ ] Combination legs tested independently
- [ ] Economic overlap reviewed
- [ ] Robustness claims match completed tests
- [ ] Missing evidence clearly labeled
