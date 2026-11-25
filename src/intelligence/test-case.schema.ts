import { z } from "zod";

export const TestCaseSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum([
    "functional",
    "negative",
    "boundary",
    "integration",
    "resilience",
    "security",
    "performance",
    "regression",
    "agent-behavior",
    "tool-calling"
  ]),
  priority: z.enum([
    "critical",
    "high",
    "medium",
    "low"
  ]),
  riskScore: z.number().min(0).max(100),

  requirementIds: z.array(z.string()),

  preconditions: z.array(z.string()),
  steps: z.array(z.string()),

  expected: z.string(),
  assertions: z.array(z.string()),

  status: z.enum([
    "discovered",
    "generated",
    "validated",
    "executed",
    "approved"
  ])
});

export type TestCase = z.infer<
  typeof TestCaseSchema
>;