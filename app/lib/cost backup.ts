
export type CostInput = {
  requests: number;
  inputTokensPerRequest: number;
  outputTokensPerRequest: number;
  inputPrice: number;
  outputPrice: number;
};

export type CostResult = {
  totalInputTokens: number;
  totalOutputTokens: number;
  inputCost: number;
  outputCost: number;
  totalCost: number;
};

export function calculateMonthlyCost(
  workload: CostInput
): CostResult {
  const {
    requests,
    inputTokensPerRequest,
    outputTokensPerRequest,
    inputPrice,
    outputPrice,
  } = workload;

  const values = [
    requests,
    inputTokensPerRequest,
    outputTokensPerRequest,
    inputPrice,
    outputPrice,
  ];

  if (
    values.some(
      (value) => !Number.isFinite(value) || value < 0
    )
  ) {
    throw new Error("Invalid cost inputs");
  }

  const totalInputTokens =
    requests * inputTokensPerRequest;

  const totalOutputTokens =
    requests * outputTokensPerRequest;

  const inputCost =
    (totalInputTokens / 1_000_000) * inputPrice;

  const outputCost =
    (totalOutputTokens / 1_000_000) * outputPrice;

  return {
    totalInputTokens,
    totalOutputTokens,
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost,
  };
}
