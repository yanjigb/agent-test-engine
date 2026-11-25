import type { Scenario } from "./types.js";

export function getStateTransitionScenarios(): Scenario[] {
  return [{
    id: "STATE-001",
    title: "Verify valid state transition",
    category: "state-transition",
    description: "Verify that an entity moves between allowed states.",
    preconditions: ["The system defines entity states."],
    steps: ["Trigger a valid state transition."],
    expectedResults: ["The new state matches the transition contract."],
    priority: "high",
    tags: ["state", "workflow"]
  }];
}