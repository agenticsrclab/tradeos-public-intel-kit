# TradeOS NEAR Intents Distribution

Build public-safe distribution artifacts for TradeOS read-only intelligence SKUs
around NEAR Intents flows.

This package does not verify x402 payments, quote swaps, sign intents, custody
assets, or call NEAR Intents directly. It produces metadata that a deployed
gateway can serve:

- SKU catalog;
- x402 discovery document;
- OpenAPI document;
- agent-skill metadata;
- listing pack;
- synthetic sample outputs.

## CLI

```bash
npm --workspace @tradeos/near-intents-distribution run build
npm --workspace @tradeos/near-intents-distribution exec -- \
  tradeos-near-intents-distribution discovery
```

Configure public deployment values with env vars:

```text
TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL=https://your-domain.example
NEAR_INTENTS_PARTNER_ID=agentic-source-lab
TRADEOS_NEAR_INTENTS_LEGAL_NAME=Agentic Source Lab
TRADEOS_NEAR_INTENTS_SUPPORT_EMAIL=support@tradeos.tech
TRADEOS_NEAR_INTENTS_BILLING_EMAIL=support@tradeos.tech
TRADEOS_NEAR_INTENTS_CONTACT_EMAIL=support@tradeos.tech
TRADEOS_NEAR_INTENTS_TERMS_URL=https://tradeos.tech/terms
TRADEOS_NEAR_INTENTS_PRIVACY_URL=https://tradeos.tech/privacy
TRADEOS_NEAR_INTENTS_LOGO_URL=https://tradeos.tech/near-intents/v1/assets/tradeos-subgraph-image.png
TRADEOS_X402_PAY_TO_ADDRESS=0x...
TRADEOS_X402_NETWORK=eip155:8453
TRADEOS_X402_ASSET=USDC
TRADEOS_X402_ASSET_ADDRESS=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
TRADEOS_X402_FACILITATOR_URL=https://api.cdp.coinbase.com/platform/v2/x402
```

The local operator key should live in the ignored file:

```text
.env.near-intents.local
```

Use `NEAR_INTENTS_DISTRIBUTION_API_KEY` for the partner JWT and set
`NEAR_INTENTS_PUBLISH_API_URL` only when NEAR provides an official submission
endpoint for listing metadata. Without that URL, the deploy script generates a
submission bundle for dashboard or partner-channel submission.

Artifact names:

```text
catalog
discovery
openapi
agent-skill
listing-pack
samples
summary
coverage
all
```

## Boundary

All SKUs are read-only intelligence packets. NEAR Intents, 1Click, a partner
app, or a solver-owned market-maker stack handles quote creation, wallet
approval, settlement, refunds, and execution.

## Deploy And Publish

From the repo root:

```bash
scripts/near-intents-deploy-publish.sh generate
scripts/near-intents-deploy-publish.sh deploy
scripts/near-intents-deploy-publish.sh publish
```

`deploy` syncs the x402 gateway NEAR Intents runtime to `spark-1`, rebuilds and
restarts the gateway, verifies the Cloudflared route, checks public metadata
endpoints, and confirms an unpaid paid-SKU call still returns HTTP 402.
