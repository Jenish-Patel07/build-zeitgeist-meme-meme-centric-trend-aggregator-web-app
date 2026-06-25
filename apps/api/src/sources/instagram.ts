// Instagram source stub (disabled by default)
// This module intentionally exports a minimal stub so CI/dev run offline.
// Later we can back this with Playwright or official APIs behind a feature flag.

const instagramSource = {
  name: "instagram",
  enabled: false,
  // Return an empty list by default; real implementation will fetch and normalize trends
  fetchTrends: async () => {
    return [] as any[];
  },
} as any;

export default instagramSource;
