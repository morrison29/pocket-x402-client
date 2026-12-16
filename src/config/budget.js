import "dotenv/config";
import fs from "node:fs";
import path from "node:path";

const LIMIT = Math.round(Number(process.env.MAX_SPEND_USDC || 1) * 1_000_000);
const COST = 5000; // 0.005 USDC per request
const LEDGER = path.resolve("spend-ledger.json");

export function reserveBudget() {
  let spent = 0;

  if (fs.existsSync(LEDGER)) {
    spent = JSON.parse(fs.readFileSync(LEDGER, "utf8")).spent || 0;
  }

  if (spent + COST > LIMIT) {
    throw new Error("Cumulative spending limit reached. Request blocked.");
  }

  fs.writeFileSync(LEDGER, JSON.stringify({
    spent: spent + COST,
    limit: LIMIT,
    unit: "USDC atomic units",
  }, null, 2));

  console.log(`Budget reserved: ${((spent + COST) / 1_000_000).toFixed(3)} USDC`);
}