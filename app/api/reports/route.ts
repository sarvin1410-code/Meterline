
import { NextResponse } from "next/server";
import { sql } from "../../lib/db";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { error: "Invalid report data" },
        { status: 400 }
      );
    }

    const reportData = body as Record<string, unknown>;

    if (
      !Array.isArray(reportData.workloads) ||
      reportData.workloads.length === 0 ||
      reportData.workloads.length > 20
    ) {
      return NextResponse.json(
        { error: "Please provide between 1 and 20 workloads" },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO public.reports (report_data)
      VALUES (${JSON.stringify(reportData)}::jsonb)
      RETURNING report_id, created_at
    `;

    return NextResponse.json(
      {
        success: true,
        reportId: result[0].report_id,
        createdAt: result[0].created_at,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Report save error:", error);

    return NextResponse.json(
      { error: "Could not save report" },
      { status: 500 }
    );
  }
}
