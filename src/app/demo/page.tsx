"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { WarpCarousel } from "@/components/ui/warp-carousel";
import { PeakChart } from "@/components/ui/peak-chart";

const USERS: Record<
  string,
  { data: number[]; labels: string[]; value: number }
> = {
  Weekly: {
    data: [8.1, 8.6, 9.4, 9.1, 10.8, 12.4, 11.9],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    value: 12.4,
  },
  Monthly: {
    data: [
      5.2, 5.6, 5.4, 6.1, 6.9, 6.6, 7.4, 8.2, 7.9, 8.8, 9.6, 9.2, 10.4, 11.8,
      12.8, 12.1,
    ],
    labels: Array.from({ length: 16 }, (_, i) => `Day ${i * 2 + 1}`),
    value: 12.8,
  },
  Yearly: {
    data: [2.1, 2.4, 3.2, 3.0, 4.1, 4.8, 5.6, 6.3, 7.9, 9.4, 11.2, 12.8],
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    value: 12.8,
  },
};

export default function AnimationsDemoPage() {
  const [period, setPeriod] = React.useState("Monthly");
  const [chartWidth, setChartWidth] = React.useState(340);
  const users = USERS[period];

  React.useEffect(() => {
    const update = () => {
      const vw = window.innerWidth;
      setChartWidth(
        vw < 768
          ? Math.max(240, vw - 64)
          : Math.min(400, Math.floor((vw - 160) / 2))
      );
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <main className="min-h-screen w-full bg-[#08101a] text-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white no-underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <section
          className="mb-8 overflow-hidden rounded-3xl border border-white/10 shadow-xl"
          style={{ height: 460, backgroundColor: "#efefef" }}
        >
          <WarpCarousel style={{ width: "100%", height: "100%" }} />
        </section>

        <section
          className="flex flex-col items-center justify-center gap-10 rounded-3xl border border-white/10 p-6 shadow-xl md:flex-row lg:p-10"
          style={{
            backgroundColor: "#08101a",
          }}
        >
          <PeakChart width={chartWidth} />
          <PeakChart
            width={chartWidth}
            accent="#2ec99a"
            data={users.data}
            labels={users.labels}
            value={users.value}
            valueSuffix="k"
            decimals={1}
            title="Active users"
            caption="New peak this period"
            updatedText="Live"
            period={period}
            onPeriodChange={setPeriod}
            formatValue={(v) => `${v.toFixed(1)}k`}
          />
        </section>
      </div>
    </main>
  );
}
