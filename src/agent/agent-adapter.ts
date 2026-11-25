export interface AgentAdapter {
  execute(input: {
    prompt: string;
    context?: unknown;
  }): Promise<AgentExecution>;
}

export interface AgentExecution {
  finalOutput: string;

  trajectory: Array<{
    type: string;
    name?: string;
    input?: unknown;
    output?: unknown;
  }>;

  durationMs: number;
  tokenUsage?: {
    input: number;
    output: number;
  };
}