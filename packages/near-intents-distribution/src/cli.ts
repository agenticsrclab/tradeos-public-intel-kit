#!/usr/bin/env node
import {
  buildAllNearIntentsArtifacts,
  buildNearIntentsAgentSkill,
  buildNearIntentsCatalog,
  buildNearIntentsListingPack,
  buildNearIntentsOpenApi,
  buildNearIntentsSamples,
  buildNearIntentsSummary,
  buildNearIntentsX402Discovery,
  buildTradeOsSkuCoverage,
  type NearIntentsDistributionOptions,
} from "./index.js";

const artifact = process.argv[2] ?? "summary";

const options: NearIntentsDistributionOptions = {
  baseUrl: process.env.TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL,
  payTo: process.env.TRADEOS_X402_PAY_TO_ADDRESS,
  network: process.env.TRADEOS_X402_NETWORK,
  asset: process.env.TRADEOS_X402_ASSET,
  assetAddress: process.env.TRADEOS_X402_ASSET_ADDRESS,
  facilitatorUrl: process.env.TRADEOS_X402_FACILITATOR_URL,
  providerProfile: {
    providerId: process.env.NEAR_INTENTS_PARTNER_ID ?? process.env.TRADEOS_NEAR_INTENTS_PROVIDER_ID,
    legalName: process.env.TRADEOS_NEAR_INTENTS_LEGAL_NAME,
    brandName: process.env.TRADEOS_NEAR_INTENTS_BRAND_NAME,
    displayName: process.env.TRADEOS_NEAR_INTENTS_DISPLAY_NAME,
    websiteUrl: process.env.TRADEOS_NEAR_INTENTS_WEBSITE_URL,
    supportEmail: process.env.TRADEOS_NEAR_INTENTS_SUPPORT_EMAIL,
    billingEmail: process.env.TRADEOS_NEAR_INTENTS_BILLING_EMAIL,
    contactEmail: process.env.TRADEOS_NEAR_INTENTS_CONTACT_EMAIL,
    termsUrl: process.env.TRADEOS_NEAR_INTENTS_TERMS_URL,
    privacyUrl: process.env.TRADEOS_NEAR_INTENTS_PRIVACY_URL,
    logoUrl: process.env.TRADEOS_NEAR_INTENTS_LOGO_URL,
  },
};

const output = selectArtifact(artifact, options);
console.log(JSON.stringify(output, null, 2));

function selectArtifact(name: string, opts: NearIntentsDistributionOptions) {
  switch (name) {
    case "catalog":
      return buildNearIntentsCatalog(opts);
    case "discovery":
    case "x402":
      return buildNearIntentsX402Discovery(opts);
    case "openapi":
      return buildNearIntentsOpenApi(opts);
    case "agent-skill":
      return buildNearIntentsAgentSkill(opts);
    case "listing-pack":
      return buildNearIntentsListingPack(opts);
    case "samples":
      return buildNearIntentsSamples(opts);
    case "summary":
      return buildNearIntentsSummary();
    case "coverage":
      return buildTradeOsSkuCoverage();
    case "all":
      return buildAllNearIntentsArtifacts(opts);
    default:
      throw new Error(
        `Unknown artifact "${name}". Use catalog, discovery, openapi, agent-skill, listing-pack, samples, summary, or all.`,
      );
  }
}
