export type TestRunResult = unknown;

export interface TestRunner {
  run(options: {
    files: string[];
    timeout?: number;
  }): Promise<TestRunResult>;
}