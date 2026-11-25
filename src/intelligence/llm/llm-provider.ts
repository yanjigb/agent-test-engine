export interface LLMProvider {
  generate(input: {
    systemPrompt: string;
    userPrompt: string;
  }): Promise<string>;
}