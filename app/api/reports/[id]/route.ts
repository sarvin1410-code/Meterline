
import { NextResponse } from "next/server";
import { sql } from "../../../lib/db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const result = await sql`
      SELECT report_id, report_data, created_at
      FROM public.reports
      WHERE report_id = ${id}::uuid
      LIMIT 1
    `;

    if (result.length === 0) {
      return NextResponse.json(
        { error: "Report not found" },
        { status: 404 }
      );
    }

    const report = result[0];
    const data = report.report_data as Record<string, unknown>;

    // Exclude private contact details from the public response.
    const {
      email,
      company,
      companyName,
      ...publicData
    } = data;

    return NextResponse.json({
      success: true,
      report: {
        reportId: report.report_id,
        createdAt: report.created_at,
        ...publicData,
      },
    });
  } catch (error) {
    console.error("Report retrieval error:", error);

    return NextResponse.json(
      { error: "Could not retrieve report" },
      { status: 500 }
    );
  }
}
