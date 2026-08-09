#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

export function parseCsvLine(line) {
  const values = [];
  let currentValue = "";
  let insideQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    const nextCharacter = line[index + 1];

    if (character === '"' && insideQuotes && nextCharacter === '"') {
      currentValue += '"';
      index += 1;
    } else if (character === '"') {
      insideQuotes = !insideQuotes;
    } else if (character === "," && !insideQuotes) {
      values.push(currentValue.trim());
      currentValue = "";
    } else {
      currentValue += character;
    }
  }

  values.push(currentValue.trim());
  return values;
}
export function computeApproximateFitness(sharpe, returnsPercent, turnoverPercent) {
  const returnsDecimal = Math.abs(returnsPercent) / 100;
  const turnoverDecimal = turnoverPercent / 100;
  return sharpe * Math.sqrt(returnsDecimal / Math.max(turnoverDecimal, 0.125));
}

export function diagnoseCandidate(candidate) {
  const diagnoses = [];

  if (candidate.sharpe <= 0) {
    diagnoses.push("reject: non-positive Sharpe");
  }
  if (candidate.turnoverPercent >= 70) {
    diagnoses.push("diagnose: very high turnover");
  }
  if (candidate.drawdownPercent !== null && candidate.drawdownPercent >= 15) {
    diagnoses.push("diagnose: large drawdown");
  }
  if (candidate.approximateFitness < 0.8) {
    diagnoses.push("reject: weak approximate Fitness");
  } else if (candidate.approximateFitness < 1) {
    diagnoses.push("near miss: approximate Fitness below 1");
  } else if (candidate.approximateFitness < 1.2) {
    diagnoses.push("candidate: narrow buffer");
  } else {
    diagnoses.push("candidate: run robustness tests");
  }

  return [...new Set(diagnoses)].join("; ");
}

function parseNumber(value, fieldName, rowNumber, { optional = false } = {}) {
  if (optional && (value === undefined || value === "")) {
    return null;
  }

  const parsedValue = Number(value);
  if (!Number.isFinite(parsedValue)) {
    throw new Error(`Invalid ${fieldName} at CSV row ${rowNumber}: ${value}`);
  }
  return parsedValue;
}

export function parseCandidates(csvText) {
  const lines = csvText.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length < 2) {
    throw new Error("CSV must contain a header and at least one candidate row");
  }

  const headers = parseCsvLine(lines[0]);
  const requiredHeaders = ["id", "sharpe", "returns_pct", "turnover_pct"];
  for (const requiredHeader of requiredHeaders) {
    if (!headers.includes(requiredHeader)) {
      throw new Error(`Missing required CSV column: ${requiredHeader}`);
    }
  }

  return lines.slice(1).map((line, index) => {
    const values = parseCsvLine(line);
    const record = Object.fromEntries(
      headers.map((header, headerIndex) => [header, values[headerIndex] ?? ""]),
    );
    const rowNumber = index + 2;
    const sharpe = parseNumber(record.sharpe, "sharpe", rowNumber);
    const returnsPercent = parseNumber(record.returns_pct, "returns_pct", rowNumber);
    const turnoverPercent = parseNumber(record.turnover_pct, "turnover_pct", rowNumber);
    const drawdownPercent = parseNumber(record.drawdown_pct, "drawdown_pct", rowNumber, {
      optional: true,
    });

    return {
      id: record.id || `row-${rowNumber}`,
      sharpe,
      returnsPercent,
      turnoverPercent,
      drawdownPercent,
      approximateFitness: computeApproximateFitness(sharpe, returnsPercent, turnoverPercent),
    };
  });
}

export function renderCandidateTable(candidates) {
  const sortedCandidates = [...candidates].sort(
    (leftCandidate, rightCandidate) =>
      rightCandidate.approximateFitness - leftCandidate.approximateFitness,
  );

  const lines = [
    "| ID | Sharpe | Returns | Turnover | Drawdown | Approx. Fitness | Diagnosis |",
    "|---|---:|---:|---:|---:|---:|---|",
  ];

  for (const candidate of sortedCandidates) {
    const drawdown =
      candidate.drawdownPercent === null ? "not captured" : `${candidate.drawdownPercent.toFixed(2)}%`;
    lines.push(
      `| ${candidate.id} | ${candidate.sharpe.toFixed(2)} | ${candidate.returnsPercent.toFixed(2)}% | ` +
        `${candidate.turnoverPercent.toFixed(2)}% | ${drawdown} | ` +
        `${candidate.approximateFitness.toFixed(2)} | ${diagnoseCandidate(candidate)} |`,
    );
  }

  lines.push("");
  lines.push(
    "> Approximate Fitness is a research aid only. Current platform results and checks remain authoritative.",
  );
  return lines.join("\n");
}

async function main() {
  const inputPath = process.argv[2];
  if (!inputPath) {
    throw new Error("Usage: node scripts/analyze_candidates.mjs <candidates.csv>");
  }

  const csvText = await readFile(resolve(inputPath), "utf8");
  console.log(renderCandidateTable(parseCandidates(csvText)));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
