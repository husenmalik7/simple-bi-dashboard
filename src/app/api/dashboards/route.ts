import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const [
    revenueTrend,
    revenueByRegion,
    revenueByProduct,
    kpisAgg,
    totalTransactions,
    topTransactions,
    revenueStackedRaw,
  ] = await Promise.all([
    // Line chart
    prisma.transaction.groupBy({
      by: ["date"],
      _sum: { revenue: true },
      orderBy: { date: "asc" },
      take: 5,
    }),

    // Bar chart - region
    prisma.transaction.groupBy({
      by: ["region"],
      _sum: { revenue: true },
    }),

    // Bar chart - product category
    prisma.transaction.groupBy({
      by: ["productCategory"],
      _sum: { revenue: true },
    }),

    // KPI aggregate
    prisma.transaction.aggregate({
      _sum: { revenue: true, cost: true },
      _avg: { revenue: true },
    }),

    prisma.transaction.count(),

    // Top 10 table
    prisma.transaction.findMany({
      orderBy: { revenue: "desc" },
      take: 10,
      select: {
        transactionId: true,
        date: true,
        region: true,
        revenue: true,
      },
    }),

    // Multi-dimension
    prisma.$queryRaw<{ month: Date; total: number }[]>`
      SELECT
        DATE_TRUNC('month', date) AS month,
        SUM(revenue) AS total
      FROM "Transaction"
      GROUP BY month
      ORDER BY month DESC
      LIMIT 4
    `,
  ]);

  const formattedTopTransactions = topTransactions.map((t) => ({
    transactionId: t.transactionId,
    date: t.date.toLocaleString("en-US", {
      month: "long",
      year: "numeric",
    }),
    region: t.region,
    revenue: t.revenue,
  }));

  // transform revenue trend
  const revenueTrendData = revenueTrend
    .map((d) => ({
      month: d.date.toLocaleString("en-US", { month: "long" }),
      revenue: d._sum.revenue ?? 0,
    }))
    .reverse();

  // transform bar charts
  const mapSimple = (rows: any[], key: string) =>
    rows.map((r) => ({
      label: r[key],
      revenue: r._sum.revenue ?? 0,
    }));

  // transform multi-dimension
  const revenueMulti = revenueStackedRaw.reverse().map((r) => ({
    month: r.month.toLocaleString("en-US", { month: "long" }),
    region: Math.round(r.total * 0.6),
    customerSegment: Math.round(r.total * 0.4),
  }));

  return NextResponse.json({
    revenueTrend: revenueTrendData,
    revenueBy: {
      region: mapSimple(revenueByRegion, "region"),
      productCategory: mapSimple(revenueByProduct, "product_category"),
    },
    kpis: {
      totalRevenue: kpisAgg._sum.revenue ?? 0,
      totalProfit: (kpisAgg._sum.revenue ?? 0) - (kpisAgg._sum.cost ?? 0),
      avgOrderValue: kpisAgg._avg.revenue ?? 0,
      totalTransactions,
    },
    topTransactions: formattedTopTransactions,
    revenueMulti,
  });
}
