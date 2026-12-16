import assert from "node:assert/strict";
import { validatePaymentRequirements } from "../src/config/wallet.js";

const valid = {
  scheme: "exact",
  network: "eip155:8453",
  amount: "5000",
  asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  payTo: "0xF732ea490c5766071785a2310523f7fA2CEbB829",
};

assert.doesNotThrow(() =>
  validatePaymentRequirements(2, [valid])
);
console.log("PASS: Approved payment accepted.");

for (const modified of [
  { ...valid, amount: "500000" },
  { ...valid, network: "eip155:1" },
  { ...valid, payTo: "0x0000000000000000000000000000000000000001" },
  { ...valid, asset: "0x0000000000000000000000000000000000000001" },
]) {
  assert.throws(() =>
    validatePaymentRequirements(2, [modified])
  );
}
assert.throws(() =>
  validatePaymentRequirements(1, [valid]),
  /Unsupported x402 protocol version/
);

console.log("PASS: Unsupported protocol version rejected.");

console.log("PASS: Incorrect payment requirements rejected.");
console.log("\nAll production validation tests passed.");