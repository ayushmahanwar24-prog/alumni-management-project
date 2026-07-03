import { BriefcaseBusiness, CalendarDays, Database, TrendingUp, Users } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../lib/api.js";
import { getErrorMessage } from "../lib/getErrorMessage.js";

const buildStats = (analytics) => [
  { label: "Alumni records", value: analytics?.totals?.alumni ?? 0, icon: Users },
  { label: "Upcoming events", value: analytics?.totals?.events ?? 0, icon: CalendarDays },
  { label: "Open opportunities", value: analytics?.totals?.jobs ?? 0, icon: BriefcaseBusiness },
  { label: "Cloud reports", value: 3, icon: TrendingUp }
];

const AnalyticsList = ({ items, label }) => (
  <div className="rounded-md border border-line bg-white p-5 shadow-sm">
    <h3 className="text-base font-semibold text-ink">{label}</h3>
    <div className="mt-4 space-y-3">
      {items?.length ? (
        items.map((item) => (
          <div className="flex items-center justify-between gap-3 rounded-md border border-line bg-surface px-3 py-3" key={item._id}>
            <span className="min-w-0 truncate text-sm font-medium text-ink">{item._id}</span>
            <span className="rounded-md bg-white px-2 py-1 text-xs font-semibold text-brand-700">{item.count}</span>
          </div>
        ))
      ) : (
        <p className="rounded-md border border-dashed border-line bg-surface px-3 py-6 text-center text-sm text-muted">
          No analytics data yet
        </p>
      )}
    </div>
  </div>
);

export const DashboardPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const { data } = await api.get("/analytics/dashboard");
        setAnalytics(data);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  const stats = buildStats(analytics);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="rounded-md border border-line bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-700">Cloud-based alumni portal</p>
            <h2 className="mt-2 text-2xl font-semibold text-ink">Connect alumni, university staff, and employers.</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Centralized DBaaS storage supports profile management, recruitment, communication, and reports by batch, company, and location.
            </p>
          </div>
          <div className="rounded-md border border-line bg-surface p-4">
            <Database className="mb-3 h-5 w-5 text-brand-700" />
            <p className="text-sm font-semibold text-ink">MongoDB Atlas</p>
            <p className="mt-1 text-xs text-muted">Cloud database connected</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div className="rounded-md border border-line bg-white p-5 shadow-sm" key={stat.label}>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-brand-50 text-brand-700">
              <stat.icon className="h-5 w-5" />
            </div>
            <p className="text-2xl font-semibold text-ink">{isLoading ? "-" : stat.value}</p>
            <p className="mt-1 text-sm text-muted">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <AnalyticsList items={analytics?.byBatch} label="Alumni by batch" />
        <AnalyticsList items={analytics?.byCompany} label="Alumni by company" />
        <AnalyticsList items={analytics?.byLocation} label="Alumni by location" />
      </section>
    </div>
  );
};
