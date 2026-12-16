import { sendPaidRequest } from "./services/pocket.js";

async function main() {
  try {
    await sendPaidRequest();
  } catch (error) {
    console.error("\nRequest failed:", error.message);
    process.exitCode = 1;
  }
}

main();