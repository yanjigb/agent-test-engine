import type { Scenario } from "./types.js";

export function getExceptionScenarios(): Scenario[] {
  return [{
    id: "EXCEPTION-001",
    title: "Verify unexpected exception handling",
    category: "exception",
    description: "Verify that unexpected errors are handled safely.",
    preconditions: ["The target operation can throw an error."],
    steps: ["Trigger an unexpected error condition."],
    expectedResults: ["The error is handled or propagated according to the contract."],
    priority: "high",
    tags: ["exception", "negative"]
  }];
}