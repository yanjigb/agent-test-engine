export type ScenarioCategory =
  | "input-validation"
  | "boundary"
  | "exception"
  | "state-transition"
  | "concurrency"
  | "timeout"
  | "retry"
  | "authorization"
  | "idempotency";

export interface Scenario {
  id: string;
  title: string;
  category: ScenarioCategory;
  description: string;
  preconditions: string[];
  steps: string[];
  expectedResults: string[];
  priority: "low" | "medium" | "high" | "critical";
  tags: string[];
}