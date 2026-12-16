# Pocket x402 RPC Client

A Node.js client demonstrating paid access to Pocket Network RPC infrastructure using the x402 payment protocol.

The project sends an RPC request to Pocket's zkSync Era service, handles the HTTP 402 payment challenge through the x402 SDK, validates the payment requirements against approved values, applies local spending controls, and processes the resulting RPC response.

## Demonstrated live workflow

The following workflow was successfully tested on 16 December 2026:

1. An unpaid request to the Pocket endpoint returned HTTP 402 with payment requirements.
2. The client accepted only x402 v2 Exact payments on Base with the configured USDC token, amount, and recipient.
3. The x402 client created the payment authorization and retried the RPC request.
4. Pocket returned HTTP 200 and an `eth_blockNumber` result of `0x45fc36d`.
5. MetaMask showed a confirmed USDC contract interaction for 0.005 USDC.
6. BaseScan showed the successful USDC transfer from the project wallet to the configured payment recipient.

### Live transaction proof

- Network: Base
- Token: USDC
- Amount: 0.005 USDC
- Status: Success
- Transaction hash: `0x9b5e79de9d1c9cca031f809c38e59b22bfcad228d7f079153ca901df333b42f69`
- [View transaction on BaseScan](https://basescan.org/tx/0x9b5e79de9d1c9cca031f809c38e59b22bfcad228d7f079153ca901df333b42f69)

### Evidence screenshots

**Successful Pocket RPC request**

![Successful live RPC request](evidence/live-rpc-success.webp)

**MetaMask payment confirmation**

![MetaMask confirms 0.005 USDC payment](evidence/metamask-payment-confirmed.webp)

**BaseScan transaction verification**

![BaseScan transaction success](evidence/basescan-transaction-success.webp)

## Technology stack

- Node.js (ES modules)
- `@x402/fetch`
- `@x402/evm`
- `viem`
- Pocket Network Agentic Portal
- USDC on Base

## Project structure

```text
pocket-x402-client/
├── evidence/
│   ├── live-rpc-success.webp
│   ├── metamask-payment-confirmed.webp
│   └── basescan-transaction-success.webp
├── src/
│   ├── config/
│   │   ├── budget.js
│   │   └── wallet.js
│   ├── services/
│   │   └── pocket.js
│   ├── utils/
│   │   └── errors.js
│   └── index.js
├── tests/
│   ├── budget-validation.js
│   └── payment-validation.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Requirements

- Node.js 20 or later
- npm
- An EVM wallet configured for Base
- USDC on Base for live payment testing

## Installation

```bash
git clone https://github.com/morrison29/pocket-x402-client.git
cd pocket-x402-client
npm install
```

## Environment configuration

Create a `.env` file in the project root using `.env.example` as a template:

```env
PRIVATE_KEY=your_dedicated_wallet_private_key
POCKET_NETWORK=eip155:8453
MAX_SPEND_USDC=1
```

Use a dedicated test wallet. Never share or commit its private key, recovery phrase, payment signatures, or `.env` file.

## Payment configuration

| Setting | Configured value |
|---|---|
| x402 protocol version | 2 |
| Scheme | `exact` |
| Network | `eip155:8453` (Base) |
| Asset | USDC on Base |
| Per-request amount | 0.005 USDC |
| Pocket service | `zksync-era` |
| RPC method tested | `eth_blockNumber` |

The client validates the protocol version, scheme, network, amount, USDC contract address, and payment recipient before accepting the payment requirements.

## Spending protection

The client uses the x402 SDK's per-payment spending controls and a local JSON ledger to reserve each request amount against the configured cumulative budget (`MAX_SPEND_USDC`). The budget test confirms that a request is blocked when the ledger reaches the configured limit.

The local ledger is intended for local, single-process testing. It is not a production-grade shared or concurrency-safe accounting system. Reservations are conservative: a reserved amount remains counted even if the subsequent request fails.

## Error handling

The client includes handling for payment-creation failures, payment verification and settlement outcomes, transport errors, HTTP errors, malformed JSON responses, and JSON-RPC errors. It does not intentionally log private keys or payment payloads.

## Tests

Run the validation tests from the project root:

```bash
node tests/payment-validation.js
node tests/budget-validation.js
```

The payment validation tests cover acceptance of the approved payment requirement and rejection of unsupported protocol versions and incorrect payment requirements. The budget test verifies that requests are blocked after the cumulative budget is exhausted.

## Run the client

After reviewing the wallet configuration and funding the dedicated wallet, run:

```bash
npm start
```

**Warning:** Running the client can initiate a real USDC payment. Review the configured recipient, asset, amount, and budget before running it.

## Repository

https://github.com/morrison29/pocket-x402-client
