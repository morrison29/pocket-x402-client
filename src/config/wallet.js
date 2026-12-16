import "dotenv/config";
import { privateKeyToAccount } from "viem/accounts";
import { wrapFetchWithPaymentFromConfig } from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm";

const privateKey = process.env.PRIVATE_KEY;

if (!privateKey) {
    throw new Error("PRIVATE_KEY is missing from environment variables.");
}

export const account = privateKeyToAccount(privateKey);

const EXPECTED = {
    network: "eip155:8453",
    scheme: "exact",
    amount: "5000",
    asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    payTo: "0xF732ea490c5766071785a2310523f7fA2CEbB829",
};

export function validatePaymentRequirements(version, accepts) {
    if (version !== 2) {
        throw new Error("Unsupported x402 protocol version.");
    }
    const requirement = accepts?.find((item) =>
        item.scheme === EXPECTED.scheme &&
        item.network === EXPECTED.network
    );

    if (!requirement) {
        throw new Error("No approved Base Exact payment option found.");
    }

    if (
        requirement.amount !== EXPECTED.amount ||
        requirement.asset?.toLowerCase() !== EXPECTED.asset.toLowerCase() ||
        requirement.payTo?.toLowerCase() !== EXPECTED.payTo.toLowerCase()
    ) {
        throw new Error("Payment rejected: requirements do not match the approved values.");
    }

    console.log("Payment requirements validated.");

    return requirement;
}

export const fetchWithPayment = wrapFetchWithPaymentFromConfig(fetch, {
    schemes: [
        {
            network: EXPECTED.network,
            client: new ExactEvmScheme(account),
        },
    ],
    spendControls: {
        maxAmountPerPayment: "$0.005",
        allowedAssets: [
            {
                network: "eip155:8453",
                asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
                maxAmountPerPayment: "5000",
            },
        ],
    },
    paymentRequirementsSelector: validatePaymentRequirements,
    onPaymentCreationFailure: async ({ error }) => {
        console.error("Payment creation failed:", error.message);
    },

    onPaymentResponse: async ({
        settleResponse,
        paymentRequired,
        error,
    }) => {
        if (error) {
            console.error("Payment transport error:", error.message);
        } else if (paymentRequired) {
            console.error("Payment verification failed.");
        } else if (settleResponse?.success === false) {
            console.error("Payment settlement failed.");
        } else if (settleResponse?.success === true) {
            console.log("Payment settled successfully.");
        }
    },
});