import { describe, expect, it } from "vitest";
import {
  buildAllNearIntentsArtifacts,
  buildNearIntentsOpenApi,
  buildNearIntentsSamples,
  buildNearIntentsSummary,
  buildNearIntentsX402Discovery,
  buildTradeOsSkuCoverage,
  NEAR_INTENTS_SAFETY_BOUNDARY,
  NEAR_INTENTS_SKUS,
  TRADEOS_X402_SKU_COVERAGE,
} from "../src/index.js";

const paymentOptions = {
  baseUrl: "https://example.test",
  payTo: "0x1111111111111111111111111111111111111111",
  generatedAt: "2026-06-16T00:00:00.000Z",
};

describe("near-intents-distribution", () => {
  it("maps NEAR Intents wrapper SKUs back to paid TradeOS SKUs", () => {
    const summary = buildNearIntentsSummary();

    expect(summary.can_sell_same_sku_family).toBe(true);
    expect(summary.skus).toHaveLength(NEAR_INTENTS_SKUS.length);
    expect(summary.tradeos_sku_coverage).toHaveLength(26);
    expect(summary.coverage_counts.total).toBe(26);
    expect(summary.skus.map((sku) => sku.service_id)).toContain("tradeos-near-intents-risk-preflight");
    expect(summary.skus.every((sku) => sku.underlying_tradeos_sku.startsWith("tradeos-"))).toBe(true);
  });

  it("covers the full current TradeOS x402 SKU set", () => {
    const coverage = buildTradeOsSkuCoverage();

    expect(TRADEOS_X402_SKU_COVERAGE).toHaveLength(26);
    expect(coverage.counts).toEqual({
      total: 26,
      wrapped_primary: 6,
      direct_intent_context: 8,
      builder_tooling: 6,
      general_tradeos_cross_sell: 6,
    });
    expect(coverage.resources.map((sku) => sku.service_id)).toContain("tradeos-crypto-intelligence-agent");
    expect(coverage.resources.map((sku) => sku.service_id)).toContain("tradeos-venice-claude-opus-4-8-fast");
  });

  it("builds x402 discovery resources with exact payment accepts when configured", () => {
    const discovery = buildNearIntentsX402Discovery(paymentOptions);

    expect(discovery.schema_version).toBe("x402.discovery.v1");
    expect(discovery.provider_profile).toMatchObject({
      provider_id: "agentic-source-lab",
      legal_name: "Agentic Source Lab",
      support_email: "support@tradeos.tech",
      billing_email: "support@tradeos.tech",
      contact_email: "support@tradeos.tech",
      terms_url: "https://tradeos.tech/terms",
      privacy_url: "https://tradeos.tech/privacy",
      logo_url: "https://example.test/near-intents/v1/assets/tradeos-subgraph-image.png",
    });
    expect(discovery.endpoints.logo).toBe("https://example.test/near-intents/v1/assets/tradeos-subgraph-image.png");
    expect(discovery.resources).toHaveLength(NEAR_INTENTS_SKUS.length);
    expect(discovery.tradeos_sku_coverage.resources).toHaveLength(26);
    expect(discovery.payment.configured).toBe(true);

    const preflight = discovery.resources.find(
      (resource) => resource.service_id === "tradeos-near-intents-risk-preflight",
    );

    expect(preflight?.accepts).toEqual([
      expect.objectContaining({
        scheme: "exact",
        network: "eip155:8453",
        asset: "USDC",
        amount: "150000",
        payTo: paymentOptions.payTo,
      }),
    ]);
  });

  it("does not advertise payment accepts before a pay-to wallet is configured", () => {
    const discovery = buildNearIntentsX402Discovery({ baseUrl: "https://example.test" });

    expect(discovery.payment.configured).toBe(false);
    expect(discovery.resources.every((resource) => resource.accepts.length === 0)).toBe(true);
    expect(discovery.resources.every((resource) => resource.access === "paid_x402_unconfigured")).toBe(true);
  });

  it("keeps the safety boundary read-only", () => {
    expect(NEAR_INTENTS_SAFETY_BOUNDARY).toContain("no_execution");
    expect(NEAR_INTENTS_SAFETY_BOUNDARY).toContain("no_custody");
    expect(NEAR_INTENTS_SAFETY_BOUNDARY).toContain("no_wallet_signing");
    expect(NEAR_INTENTS_SAFETY_BOUNDARY).toContain("no_solver_signing");
  });

  it("builds OpenAPI metadata for x402 and adapter routes", () => {
    const openapi = buildNearIntentsOpenApi(paymentOptions);

    expect(openapi.info.contact.email).toBe("support@tradeos.tech");
    expect(openapi.info.termsOfService).toBe("https://tradeos.tech/terms");
    expect(openapi.paths).toHaveProperty("/x402/v1/intelligence/{service_id}");
    expect(openapi.paths).toHaveProperty("/near-intents/v1/preflight");
    expect(openapi.paths).toHaveProperty("/near-intents/v1/assets/tradeos-subgraph-image.png");
    expect(
      openapi.paths["/x402/v1/intelligence/{service_id}"].post.parameters[0].schema.enum,
    ).toContain("tradeos-near-intents-route-context");
  });

  it("builds synthetic samples without live identifiers", () => {
    const samples = buildNearIntentsSamples(paymentOptions);

    expect(samples.synthetic).toBe(true);
    expect(JSON.stringify(samples)).not.toContain("deposit_address");
    expect(JSON.stringify(samples)).not.toContain("transaction_hash");
  });

  it("builds the full artifact bundle", () => {
    const artifacts = buildAllNearIntentsArtifacts(paymentOptions);

    expect(artifacts.catalog.resources).toHaveLength(NEAR_INTENTS_SKUS.length);
    expect(artifacts.discovery.resources).toHaveLength(NEAR_INTENTS_SKUS.length);
    expect(artifacts.agent_skill.tools).toHaveLength(NEAR_INTENTS_SKUS.length);
    expect(artifacts.listing_pack.resources).toHaveLength(NEAR_INTENTS_SKUS.length);
  });
});
