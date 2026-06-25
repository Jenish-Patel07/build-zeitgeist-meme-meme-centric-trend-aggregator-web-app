// TikTok source stub (disabled by default)
// This module intentionally exports a minimal stub so CI/dev run offline.
// Later we can back this with Playwright or official APIs behind a feature flag.

const tiktokSource = {
  name: "tiktok",
  enabled: false,
  fetchTrends: async () => {
    return [] as any[];
  },
} as any;

export default tiktokSource;
