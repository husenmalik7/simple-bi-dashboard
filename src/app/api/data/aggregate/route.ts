import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const result = await prisma.transaction.aggregate({
    _sum: {
      revenue: true,
    },
  });

  return NextResponse.json({
    totalRevenue: result._sum.revenue ?? 0,
  });
}
