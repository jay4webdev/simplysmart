"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, Tabs, Select, Input, Badge, Button, Spinner } from "@/components/ui";
import { PageHeader, StatCard, FilterBar, FilterField, DataTable, StatusBadge, PrintHeader } from "@/components/widgets";
import { PageEnter, StaggerGrid, Reveal } from "@/components/anim";
import { api, errorMessage, downloadCsv } from "@/lib/client";
import { DailyCollectionChart, CallsStatusChart, InspectionChart } from "@/components/charts";

const todayStr = () => new Date().toLocaleDateString("en-CA");
const monthStart = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), 1).toLocaleDateString("en-CA");
};

export default function ReportsPage() {
  const [kind, setKind] = useState("daily");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [employees, setEmployees] = useState<any[]>([]);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("admin/employees").then((d) => setEmployees(d.rows.filter((r: any) => r.role === "employee"))).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const q = new URLSearchParams();
    if (from && to) {
      q.set("from", from);
      q.set("to", to);
    }
    if (employeeId) q.set("employee_id", employeeId);
    api(`admin/reports/${kind}?${q}`)
      .then((d) => {
        setData(d);
        if (!from || !to) {
          setFrom(d.from);
          setTo(d.to);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, employeeId, from, to]);

  const rangeLabel = data ? `${data.from} to ${data.to}` : "";

  return (
    <PageEnter>
      <div className="no-print">
        <PageHeader
          title="Detailed Reporting System"
          subtitle="Daily, weekly, monthly and yearly reports generated from actual database records — exportable and print-ready."
        />
      </div>

      <PrintHeader title={`${kind.charAt(0).toUpperCase() + kind.slice(1)} Report`} range={rangeLabel} />

      <div className="no-print">
        <Tabs
          tabs={[
            { id: "daily", label: "Daily Report" },
            { id: "weekly", label: "Weekly Report" },
            { id: "monthly", label: "Monthly Report" },
            { id: "yearly", label: "Yearly Report" },
          ]}
          active={kind}
          onChange={(id) => {
            setKind(id);
            setFrom("");
            setTo("");
          }}
        />
      </div>

      {loading && !data ? (
        <Spinner label="Generating report…" />
      ) : data ? (
        <>
          <div className="no-print">
            <FilterBar
              onExport={() =>
                downloadCsv(
                  `admin/reports/export?entity=${kind === "daily" ? "reports" : "reports"}&from=${data.from}&to=${data.to}${employeeId ? `&employee_id=${employeeId}` : ""}`
                )
              }
              onPrint={() => window.print()}
            >
              <FilterField label="From">
                <Input type="date" value={from || data.from} onChange={(e) => setFrom(e.target.value)} />
              </FilterField>
              <FilterField label="To">
                <Input type="date" value={to || data.to} onChange={(e) => setTo(e.target.value)} />
              </FilterField>
              <FilterField label="Employee">
                <Select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>
                  <option value="">All employees</option>
                  {employees.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.full_name}
                    </option>
                  ))}
                </Select>
              </FilterField>
            </FilterBar>
          </div>

          <div className="print-area">
            <StaggerGrid className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
              <StatCard label="Total Employees" value={data.kpis.total_employees} tone="navy" animate={false} />
              <StatCard label="Total Calls" value={data.kpis.total_calls} tone="sky" animate={false} />
              <StatCard label="Completed Calls" value={data.kpis.completed_calls} tone="green" animate={false} />
              <StatCard label="Cylinders Checked" value={data.kpis.cylinders_checked} tone="navy" animate={false} />
              <StatCard label="Failed Inspections" value={data.kpis.failed_inspections} tone="red" animate={false} />
              <StatCard label="Total Collection" value={data.kpis.total_collection} prefix="₹" tone="green" animate={false} />
            </StaggerGrid>

            <Reveal className="mb-6 grid gap-5 xl:grid-cols-3">
              <DailyCollectionChart from={data.from} to={data.to} employeeId={employeeId ? Number(employeeId) : ""} />
              <CallsStatusChart from={data.from} to={data.to} employeeId={employeeId ? Number(employeeId) : ""} />
              <InspectionChart from={data.from} to={data.to} employeeId={employeeId ? Number(employeeId) : ""} />
            </Reveal>

            <Card className="mb-6">
              <CardHeader
                title={`${kind.charAt(0).toUpperCase() + kind.slice(1)} Employee Performance Analysis`}
                subtitle={`Period ${rangeLabel} · ${data.rate} ₹/call service rate · all metrics from live records`}
              />
              <DataTable
                columns={[
                  {
                    key: "full_name",
                    label: "Employee",
                    render: (r: any) => (
                      <div>
                        <p className="font-semibold text-navy">{r.full_name}</p>
                        <p className="text-xs text-navy-400">{r.employee_code}</p>
                      </div>
                    ),
                  },
                  { key: "present_days", label: "Present" },
                  { key: "leave_days", label: "Leave" },
                  { key: "total_calls", label: "Total Calls" },
                  { key: "completed_calls", label: "Completed" },
                  { key: "pending_calls", label: "Pending" },
                  { key: "completion_rate", label: "Completion %", render: (r: any) => Math.round(r.completion_rate * 100) + "%" },
                  { key: "cylinders_inspected", label: "Inspected" },
                  { key: "inspections_passed", label: "Passed" },
                  {
                    key: "total_collection",
                    label: "Collection",
                    render: (r: any) => "₹" + r.total_collection.toLocaleString("en-IN"),
                  },
                  {
                    key: "pending_collection",
                    label: "Pending ₹",
                    render: (r: any) => "₹" + r.pending_collection.toLocaleString("en-IN"),
                    hideOnMobile: true,
                  },
                  {
                    key: "avg_daily_collection",
                    label: "Avg/Day",
                    render: (r: any) => "₹" + r.avg_daily_collection.toLocaleString("en-IN"),
                    hideOnMobile: true,
                  },
                  {
                    key: "reports_submitted",
                    label: "Closings",
                    render: (r: any) => (
                      <Badge tone={r.reports_pending === 0 ? "success" : "warning"}>
                        {r.reports_submitted}/{r.reports_submitted + r.reports_pending}
                      </Badge>
                    ),
                  },
                  {
                    key: "performance_score",
                    label: "Score",
                    render: (r: any) => (r.performance_score !== null ? <b>{r.performance_score}</b> : "—"),
                  },
                ]}
                rows={data.metrics}
                keyOf={(r) => r.user_id}
              />
            </Card>

            <Card>
              <CardHeader title="Daily Closing Register" subtitle="Submitted day reports in this period" />
              <DataTable
                columns={[
                  { key: "date", label: "Date", render: (r: any) => r.date },
                  { key: "employee_name", label: "Employee", render: (r: any) => <span className="font-medium">{r.employee_name}</span> },
                  { key: "attendance_status", label: "Attendance", render: (r: any) => <StatusBadge value={r.attendance_status || "—"} /> },
                  { key: "total_calls", label: "Calls" },
                  { key: "completed_calls", label: "Done" },
                  { key: "cylinders_checked", label: "Cyl." },
                  { key: "total_collection", label: "Collection", render: (r: any) => "₹" + Number(r.total_collection).toLocaleString("en-IN") },
                  { key: "status", label: "Status", render: (r: any) => <StatusBadge value={r.status} /> },
                ]}
                rows={data.day_rows}
                keyOf={(r) => r.id}
              />
            </Card>
          </div>
        </>
      ) : (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">Could not load the report.</div>
      )}
    </PageEnter>
  );
}
