"use client";

import { useEffect, useState } from "react";

import ChartLineDefault from "@/components/chartLine";
import ChartBarDefault from "@/components/chartBar";
import TableDefault from "@/components/tableDefault";
import ChartBarStacked from "@/components/chartBarStacked";

type DashboardData = {
  revenueTrend: { date: string; revenue: number }[];
  revenueBy: {
    region: { label: string; revenue: number }[];
    productCategory: { label: string; revenue: number }[];
  };
  kpis: {
    totalRevenue: number;
    totalProfit: number;
    avgOrderValue: number;
    totalTransactions: number;
  };
  topTransactions: {
    transaction_id: string;
    date: string;
    region: string;
    revenue: number;
  }[];
  revenueMulti: Record<string, any>[];
};

export default function Home() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboards")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!data) return <p>No data</p>;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-4">
        <div className="rounded md:col-span-2">
          <ChartLineDefault
            title="Revenue"
            description="Trend"
            datakey="revenue"
            chartData={data.revenueTrend as any}
          />
        </div>
        <div className="rounded md:col-span-2">
          <ChartBarDefault
            title="Revenue"
            datakey="revenue"
            chartData={data.revenueBy.region as any}
          />
        </div>
        <div className="rounded md:col-span-2">
          <ChartBarStacked
            title="Revenue"
            description="Region - Customer segment"
            datakeyA="region"
            datakeyB="customerSegment"
            chartData={data.revenueMulti as any}
          />
        </div>

        <div className="md:col-span-2"></div>
        <div className="rounded bg-gray-100 p-4">
          <div>Total Revenue</div>
          <div>{data.kpis.totalRevenue}</div>
        </div>
        <div className="rounded bg-gray-100 p-4">
          <div>Total Profit</div>
          <div>{data.kpis.totalProfit}</div>
        </div>
        <div className="rounded bg-gray-100 p-4">
          <div>Average Order Value</div>
          <div>{data.kpis.avgOrderValue}</div>
        </div>
        <div className="rounded bg-gray-100 p-4">
          <div>Total Transaction</div>
          <div>{data.kpis.totalTransactions}</div>
        </div>

        <div className="rounded md:col-span-4">
          <TableDefault topTransactions={data.topTransactions as any} />
        </div>
      </div>
    </>
  );
}
