# Pocket x402 RPC Client

A Node.js client demonstrating how developers can access Pocket Network RPC services using the x402 payment protocol.

The project demonstrates HTTP 402 payment challenges, automatic payment handling, payment requirement validation, spending controls, and RPC response processing.

## Project Overview

This client connects to Pocket Network's x402-enabled RPC service on zkSync Era.

When an unpaid request is submitted, the service returns an HTTP 402 Payment Required response containing payment requirements. The x402 client validates the requirements, creates the appropriate payment authorization, and retries the request.

### Technology Stack

- Node.js
- JavaScript (ES Modules)
- Pocket Network Agentic Portal
- x402 v2 SDK
- viem
- USDC on Base

## Architecture

```text
Application Entry Point
        |
        v
Pocket RPC Service
        |
        v
Budget Protection
        |
        v
x402 Payment Client
        |
        v
Payment Requirements Validation
        |
        v
Pocket Network RPC Endpoint
        |
        v
Blockchain Data Response
```

## Project Structure

```text
pocket-x402-client/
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
- A compatible EVM wallet
- USDC on Base for live payment testing

## Installation

Clone the repository:

```bash
git clone https://github.com/morrison29/pocket-x402-client.git
cd pocket-x402-client
```

Install dependencies:

```bash
npm install
```

## Environment Configuration

Create a `.env` file in the project root.

Use `.env.example` as a template:

```env
PRIVATE_KEY=your_wallet_private_key
POCKET_NETWORK=eip155:8453
MAX_SPEND_USDC=1
```

Replace the placeholder with the private key of a dedicated test wallet.

**Security:**
- Never share your private key.
- Never commit your `.env` file.
- Never expose payment credentials in screenshots or logs.
- Use a wallet funded only with the amount required for testing.

## Payment Configuration

The client uses the following payment configuration:

| Parameter | Value |
|---|---|
| Protocol | x402 v2 |
| Scheme | Exact |
| Network | Base |
| Network identifier | eip155:8453 |
| Payment token | USDC |
| Token decimals | 6 |
| Payment amount | 0.005 USDC |
| Pocket service | zkSync Era |

The client validates the payment scheme, network, amount, token contract, recipient address, and protocol version before accepting a payment requirement.

## Payment Flow

1. The application sends an RPC request to Pocket Network.
2. The endpoint responds with HTTP 402 when payment is required.
3. The x402 client processes the payment requirements.
4. The custom validator checks the payment details against approved values.
5. The client creates the payment authorization.
6. The request is retried with payment information.
7. The application processes the RPC response.

## Spending Protection

The implementation includes:

- A maximum payment amount per request.
- An approved asset and network restriction.
- A cumulative local budget ledger.
- A configurable budget through `MAX_SPEND_USDC`.

The local ledger reserves the request cost before sending it. Failed attempts therefore remain counted against the budget, providing conservative protection.

The ledger is intended for local, single-process testing and is not a production-grade shared spending database.

## Error Handling

The client includes handling for:

- Payment creation failures.
- Payment verification failures.
- Payment settlement failures.
- Transport errors.
- HTTP errors.
- Invalid JSON responses.
- JSON-RPC errors.
- Unsupported payment requirements.

Sensitive wallet credentials and payment payloads should never be printed or committed.

## Testing

Run the payment validation tests:

```bash
node tests/payment-validation.js
```

The tests verify:

- Approved payment requirements are accepted.
- Unsupported x402 protocol versions are rejected.
- Incorrect payment requirements are rejected.

## Running the Application

After configuring and funding the test wallet appropriately, run:

```bash
npm start
```

The application submits an `eth_blockNumber` request to the Pocket zkSync Era RPC endpoint.

**Note:** Running the application can initiate a real payment. Verify your wallet balance and spending limits before execution.

## Repository

GitHub: https://github.com/morrison29/pocket-x402-client

## Purpose

This project demonstrates a practical integration of Pocket Network's x402 payment functionality, showing how developers can interact with payment-enabled RPC infrastructure through a JavaScript client.