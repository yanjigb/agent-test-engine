import type { Scenario } from "./types.js";

export function getTimeoutScenarios(): Scenario[] {
  return [{
    id: "TIMEOUT-001",
    title: "Verify timeout behavior",
    category: "timeout",
    description: "Verify behavior when a dependency does not respond in time.",
    preconditions: ["The operation depends on an external service."],
    steps: ["Simulate a dependency response exceeding the configured timeout."],
    expectedResults: ["The operation follows its timeout contract."],
    priority: "high",
    tags: ["timeout", "resilience"]
  }];
}