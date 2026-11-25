import type { Scenario } from "./types.js";

export function getRetryScenarios(): Scenario[] {
  return [{
    id: "RETRY-001",
    title: "Verify retry limit",
    category: "retry",
    description: "Verify that retries respect the configured maximum.",
    preconditions: ["The operation supports retries."],
    steps: ["Simulate repeated transient failures."],
    expectedResults: ["The operation does not exceed its retry limit."],
    priority: "high",
    tags: ["retry", "resilience"]
  }];
}