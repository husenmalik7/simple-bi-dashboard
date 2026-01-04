"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export const description = "A stacked bar chart with a legend";

type ChartDataItem = {
  month: string;
  [key: string]: number | string;
};

type ChartBarStackedProps = {
  title: string;
  description?: string;
  datakeyA: string;
  datakeyB: string;
  chartData: ChartDataItem[];
};

export default function ChartBarStacked({
  title,
  description,
  datakeyA,
  datakeyB,
  chartData,
}: ChartBarStackedProps) {
  const chartConfig = {
    [datakeyA]: {
      label: datakeyA,
      color: "var(--chart-1)",
    },
    [datakeyB]: {
      label: datakeyB,
      color: "var(--chart-2)",
    },
  } satisfies ChartConfig;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey={datakeyA}
              stackId="a"
              fill={`var(--color-${String(datakeyA)})`}
              radius={[0, 0, 4, 4]}
            />
            <Bar
              dataKey={datakeyB}
              stackId="a"
              fill={`var(--color-${String(datakeyB)})`}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
