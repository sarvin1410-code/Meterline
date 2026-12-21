
"use client";

import { useEffect, useState } from "react";

type Workload = {
  id?: number;
  task?: string;
  model?: string;
  provider?: string;
  quality?: string;
  requests?: string | number;
  inputTokens?: string | number;
  outputTokens?: string | number;
  cacheShare?: number;
  batchShare?: number;
};

type Report = {
  reportId: string;
  createdAt: string;
  summary?: {
    optimizedCost?: number;
    totalCurrentCost?: number;
    workloadCount?: number;
    recommendedModel?: {
      name?: string;
      provider?: string;
      totalCost?: number;
    };
  };
  workloads?: Workload[];
};

function formatCost(value?: number) {
  return `$${(Number(value) || 0).toFixed(4)}`;
}

export default function PublicReportClient({ id }: { id: string }) {
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReport() {
      try {
        const response = await fetch(`/api/reports/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Report not found");
        }

        setReport(data.report);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load report"
        );
      } finally {
        setLoading(false);
      }
    }

    loadReport();
  }, [id]);

  if (loading) {
    return <main className="min-h-screen p-8 text-center">Loading report...</main>;
  }

  if (error || !report) {
    return (
      <main className="min-h-screen p-8 text-center">
        <h1 className="text-2xl font-bold">Report unavailable</h1>
        <p className="mt-3 text-gray-500">{error || "Report not found."}</p>
      </main>
    );
  }

  const summary = report.summary;
  const workloads = report.workloads || [];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="mb-2 font-semibold text-blue-600">METERLINE</p>
          <h1 className="text-3xl font-bold sm:text-4xl">
            Your AI Cost Report
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Report ID: {report.reportId}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Created: {new Date(report.createdAt).toLocaleString()}
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Current Cost</p>
            <p className="mt-2 text-2xl font-bold">
              {formatCost(summary?.totalCurrentCost)}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Optimized Cost</p>
            <p className="mt-2 text-2xl font-bold text-green-600">
              {formatCost(summary?.optimizedCost)}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Number of Workloads</p>
            <p className="mt-2 text-2xl font-bold">
              {summary?.workloadCount ?? workloads.length}
            </p>
          </div>
        </section>

        <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Recommended Model</h2>
          <p className="mt-3 text-lg font-semibold">
            {summary?.recommendedModel?.name || "Not available"}
          </p>
          <p className="text-sm text-slate-500">
            Provider: {summary?.recommendedModel?.provider || "Not available"}
          </p>
          <p className="mt-2 font-medium">
            Estimated model cost:{" "}
            {formatCost(summary?.recommendedModel?.totalCost)}
          </p>
        </section>

        <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold">Workload Details</h2>

          {workloads.length === 0 ? (
            <p className="text-slate-500">No workload details available.</p>
          ) : (
            <div className="space-y-4">
              {workloads.map((workload, index) => (
                <div
                  key={workload.id ?? index}
                  className="rounded-lg border border-slate-200 p-5"
                >
                  <h3 className="font-semibold">
                    Workload {index + 1}: {workload.task || "Not specified"}
                  </h3>

                  <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                    <p>
                      <span className="text-slate-500">Provider:</span>{" "}
                      {workload.provider || "Not specified"}
                    </p>
                    <p>
                      <span className="text-slate-500">Model:</span>{" "}
                      {workload.model || "Not specified"}
                    </p>
                    <p>
                      <span className="text-slate-500">Quality:</span>{" "}
                      {workload.quality || "Not specified"}
                    </p>
                    <p>
                      <span className="text-slate-500">Requests:</span>{" "}
                      {workload.requests ?? "Not specified"}
                    </p>
                    <p>
                      <span className="text-slate-500">Input Tokens:</span>{" "}
                      {workload.inputTokens ?? "Not specified"}
                    </p>
                    <p>
                      <span className="text-slate-500">Output Tokens:</span>{" "}
                      {workload.outputTokens ?? "Not specified"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-8 text-center text-sm text-slate-500">
          Generated by Meterline AI Cost Optimizer
        </footer>
      </div>
    </main>
  );
}
