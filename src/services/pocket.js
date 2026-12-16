import { fetchWithPayment } from "../config/wallet.js";
import { reserveBudget } from "../config/budget.js";

const POCKET_RPC_URL =
  "https://agent.pocket.network/v1/zksync-era";

export async function sendPaidRequest() {
  console.log("Sending payment-enabled Pocket RPC request...\n");
  reserveBudget();
  const response = await fetchWithPayment(POCKET_RPC_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "eth_blockNumber",
      params: [],
    }),
  });

  console.log("HTTP Status:", response.status);

  const responseText = await response.text();

  if (!response.ok) {
    throw new Error(
      `Pocket request failed (${response.status}): ${responseText}`
    );
  }

  const data = JSON.parse(responseText);

  if (data.error || data.data?.error) {
    throw new Error(
      `RPC error: ${JSON.stringify(data.error || data.data.error)}`
    );
  }

  console.log("RPC Response:");
  console.log(JSON.stringify(data, null, 2));

  return data;
}