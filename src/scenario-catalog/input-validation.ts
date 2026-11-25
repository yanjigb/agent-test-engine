import type { Scenario } from "./types.js";

export function getInputValidationScenarios(): Scenario[] {
  return [
    {
      id: "INPUT-001",
      title: "Reject empty input",
      category: "input-validation",
      description: "Verify that empty input is rejected.",
      preconditions: ["The target function accepts user input."],
      steps: ["Submit an empty string."],
      expectedResults: ["The input is rejected with a clear validation error."],
      priority: "high",
      tags: ["negative", "validation"]
    },
    {
      id: "INPUT-002",
      title: "Reject malformed input",
      category: "input-validation",
      description: "Verify that malformed input does not cause unexpected behavior.",
      preconditions: ["The target function has an input format."],
      steps: ["Submit an input that violates the expected format."],
      expectedResults: ["The input is rejected safely."],
      priority: "high",
      tags: ["negative", "malformed-input"]
    }
  ];
}