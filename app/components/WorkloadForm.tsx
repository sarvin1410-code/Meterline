
"use client";

import { useEffect, useState } from "react";
import { models, type AIModel } from "../data/models";
import {
  calculateMonthlyCost,
  calculateOptimizedCost,
} from "../lib/cost";

type Workload = {
  id: number;
  provider: string;
  model: string;
  requests: string;
  inputTokens: string;
  outputTokens: string;
  task: string;
  quality: string;
  cacheShare: number;
  batchShare: number;
};

const createWorkload = (id: number): Workload => ({
  id,
  provider: "Google",
  model: "",
  requests: "",
  inputTokens: "",
  outputTokens: "",
  task: "chat",
  quality: "good-enough",
  cacheShare: 0,
  batchShare: 0,
});

function getAllowedTiers(quality: string): AIModel["tier"][] {
  if (quality === "frontier") {
    return ["flagship"];
  }

  if (quality === "good-enough") {
    return ["flagship", "mid-tier"];
  }

  return ["flagship", "mid-tier", "smallest"];
}

function getWorkloadCost(workload: Workload) {
  const selectedModel = models.find(
    (item) =>
      item.provider === workload.provider &&
      item.name === workload.model
  );

  if (!selectedModel) return null;

  if (
    workload.requests === "" ||
    workload.inputTokens === "" ||
    workload.outputTokens === ""
  ) {
    return null;
  }

  const requests = Number(workload.requests);
  const inputTokens = Number(workload.inputTokens);
  const outputTokens = Number(workload.outputTokens);

  if (
    ![requests, inputTokens, outputTokens].every(
      (value) => Number.isFinite(value) && value >= 0
    )
  ) {
    return null;
  }

  return calculateMonthlyCost({
    requests,
    inputTokensPerRequest: inputTokens,
    outputTokensPerRequest: outputTokens,
    inputPrice: selectedModel.inputPrice,
    outputPrice: selectedModel.outputPrice,
  });
}

function getModelComparisons(workload: Workload) {
  if (
    workload.requests === "" ||
    workload.inputTokens === "" ||
    workload.outputTokens === ""
  ) {
    return [];
  }

  const requests = Number(workload.requests);
  const inputTokens = Number(workload.inputTokens);
  const outputTokens = Number(workload.outputTokens);

  if (
    ![requests, inputTokens, outputTokens].every(
      (value) => Number.isFinite(value) && value >= 0
    )
  ) {
    return [];
  }

  const allowedTiers = getAllowedTiers(workload.quality);

  return models
    .filter((model) => allowedTiers.includes(model.tier))
    .map((model) => ({
      model,
      result: calculateMonthlyCost({
        requests,
        inputTokensPerRequest: inputTokens,
        outputTokensPerRequest: outputTokens,
        inputPrice: model.inputPrice,
        outputPrice: model.outputPrice,
      }),
    }))
    .sort((a, b) => a.result.totalCost - b.result.totalCost);
}

function getDashboardSummary(workloads: Workload[]) {
  const validWorkloads = workloads.filter((workload) => {
    if (
      workload.requests === "" ||
      workload.inputTokens === "" ||
      workload.outputTokens === ""
    ) {
      return false;
    }

    const values = [
      Number(workload.requests),
      Number(workload.inputTokens),
      Number(workload.outputTokens),
    ];

    return values.every(
      (value) => Number.isFinite(value) && value >= 0
    );
  });

  const totalCurrentCost = validWorkloads.reduce(
    (total, workload) => {
      const result = getWorkloadCost(workload);
      return total + (result?.totalCost ?? 0);
    },
    0
  );

  const eligibleModels = models.filter((model) =>
    validWorkloads.every((workload) =>
      getAllowedTiers(workload.quality).includes(model.tier)
    )
  );

  const modelTotals = eligibleModels.map((model) => ({
    model,
    totalCost: validWorkloads.reduce((total, workload) => {
      const result = calculateMonthlyCost({
        requests: Number(workload.requests),
        inputTokensPerRequest: Number(workload.inputTokens),
        outputTokensPerRequest: Number(workload.outputTokens),
        inputPrice: model.inputPrice,
        outputPrice: model.outputPrice,
      });

      return total + result.totalCost;
    }, 0),
  }));

  const recommendedModel =
    validWorkloads.length > 0 && modelTotals.length > 0
      ? modelTotals.sort((a, b) => a.totalCost - b.totalCost)[0]
      : null;

  return {
    totalCurrentCost,
    workloadCount: workloads.length,
    recommendedModel,
  };
}

export default function WorkloadForm() {
  const [workloads, setWorkloads] = useState<Workload[]>([
    createWorkload(1),
  ]);

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedData = localStorage.getItem("meterline-workloads");

      if (savedData) {
        const parsedData: unknown = JSON.parse(savedData);

        if (Array.isArray(parsedData) && parsedData.length > 0) {
          setWorkloads(parsedData as Workload[]);
        }
      }
    } catch {
      console.error("Could not load saved workloads.");
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(
      "meterline-workloads",
      JSON.stringify(workloads)
    );
  }, [workloads, isLoaded]);

  function updateWorkload(
    id: number,
    field: keyof Workload,
    value: string | number
  ) {
    setWorkloads((current) =>
      current.map((workload) =>
        workload.id === id
          ? { ...workload, [field]: value }
          : workload
      )
    );
  }

  function addWorkload() {
    const newId =
      Math.max(0, ...workloads.map((item) => item.id)) + 1;

    setWorkloads((current) => [
      ...current,
      createWorkload(newId),
    ]);
  }

  function removeWorkload(id: number) {
    setWorkloads((current) =>
      current.filter((workload) => workload.id !== id)
    );
  }

  async function handleSubmit() {
    try {
      const summary = getDashboardSummary(workloads);

      const response = await fetch("/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          workloads,
          summary: {
            totalCurrentCost: summary.totalCurrentCost,
            optimizedCost: optimizedSummary,
            workloadCount: summary.workloadCount,
            recommendedModel: summary.recommendedModel
              ? {
                  name: summary.recommendedModel.model.name,
                  provider: summary.recommendedModel.model.provider,
                  totalCost: summary.recommendedModel.totalCost,
                }
              : null,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not save report");
      }
const reportUrl = `${window.location.origin}/reports/${data.reportId}`;

await navigator.clipboard.writeText(reportUrl);

alert(
  `Report saved successfully!\n\nShareable link copied!\n${reportUrl}`
);
      
    } catch (error) {
      console.error("Report save error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving."
      );
    }
  }

  const dashboardSummary = getDashboardSummary(workloads);
  const optimizedSummary = workloads.reduce((total, workload) => {
  const currentCost = getWorkloadCost(workload);

  if (!currentCost) return total;

  const optimized = calculateOptimizedCost({
    currentCost: currentCost.totalCost,
    downgradeSavings: 0,
    cacheShare: 0,
    batchShare: 0,
    cacheSavingsRate: 0,
    batchSavingsRate: 0,
    routingSavingsRate: 0,
    committedCapacityDiscountRate: 0.2,
  });

  return total + optimized.optimizedCost;
}, 0);

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <div className="mb-8">
        <p className="text-sm font-semibold tracking-widest text-blue-400">
          WORKLOAD ANALYSIS
        </p>

        <h2 className="mt-3 text-3xl font-bold">
          Analyze your AI workload
        </h2>

        <p className="mt-3 text-slate-400">
          Add one or more workloads to understand your AI spending.
        </p>
      </div>

      {/* Dashboard Summary */}
      <div className="mb-8 grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-5">
          <p className="text-sm text-slate-400">
            Total Monthly Cost
          </p>
          <h3 className="mt-3 text-2xl font-bold text-blue-400">
            ${dashboardSummary.totalCurrentCost.toFixed(4)}
          </h3>
        </div>
<div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5">
  <p className="text-sm text-slate-400">
    Estimated Optimized Cost
  </p>
  <h3 className="mt-3 text-2xl font-bold text-emerald-400">
    ${optimizedSummary.toFixed(4)}
  </h3>
  <p className="mt-2 text-xs text-slate-400">
    Includes assumed 20% Meterline discount.
  </p>
</div>
        <div className="rounded-xl border border-violet-500/30 bg-violet-500/10 p-5">
          <p className="text-sm text-slate-400">
            Workloads Added
          </p>
          <h3 className="mt-3 text-2xl font-bold text-violet-400">
            {dashboardSummary.workloadCount}
          </h3>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <p className="text-sm text-slate-400">
            Lowest-Cost Model
          </p>
          <h3 className="mt-3 text-lg font-bold text-emerald-400">
            {dashboardSummary.recommendedModel
              ? dashboardSummary.recommendedModel.model.name
              : "Enter workload details"}
          </h3>
        </div>
      </div>

      {workloads.map((workload, index) => (
        <div
          key={workload.id}
          className="mb-6 rounded-2xl border border-slate-700 bg-[#10192B] p-6 md:p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-bold">
              Workload {index + 1}
            </h3>

            {workloads.length > 1 && (
              <button
                type="button"
                onClick={() => removeWorkload(workload.id)}
                className="text-sm text-red-400 hover:text-red-300"
              >
                Remove
              </button>
            )}
          </div>

          {/* Provider */}
          <div className="mb-5">
            <label className="mb-2 block text-sm">
              Provider
            </label>

            <select
              value={workload.provider}
              onChange={(e) => {
                updateWorkload(workload.id, "provider", e.target.value);
                updateWorkload(workload.id, "model", "");
              }}
              className="w-full rounded-lg border border-slate-700 bg-[#080D1B] p-3 text-white"
            >
              <option>Google</option>
              <option>Mistral</option>
              <option>DeepSeek</option>
              <option>OpenAI</option>
              <option>Anthropic</option>
              <option>Groq</option>
            </select>
          </div>

          {/* Model dropdown */}
          <div className="mb-5">
            <label className="mb-2 block text-sm">
              Current model
            </label>

            <select
              value={workload.model}
              onChange={(e) =>
                updateWorkload(workload.id, "model", e.target.value)
              }
              className="w-full rounded-lg border border-slate-700 bg-[#080D1B] p-3 text-white"
            >
              <option value="">Select a model</option>

              {models
                .filter(
                  (model) => model.provider === workload.provider
                )
                .map((model) => (
                  <option
                    key={model.modelId}
                    value={model.name}
                  >
                    {model.name}
                  </option>
                ))}
            </select>
          </div>

          {/* Usage inputs */}
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["requests", "Requests / month"],
              ["inputTokens", "Input tokens / request"],
              ["outputTokens", "Output tokens / request"],
            ].map(([field, label]) => (
              <div key={field}>
                <label className="mb-2 block text-sm">
                  {label}
                </label>

                <input
                  type="number"
                  min="0"
                  value={workload[field as keyof Workload] as string}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      field as keyof Workload,
                      e.target.value
                    )
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#080D1B] p-3 text-white"
                />
              </div>
            ))}
          </div>

          {/* Task type */}
          <div className="mt-5">
            <label className="mb-2 block text-sm">
              Task type
            </label>

            <select
              value={workload.task}
              onChange={(e) =>
                updateWorkload(workload.id, "task", e.target.value)
              }
              className="w-full rounded-lg border border-slate-700 bg-[#080D1B] p-3 text-white"
            >
              <option value="chat">Chat</option>
              <option value="classification">
                Classification / Extraction
              </option>
              <option value="summarisation">Summarisation</option>
              <option value="code">Code generation</option>
              <option value="rag">RAG / Q&A</option>
              <option value="agentic">Agentic / Multi-step</option>
            </select>
          </div>

          {/* Quality */}
          <div className="mt-5">
            <label className="mb-2 block text-sm">
              Quality requirement
            </label>

            <select
              value={workload.quality}
              onChange={(e) =>
                updateWorkload(workload.id, "quality", e.target.value)
              }
              className="w-full rounded-lg border border-slate-700 bg-[#080D1B] p-3 text-white"
            >
              <option value="frontier">Must stay frontier</option>
              <option value="good-enough">Good enough is fine</option>
              <option value="cheapest">Cheapest that works</option>
            </select>
          </div>

          {/* Caching slider */}
          <div className="mt-7">
            <label className="flex justify-between text-sm">
              Repeated input prefix
              <span className="text-blue-400">
                {workload.cacheShare}%
              </span>
            </label>

            <input
              type="range"
              min="0"
              max="100"
              value={workload.cacheShare}
              onChange={(e) =>
                updateWorkload(
                  workload.id,
                  "cacheShare",
                  Number(e.target.value)
                )
              }
              className="mt-3 w-full accent-blue-500"
            />
          </div>

          {/* Batch slider */}
          <div className="mt-7">
            <label className="flex justify-between text-sm">
              Requests that can wait 24 hours
              <span className="text-blue-400">
                {workload.batchShare}%
              </span>
            </label>

            <input
              type="range"
              min="0"
              max="100"
              value={workload.batchShare}
              onChange={(e) =>
                updateWorkload(
                  workload.id,
                  "batchShare",
                  Number(e.target.value)
                )
              }
              className="mt-3 w-full accent-violet-500"
            />
          </div>

          {/* Monthly cost */}
          <div className="mt-8 rounded-xl border border-blue-500/30 bg-blue-500/5 p-6">
            <p className="text-sm text-slate-400">
              Estimated Monthly AI Cost
            </p>

            {(() => {
              const result = getWorkloadCost(workload);

              return result ? (
                <h3 className="mt-3 text-3xl font-bold text-blue-400">
                  ${result.totalCost.toFixed(4)}
                </h3>
              ) : (
                <p className="mt-3 text-sm text-slate-400">
                  Select a supported model and enter usage details.
                </p>
              );
            })()}

            <p className="mt-3 text-xs text-slate-500">
              USD · Standard input and output token pricing.
              Caching and batch discounts are not included.
            </p>
          </div>

          {/* Potential savings */}
          {(() => {
            const comparisons = getModelComparisons(workload);
            const currentCost = getWorkloadCost(workload);
            const cheapestModel = comparisons[0];

            if (!currentCost || !cheapestModel) return null;

            const savings = Math.max(
              0,
              currentCost.totalCost - cheapestModel.result.totalCost
            );

            const savingsPercentage =
              currentCost.totalCost > 0
                ? (savings / currentCost.totalCost) * 100
                : 0;

            return (
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5">
                <p className="text-sm text-slate-300">
                  Potential Monthly Savings
                </p>

                <h3 className="mt-2 text-3xl font-bold text-emerald-400">
                  ${savings.toFixed(4)}
                </h3>

                <p className="mt-2 text-sm text-emerald-400">
                  {savingsPercentage.toFixed(2)}% potential savings
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  Compared with the lowest-cost eligible model for this quality requirement.
                </p>
              </div>
            );
          })()}

          {/* AI Model Cost Comparison */}
          {(() => {
            const comparisons = getModelComparisons(workload);

            if (comparisons.length === 0) return null;

            return (
              <div className="mt-8 rounded-xl border border-slate-700 bg-[#080D1B] p-6">
                <h3 className="text-xl font-bold">
                  AI Model Cost Comparison
                </h3>

                <div className="mt-5 space-y-3">
                  {comparisons.map((item, comparisonIndex) => (
                    <div
                      key={item.model.modelId}
                      className="flex items-center justify-between gap-4 rounded-lg bg-slate-800/60 p-4"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold">
                            {item.model.name}
                          </p>

                          {comparisonIndex === 0 && (
                            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                              Recommended
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-xs text-slate-400">
                            {item.model.provider}
                          </p>

                          <span className="rounded-full bg-blue-500/15 px-2 py-1 text-xs text-blue-300">
                            {item.model.tier === "mid-tier"
                              ? "Mid-tier"
                              : item.model.tier === "smallest"
                                ? "Smallest"
                                : "Flagship"}
                          </span>
                        </div>
                      </div>

                      <p className="font-bold text-blue-400">
                        ${item.result.totalCost.toFixed(4)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      ))}

      {/* Add workload */}
      <button
        type="button"
        onClick={addWorkload}
        className="mb-5 w-full rounded-xl border border-dashed border-blue-500/50 p-4 font-semibold text-blue-400 hover:bg-blue-500/10"
      >
        + Add Another Workload
      </button>

      {/* Save workloads */}
      <button
        type="button"
        onClick={handleSubmit}
        className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 p-4 font-semibold hover:opacity-90"
      >
        Save All Workloads →
      </button>
    </section>
  );
}
