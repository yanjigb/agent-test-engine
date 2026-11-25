export function getTestingStrategy(score: number) {
  if (score >= 80) {
    return [
      "functional",
      "negative",
      "boundary",
      "integration",
      "resilience",
      "security",
      "mutation",
      "regression"
    ];
  }

  if (score >= 60) {
    return [
      "functional",
      "negative",
      "boundary",
      "integration",
      "regression"
    ];
  }

  return [
    "functional",
    "boundary"
  ];
}