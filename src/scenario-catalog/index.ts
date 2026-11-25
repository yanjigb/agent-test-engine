import { getInputValidationScenarios } from "./input-validation.js";
import { getBoundaryScenarios } from "./boundary.js";
import { getExceptionScenarios } from "./exception.js";
import { getStateTransitionScenarios } from "./state-transition.js";
import { getConcurrencyScenarios } from "./concurrency.js";
import { getTimeoutScenarios } from "./timeout.js";
import { getRetryScenarios } from "./retry.js";
import { getAuthorizationScenarios } from "./authorization.js";
import { getIdempotencyScenarios } from "./idempotency.js";

export function getAllScenarios() {
  return [
    ...getInputValidationScenarios(),
    ...getBoundaryScenarios(),
    ...getExceptionScenarios(),
    ...getStateTransitionScenarios(),
    ...getConcurrencyScenarios(),
    ...getTimeoutScenarios(),
    ...getRetryScenarios(),
    ...getAuthorizationScenarios(),
    ...getIdempotencyScenarios()
  ];
}