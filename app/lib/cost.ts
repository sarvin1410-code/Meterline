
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

export type OptimisationInput = {
  currentCost: number;
  downgradeSavings: number;
  cacheShare: number;
  batchShare: number;
  cacheSavingsRate: number;
  batchSavingsRate: number;
  routingSavingsRate: number;
  committedCapacityDiscountRate?: number;
};

export type OptimisationResult = {
  currentCost: number;
  downgradeSavings: number;
  cacheSavings: number;
  batchSavings: number;
  routingSavings: number;
  committedCapacitySavings: number;
  optimizedCost: number;
  totalSavings: number;
};

export function calculateOptimizedCost(
  input: OptimisationInput
): OptimisationResult {
  const {
    currentCost,
    downgradeSavings,
    cacheShare,
    batchShare,
    cacheSavingsRate,
    batchSavingsRate,
    routingSavingsRate,
    committedCapacityDiscountRate = 0.2,
  } = input;

  const rates = [
    cacheShare,
    batchShare,
    cacheSavingsRate,
    batchSavingsRate,
    routingSavingsRate,
    committedCapacityDiscountRate,
  ];

  if (
    !Number.isFinite(currentCost) ||
    currentCost < 0 ||
    !Number.isFinite(downgradeSavings) ||
    downgradeSavings < 0 ||
    downgradeSavings > currentCost ||
    rates.some(
      (rate) =>
        !Number.isFinite(rate) || rate < 0 || rate > 1
    )
  ) {
    throw new Error("Invalid optimisation inputs");
  }

  let remainingCost = currentCost - downgradeSavings;

  const cacheSavings =
    remainingCost * cacheShare * cacheSavingsRate;

  remainingCost -= cacheSavings;

  const batchSavings =
    remainingCost * batchShare * batchSavingsRate;

  remainingCost -= batchSavings;

  const routingSavings =
    remainingCost * routingSavingsRate;

  remainingCost -= routingSavings;

  const committedCapacitySavings =
    remainingCost * committedCapacityDiscountRate;

  remainingCost -= committedCapacitySavings;

  const optimizedCost = Math.max(0, remainingCost);

  return {
    currentCost,
    downgradeSavings,
    cacheSavings,
    batchSavings,
    routingSavings,
    committedCapacitySavings,
    optimizedCost,
    totalSavings: currentCost - optimizedCost,
  };
}
