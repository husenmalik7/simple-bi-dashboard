"use client";

import { useState, useEffect } from "react";

type Transaction = {
  transaction_id: string;
  date: string;
  region: string;
  product_category: string;
  customer_segment: string;
  units_sold: number;
  revenue: number;
  cost: number;
  discount_applied: number;
};

async function fetchTransactions(
  region?: string,
  startDate?: string,
  endDate?: string
): Promise<Transaction[]> {
  const params = new URLSearchParams();
  if (region) params.append("region", region);
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);

  const res = await fetch(`/api/transactions?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch transactions");
  return res.json();
}

export default function QueryPage() {
  const [region, setRegion] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [data, setData] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  async function loadData() {
    setLoading(true);
    setError("");
    try {
      const transactions = await fetchTransactions(region, startDate, endDate);
      setData(transactions);
    } catch (err) {
      setError((err as Error).message || "Unknown error");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <label>
          Region:{" "}
          <input
            type="text"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            placeholder="e.g. Europe"
          />
        </label>

        <label style={{ marginLeft: 12 }}>
          Start Date:{" "}
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </label>

        <label style={{ marginLeft: 12 }}>
          End Date:{" "}
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </label>

        <button
          style={{ marginLeft: 12 }}
          onClick={loadData}
          disabled={loading}
        >
          Filter
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <table
        border={1}
        cellPadding={5}
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Region</th>
            <th>Product Category</th>
            <th>Customer Segment</th>
            <th>Units Sold</th>
            <th>Revenue</th>
            <th>Cost</th>
            <th>Discount</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 && !loading && (
            <tr>
              <td colSpan={9} style={{ textAlign: "center" }}>
                No data
              </td>
            </tr>
          )}

          {data.map((t) => (
            <tr key={t.transaction_id}>
              <td>{t.transaction_id}</td>
              <td>{new Date(t.date).toLocaleDateString()}</td>
              <td>{t.region}</td>
              <td>{t.product_category}</td>
              <td>{t.customer_segment}</td>
              <td>{t.units_sold}</td>
              <td>{t.revenue.toFixed(2)}</td>
              <td>{t.cost.toFixed(2)}</td>
              <td>{t.discount_applied}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
