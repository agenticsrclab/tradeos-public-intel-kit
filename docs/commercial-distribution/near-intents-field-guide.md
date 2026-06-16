# NEAR Intents Field Guide

This is a sanitized field guide for positioning TradeOS as a data intelligence
provider around NEAR Intents. It focuses on read-only risk, evidence,
observability, and route context for intent-aware apps, wallets, agents,
distribution channels, and market makers.

Official docs and surfaces to re-check before launch:

```text
https://docs.near.org/chain-abstraction/intents/overview
https://docs.near-intents.org/integration/distribution-channels/1click-api/about-1click-api
https://docs.near-intents.org/integration/distribution-channels/1click-api/quickstart
https://docs.near-intents.org/integration/distribution-channels/1click-api/explorer/introduction
https://docs.near-intents.org/integration/devkit/skills
https://docs.near-intents.org/integration/market-makers/introduction
https://docs.near-intents.org/integration/market-makers/quickstart
https://docs.near-intents.org/security-compliance/risk-and-compliance
```

Treat this as a launch checklist, not permanent protocol documentation. Re-check
the current partner portal, fee rules, API schemas, terms, supported assets,
rate limits, and KYC/KYB requirements before using production traffic.

## Product Fit

Use the NEAR Intents path when a buyer or partner needs better intelligence
around an intent flow, not another execution agent.

Launch provider metadata:

| Field | Value |
| --- | --- |
| Legal/provider name | Agentic Source Lab |
| Brand | TradeOS |
| Support | `support@tradeos.tech` |
| Billing/contact | `support@tradeos.tech` |
| Terms | `https://tradeos.tech/terms` |
| Privacy | `https://tradeos.tech/privacy` |
| Logo | `https://tradeos.tech/near-intents/v1/assets/tradeos-subgraph-image.png` |

Good TradeOS-backed NEAR Intents products:

- `tradeos-near-intents-risk-preflight`;
- `tradeos-near-intents-route-context`;
- `tradeos-near-intents-asset-dossier`;
- `tradeos-near-intents-status-monitor`;
- `tradeos-near-intents-liquidity-caveats`;
- `tradeos-near-intents-dataset-scope`;
- `tradeos-near-intents-solver-readiness-pack`.

Do not market the first version as a solver, custodian, wallet signer,
brokerage service, copy-trading service, or managed account product. If TradeOS
or a builder later chooses to become a market maker, that is a separate
liquidity, signing, treasury, KYC/KYB, operational-risk, and compliance program.

## Sellable SKU Set

Use the same TradeOS paid SKU family, but package it with NEAR Intents-specific
wrapper names so buyers understand the intent-flow job.

| NEAR Intents Wrapper SKU | Underlying TradeOS SKU | First Buyer | x402 Price |
| --- | --- | --- | --- |
| `tradeos-near-intents-risk-preflight` | `tradeos-token-risk` | wallets, apps, agents | `$0.15` |
| `tradeos-near-intents-route-context` | `tradeos-risk-gated-discovery` | 1Click distribution channels | `$0.25` |
| `tradeos-near-intents-asset-dossier` | `tradeos-token-discovery` | wallets, apps, token-list reviewers | `$0.25` |
| `tradeos-near-intents-status-monitor` | `tradeos-agent-router` | app ops and support teams | `$0.15` |
| `tradeos-near-intents-liquidity-caveats` | `tradeos-vpin-stress` | solvers, apps, risk dashboards | `$0.12` |
| `tradeos-near-intents-solver-readiness-pack` | `tradeos-risk-gated-discovery` | solver-owned market-maker stacks | `$0.50` |
| `tradeos-near-intents-dataset-scope` | `tradeos-dataset-package-scope` | analytics and enterprise buyers | `$3.00` |

These are paid x402 intelligence responses. They are not 1Click partner fees,
solver spreads, quote fees, wallet approval fees, or settlement fees.

## Full 26-SKU Coverage

The wrapper table above is not the whole catalog. It is the NEAR-native entry
surface. The rest of the TradeOS x402 catalog should remain available as direct
context, builder tooling, or cross-sell SKUs.

| Current TradeOS SKU | NEAR Intents Position | How To Sell It |
| --- | --- | --- |
| `tradeos-token-safety-radar-free` | direct intent context | Free trust/risk preview before a paid read. |
| `tradeos-agent-router` | wrapped primary | Underlies status monitor and routes broad buyer goals. |
| `tradeos-venice-raw-inference` | builder tooling | Generic model call for app or agent builders. |
| `tradeos-venice-claude-opus-4-5` | builder tooling | Generic model call for app or agent builders. |
| `tradeos-venice-claude-opus-4-6` | builder tooling | Generic model call for app or agent builders. |
| `tradeos-venice-claude-opus-4-7` | builder tooling | Generic model call for app or agent builders. |
| `tradeos-venice-claude-opus-4-8` | builder tooling | Generic model call for app or agent builders. |
| `tradeos-venice-claude-opus-4-8-fast` | builder tooling | Generic model call for app or agent builders. |
| `tradeos-venice-intel-router` | direct intent context | Evidence-backed explanation layer over TradeOS reads. |
| `tradeos-token-risk` | wrapped primary | Underlies `tradeos-near-intents-risk-preflight`. |
| `tradeos-token-discovery` | wrapped primary | Underlies `tradeos-near-intents-asset-dossier`. |
| `tradeos-cycle-radar-pro` | general cross-sell | Market-cycle research adjacent to intent decisions. |
| `tradeos-risk-gated-discovery` | wrapped primary | Underlies route context and solver readiness. |
| `tradeos-signal-quality` | direct intent context | Check if a signal is fresh enough before routed action. |
| `tradeos-signal-evidence-pack` | direct intent context | Evidence bundle for app, agent, or solver review. |
| `tradeos-fusion-signals-api` | general cross-sell | Current signal snapshot for dashboards and agents. |
| `tradeos-fusion-signals-history-24h` | general cross-sell | Short signal history for audits and monitoring. |
| `tradeos-fusion-signals-history-7d` | general cross-sell | Seven-day signal history for weekly review. |
| `tradeos-forecast-path-context` | general cross-sell | Forecast tracking context for research buyers. |
| `tradeos-market-pulse-pro` | direct intent context | Market-regime context before larger intent flows. |
| `tradeos-market-pulse-api-team` | direct intent context | Team/API bundle for partner app context. |
| `tradeos-vpin-stress` | wrapped primary | Underlies `tradeos-near-intents-liquidity-caveats`. |
| `tradeos-signal-decision-context` | direct intent context | Explain pass, pause, or review decisions. |
| `tradeos-dataset-concierge` | general cross-sell | Lead-gen for route analytics, replay, or validation data. |
| `tradeos-dataset-package-scope` | wrapped primary | Underlies `tradeos-near-intents-dataset-scope`. |
| `tradeos-crypto-intelligence-agent` | direct intent context | Catch-all intelligence agent when buyer has not picked a SKU. |

The generated `coverage` artifact exposes this full matrix for marketplace
copy, router prompts, and sales review.

## Integration Lanes

### 1. Distribution Channel Intelligence

For a wallet, app, or agent front end that already uses the 1Click Swap API:

```text
user intent or quote request
  -> TradeOS preflight context
  -> 1Click quote request
  -> TradeOS quote/context annotation
  -> user approval
  -> 1Click status tracking
  -> TradeOS feedback or outcome label
```

TradeOS should return evidence, freshness, caveats, supported-chain notes, and
next checks. The 1Click API owns quote creation, deposit instructions, status
tracking, retries, refunds, and execution.

### 2. Agent Skill Adjunct

NEAR publishes an agent skill for agents building cross-chain swap apps. TradeOS
can sit beside that skill as the market-intelligence and evidence layer:

```text
agent reads near-intents skill
agent asks TradeOS for asset, route, and risk context
agent builds or calls the NEAR Intents app path
agent preserves user approval and wallet signing boundaries
```

The TradeOS skill or MCP adapter should never ask for seed phrases, private
keys, wallet signatures, transaction bodies, or custody permissions.

### 3. Explorer Analytics Provider

The NEAR Intents Explorer API is read-only and can support historical
transaction dashboards, status analytics, and monitoring. Use it to add context
around observed 1Click activity:

```text
Explorer API history
  -> TradeOS status and route analytics
  -> anomaly flags, freshness, latency buckets, failed/refunded pattern notes
  -> dashboard, report, or paid API response
```

Do not store raw wallet addresses, deposit addresses, or transaction hashes
unless the product has a clear need, user consent, and a retention policy. Prefer
salted fingerprints and short-lived correlation IDs for analytics.

### 4. Market Maker Support

A solver or market maker can use TradeOS privately before quoting:

```text
Message Bus quote request
  -> solver-owned pricing and liquidity checks
  -> TradeOS read-only risk/caveat context
  -> solver signs or declines quote
```

This keeps TradeOS in the data provider role. Becoming the solver itself
requires NEAR partner approval, KYC/KYB, signing infrastructure, treasury
operations, balance monitoring, and incident response outside this public kit.

## Reference Topology

```text
NEAR intent-aware app, wallet, solver, or agent
        |
        v
TradeOS NEAR Intents adapter
        |
        +--> TradeOS public or paid intelligence runtime
        |
        +--> optional NEAR Intents Explorer API read-only history
        |
        v
read-only risk, evidence, route, or observability packet
        |
        v
1Click API, Message Bus, user wallet, or partner app handles execution
```

The adapter does not create deposits, sign intents, submit settlement
transactions, custody user assets, or choose a user's final action.

## Service Contracts

### Intent Risk Preflight

```text
Service ID: tradeos-near-intents-risk-preflight
Buyer promise: Check whether a proposed cross-chain intent has market, asset,
freshness, caveat, or evidence risks before the app asks the user to approve.
```

Input:

```json
{
  "origin_chain": "base",
  "origin_asset": "USDC",
  "target_chain": "near",
  "target_asset": "NEAR",
  "amount_usd": 100,
  "intent_type": "swap",
  "output": "machine_actionable_json",
  "metadata": {
    "app_id": "your-app",
    "session_ref": "short-lived-correlation-id"
  }
}
```

Output:

```json
{
  "service_id": "tradeos-near-intents-risk-preflight",
  "verdict": "ok_with_caveats",
  "confidence": 0.71,
  "risk_flags": ["route_freshness_check_required"],
  "asset_context": [],
  "market_context": [],
  "supported_chain_notes": [],
  "evidence_refs": [],
  "freshness": {
    "generated_at": "2026-06-16T00:00:00Z",
    "max_age_seconds": 300
  },
  "next_checks": ["request_current_1click_quote", "verify_refund_address"],
  "notices": [
    "Read-only intelligence. NEAR Intents or the partner app handles quote and execution.",
    "Not personalized financial advice."
  ]
}
```

### Route Context

```text
Service ID: tradeos-near-intents-route-context
Buyer promise: Annotate a quoted route with evidence, freshness, liquidity
caveats, status checks, and user-visible risk notes.
```

Use this after an app receives a 1Click quote but before user approval. Do not
rewrite the quote, deposit address, amount, recipient, refund address, or memo.

### Status Monitor

```text
Service ID: tradeos-near-intents-status-monitor
Buyer promise: Add observability context around pending, completed, failed, or
refunded swaps without exposing private user data.
```

Use short-lived identifiers or salted hashes when tracking a deposit address or
transaction hash. Store raw identifiers only where the user or partner has
explicitly asked for operational tracking.

### Asset Dossier

```text
Service ID: tradeos-near-intents-asset-dossier
Buyer promise: Explain asset identity, symbol caveats, venue context, and
evidence for a token that may appear in an intent route.
```

This is useful before listing a token in a partner UI or enabling a higher-limit
flow.

## Environment Shape

Public-safe redacted example values:

```text
TRADEOS_NEAR_INTENTS_ENABLED=true
TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL=https://your-domain.example
TRADEOS_NEAR_INTENTS_1CLICK_BASE_URL=https://1click.chaindefuser.com
TRADEOS_NEAR_INTENTS_EXPLORER_BASE_URL=https://explorer.near-intents.org/api/v0
TRADEOS_NEAR_INTENTS_PARTNER_JWT=<optional 1Click API JWT, server-side only>
TRADEOS_NEAR_INTENTS_AGENT_BASE_URL=http://crypto-intelligence-agent:18091
TRADEOS_NEAR_INTENTS_AGENT_SHARED_SECRET=<internal agent secret>
TRADEOS_PUBLIC_INTEL_KEY=<optional TradeOS public-intel app key>
```

Keep the 1Click JWT, TradeOS keys, internal shared secrets, partner credentials,
and wallet signer material server-side. Do not publish them in an app bundle,
marketplace manifest, public README, support ticket, or generated sample.

## Adapter Endpoints

The `@tradeos/near-intents-distribution` package now generates public-safe
catalog, x402 discovery, OpenAPI, listing, agent-skill, and sample artifacts for
these endpoints. A deployed gateway should expose narrow read-only endpoints:

```text
GET  /near-intents/v1/health
GET  /near-intents/v1/ready
GET  /near-intents/v1/catalog
GET  /near-intents/v1/discovery/resources
GET  /near-intents/v1/listings
GET  /near-intents/v1/agent-skill.json
POST /near-intents/v1/preflight
POST /near-intents/v1/quote-context
POST /near-intents/v1/status-context
POST /near-intents/v1/asset-dossier
POST /near-intents/v1/liquidity-caveats
POST /near-intents/v1/solver-readiness
POST /near-intents/v1/dataset-scope
POST /x402/v1/intelligence/{service_id}
GET  /near-intents/v1/openapi.json
GET  /near-intents/v1/samples
```

Sample outputs must be synthetic or public-safe. Do not include live wallet
addresses, deposit addresses, transaction hashes, private route metadata, or
customer prompts in samples.

Generate distribution artifacts locally:

```bash
npm --workspace @tradeos/near-intents-distribution run build

TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL=https://your-domain.example \
TRADEOS_X402_PAY_TO_ADDRESS=<public-seller-wallet> \
npm --workspace @tradeos/near-intents-distribution exec -- \
  tradeos-near-intents-distribution discovery
```

Supported artifact names:

```text
summary
coverage
catalog
discovery
openapi
agent-skill
listing-pack
samples
all
```

## Payment And Revenue

Keep the data fee separate from execution fees:

```text
TradeOS x402 or paid API fee -> pays for intelligence packet
1Click appFees or partner revenue -> belongs to the distribution-channel swap flow
market-maker spread -> belongs to solver liquidity and execution
```

If a builder becomes a 1Click distribution channel, the 1Click fee configuration
path may support partner fees on quote requests. That is separate from charging
for TradeOS preflight, route context, dossiers, analytics, or dataset packages.

## Safety And Compliance Boundary

The public TradeOS path may provide:

- asset identity and symbol caveats;
- market, liquidity, and freshness context;
- historical status analytics from public or partner-authorized data;
- evidence refs, confidence, limitations, and next checks;
- user-visible warnings before an app requests wallet approval.

The public TradeOS path must not provide:

- custody or wallet signing;
- deposit automation from TradeOS infrastructure;
- quote signing or solver signing unless operating under a separate approved
  market-maker program;
- address screening claims that imply TradeOS is the AML authority for NEAR
  Intents;
- legal, sanctions, or compliance clearance;
- guaranteed execution, guaranteed returns, or personalized financial advice.

For risk and compliance messaging, describe TradeOS as complementary market and
data intelligence. NEAR Intents and its partners own the official quote-flow
compliance controls for integrated routes.

## Launch Flow

1. Choose one product: preflight, route context, status monitor, asset dossier,
   or solver readiness.
2. Confirm the current 1Click API, Explorer API, partner portal, fees, terms,
   and supported assets.
3. Decide whether the buyer is an app, wallet, agent, distribution channel,
   solver, or analyst.
4. Build the adapter as read-only first; route execution to 1Click, Message Bus,
   or the partner app.
5. Publish synthetic samples and a short OpenAPI document.
6. Add x402, paid API, ACP, or direct contract billing only after the output
   packet is stable.
7. Smoke test with small mainnet amounts where the official docs require
   mainnet testing, and never from CI unless spend caps and signers are
   intentionally scoped.
8. Add feedback writes with stable TradeOS target IDs so outcomes can improve
   evidence quality.

Use the repo-level operator script to regenerate artifacts and push the runtime
surface to Spark:

```bash
scripts/near-intents-deploy-publish.sh generate
scripts/near-intents-deploy-publish.sh deploy
scripts/near-intents-deploy-publish.sh publish
```

The script reads the ignored `.env.near-intents.local` file for
`NEAR_INTENTS_DISTRIBUTION_API_KEY`. It posts the generated submission bundle
only when `NEAR_INTENTS_PUBLISH_API_URL` is configured; otherwise it leaves
`dist/near-intents-publish/submission.json` ready for partner dashboard or
manual submission.

## Known Pitfalls

| Symptom | Likely Cause | Fix |
| --- | --- | --- |
| Listing sounds like an execution product | Copy overstates the role | Rename to preflight, context, dossier, monitor, or analytics. |
| Buyer expects TradeOS to sign an intent | Missing safety line | State that wallet signing and settlement stay with NEAR Intents or the partner app. |
| Analytics stores raw addresses by default | Observability design copied explorer URLs | Use salted fingerprints and retention limits unless raw storage is required. |
| Partner complains about stale route context | TradeOS packet generated before quote freshness window | Return `max_age_seconds` and force re-check near user approval. |
| Solver wants production support | Solver path has separate obligations | Require partner approval, KYC/KYB, treasury controls, signer isolation, and incident runbooks. |

## Acceptance Criteria

The NEAR Intents data-provider path is ready when:

- the public listing says read-only intelligence, not execution;
- official NEAR Intents docs and partner terms were re-checked for the launch
  date;
- no private keys, wallet signatures, seed phrases, raw customer payloads, or
  unredacted identifiers appear in logs or samples;
- preflight and route-context responses include evidence, caveats, freshness,
  and next checks;
- any Explorer API usage is read-only and respects current terms and rate
  limits;
- any market-maker support is explicitly solver-owned and does not make TradeOS
  the signer by accident;
- paid access is separated from 1Click fees, solver spread, and partner revenue
  share;
- feedback and outcome labels map back to stable TradeOS target IDs.
