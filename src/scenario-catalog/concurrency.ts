import type { Scenario } from "./types.js";

export function getConcurrencyScenarios(): Scenario[] {
  return [{
    id: "CONCURRENCY-001",
    title: "Verify concurrent operation consistency",
    category: "concurrency",
    description: "Verify consistent results when operations overlap.",
    preconditions: ["The operation can be invoked concurrently."],
    steps: ["Run multiple independent invocations concurrently."],
    expectedResults: ["No unexpected data inconsistency occurs."],
    priority: "high",
    tags: ["concurrency", "consistency"]
  }];
}