export interface NearIntentsDistributionOptions {
  baseUrl?: string;
  provider?: string;
  providerProfile?: NearIntentsProviderProfileOptions;
  payTo?: string;
  network?: string;
  asset?: string;
  assetAddress?: string;
  facilitatorUrl?: string;
  generatedAt?: string;
}

export interface NearIntentsProviderProfileOptions {
  providerId?: string;
  legalName?: string;
  brandName?: string;
  displayName?: string;
  websiteUrl?: string;
  supportEmail?: string;
  billingEmail?: string;
  contactEmail?: string;
  termsUrl?: string;
  privacyUrl?: string;
  logoUrl?: string;
  logoAssetNote?: string;
}

export interface NearIntentsSku {
  serviceId: string;
  label: string;
  summary: string;
  description: string;
  priceUsd: string;
  amountMicroUsd: number;
  requestType: string;
  route: string;
  underlyingTradeOsSku: string;
  integrationLane: "distribution_channel" | "agent_skill" | "explorer_analytics" | "market_maker_support";
  buyerIntents: string[];
  inputHints: string[];
  outputHighlights: string[];
  tags: string[];
  exampleRequest: Record<string, unknown>;
}

export type NearIntentsSkuPosition =
  | "wrapped_primary"
  | "direct_intent_context"
  | "builder_tooling"
  | "general_tradeos_cross_sell";

export interface TradeOsX402SkuCoverage {
  serviceId: string;
  label: string;
  priceUsd: string;
  nearIntentsPosition: NearIntentsSkuPosition;
  nearIntentsUse: string;
  wrapperServiceIds?: string[];
}

export interface PaymentConfig {
  protocol: "x402";
  scheme: "exact";
  network: string;
  asset: string;
  assetAddress: string;
  facilitatorUrl: string;
  payTo?: string;
  configured: boolean;
}

export const NEAR_INTENTS_SAFETY_BOUNDARY = [
  "read_only_research",
  "no_execution",
  "no_custody",
  "no_wallet_signing",
  "no_solver_signing",
  "no_copy_trading",
  "no_personalized_financial_advice",
] as const;

export const DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE = {
  providerId: "agentic-source-lab",
  legalName: "Agentic Source Lab",
  brandName: "TradeOS",
  displayName: "TradeOS by Agentic Source Lab",
  websiteUrl: "https://tradeos.tech",
  supportEmail: "support@tradeos.tech",
  billingEmail: "support@tradeos.tech",
  contactEmail: "support@tradeos.tech",
  termsUrl: "https://tradeos.tech/terms",
  privacyUrl: "https://tradeos.tech/privacy",
  logoAssetNote: "Same 800x800 PNG used for the TradeOS SKU registry subgraph publish image.",
} as const;

export const NEAR_INTENTS_SKUS: readonly NearIntentsSku[] = [
  {
    serviceId: "tradeos-near-intents-risk-preflight",
    label: "NEAR Intents Risk Preflight",
    summary: "Check a proposed cross-chain intent for asset, market, freshness, and caveat risks before user approval.",
    description:
      "Read-only preflight context for wallets, apps, and agents preparing a NEAR Intents or 1Click flow. Returns verdict, confidence, risk flags, evidence refs, freshness, and next checks without creating a quote or signing anything.",
    priceUsd: "0.15",
    amountMicroUsd: 150000,
    requestType: "near_intents_risk_preflight",
    route: "/near-intents/v1/preflight",
    underlyingTradeOsSku: "tradeos-token-risk",
    integrationLane: "distribution_channel",
    buyerIntents: [
      "screen a cross-chain intent before asking for wallet approval",
      "show user-visible caveats beside a 1Click quote",
      "reject thin or stale intent context before execution paths",
    ],
    inputHints: ["origin_chain", "origin_asset", "target_chain", "target_asset", "amount_usd", "intent_type"],
    outputHighlights: ["verdict", "confidence", "risk_flags", "evidence_refs", "freshness", "next_checks"],
    tags: ["near-intents", "1click", "risk", "preflight", "cross-chain", "x402"],
    exampleRequest: {
      origin_chain: "base",
      origin_asset: "USDC",
      target_chain: "near",
      target_asset: "NEAR",
      amount_usd: 100,
      intent_type: "swap",
      output: "machine_actionable_json",
    },
  },
  {
    serviceId: "tradeos-near-intents-route-context",
    label: "NEAR Intents Route Context",
    summary: "Annotate a quoted route with evidence, freshness, liquidity caveats, and user-visible risk notes.",
    description:
      "Read-only context packet for a quote that already came from a NEAR Intents distribution path. It does not rewrite quote amounts, deposit addresses, recipients, refund addresses, memos, or transaction data.",
    priceUsd: "0.25",
    amountMicroUsd: 250000,
    requestType: "near_intents_route_context",
    route: "/near-intents/v1/quote-context",
    underlyingTradeOsSku: "tradeos-risk-gated-discovery",
    integrationLane: "distribution_channel",
    buyerIntents: [
      "explain route risks before approval",
      "add market context to a 1Click quote",
      "surface stale evidence or liquidity caveats",
    ],
    inputHints: ["quote_id", "origin_chain", "target_chain", "origin_asset", "target_asset", "amount_usd"],
    outputHighlights: ["route_verdict", "liquidity_caveats", "market_context", "freshness", "next_checks"],
    tags: ["near-intents", "1click", "route-context", "risk-gated-discovery", "x402"],
    exampleRequest: {
      quote_id: "quote_ref_from_partner",
      origin_chain: "base",
      target_chain: "near",
      origin_asset: "USDC",
      target_asset: "NEAR",
      amount_usd: 100,
      output: "machine_actionable_json",
    },
  },
  {
    serviceId: "tradeos-near-intents-asset-dossier",
    label: "NEAR Intents Asset Dossier",
    summary: "Explain asset identity, symbol caveats, evidence, and token risk for assets used in intent routes.",
    description:
      "A token or asset diligence packet for intent-aware apps before listing, routing, or enabling larger user flows. Built for identity checks, symbol ambiguity, source coverage, and market caveats.",
    priceUsd: "0.25",
    amountMicroUsd: 250000,
    requestType: "near_intents_asset_dossier",
    route: "/near-intents/v1/asset-dossier",
    underlyingTradeOsSku: "tradeos-token-discovery",
    integrationLane: "distribution_channel",
    buyerIntents: [
      "review an asset before enabling it in a route UI",
      "detect symbol ambiguity or weak evidence",
      "package token diligence for wallet or app teams",
    ],
    inputHints: ["chain_id", "asset", "contract_address", "symbol", "route_role"],
    outputHighlights: ["asset_identity", "symbol_caveats", "risk_flags", "evidence_refs", "freshness"],
    tags: ["near-intents", "asset-dossier", "token-risk", "token-discovery", "x402"],
    exampleRequest: {
      chain_id: "8453",
      asset: "USDC",
      symbol: "USDC",
      route_role: "origin_asset",
      output: "machine_actionable_json",
    },
  },
  {
    serviceId: "tradeos-near-intents-status-monitor",
    label: "NEAR Intents Status Monitor",
    summary: "Add observability context around pending, completed, failed, or refunded intent flows.",
    description:
      "Read-only status analytics for apps and support teams. Designed for short-lived correlation IDs or salted fingerprints rather than raw wallet-address retention by default.",
    priceUsd: "0.15",
    amountMicroUsd: 150000,
    requestType: "near_intents_status_monitor",
    route: "/near-intents/v1/status-context",
    underlyingTradeOsSku: "tradeos-agent-router",
    integrationLane: "explorer_analytics",
    buyerIntents: [
      "monitor failed or refunded swap patterns",
      "triage pending intent support cases",
      "build privacy-aware route observability",
    ],
    inputHints: ["status", "created_after", "created_before", "correlation_ref", "salted_identifier"],
    outputHighlights: ["status_summary", "latency_bucket", "failure_pattern_notes", "privacy_notices"],
    tags: ["near-intents", "explorer", "status", "observability", "x402"],
    exampleRequest: {
      status: "pending",
      correlation_ref: "short-lived-correlation-id",
      output: "machine_actionable_json",
    },
  },
  {
    serviceId: "tradeos-near-intents-liquidity-caveats",
    label: "NEAR Intents Liquidity Caveats",
    summary: "Check order-flow stress, exit ease, liquidity caveats, and flow-risk context around a route.",
    description:
      "A low-cost flow-stress and liquidity caveat packet for intent-aware apps and solver pre-quote workflows. It is context only and never signs or submits a quote.",
    priceUsd: "0.12",
    amountMicroUsd: 120000,
    requestType: "near_intents_liquidity_caveats",
    route: "/near-intents/v1/liquidity-caveats",
    underlyingTradeOsSku: "tradeos-vpin-stress",
    integrationLane: "market_maker_support",
    buyerIntents: [
      "check flow stress before accepting route risk",
      "surface liquidity caveats to a user or solver",
      "preflight a market-maker quote decision",
    ],
    inputHints: ["symbol", "origin_asset", "target_asset", "timeframe", "amount_usd"],
    outputHighlights: ["flow_stress", "exit_ease", "liquidity_caveats", "evidence_refs", "next_checks"],
    tags: ["near-intents", "liquidity", "vpin", "order-flow", "market-maker-support", "x402"],
    exampleRequest: {
      symbol: "NEARUSDC",
      timeframe: "1h",
      amount_usd: 1000,
      output: "machine_actionable_json",
    },
  },
  {
    serviceId: "tradeos-near-intents-solver-readiness-pack",
    label: "NEAR Intents Solver Readiness Pack",
    summary: "Package risk, route, liquidity, and operational caveats for solver-owned quote workflows.",
    description:
      "A solver support packet for market makers that already own liquidity, pricing, signer isolation, and partner approval. TradeOS remains the data provider, not the solver.",
    priceUsd: "0.50",
    amountMicroUsd: 500000,
    requestType: "near_intents_solver_readiness",
    route: "/near-intents/v1/solver-readiness",
    underlyingTradeOsSku: "tradeos-risk-gated-discovery",
    integrationLane: "market_maker_support",
    buyerIntents: [
      "preflight solver-owned quote workflows",
      "summarize risk and liquidity caveats before quoting",
      "prepare market-maker readiness reviews",
    ],
    inputHints: ["supported_chains", "asset_pair", "quote_size_usd", "solver_context", "output"],
    outputHighlights: ["readiness_verdict", "risk_flags", "liquidity_caveats", "ops_checks", "notices"],
    tags: ["near-intents", "solver", "market-maker", "readiness", "risk-gated-discovery", "x402"],
    exampleRequest: {
      supported_chains: ["base", "near"],
      asset_pair: "USDC/NEAR",
      quote_size_usd: 5000,
      output: "machine_actionable_json",
    },
  },
  {
    serviceId: "tradeos-near-intents-dataset-scope",
    label: "NEAR Intents Dataset Scope",
    summary: "Scope a paid dataset package for route analytics, status history, or intent-quality review.",
    description:
      "A planning packet for teams that need a private or enterprise dataset package around intent routes, status history, monitoring, or evaluation. It previews scope and readiness; it is not a raw export.",
    priceUsd: "3.00",
    amountMicroUsd: 3000000,
    requestType: "near_intents_dataset_scope",
    route: "/near-intents/v1/dataset-scope",
    underlyingTradeOsSku: "tradeos-dataset-package-scope",
    integrationLane: "explorer_analytics",
    buyerIntents: [
      "scope a dataset package before enterprise review",
      "plan route analytics or status-history coverage",
      "prepare validation data requirements",
    ],
    inputHints: ["window", "chains", "assets", "fields", "retention_policy"],
    outputHighlights: ["preview_manifest", "covered_fields", "privacy_boundary", "delivery_readiness", "caveats"],
    tags: ["near-intents", "dataset", "analytics", "enterprise", "x402"],
    exampleRequest: {
      window: "7d",
      chains: ["base", "near"],
      assets: ["USDC", "NEAR"],
      fields: ["status", "latency_bucket", "route_context"],
      output: "machine_actionable_json",
    },
  },
];

export const TRADEOS_X402_SKU_COVERAGE: readonly TradeOsX402SkuCoverage[] = [
  {
    serviceId: "tradeos-token-safety-radar-free",
    label: "Community Token Safety Radar",
    priceUsd: "0.00",
    nearIntentsPosition: "direct_intent_context",
    nearIntentsUse: "Free trust/risk preview for wallets, communities, and token-list triage before a paid intent-flow read.",
  },
  {
    serviceId: "tradeos-agent-router",
    label: "Agent Router",
    priceUsd: "0.01",
    nearIntentsPosition: "wrapped_primary",
    nearIntentsUse: "Routes broad buyer goals and supports status-monitor packaging.",
    wrapperServiceIds: ["tradeos-near-intents-status-monitor"],
  },
  {
    serviceId: "tradeos-venice-raw-inference",
    label: "Venice Raw Inference",
    priceUsd: "0.10",
    nearIntentsPosition: "builder_tooling",
    nearIntentsUse: "Generic model call for builders; useful for app copy or agent reasoning, not branded as intent data intelligence.",
  },
  {
    serviceId: "tradeos-venice-claude-opus-4-5",
    label: "Venice Claude Opus 4.5 Raw Inference",
    priceUsd: "0.10",
    nearIntentsPosition: "builder_tooling",
    nearIntentsUse: "Generic model call for builders; useful for app copy or agent reasoning, not branded as intent data intelligence.",
  },
  {
    serviceId: "tradeos-venice-claude-opus-4-6",
    label: "Venice Claude Opus 4.6 Raw Inference",
    priceUsd: "0.10",
    nearIntentsPosition: "builder_tooling",
    nearIntentsUse: "Generic model call for builders; useful for app copy or agent reasoning, not branded as intent data intelligence.",
  },
  {
    serviceId: "tradeos-venice-claude-opus-4-7",
    label: "Venice Claude Opus 4.7 Raw Inference",
    priceUsd: "0.10",
    nearIntentsPosition: "builder_tooling",
    nearIntentsUse: "Generic model call for builders; useful for app copy or agent reasoning, not branded as intent data intelligence.",
  },
  {
    serviceId: "tradeos-venice-claude-opus-4-8",
    label: "Venice Claude Opus 4.8 Raw Inference",
    priceUsd: "0.10",
    nearIntentsPosition: "builder_tooling",
    nearIntentsUse: "Generic model call for builders; useful for app copy or agent reasoning, not branded as intent data intelligence.",
  },
  {
    serviceId: "tradeos-venice-claude-opus-4-8-fast",
    label: "Venice Claude Opus 4.8 Fast Raw Inference",
    priceUsd: "0.15",
    nearIntentsPosition: "builder_tooling",
    nearIntentsUse: "Generic model call for builders; useful for app copy or agent reasoning, not branded as intent data intelligence.",
  },
  {
    serviceId: "tradeos-venice-intel-router",
    label: "Venice Intel Router",
    priceUsd: "0.75",
    nearIntentsPosition: "direct_intent_context",
    nearIntentsUse: "Evidence-backed explanation layer for agents or apps that need natural-language context over TradeOS reads.",
  },
  {
    serviceId: "tradeos-token-risk",
    label: "Token Risk Gate",
    priceUsd: "0.15",
    nearIntentsPosition: "wrapped_primary",
    nearIntentsUse: "Primary underlying SKU for pre-approval intent risk checks.",
    wrapperServiceIds: ["tradeos-near-intents-risk-preflight"],
  },
  {
    serviceId: "tradeos-token-discovery",
    label: "Token Discovery Feed",
    priceUsd: "0.25",
    nearIntentsPosition: "wrapped_primary",
    nearIntentsUse: "Primary underlying SKU for route asset dossiers and token-list review.",
    wrapperServiceIds: ["tradeos-near-intents-asset-dossier"],
  },
  {
    serviceId: "tradeos-cycle-radar-pro",
    label: "Cycle Radar Pro",
    priceUsd: "0.99",
    nearIntentsPosition: "general_tradeos_cross_sell",
    nearIntentsUse: "Market-cycle intelligence for research buyers; useful adjacent context but not an intent-flow primitive.",
  },
  {
    serviceId: "tradeos-risk-gated-discovery",
    label: "Risk-Gated Discovery",
    priceUsd: "0.50",
    nearIntentsPosition: "wrapped_primary",
    nearIntentsUse: "Primary underlying SKU for route-context and solver-readiness packets.",
    wrapperServiceIds: ["tradeos-near-intents-route-context", "tradeos-near-intents-solver-readiness-pack"],
  },
  {
    serviceId: "tradeos-signal-quality",
    label: "Signal Quality Check",
    priceUsd: "0.30",
    nearIntentsPosition: "direct_intent_context",
    nearIntentsUse: "Direct supporting context when an agent wants to know if a signal is fresh enough before a routed action.",
  },
  {
    serviceId: "tradeos-signal-evidence-pack",
    label: "Signal Evidence Pack",
    priceUsd: "1.00",
    nearIntentsPosition: "direct_intent_context",
    nearIntentsUse: "Direct supporting evidence bundle for app, agent, or solver review workflows.",
  },
  {
    serviceId: "tradeos-fusion-signals-api",
    label: "Crypto Signal Snapshot",
    priceUsd: "0.15",
    nearIntentsPosition: "general_tradeos_cross_sell",
    nearIntentsUse: "Current signal snapshot for dashboards and agents; adjacent market context, not route-specific.",
  },
  {
    serviceId: "tradeos-fusion-signals-history-24h",
    label: "Signal History 24h",
    priceUsd: "0.75",
    nearIntentsPosition: "general_tradeos_cross_sell",
    nearIntentsUse: "Short signal history for audits and monitoring; useful as an upsell from status analytics.",
  },
  {
    serviceId: "tradeos-fusion-signals-history-7d",
    label: "Signal History 7d",
    priceUsd: "1.50",
    nearIntentsPosition: "general_tradeos_cross_sell",
    nearIntentsUse: "Seven-day signal history for weekly review; useful as an upsell from status analytics.",
  },
  {
    serviceId: "tradeos-forecast-path-context",
    label: "Forecast Follow-Up",
    priceUsd: "0.45",
    nearIntentsPosition: "general_tradeos_cross_sell",
    nearIntentsUse: "Forecast tracking context for research buyers and agents; adjacent to intent decisions but not route-specific.",
  },
  {
    serviceId: "tradeos-market-pulse-pro",
    label: "Market Pulse Pro",
    priceUsd: "0.49",
    nearIntentsPosition: "direct_intent_context",
    nearIntentsUse: "Direct market-regime context before a user or agent proceeds with larger intent flows.",
  },
  {
    serviceId: "tradeos-market-pulse-api-team",
    label: "Market Pulse API Team",
    priceUsd: "1.49",
    nearIntentsPosition: "direct_intent_context",
    nearIntentsUse: "Team/API bundle for partner apps that need broader market context around intent workflows.",
  },
  {
    serviceId: "tradeos-vpin-stress",
    label: "Order-Flow Stress Check",
    priceUsd: "0.12",
    nearIntentsPosition: "wrapped_primary",
    nearIntentsUse: "Primary underlying SKU for liquidity-caveat and flow-stress wrappers.",
    wrapperServiceIds: ["tradeos-near-intents-liquidity-caveats"],
  },
  {
    serviceId: "tradeos-signal-decision-context",
    label: "Signal Decision Context",
    priceUsd: "0.65",
    nearIntentsPosition: "direct_intent_context",
    nearIntentsUse: "Direct context for explaining why an app, agent, or solver should pass, pause, or review.",
  },
  {
    serviceId: "tradeos-dataset-concierge",
    label: "Dataset Concierge",
    priceUsd: "1.00",
    nearIntentsPosition: "general_tradeos_cross_sell",
    nearIntentsUse: "Lead-gen and scoping for teams that may need route analytics, replay, or validation data.",
  },
  {
    serviceId: "tradeos-dataset-package-scope",
    label: "Dataset Package Scope",
    priceUsd: "3.00",
    nearIntentsPosition: "wrapped_primary",
    nearIntentsUse: "Primary underlying SKU for NEAR Intents dataset-scope packaging.",
    wrapperServiceIds: ["tradeos-near-intents-dataset-scope"],
  },
  {
    serviceId: "tradeos-crypto-intelligence-agent",
    label: "Crypto Intelligence Agent",
    priceUsd: "0.65",
    nearIntentsPosition: "direct_intent_context",
    nearIntentsUse: "Direct catch-all intelligence agent when the buyer does not know which specialized SKU to pick.",
  },
];

export function buildNearIntentsCatalog(options: NearIntentsDistributionOptions = {}) {
  const baseUrl = normalizeBaseUrl(options.baseUrl);
  return {
    schema_version: "tradeos.near_intents.catalog.v1",
    service: "tradeos-near-intents-intelligence",
    provider: options.provider ?? "TradeOS",
    provider_profile: buildNearIntentsProviderProfile(options),
    base_url: baseUrl,
    summary: "Read-only TradeOS intelligence SKUs for NEAR Intents-adjacent apps, wallets, agents, and solvers.",
    payment: buildPaymentConfig(options),
    safety_boundary: NEAR_INTENTS_SAFETY_BOUNDARY,
    tradeos_sku_coverage: buildTradeOsSkuCoverage(),
    resources: NEAR_INTENTS_SKUS.map((sku) => buildNearIntentsResource(sku, options)),
  };
}

export function buildNearIntentsX402Discovery(options: NearIntentsDistributionOptions = {}) {
  const baseUrl = normalizeBaseUrl(options.baseUrl);
  return {
    schema_version: "x402.discovery.v1",
    name: "TradeOS NEAR Intents Intelligence",
    provider: options.provider ?? "TradeOS",
    provider_profile: buildNearIntentsProviderProfile(options),
    website: baseUrl,
    summary: "Read-only data intelligence for NEAR Intents preflight, route context, status monitoring, and solver support.",
    description:
      "TradeOS packages market, asset, liquidity, freshness, and evidence context for NEAR Intents-adjacent workflows. NEAR Intents, 1Click, partner apps, wallets, or solver-owned systems handle quote creation, signing, settlement, refunds, and execution.",
    read_only_public_boundary: true,
    notices: [
      "Research output only. No execution, custody, wallet signing, solver signing, copy trading, or personalized financial advice.",
      "x402 payment pays for the intelligence packet only. 1Click fees, app fees, or solver spread remain separate.",
    ],
    payment: buildPaymentConfig(options),
    endpoints: {
      x402_index: `${baseUrl}/x402`,
      catalog: `${baseUrl}/near-intents/v1/catalog`,
      discovery: `${baseUrl}/near-intents/v1/discovery/resources`,
      openapi: `${baseUrl}/near-intents/v1/openapi.json`,
      listings: `${baseUrl}/near-intents/v1/listings`,
      samples: `${baseUrl}/near-intents/v1/samples`,
      agent_skill: `${baseUrl}/near-intents/v1/agent-skill.json`,
      coverage: `${baseUrl}/near-intents/v1/coverage`,
      logo: buildNearIntentsProviderProfile(options).logo_url,
    },
    tradeos_sku_coverage: buildTradeOsSkuCoverage(),
    resources: NEAR_INTENTS_SKUS.map((sku) => buildNearIntentsResource(sku, options)),
  };
}

export function buildNearIntentsListingPack(options: NearIntentsDistributionOptions = {}) {
  return {
    schema_version: "tradeos.near_intents.listing_pack.v1",
    description: "Human and agent-readable listing summary for TradeOS NEAR Intents intelligence SKUs.",
    provider_profile: buildNearIntentsProviderProfile(options),
    resources: NEAR_INTENTS_SKUS.map((sku) => {
      const resource = buildNearIntentsResource(sku, options);
      return {
        service_id: sku.serviceId,
        label: sku.label,
        summary: sku.summary,
        price_usd: sku.priceUsd,
        pricing_model: "fixed_price_per_paid_response",
        free: false,
        integration_lane: sku.integrationLane,
        underlying_tradeos_sku: sku.underlyingTradeOsSku,
        listing_url: resource.listing_url,
        sample_output_url: resource.sample_output_url,
        paid_endpoint: resource.endpoint_url,
      };
    }),
  };
}

export function buildNearIntentsAgentSkill(options: NearIntentsDistributionOptions = {}) {
  const baseUrl = normalizeBaseUrl(options.baseUrl);
  return {
    schema_version: "tradeos.agent_skill.near_intents_distribution.v1",
    name: "tradeos-near-intents-intelligence",
    display_name: "TradeOS NEAR Intents Intelligence",
    description:
      "Read-only market, asset, route, status, and solver-support intelligence for NEAR Intents-adjacent workflows.",
    base_url: baseUrl,
    provider_profile: buildNearIntentsProviderProfile(options),
    payment: buildPaymentConfig(options),
    safety_boundary: NEAR_INTENTS_SAFETY_BOUNDARY,
    tools: NEAR_INTENTS_SKUS.map((sku) => ({
      name: sku.serviceId,
      title: sku.label,
      description: sku.summary,
      endpoint: `${baseUrl}/x402/v1/intelligence/${sku.serviceId}`,
      method: "POST",
      integration_lane: sku.integrationLane,
      input_hints: sku.inputHints,
      output_highlights: sku.outputHighlights,
      example_request: withServiceMetadata(sku),
    })),
  };
}

export function buildNearIntentsSamples(options: NearIntentsDistributionOptions = {}) {
  const generatedAt = options.generatedAt ?? new Date().toISOString();
  return {
    schema_version: "tradeos.near_intents.samples.v1",
    generated_at: generatedAt,
    synthetic: true,
    provider_profile: buildNearIntentsProviderProfile(options),
    notices: [
      "Synthetic shape only. Paid calls return live bounded TradeOS intelligence.",
      "Samples do not include live wallet addresses, deposit addresses, transaction hashes, or private route metadata.",
    ],
    samples: NEAR_INTENTS_SKUS.map((sku) => ({
      service_id: sku.serviceId,
      request: withServiceMetadata(sku),
      response: {
        service_id: sku.serviceId,
        schema_version: "tradeos.near_intents.intelligence_response.v1",
        sample: true,
        verdict: "sample_read_only_intelligence_available",
        confidence: 0.71,
        integration_lane: sku.integrationLane,
        underlying_tradeos_sku: sku.underlyingTradeOsSku,
        output_highlights: sku.outputHighlights,
        evidence_refs: ["sample:evidence:public-safe"],
        freshness: {
          generated_at: generatedAt,
          max_age_seconds: 300,
        },
        next_checks: ["request_current_official_quote_or_status", "re-run_preflight_before_user_approval"],
        notices: [
          "Read-only intelligence. NEAR Intents, 1Click, a partner app, or a solver-owned stack handles execution.",
          "Not personalized financial advice.",
        ],
      },
    })),
  };
}

export function buildNearIntentsOpenApi(options: NearIntentsDistributionOptions = {}) {
  const baseUrl = normalizeBaseUrl(options.baseUrl);
  const providerProfile = buildNearIntentsProviderProfile(options);
  const serviceIds = NEAR_INTENTS_SKUS.map((sku) => sku.serviceId);
  return {
    openapi: "3.1.0",
    info: {
      title: "TradeOS NEAR Intents Intelligence",
      version: "0.1.0",
      summary: "Read-only x402 intelligence SKUs for NEAR Intents-adjacent distribution.",
      description:
        "OpenAPI metadata for publishing TradeOS NEAR Intents preflight, route context, status analytics, asset dossier, liquidity caveat, solver readiness, and dataset-scope SKUs.",
      termsOfService: providerProfile.terms_url,
      contact: {
        name: providerProfile.legal_name,
        email: providerProfile.support_email,
        url: providerProfile.website_url,
      },
    },
    servers: [{ url: baseUrl }],
    paths: {
      "/x402/v1/intelligence/{service_id}": {
        post: {
          operationId: "postTradeOSNearIntentsIntelligence",
          summary: "Call a paid NEAR Intents intelligence SKU",
          description:
            "Returns read-only intelligence after x402 payment verification by the deployed gateway. This endpoint does not quote, sign, settle, refund, or execute intents.",
          parameters: [
            {
              name: "service_id",
              in: "path",
              required: true,
              schema: {
                type: "string",
                enum: serviceIds,
              },
            },
          ],
          requestBody: requestBodySchema(),
          responses: responseSchemas(),
        },
      },
      "/near-intents/v1/assets/tradeos-subgraph-image.png": {
        get: {
          summary: "Download TradeOS NEAR Intents logo asset",
          responses: {
            "200": {
              description: "PNG logo asset",
              content: {
                "image/png": {
                  schema: {
                    type: "string",
                    format: "binary",
                  },
                },
              },
            },
          },
        },
      },
      ...Object.fromEntries(
        NEAR_INTENTS_SKUS.map((sku) => [
          sku.route,
          {
            post: {
              operationId: operationIdForSku(sku),
              summary: sku.summary,
              description: `${sku.description} Payment can be enforced by the gateway or routed through /x402/v1/intelligence/${sku.serviceId}.`,
              requestBody: requestBodySchema(),
              responses: responseSchemas(),
            },
          },
        ]),
      ),
    },
    components: {
      schemas: {
        NearIntentsIntelligenceRequest: {
          type: "object",
          additionalProperties: true,
          properties: {
            output: { type: "string", examples: ["machine_actionable_json"] },
            metadata: { type: "object", additionalProperties: true },
          },
        },
        NearIntentsIntelligenceResponse: {
          type: "object",
          additionalProperties: true,
          required: ["service_id", "schema_version", "notices"],
          properties: {
            service_id: { type: "string", enum: serviceIds },
            schema_version: { type: "string" },
            verdict: { type: "string" },
            confidence: { type: "number" },
            risk_flags: { type: "array", items: { type: "string" } },
            evidence_refs: { type: "array", items: { type: "string" } },
            freshness: { type: "object", additionalProperties: true },
            next_checks: { type: "array", items: { type: "string" } },
            notices: { type: "array", items: { type: "string" } },
          },
        },
      },
    },
  };
}

export function buildNearIntentsSummary() {
  const coverage = buildTradeOsSkuCoverage();
  return {
    schema_version: "tradeos.near_intents.summary.v1",
    can_sell_same_sku_family: true,
    recommended_packaging:
      "Use NEAR Intents-specific wrapper SKUs for the native intent-flow jobs, and keep the rest of the TradeOS x402 catalog available as direct, supporting, or builder-tooling SKUs.",
    payment_model: "x402 fixed price per intelligence response",
    execution_boundary:
      "x402 pays for read-only TradeOS intelligence only; NEAR Intents, 1Click, partner apps, or solver-owned systems handle quote, signing, settlement, refunds, and execution.",
    coverage_counts: coverage.counts,
    skus: NEAR_INTENTS_SKUS.map((sku) => ({
      service_id: sku.serviceId,
      label: sku.label,
      price_usd: sku.priceUsd,
      underlying_tradeos_sku: sku.underlyingTradeOsSku,
      integration_lane: sku.integrationLane,
    })),
    tradeos_sku_coverage: coverage.resources,
  };
}

export function buildTradeOsSkuCoverage() {
  const counts = TRADEOS_X402_SKU_COVERAGE.reduce(
    (acc, sku) => {
      acc.total += 1;
      acc[sku.nearIntentsPosition] += 1;
      return acc;
    },
    {
      total: 0,
      wrapped_primary: 0,
      direct_intent_context: 0,
      builder_tooling: 0,
      general_tradeos_cross_sell: 0,
    },
  );

  return {
    schema_version: "tradeos.near_intents.tradeos_sku_coverage.v1",
    interpretation:
      "All current TradeOS x402 SKUs remain sellable. Only the native intent-flow jobs need NEAR Intents wrapper names.",
    counts,
    resources: TRADEOS_X402_SKU_COVERAGE.map((sku) => ({
      service_id: sku.serviceId,
      label: sku.label,
      price_usd: sku.priceUsd,
      near_intents_position: sku.nearIntentsPosition,
      near_intents_use: sku.nearIntentsUse,
      wrapper_service_ids: sku.wrapperServiceIds ?? [],
    })),
  };
}

export function buildAllNearIntentsArtifacts(options: NearIntentsDistributionOptions = {}) {
  return {
    catalog: buildNearIntentsCatalog(options),
    discovery: buildNearIntentsX402Discovery(options),
    openapi: buildNearIntentsOpenApi(options),
    agent_skill: buildNearIntentsAgentSkill(options),
    listing_pack: buildNearIntentsListingPack(options),
    samples: buildNearIntentsSamples(options),
    summary: buildNearIntentsSummary(),
  };
}

function buildNearIntentsResource(sku: NearIntentsSku, options: NearIntentsDistributionOptions = {}) {
  const baseUrl = normalizeBaseUrl(options.baseUrl);
  const payment = buildPaymentConfig(options);
  return {
    resource: `${baseUrl}/x402/v1/intelligence/${sku.serviceId}`,
    type: "http",
    method: "POST",
    name: `TradeOS ${sku.label}`,
    service_name: `TradeOS ${sku.label}`,
    service_id: sku.serviceId,
    request_type: sku.requestType,
    resource_type: "intelligence_report",
    label: sku.label,
    summary: sku.summary,
    plain_english_summary: sku.summary,
    description: sku.description,
    tags: sku.tags,
    categories: sku.tags,
    buyer_intents: sku.buyerIntents,
    machine_intents: [sku.requestType, sku.serviceId.replaceAll("-", "_")],
    input_hints: sku.inputHints,
    plain_input_hints: sku.inputHints,
    output_highlights: sku.outputHighlights,
    plain_output_highlights: sku.outputHighlights,
    safety_boundary: NEAR_INTENTS_SAFETY_BOUNDARY,
    example_request: withServiceMetadata(sku),
    canonical_search_queries: [
      "NEAR Intents data intelligence",
      "NEAR Intents x402 API",
      "TradeOS NEAR Intents",
      sku.label,
      sku.serviceId,
    ],
    listing_url: `${baseUrl}/near-intents/v1/listings/${sku.serviceId}`,
    listing_html_url: `${baseUrl}/near-intents/v1/listings/${sku.serviceId}?format=html`,
    documentation_url: `${baseUrl}/near-intents/v1/listings/${sku.serviceId}`,
    endpoint_url: `${baseUrl}/x402/v1/intelligence/${sku.serviceId}`,
    access_url: `${baseUrl}/x402/v1/intelligence/${sku.serviceId}`,
    purchase_url: `${baseUrl}/x402/v1/intelligence/${sku.serviceId}`,
    sample_output_url: `${baseUrl}/near-intents/v1/samples/${sku.serviceId}`,
    sample_output_html_url: `${baseUrl}/near-intents/v1/samples/${sku.serviceId}?format=html`,
    provider_profile: buildNearIntentsProviderProfile(options),
    pricing_model: "fixed_price_per_paid_response",
    payment_plain_english: `Pay $${sku.priceUsd} once for this read-only intelligence packet.`,
    plain_cta: `Pay once for ${sku.label}`,
    price_usd: sku.priceUsd,
    amount_micro_usd: sku.amountMicroUsd,
    access: payment.configured ? "paid_x402" : "paid_x402_unconfigured",
    free: false,
    accepts: payment.configured
      ? [
          {
            scheme: payment.scheme,
            network: payment.network,
            asset: payment.asset,
            assetAddress: payment.assetAddress,
            amount: String(sku.amountMicroUsd),
            amount_micro_usd: sku.amountMicroUsd,
            payTo: payment.payTo,
            pay_to: payment.payTo,
            recipient: payment.payTo,
            facilitatorUrl: payment.facilitatorUrl,
          },
        ]
      : [],
    metadata: {
      near_intents: {
        integration_lane: sku.integrationLane,
        adapter_route: sku.route,
        underlying_tradeos_sku: sku.underlyingTradeOsSku,
        execution_boundary:
          "Read-only intelligence only. NEAR Intents, 1Click, a partner app, or a solver-owned stack handles quote and execution.",
      },
    },
  };
}

export function buildNearIntentsProviderProfile(options: NearIntentsDistributionOptions = {}) {
  const baseUrl = normalizeBaseUrl(options.baseUrl);
  const overrides = options.providerProfile ?? {};
  const providerId = cleanOptional(overrides.providerId) ?? DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE.providerId;
  const legalName = cleanOptional(overrides.legalName) ?? DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE.legalName;
  const brandName = cleanOptional(overrides.brandName) ?? DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE.brandName;
  const displayName = cleanOptional(overrides.displayName) ?? DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE.displayName;
  const websiteUrl = cleanOptional(overrides.websiteUrl) ?? DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE.websiteUrl;
  const supportEmail = cleanOptional(overrides.supportEmail) ?? DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE.supportEmail;
  const billingEmail = cleanOptional(overrides.billingEmail) ?? DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE.billingEmail;
  const contactEmail = cleanOptional(overrides.contactEmail) ?? DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE.contactEmail;
  const termsUrl = cleanOptional(overrides.termsUrl) ?? DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE.termsUrl;
  const privacyUrl = cleanOptional(overrides.privacyUrl) ?? DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE.privacyUrl;
  const logoUrl = cleanOptional(overrides.logoUrl) ?? `${baseUrl}/near-intents/v1/assets/tradeos-subgraph-image.png`;
  const logoAssetNote =
    cleanOptional(overrides.logoAssetNote) ?? DEFAULT_NEAR_INTENTS_PROVIDER_PROFILE.logoAssetNote;

  return {
    schema_version: "tradeos.near_intents.provider_profile.v1",
    provider_id: providerId,
    legal_name: legalName,
    brand_name: brandName,
    display_name: displayName,
    website_url: websiteUrl,
    support_email: supportEmail,
    billing_email: billingEmail,
    contact_email: contactEmail,
    terms_url: termsUrl,
    privacy_url: privacyUrl,
    logo_url: logoUrl,
    logo_asset_note: logoAssetNote,
  };
}

function buildPaymentConfig(options: NearIntentsDistributionOptions = {}): PaymentConfig {
  const payTo = cleanOptional(options.payTo);
  return {
    protocol: "x402",
    scheme: "exact",
    network: options.network ?? "eip155:8453",
    asset: options.asset ?? "USDC",
    assetAddress: options.assetAddress ?? "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    facilitatorUrl: options.facilitatorUrl ?? "https://api.cdp.coinbase.com/platform/v2/x402",
    payTo,
    configured: Boolean(payTo),
  };
}

function requestBodySchema() {
  return {
    required: true,
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/NearIntentsIntelligenceRequest",
        },
      },
    },
  };
}

function responseSchemas() {
  return {
    "200": {
      description: "Read-only intelligence response",
      content: {
        "application/json": {
          schema: {
            $ref: "#/components/schemas/NearIntentsIntelligenceResponse",
          },
        },
      },
    },
    "402": {
      description: "x402 payment required by the deployed gateway",
    },
  };
}

function operationIdForSku(sku: NearIntentsSku): string {
  const words = sku.serviceId
    .replace(/^tradeos-near-intents-/, "")
    .split("-")
    .filter(Boolean);
  return `postNearIntents${words.map((word) => word[0]?.toUpperCase() + word.slice(1)).join("")}`;
}

function withServiceMetadata(sku: NearIntentsSku): Record<string, unknown> {
  return {
    ...sku.exampleRequest,
    metadata: {
      requested_service: sku.serviceId,
      underlying_tradeos_sku: sku.underlyingTradeOsSku,
      safety_boundary: "read_only_intelligence",
    },
  };
}

function normalizeBaseUrl(baseUrl?: string): string {
  return (baseUrl ?? "https://your-domain.example").replace(/\/+$/, "");
}

function cleanOptional(value?: string): string | undefined {
  const cleaned = value?.trim();
  return cleaned ? cleaned : undefined;
}
