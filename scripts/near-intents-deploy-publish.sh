#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DISTRIBUTION_KIT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
PHOENIX_ROOT="${PHOENIX_ROOT:-$(cd "${DISTRIBUTION_KIT_ROOT}/.." && pwd)}"
PLATFORM_SERVICES_ROOT="${PLATFORM_SERVICES_ROOT:-${PHOENIX_ROOT}/platform-services}"
SPARK_HOST="${SPARK_HOST:-spark-1}"
SPARK_ROOT="${SPARK_ROOT:-/home/phoenix-admin/phoenix}"
PUBLIC_BASE_URL="${TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL:-https://tradeos.tech}"
ENV_FILE="${NEAR_INTENTS_ENV_FILE:-${DISTRIBUTION_KIT_ROOT}/.env.near-intents.local}"
ARTIFACT_DIR="${NEAR_INTENTS_ARTIFACT_DIR:-${DISTRIBUTION_KIT_ROOT}/dist/near-intents-publish}"
export NEAR_INTENTS_ARTIFACT_DIR="${ARTIFACT_DIR}"

if [[ -f "${ENV_FILE}" ]]; then
  set -a
  # shellcheck disable=SC1090
  source "${ENV_FILE}"
  set +a
fi

export TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL="${TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL:-${PUBLIC_BASE_URL}}"
export NEAR_INTENTS_PARTNER_ID="${NEAR_INTENTS_PARTNER_ID:-agentic-source-lab}"
export TRADEOS_NEAR_INTENTS_PROVIDER_ID="${TRADEOS_NEAR_INTENTS_PROVIDER_ID:-agentic-source-lab}"
export TRADEOS_NEAR_INTENTS_LEGAL_NAME="${TRADEOS_NEAR_INTENTS_LEGAL_NAME:-Agentic Source Lab}"
export TRADEOS_NEAR_INTENTS_BRAND_NAME="${TRADEOS_NEAR_INTENTS_BRAND_NAME:-TradeOS}"
export TRADEOS_NEAR_INTENTS_DISPLAY_NAME="${TRADEOS_NEAR_INTENTS_DISPLAY_NAME:-TradeOS by Agentic Source Lab}"
export TRADEOS_NEAR_INTENTS_WEBSITE_URL="${TRADEOS_NEAR_INTENTS_WEBSITE_URL:-https://tradeos.tech}"
export TRADEOS_NEAR_INTENTS_SUPPORT_EMAIL="${TRADEOS_NEAR_INTENTS_SUPPORT_EMAIL:-support@tradeos.tech}"
export TRADEOS_NEAR_INTENTS_BILLING_EMAIL="${TRADEOS_NEAR_INTENTS_BILLING_EMAIL:-support@tradeos.tech}"
export TRADEOS_NEAR_INTENTS_CONTACT_EMAIL="${TRADEOS_NEAR_INTENTS_CONTACT_EMAIL:-support@tradeos.tech}"
export TRADEOS_NEAR_INTENTS_TERMS_URL="${TRADEOS_NEAR_INTENTS_TERMS_URL:-https://tradeos.tech/terms}"
export TRADEOS_NEAR_INTENTS_PRIVACY_URL="${TRADEOS_NEAR_INTENTS_PRIVACY_URL:-https://tradeos.tech/privacy}"
export TRADEOS_NEAR_INTENTS_LOGO_URL="${TRADEOS_NEAR_INTENTS_LOGO_URL:-${TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL%/}/near-intents/v1/assets/tradeos-subgraph-image.png}"

usage() {
  cat <<'EOF'
Usage: scripts/near-intents-deploy-publish.sh [generate|deploy|publish|all]

Commands:
  generate  Build local NEAR Intents publish artifacts under dist/near-intents-publish.
  deploy    Sync the x402 gateway NEAR Intents runtime to spark-1, rebuild, restart, and smoke test.
  publish   Generate artifacts and POST the submission bundle if NEAR_INTENTS_PUBLISH_API_URL is set.
  all       Run generate, deploy, and publish.

Local secrets:
  .env.near-intents.local is loaded when present and is intentionally gitignored.
EOF
}

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || {
    echo "Missing required command: $1" >&2
    exit 1
  }
}

generate_artifacts() {
  require_cmd npm
  require_cmd node

  mkdir -p "${ARTIFACT_DIR}"
  (cd "${DISTRIBUTION_KIT_ROOT}" && npm --workspace @tradeos/near-intents-distribution run build)

  node "${DISTRIBUTION_KIT_ROOT}/packages/near-intents-distribution/dist/cli.js" all >"${ARTIFACT_DIR}/artifacts.json"
  node "${DISTRIBUTION_KIT_ROOT}/packages/near-intents-distribution/dist/cli.js" catalog >"${ARTIFACT_DIR}/catalog.json"
  node "${DISTRIBUTION_KIT_ROOT}/packages/near-intents-distribution/dist/cli.js" discovery >"${ARTIFACT_DIR}/discovery.json"
  node "${DISTRIBUTION_KIT_ROOT}/packages/near-intents-distribution/dist/cli.js" listing-pack >"${ARTIFACT_DIR}/listing-pack.json"
  node "${DISTRIBUTION_KIT_ROOT}/packages/near-intents-distribution/dist/cli.js" agent-skill >"${ARTIFACT_DIR}/agent-skill.json"
  node "${DISTRIBUTION_KIT_ROOT}/packages/near-intents-distribution/dist/cli.js" openapi >"${ARTIFACT_DIR}/openapi.json"

  node --input-type=module <<'NODE'
import fs from "node:fs";
import path from "node:path";

const artifactDir = process.env.NEAR_INTENTS_ARTIFACT_DIR || path.resolve("dist/near-intents-publish");
const publicBaseUrl = process.env.TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL || "https://tradeos.tech";
const listingPack = JSON.parse(fs.readFileSync(path.join(artifactDir, "listing-pack.json"), "utf8"));
const submission = {
  schema_version: "tradeos.near_intents.submission.v1",
  partner_id: process.env.NEAR_INTENTS_PARTNER_ID || "agentic-source-lab",
  provider_profile: listingPack.provider_profile,
  public_urls: {
    catalog: `${publicBaseUrl.replace(/\/+$/, "")}/near-intents/v1/catalog`,
    discovery: `${publicBaseUrl.replace(/\/+$/, "")}/near-intents/v1/discovery/resources`,
    listing_pack: `${publicBaseUrl.replace(/\/+$/, "")}/near-intents/v1/listing-pack.json`,
    agent_skill: `${publicBaseUrl.replace(/\/+$/, "")}/near-intents/v1/agent-skill.json`,
    openapi: `${publicBaseUrl.replace(/\/+$/, "")}/near-intents/v1/openapi.json`,
    coverage: `${publicBaseUrl.replace(/\/+$/, "")}/near-intents/v1/coverage`,
    logo: listingPack.provider_profile.logo_url,
  },
  sku_policy: {
    current_tradeos_x402_skus_sellable: 26,
    near_wrapper_skus_featured: listingPack.resources.length,
    execution_boundary:
      "TradeOS sells read-only intelligence packets. NEAR Intents, 1Click, partner apps, or solver-owned stacks handle quote, signing, settlement, refunds, and execution.",
  },
  resources: listingPack.resources,
};

fs.writeFileSync(path.join(artifactDir, "submission.json"), `${JSON.stringify(submission, null, 2)}\n`);
NODE

  echo "Generated NEAR Intents artifacts in ${ARTIFACT_DIR}"
}

sync_runtime_to_spark() {
  require_cmd rsync
  require_cmd ssh

  cd "${PLATFORM_SERVICES_ROOT}"
  rsync -azR \
    platform-agent-runtime/services/x402-intelligence-gateway/src/tradeos_x402_intelligence_gateway/main.py \
    platform-agent-runtime/services/x402-intelligence-gateway/src/tradeos_x402_intelligence_gateway/near_intents.py \
    platform-agent-runtime/services/x402-intelligence-gateway/src/tradeos_x402_intelligence_gateway/assets/tradeos-subgraph-image.png \
    platform-agent-runtime/services/x402-intelligence-gateway/tests/test_gateway_api.py \
    "${SPARK_HOST}:${SPARK_ROOT}/platform-services/"
}

deploy_spark() {
  sync_runtime_to_spark

  ssh "${SPARK_HOST}" bash -s <<'REMOTE'
set -euo pipefail
cd /home/phoenix-admin/phoenix/platform-services/platform-agent-runtime
python3 -m compileall services/x402-intelligence-gateway/src/tradeos_x402_intelligence_gateway
docker compose -f compose.yaml -f compose.spark.yaml build x402-intelligence-gateway
docker compose -f compose.yaml -f compose.spark.yaml up -d x402-intelligence-gateway
docker compose -f compose.yaml -f compose.spark.yaml ps x402-intelligence-gateway
for attempt in $(seq 1 60); do
  if curl -fsS http://127.0.0.1:18092/x402/v1/health >/dev/null; then
    break
  fi
  if [[ "${attempt}" == "60" ]]; then
    echo "x402 gateway did not become healthy on localhost:18092" >&2
    exit 1
  fi
  sleep 1
done
curl -fsS http://127.0.0.1:18092/near-intents/v1/catalog >/dev/null
curl -fsS http://127.0.0.1:18092/near-intents/v1/assets/tradeos-subgraph-image.png >/dev/null
sudo -n grep -q 'credentials-file: /etc/cloudflared/' /etc/cloudflared/config.yml
sudo -n grep -F -q 'path: ^/near-intents(/.*)?$' /etc/cloudflared/config.yml
REMOTE

  mkdir -p "${ARTIFACT_DIR}"
  curl -fsS "${TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL%/}/near-intents/v1/catalog" >/dev/null
  curl -fsS "${TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL%/}/near-intents/v1/discovery/resources" >/dev/null
  curl -fsS "${TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL%/}/near-intents/v1/agent-skill.json" >/dev/null
  curl -fsS "${TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL%/}/near-intents/v1/assets/tradeos-subgraph-image.png" >/dev/null

  http_code="$(
    curl -sS -o "${ARTIFACT_DIR}/unpaid-risk-preflight-response.json" -w '%{http_code}' \
      -X POST "${TRADEOS_NEAR_INTENTS_PUBLIC_BASE_URL%/}/x402/v1/intelligence/tradeos-near-intents-risk-preflight" \
      -H 'Content-Type: application/json' \
      --data '{"origin_chain":"base","origin_asset":"USDC","target_chain":"near","target_asset":"NEAR","amount_usd":100,"intent_type":"swap","output":"machine_actionable_json"}'
  )"
  if [[ "${http_code}" != "402" ]]; then
    echo "Expected unpaid risk preflight call to return HTTP 402, got ${http_code}" >&2
    exit 1
  fi

  echo "Deployed and smoke-tested NEAR Intents runtime on ${SPARK_HOST}"
}

publish_submission() {
  if [[ ! -f "${ARTIFACT_DIR}/submission.json" ]]; then
    generate_artifacts
  fi

  if [[ -z "${NEAR_INTENTS_PUBLISH_API_URL:-}" ]]; then
    echo "NEAR_INTENTS_PUBLISH_API_URL is not set; generated ${ARTIFACT_DIR}/submission.json for manual/partner submission."
    return 0
  fi
  if [[ -z "${NEAR_INTENTS_DISTRIBUTION_API_KEY:-}" ]]; then
    echo "NEAR_INTENTS_DISTRIBUTION_API_KEY is required when NEAR_INTENTS_PUBLISH_API_URL is set." >&2
    exit 1
  fi

  curl -fsS \
    -X POST "${NEAR_INTENTS_PUBLISH_API_URL}" \
    -H "Authorization: Bearer ${NEAR_INTENTS_DISTRIBUTION_API_KEY}" \
    -H "Content-Type: application/json" \
    --data-binary @"${ARTIFACT_DIR}/submission.json" \
    >"${ARTIFACT_DIR}/publish-response.json"

  echo "Submitted NEAR Intents bundle; response saved to ${ARTIFACT_DIR}/publish-response.json"
}

command="${1:-all}"
case "${command}" in
  generate)
    generate_artifacts
    ;;
  deploy)
    deploy_spark
    ;;
  publish)
    publish_submission
    ;;
  all)
    generate_artifacts
    deploy_spark
    publish_submission
    ;;
  -h|--help|help)
    usage
    ;;
  *)
    usage >&2
    exit 1
    ;;
esac
