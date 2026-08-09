import test from "node:test";
import assert from "node:assert/strict";

import { validateExperimentLog } from "../scripts/validate_experiment_log.mjs";

const validSkeleton = `
## Research Contract
- Formula provenance:
- Economic risk cluster:
- Complexity budget:
- Simulation budget:
- Preregistered stop conditions:
- Region:
- Universe:
- Delay:

## Economic Hypothesis

## Baseline Expression

## Candidate Log
| Parent | Single Change |

## Robustness Matrix

## Submission Decision
- Tests not completed:

## Reproducibility Checklist
`;

test("accepts a complete experiment-log skeleton", () => {
  const result = validateExperimentLog(validSkeleton);
  assert.deepEqual(result.errors, []);
});
test("reports missing required sections", () => {
  const result = validateExperimentLog("## Research Contract");
  assert.ok(result.errors.some((error) => error.includes("Economic Hypothesis")));
});
