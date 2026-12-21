
"use client";

import { useEffect, useState } from "react";

type Report = {
  reportId: string;
  createdAt: string;
  [key: string]: unknown;
};

export default function PublicReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReport() {
      try {
        const { id } = await params;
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
  }, [params]);

  if (loading) return <main className="p-8">Loading report...</main>;
  if (error) return <main className="p-8">Error: {error}</main>;
  if (!report) return <main className="p-8">Report not found.</main>;

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="mb-4 text-3xl font-bold">Meterline Cost Report</h1>
      <p className="mb-6 text-sm text-gray-500">
        Report ID: {report.reportId}
      </p>
      <pre className="overflow-auto rounded-lg bg-gray-100 p-5 text-sm text-gray-900">
        {JSON.stringify(report, null, 2)}
      </pre>
    </main>
  );
}
