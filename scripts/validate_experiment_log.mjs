#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const REQUIRED_SECTIONS = [
  "Research Contract",
  "Economic Hypothesis",
  "Baseline Expression",
  "Candidate Log",
  "Robustness Matrix",
  "Submission Decision",
  "Reproducibility Checklist",
];

export const REQUIRED_CONTRACT_FIELDS = [
  "Formula provenance:",
  "Economic risk cluster:",
  "Complexity budget:",
  "Simulation budget:",
  "Preregistered stop conditions:",
  "Region:",
  "Universe:",
  "Delay:",
];

export function validateExperimentLog(markdown) {
  const errors = [];
  const warnings = [];

  for (const section of REQUIRED_SECTIONS) {
    if (!new RegExp(`^##\\s+${section}\\s*$`, "m").test(markdown)) {
      errors.push(`Missing required section: ${section}`);
    }
  }

  for (const field of REQUIRED_CONTRACT_FIELDS) {
    if (!markdown.includes(field)) {
      errors.push(`Missing research-contract field: ${field}`);
    }
  }

  if (!markdown.includes("Single Change")) {
    errors.push("Candidate Log must include a Single Change column");
  }
  if (!markdown.includes("Parent")) {
    errors.push("Candidate Log must include a Parent column");
  }
  if (!markdown.includes("Tests not completed:")) {
    errors.push("Submission Decision must disclose incomplete tests");
  }

  const uncheckedItems = markdown.match(/- \[ \]/g)?.length ?? 0;
  if (uncheckedItems > 0) {
    warnings.push(`${uncheckedItems} reproducibility checklist item(s) remain unchecked`);
  }

  const placeholders = markdown.match(/<[^>]+>/g)?.length ?? 0;
  if (placeholders > 0) {
    warnings.push(`${placeholders} placeholder token(s) remain in the document`);
  }

  return { errors, warnings };
}
async function main() {
  const inputPath = process.argv[2];
  if (!inputPath) {
    throw new Error("Usage: node scripts/validate_experiment_log.mjs <experiment.md>");
  }

  const markdown = await readFile(resolve(inputPath), "utf8");
  const result = validateExperimentLog(markdown);

  for (const warning of result.warnings) {
    console.warn(`WARNING: ${warning}`);
  }
  for (const error of result.errors) {
    console.error(`ERROR: ${error}`);
  }

  if (result.errors.length > 0) {
    process.exitCode = 1;
    return;
  }

  console.log("Experiment log structure is valid.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
