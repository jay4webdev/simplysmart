"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardHeader, Tabs, Select, Input, Badge, Spinner, cn } from "@/components/ui";
import { PageHeader, StatCard, FilterBar, FilterField, StatusBadge, DataTable } from "@/components/widgets";
import { PageEnter, StaggerGrid, Reveal, Counter } from "@/components/anim";
import { api, errorMessage } from "@/lib/client";
import {
  DailyCollectionChart,
  WeeklyCollectionChart,
  MonthlyCollectionChart,
  YearlyCollectionChart,
  EmployeeCollectionChart,
  CallsStatusChart,
  EmployeeCallsChart,
  InspectionChart,
  AttendanceTrendChart,
  ProductivityChart,
} from "@/components/charts";

const monthStart = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), 1).toLocaleDateString("en-CA");
};
const todayStr = () => new Date().toLocaleDateString("en-CA");

export default function AdminDashboard() {
  const [from, setFrom] = useState(monthStart);
  const [to, setTo] = useState(todayStr);
  const [employeeId, setEmployeeId] = useState<number | "">("");
  const [employees, setEmployees] = useState<any[]>([]);
  const [data, setData] = useState<any>(null);
  const [period, setPeriod] = useState("monthly");
  const [rankings, setRankings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("admin/employees").then((d) => setEmployees(d.rows.filter((r: any) => r.role === "employee"))).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const q = new URLSearchParams({ from, to });
    if (employeeId) q.set("employee_id", String(employeeId));
    Promise.all([api(`admin/dashboard?${q}`), api(`admin/rankings?period=${period}`)])
      .then(([d, r]) => {
        setData(d);
        setRankings(r.rows || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [from, to, employeeId, period]);

  if (!data) return <Spinner label="Loading management dashboard…" />;

  const k = data.kpis;
  const alerts = data.alerts;
  const chartProps = { from, to, employeeId };

  return (
    <PageEnter>
      <PageHeader
        title="Management Dashboard"
        subtitle="Complete operational overview — attendance, service activity, inspections, collections and employee performance."
        actions={
          <Link href="/admin/reports" className="btn-outline">
            Generate Reports
          </Link>
        }
      />

      <FilterBar>
        <FilterField label="From">
          <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
        </FilterField>
        <FilterField label="To">
          <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
        </FilterField>
        <FilterField label="Employee">
          <Select value={employeeId} onChange={(e) => setEmployeeId(e.target.value ? Number(e.target.value) : "")}>
            <option value="">All employees</option>
            {employees.map((e) => (
              <option key={e.id} value={e.id}>
                {e.full_name} ({e.employee_code})
              </option>
            ))}
          </Select>
        </FilterField>
      </FilterBar>

      {/* KPI cards */}
      <StaggerGrid className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-7">
        <StatCard label="Total Employees" value={k.total_employees} tone="navy" icon={<Ic d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />} />
        <StatCard label="Present Today" value={k.present_today} tone="green" icon={<Ic d="M20 6 9 17l-5-5" />} />
        <StatCard label="On Leave Today" value={k.on_leave_today} tone="red" icon={<Ic d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />} />
        <StatCard label="Pending Attendance" value={k.pending_attendance} tone="amber" icon={<Ic d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />} />
        <StatCard label="Total Customer Calls" value={k.total_calls} tone="sky" icon={<Ic d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />} />
        <StatCard label="Completed Calls" value={k.completed_calls} tone="green" icon={<Ic d="M9 12l2 2 4-4" />} />
        <StatCard label="Pending Calls" value={k.pending_calls} tone="amber" icon={<Ic d="M12 8v4l3 3" />} />
        <StatCard label="Cylinders Checked" value={k.cylinders_checked} tone="sky" icon={<Ic d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />} />
        <StatCard label="Failed Inspections" value={k.failed_inspections} tone="red" icon={<Ic d="M18 6 6 18M6 6l12 12" />} />
        <StatCard label="Total Daily Collection" value={k.total_collection} prefix="₹" tone="navy" icon={<Ic d="M6 4h12M6 8h12M15 4c0 3.3-2.7 6-6 6l8 10" />} />
        <StatCard label="Pending Collections" value={k.pending_collections} prefix="₹" tone="amber" icon={<Ic d="M12 8v4l3 3" />} />
        <StatCard label="Reports Submitted" value={k.reports_submitted} tone="green" icon={<Ic d="M9 17v-6m4 6V7m4 10v-4" />} />
        <StatCard label="Reports Pending" value={k.reports_pending} tone="red" icon={<Ic d="M12 9v4m0 4h.01" />} />
      </StaggerGrid>

      {/* Alerts */}
      {(alerts.missing_attendance.length > 0 || alerts.unsubmitted_reports.length > 0 || alerts.pending_calls.length > 0) && (
        <Reveal className="mb-6">
          <Card>
            <CardHeader title="Action Alerts" subtitle="Missing attendance, unsubmitted day reports and pending customer calls" />
            <div className="grid gap-4 p-5 md:grid-cols-3">
              <AlertBox
                title="Missing Attendance Today"
                count={alerts.missing_attendance.length}
                tone="red"
                items={alerts.missing_attendance.map((a: any) => `${a.full_name} (${a.employee_code || "—"})`)}
              />
              <AlertBox
                title="Day Reports Not Submitted"
                count={alerts.unsubmitted_reports.length}
                tone="amber"
                items={alerts.unsubmitted_reports.map((a: any) => `${a.full_name} (${a.employee_code || "—"})`)}
              />
              <AlertBox
                title="Pending Customer Calls"
                count={alerts.pending_calls.length}
                tone="sky"
                items={alerts.pending_calls.slice(0, 6).map((a: any) => `${a.call_code} · ${a.bill_number}`)}
              />
            </div>
          </Card>
        </Reveal>
      )}

      {/* Charts */}
      <Reveal className="mb-6">
        <h2 className="mb-3 text-lg font-bold text-navy">Collection Analytics</h2>
        <div className="grid gap-5 xl:grid-cols-2">
          <DailyCollectionChart {...chartProps} />
          <WeeklyCollectionChart {...chartProps} />
          <MonthlyCollectionChart {...chartProps} />
          <YearlyCollectionChart {...chartProps} />
          <EmployeeCollectionChart {...chartProps} />
          <ProductivityChart {...chartProps} />
        </div>
      </Reveal>

      <Reveal className="mb-6">
        <h2 className="mb-3 text-lg font-bold text-navy">Service & Attendance Analytics</h2>
        <div className="grid gap-5 xl:grid-cols-2">
          <CallsStatusChart {...chartProps} />
          <EmployeeCallsChart {...chartProps} />
          <InspectionChart {...chartProps} />
          <AttendanceTrendChart {...chartProps} />
        </div>
      </Reveal>

      {/* Rankings */}
      <Reveal>
        <Card>
          <CardHeader
            title="Employee Performance Ranking"
            subtitle={`Computed from actual records · ${
              data.score_config?.enabled
                ? "score = 40% completion + 25% collection + 20% attendance + 15% inspection (configurable in Settings)"
                : "raw metrics (score disabled)"
            }`}
            right={
              <Tabs
                tabs={[
                  { id: "daily", label: "Daily" },
                  { id: "weekly", label: "Weekly" },
                  { id: "monthly", label: "Monthly" },
                  { id: "yearly", label: "Yearly" },
                ]}
                active={period}
                onChange={setPeriod}
              />
            }
          />
          <DataTable
            columns={[
              {
                key: "rank",
                label: "#",
                render: (r) => {
                  const i = rankings.indexOf(r) + 1;
                  return (
                    <span
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold",
                        i === 1 ? "bg-amber-400 text-white" : i === 2 ? "bg-silver2 text-navy" : i === 3 ? "bg-orange-300 text-white" : "bg-navy-50 text-navy-500"
                      )}
                    >
                      {i}
                    </span>
                  );
                },
              },
              {
                key: "full_name",
                label: "Employee",
                render: (r) => (
                  <div>
                    <p className="font-semibold text-navy">{r.full_name}</p>
                    <p className="text-xs text-navy-400">{r.employee_code}</p>
                  </div>
                ),
              },
              { key: "present_days", label: "Attend." },
              { key: "total_calls", label: "Calls" },
              { key: "completed_calls", label: "Done" },
              {
                key: "completion_rate",
                label: "Completion",
                render: (r) => (
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 rounded-full bg-navy-50">
                      <div className="h-1.5 rounded-full bg-sky2" style={{ width: `${Math.round(r.completion_rate * 100)}%` }} />
                    </div>
                    <span className="text-xs font-semibold">{Math.round(r.completion_rate * 100)}%</span>
                  </div>
                ),
              },
              { key: "cylinders_inspected", label: "Cylinders" },
              { key: "inspections_passed", label: "Passed" },
              {
                key: "total_collection",
                label: "Collection",
                render: (r) => <span className="font-semibold">₹{r.total_collection.toLocaleString("en-IN")}</span>,
              },
              {
                key: "avg_daily_collection",
                label: "Avg/Day",
                render: (r) => "₹" + r.avg_daily_collection.toLocaleString("en-IN"),
                hideOnMobile: true,
              },
              {
                key: "reports_submitted",
                label: "Closings",
                render: (r) => (
                  <Badge tone={r.reports_pending === 0 ? "success" : "warning"}>
                    {r.reports_submitted}/{r.reports_submitted + r.reports_pending}
                  </Badge>
                ),
              },
              {
                key: "performance_score",
                label: "Score",
                render: (r) =>
                  r.performance_score !== null ? (
                    <span className="rounded-lg bg-navy px-2 py-1 text-xs font-bold text-white">{r.performance_score}</span>
                  ) : (
                    <span className="text-xs text-navy-400">n/a</span>
                  ),
              },
            ]}
            rows={rankings}
            keyOf={(r) => r.user_id}
          />
        </Card>
      </Reveal>
    </PageEnter>
  );
}

function Ic({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function AlertBox({ title, count, tone, items }: { title: string; count: number; tone: "red" | "amber" | "sky"; items: string[] }) {
  const tones = {
    red: "border-red-200 bg-red-50 text-red-700",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
    sky: "border-sky-200 bg-sky-50 text-sky-700",
  };
  return (
    <div className={cn("rounded-xl border p-4", tones[tone])}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-wide">{title}</p>
        <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs font-bold">{count}</span>
      </div>
      <ul className="mt-2.5 space-y-1 text-xs">
        {items.length === 0 && <li className="opacity-70">None — all clear ✓</li>}
        {items.map((it) => (
          <li key={it} className="truncate">
            • {it}
          </li>
        ))}
        {items.length > 6 && <li className="opacity-70">…and more</li>}
      </ul>
    </div>
  );
}
