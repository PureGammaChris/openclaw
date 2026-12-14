import type { ProviderPlugin } from "openclaw/plugin-sdk/provider-model-shared";
import manifest from "./openclaw.plugin.json" with { type: "json" };

function listingBase(value: string): string {
  const base = value.replace(/\/+$/, "");
  const official = manifest.modelCatalog.providers.deepseek.baseUrl;
  return base === `${official}/v1` ? official : base;
}

export const getUnlistedDeepSeekModelIds: NonNullable<
  NonNullable<ProviderPlugin["catalog"]>["getUnlistedConfiguredModelIds"]
> = (listing, configured) => {
  const endpoint = listingBase(listing.baseUrl);
  const listed = new Set(listing.modelIds);
  if (
    endpoint === manifest.modelCatalog.providers.deepseek.baseUrl &&
    listed.has("deepseek-flash")
  ) {
    listed.add("deepseek-v4-flash");
    listed.add("deepseek-v4-flash-vision-exp");
  }
  return configured
    .filter(
      (ref) =>
        ref.provider === "deepseek" &&
        (!ref.baseUrl || listingBase(ref.baseUrl) === endpoint) &&
        !listed.has(ref.modelId.trim()),
    )
    .map((ref) => ref.modelId);
};
