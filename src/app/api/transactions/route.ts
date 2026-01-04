import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const region = searchParams.get("region");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  // Build where filter dinamis
  const where: any = {};

  if (region) {
    where.region = region;
  }

  if (startDate || endDate) {
    where.date = {};
    if (startDate) where.date.gte = new Date(startDate);
    if (endDate) where.date.lte = new Date(endDate);
  }

  try {
    const transactions = await prisma.transaction.findMany({
      where,
      take: 10,
      orderBy: { date: "asc" },
      select: {
        transactionId: true,
        date: true,
        region: true,
        productCategory: true,
        customerSegment: true,
        unitsSold: true,
        revenue: true,
        cost: true,
        discountApplied: true,
      },
    });

    return NextResponse.json(transactions);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    );
  }
}
