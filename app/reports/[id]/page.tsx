
import { Suspense } from "react";
import { connection } from "next/server";
import PublicReportClient from "./PublicReportClient";

async function ReportContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();

  const { id } = await params;

  return <PublicReportClient id={id} />;
}

export default function PublicReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<main className="p-8">Loading report...</main>}>
      <ReportContent params={params} />
    </Suspense>
  );
}
