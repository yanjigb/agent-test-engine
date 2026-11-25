import type { Scenario } from "./types.js";

export function getBoundaryScenarios(): Scenario[] {
  return [
    {
      id: "BOUNDARY-001",
      title: "Test minimum allowed value",
      category: "boundary",
      description: "Verify behavior at the minimum supported value.",
      preconditions: ["A minimum input constraint exists."],
      steps: ["Submit the minimum allowed value."],
      expectedResults: ["The value is handled correctly."],
      priority: "high",
      tags: ["boundary", "minimum"]
    },
    {
      id: "BOUNDARY-002",
      title: "Test maximum allowed value",
      category: "boundary",
      description: "Verify behavior at the maximum supported value.",
      preconditions: ["A maximum input constraint exists."],
      steps: ["Submit the maximum allowed value."],
      expectedResults: ["The value is handled correctly."],
      priority: "high",
      tags: ["boundary", "maximum"]
    }
  ];
}   