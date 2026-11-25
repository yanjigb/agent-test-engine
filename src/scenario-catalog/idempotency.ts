import type { Scenario } from "./types.js";

export function getIdempotencyScenarios(): Scenario[] {
  return [{
    id: "IDEMPOTENCY-001",
    title: "Verify repeated request behavior",
    category: "idempotency",
    description: "Verify that repeated requests respect the operation's idempotency contract.",
    preconditions: ["The operation defines idempotency behavior."],
    steps: ["Submit the same logical request more than once."],
    expectedResults: ["The result follows the documented idempotency contract."],
    priority: "high",
    tags: ["idempotency", "reliability"]
  }];
}