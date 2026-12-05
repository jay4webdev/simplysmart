"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, Button, Field, Input, Select, Dialog, Badge, useToast, Tabs, Textarea } from "@/components/ui";
import { PageHeader, DataTable, StatusBadge, StatCard, FilterBar, FilterField } from "@/components/widgets";
import { PageEnter, StaggerGrid } from "@/components/anim";
import { api, errorMessage } from "@/lib/client";

const monthNow = () => new Date().toISOString().slice(0, 7);

export default function SalaryPage() {
  const toast = useToast();
  const [tab, setTab] = useState("payroll");
  const [month, setMonth] = useState(monthNow);
  const [payroll, setPayroll] = useState<any[]>([]);
  const [advances, setAdvances] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [genOpen, setGenOpen] = useState(false);
  const [advOpen, setAdvOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [advForm, setAdvForm] = useState({ user_id: "", amount: "", advance_date: new Date().toLocaleDateString("en-CA"), reason: "" });

  const load = () => {
    setLoading(true);
    Promise.all([
      api(`admin/salary/payroll?month=${month}`),
      api("admin/salary/advances"),
      api("admin/employees"),
    ])
      .then(([p, a, e]) => {
        setPayroll(p.rows || []);
        setAdvances(a.rows || []);
        setEmployees(e.rows.filter((r: any) => r.role === "employee"));
      })
      .catch((err) => toast(errorMessage(err), "error"))
      .finally(() => setLoading(false));
  };

  useEffect(load, [month]);

  const generate = async () => {
    setSaving(true);
    try {
      const r = await api("admin/salary/payroll", { method: "POST", body: { month } });
      toast(`Payroll generated for ${r.results.length} employee(s).`);
      setGenOpen(false);
      load();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  const finalize = async (row: any) => {
    try {
      await api(`admin/salary/payroll/${row.id}/finalize`, { method: "POST" });
      toast("Payroll finalized (audit logged).");
      load();
    } catch (e) {
      toast(errorMessage(e), "error");
    }
  };

  const saveAdvance = async () => {
    const amount = Number(advForm.amount);
    if (!Number.isFinite(amount) || amount <= 0) return setError("Enter a valid advance amount.");
    if (!advForm.user_id) return setError("Select an employee.");
    setSaving(true);
    setError("");
    try {
      await api("admin/salary/advance", {
        method: "POST",
        body: {
          user_id: Number(advForm.user_id),
          amount,
          advance_date: advForm.advance_date,
          reason: advForm.reason.trim(),
        },
      });
      toast("Salary advance recorded (audit logged).");
      setAdvOpen(false);
      setAdvForm({ user_id: "", amount: "", advance_date: new Date().toLocaleDateString("en-CA"), reason: "" });
      load();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  const totals = payroll.reduce(
    (acc, r) => ({
      base: acc.base + r.base_salary,
      earned: acc.earned + r.earned_salary,
      advances: acc.advances + r.advances_deduction,
      net: acc.net + r.net_payable,
    }),
    { base: 0, earned: 0, advances: 0, net: 0 }
  );

  return (
    <PageEnter>
      <PageHeader
        title="Salary & Advance Management"
        subtitle="Monthly payroll generation from actual attendance, with a full advance ledger. Net = Base × (Present ÷ Payable) + Allowances − Advances − Deductions."
        actions={
          <>
            <Button variant="outline" onClick={() => setAdvOpen(true)}>+ Record Advance</Button>
            <Button onClick={() => setGenOpen(true)}>Generate Payroll</Button>
          </>
        }
      />

      <Tabs
        tabs={[
          { id: "payroll", label: "Monthly Payroll", count: payroll.length },
          { id: "advances", label: "Advance Ledger", count: advances.length },
        ]}
        active={tab}
        onChange={setTab}
      />

      {tab === "payroll" ? (
        <>
          <FilterBar>
            <FilterField label="Salary Month">
              <Input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
            </FilterField>
          </FilterBar>

          <StaggerGrid className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCard label="Total Base" value={totals.base} prefix="₹" tone="navy" animate={false} />
            <StatCard label="Total Earned" value={totals.earned} prefix="₹" tone="sky" animate={false} />
            <StatCard label="Advances Deducted" value={totals.advances} prefix="₹" tone="amber" animate={false} />
            <StatCard label="Net Payable" value={totals.net} prefix="₹" tone="green" animate={false} />
          </StaggerGrid>

          <Card>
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
                { key: "month", label: "Month" },
                { key: "base_salary", label: "Base", render: (r: any) => "₹" + r.base_salary.toLocaleString("en-IN") },
                { key: "present_days", label: "Present / Payable", render: (r: any) => `${r.present_days}/${r.payable_days}` },
                { key: "earned_salary", label: "Earned", render: (r: any) => "₹" + r.earned_salary.toLocaleString("en-IN") },
                { key: "advances_deduction", label: "Advance Ded.", render: (r: any) => "₹" + r.advances_deduction.toLocaleString("en-IN") },
                { key: "net_payable", label: "Net Payable", render: (r: any) => <b className="text-emerald-700">₹{r.net_payable.toLocaleString("en-IN")}</b> },
                {
                  key: "status",
                  label: "Status",
                  render: (r: any) =>
                    r.status === "finalized" ? (
                      <Badge tone="sky">Finalized</Badge>
                    ) : (
                      <button onClick={() => finalize(r)} className="btn-outline !px-2.5 !py-1 !text-xs">
                        Finalize
                      </button>
                    ),
                },
              ]}
              rows={payroll}
              keyOf={(r) => r.id}
              loading={loading}
            />
          </Card>
        </>
      ) : (
        <Card>
          <DataTable
            columns={[
              { key: "advance_date", label: "Date", render: (r: any) => r.advance_date },
              { key: "full_name", label: "Employee", render: (r: any) => <span className="font-medium">{r.full_name}</span> },
              { key: "amount", label: "Amount", render: (r: any) => "₹" + Number(r.amount).toLocaleString("en-IN") },
              { key: "deducted_amount", label: "Deducted", render: (r: any) => "₹" + Number(r.deducted_amount).toLocaleString("en-IN") },
              {
                key: "outstanding",
                label: "Outstanding",
                render: (r: any) => <b className="text-amber-600">₹{(r.amount - r.deducted_amount).toLocaleString("en-IN")}</b>,
              },
              { key: "reason", label: "Reason", render: (r: any) => r.reason || "—" },
              { key: "status", label: "Status", render: (r: any) => <StatusBadge value={r.status} /> },
            ]}
            rows={advances}
            keyOf={(r) => r.id}
            loading={loading}
          />
        </Card>
      )}

      {/* Generate payroll confirm */}
      <Dialog open={genOpen} onClose={() => setGenOpen(false)} title={`Generate Payroll — ${month}`}>
        <p className="text-sm leading-relaxed text-navy-500">
          Payroll will be computed for all active employees from their <b>actual attendance records</b> in {month}:
        </p>
        <div className="mt-3 rounded-xl bg-greybg p-4 font-mono text-xs leading-relaxed text-navy">
          earned = base_salary × (present_days ÷ payable_days)
          <br />
          net = earned + allowances − advances_deduction − other_deductions
        </div>
        <p className="mt-3 text-xs text-navy-400">
          Outstanding advances are deducted (up to 50% of base). Regenerating is idempotent and overwrites draft rows only.
        </p>
        {error && <div className="mt-3 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700 ring-1 ring-red-200">{error}</div>}
        <div className="mt-5 flex gap-3">
          <Button onClick={generate} loading={saving}>Generate</Button>
          <Button variant="outline" onClick={() => setGenOpen(false)}>Cancel</Button>
        </div>
      </Dialog>

      {/* Record advance */}
      <Dialog open={advOpen} onClose={() => setAdvOpen(false)} title="Record Salary Advance">
        {error && <div className="mb-3 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700 ring-1 ring-red-200">{error}</div>}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Employee" required>
            <Select value={advForm.user_id} onChange={(e) => setAdvForm((f) => ({ ...f, user_id: e.target.value }))}>
              <option value="">Select employee</option>
              {employees.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.full_name} ({e.employee_code})
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Amount (₹)" required>
            <Input inputMode="numeric" value={advForm.amount} onChange={(e) => setAdvForm((f) => ({ ...f, amount: e.target.value.replace(/\D/g, "") }))} />
          </Field>
          <Field label="Advance Date" required>
            <Input type="date" value={advForm.advance_date} onChange={(e) => setAdvForm((f) => ({ ...f, advance_date: e.target.value }))} />
          </Field>
          <Field label="Reason">
            <Input value={advForm.reason} onChange={(e) => setAdvForm((f) => ({ ...f, reason: e.target.value }))} placeholder="e.g. Personal advance" />
          </Field>
        </div>
        <div className="mt-5 flex gap-3">
          <Button onClick={saveAdvance} loading={saving}>Record Advance</Button>
          <Button variant="outline" onClick={() => setAdvOpen(false)}>Cancel</Button>
        </div>
      </Dialog>
    </PageEnter>
  );
}
