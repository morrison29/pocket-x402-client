import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { reserveBudget } from "../src/config/budget.js";

const ledger = path.resolve("spend-ledger.json");
const existed = fs.existsSync(ledger);
const backup = existed ? fs.readFileSync(ledger, "utf8") : null;

try {
  fs.writeFileSync(ledger, JSON.stringify({
    spent: 1000000,
    limit: 1000000,
    unit: "USDC atomic units",
  }));

  assert.throws(
    () => reserveBudget(),
    /Cumulative spending limit reached/
  );

  console.log("PASS: Requests blocked when cumulative budget is exhausted.");
} finally {
  if (existed) {
    fs.writeFileSync(ledger, backup);
  } else if (fs.existsSync(ledger)) {
    fs.unlinkSync(ledger);
  }
}