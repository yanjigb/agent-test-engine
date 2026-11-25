export interface RiskInput {
  complexity: number;
  impact: number;
  dependency: number;
  changeFrequency: number;
  securityCriticality: number;
}

export function calculateRisk(input: RiskInput) {
  return (
    input.complexity * 0.30 +
    input.impact * 0.25 +
    input.dependency * 0.20 +
    input.changeFrequency * 0.15 +
    input.securityCriticality * 0.10
  );
}