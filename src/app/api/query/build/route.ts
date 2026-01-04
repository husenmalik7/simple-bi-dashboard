import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { dimensions, measures, filters } = body;

    const where: any = {};
    if (filters?.length) {
      filters.forEach((f: any) => {
        if (f.op === "=") {
          where[f.field] = f.value;
        }
      });
    }

    const aggregations: any = {};
    measures.forEach((m: any) => {
      if (!aggregations[`_${m.agg}`]) {
        aggregations[`_${m.agg}`] = {};
      }
      aggregations[`_${m.agg}`][m.field] = true;
    });

    const data = await prisma.transaction.groupBy({
      by: dimensions,
      where,
      ...aggregations,
    });

    return NextResponse.json({ data });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to build query" },
      { status: 500 }
    );
  }
}
