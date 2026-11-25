import type { Scenario } from "./types.js";

export function getAuthorizationScenarios(): Scenario[] {
  return [{
    id: "AUTH-001",
    title: "Reject unauthorized operation",
    category: "authorization",
    description: "Verify that unauthorized users cannot access protected operations.",
    preconditions: ["The operation requires authorization."],
    steps: ["Invoke the operation without the required permission."],
    expectedResults: ["Access is denied and protected data is not exposed."],
    priority: "critical",
    tags: ["authorization", "security"]
  }];
}