"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, Button, Field, Input, Select, Dialog, Badge, useToast, Tabs, Spinner, Textarea } from "@/components/ui";
import { PageHeader, StatusBadge, DataTable, Section, FilterBar, FilterField } from "@/components/widgets";
import { PageEnter } from "@/components/anim";
import { api, errorMessage } from "@/lib/client";

export default function EmployeesPage() {
  const toast = useToast();
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    mobile: "",
    password: "",
    employee_code: "",
    designation: "",
    joining_date: new Date().toLocaleDateString("en-CA"),
    base_salary: "",
    monthly_target_calls: "",
    daily_collection_target: "",
    role: "employee",
  });
  const [profile, setProfile] = useState<any>(null);
  const [profileTab, setProfileTab] = useState("overview");
  const [profileLoading, setProfileLoading] = useState(false);

  const load = () => {
    setLoading(true);
    api("admin/employees")
      .then((d) => setRows(d.rows || []))
      .catch((e) => toast(errorMessage(e), "error"))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openNew = () => {
    setEditId(null);
    setForm({
      full_name: "",
      mobile: "",
      password: "",
      employee_code: "",
      designation: "",
      joining_date: new Date().toLocaleDateString("en-CA"),
      base_salary: "",
      monthly_target_calls: "",
      daily_collection_target: "",
      role: "employee",
    });
    setError("");
    setOpen(true);
  };

  const openEdit = (r: any) => {
    setEditId(r.id);
    setForm({
      full_name: r.full_name,
      mobile: r.mobile,
      password: "",
      employee_code: r.employee_code || "",
      designation: r.designation || "",
      joining_date: r.joining_date || "",
      base_salary: String(r.base_salary ?? ""),
      monthly_target_calls: String(r.monthly_target_calls ?? ""),
      daily_collection_target: String(r.daily_collection_target ?? ""),
      role: r.role,
    });
    setError("");
    setOpen(true);
  };

  const save = async () => {
    if (form.full_name.trim().length < 2) return setError("Full name is required.");
    if (!/^\d{10}$/.test(form.mobile)) return setError("Mobile must be exactly 10 digits.");
    if (!editId && form.password.length < 6) return setError("Password must be at least 6 characters.");
    setSaving(true);
    setError("");
    try {
      const body: any = {
        full_name: form.full_name.trim(),
        mobile: form.mobile,
        designation: form.designation.trim(),
        joining_date: form.joining_date || undefined,
        base_salary: Number(form.base_salary || 0),
        monthly_target_calls: Number(form.monthly_target_calls || 0),
        daily_collection_target: Number(form.daily_collection_target || 0),
        employee_code: form.employee_code.trim() || undefined,
        role: form.role,
      };
      if (editId) {
        if (form.password) body.reset_password = form.password;
        await api(`admin/employees/${editId}`, { method: "PUT", body });
        toast("Employee updated.");
      } else {
        body.password = form.password;
        await api("admin/employees", { method: "POST", body });
        toast("Employee added.");
      }
      setOpen(false);
      load();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (r: any) => {
    try {
      await api(`admin/employees/${r.id}`, { method: "PUT", body: { is_active: r.is_active ? 0 : 1 } });
      toast(r.is_active ? `${r.full_name} deactivated.` : `${r.full_name} activated.`, "info");
      load();
    } catch (e) {
      toast(errorMessage(e), "error");
    }
  };

  const resetPassword = async (r: any) => {
    const pw = prompt(`Set a new password for ${r.full_name} (min 6 chars):`);
    if (!pw) return;
    if (pw.length < 6) return toast("Password must be at least 6 characters.", "error");
    try {
      await api(`admin/employees/${r.id}`, { method: "PUT", body: { reset_password: pw } });
      toast("Password reset. All sessions of the user were revoked.");
    } catch (e) {
      toast(errorMessage(e), "error");
    }
  };

  const openProfile = async (r: any) => {
    setProfileLoading(true);
    setProfileTab("overview");
    try {
      const d = await api(`admin/employees/${r.id}/profile`);
      setProfile(d);
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setProfileLoading(false);
    }
  };

  return (
    <PageEnter>
      <PageHeader
        title="Employee Management"
        subtitle="Add, edit and manage employees — roles, targets, salary, attendance and full activity history."
        actions={<Button onClick={openNew}>+ Add Employee</Button>}
      />

      <Card>
        <DataTable
          columns={[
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
            { key: "mobile", label: "Mobile" },
            {
              key: "role",
              label: "Role",
              render: (r) => (r.role === "super_admin" ? <Badge tone="sky">Super Admin</Badge> : <Badge tone="neutral">Employee</Badge>),
            },
            { key: "base_salary", label: "Base Salary", render: (r) => (r.base_salary ? "₹" + Number(r.base_salary).toLocaleString("en-IN") : "—"), hideOnMobile: true },
            {
              key: "is_active",
              label: "Status",
              render: (r) => (r.is_active ? <Badge tone="success">Active</Badge> : <Badge tone="danger">Inactive</Badge>),
            },
            {
              key: "actions",
              label: "Actions",
              render: (r) => (
                <div className="flex flex-wrap gap-1.5">
                  <button onClick={() => openProfile(r)} className="btn-sky !px-2.5 !py-1 !text-xs">Profile</button>
                  <button onClick={() => openEdit(r)} className="btn-outline !px-2.5 !py-1 !text-xs">Edit</button>
                  <button onClick={() => resetPassword(r)} className="btn-ghost !px-2.5 !py-1 !text-xs">Reset PW</button>
                  <button
                    onClick={() => toggleActive(r)}
                    className={r.is_active ? "btn-ghost !px-2.5 !py-1 !text-xs text-red-500" : "btn-ghost !px-2.5 !py-1 !text-xs text-emerald-600"}
                  >
                    {r.is_active ? "Deactivate" : "Activate"}
                  </button>
                </div>
              ),
            },
          ]}
          rows={rows}
          keyOf={(r) => r.id}
          loading={loading}
        />
      </Card>

      {/* Add/Edit dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} title={editId ? "Edit Employee" : "Add Employee"} wide>
        {error && <div className="mb-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700 ring-1 ring-red-200">{error}</div>}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name" required>
            <Input value={form.full_name} onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))} placeholder="Employee full name" />
          </Field>
          <Field label="Mobile Number" required>
            <Input inputMode="numeric" maxLength={10} value={form.mobile} onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value.replace(/\D/g, "") }))} placeholder="10-digit mobile" />
          </Field>
          <Field label={editId ? "Reset Password (optional)" : "Password"} required={!editId} hint="Minimum 6 characters">
            <Input type="text" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} placeholder="Set login password" />
          </Field>
          <Field label="Employee ID" hint="Auto-generated when left empty">
            <Input value={form.employee_code} onChange={(e) => setForm((f) => ({ ...f, employee_code: e.target.value }))} placeholder="e.g. SS-EMP-007" />
          </Field>
          <Field label="Designation">
            <Input value={form.designation} onChange={(e) => setForm((f) => ({ ...f, designation: e.target.value }))} placeholder="e.g. Field Technician" />
          </Field>
          <Field label="Joining Date">
            <Input type="date" value={form.joining_date} onChange={(e) => setForm((f) => ({ ...f, joining_date: e.target.value }))} />
          </Field>
          <Field label="Base Salary (₹/month)">
            <Input inputMode="numeric" value={form.base_salary} onChange={(e) => setForm((f) => ({ ...f, base_salary: e.target.value.replace(/\D/g, "") }))} />
          </Field>
          <Field label="Monthly Call Target">
            <Input inputMode="numeric" value={form.monthly_target_calls} onChange={(e) => setForm((f) => ({ ...f, monthly_target_calls: e.target.value.replace(/\D/g, "") }))} />
          </Field>
          <Field label="Daily Collection Target (₹)">
            <Input inputMode="numeric" value={form.daily_collection_target} onChange={(e) => setForm((f) => ({ ...f, daily_collection_target: e.target.value.replace(/\D/g, "") }))} />
          </Field>
          <Field label="Role">
            <Select value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}>
              <option value="employee">Employee</option>
              <option value="super_admin">Super Admin</option>
            </Select>
          </Field>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={save} loading={saving}>{editId ? "Save Changes" : "Add Employee"}</Button>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>Cancel</Button>
        </div>
      </Dialog>

      {/* Profile drawer */}
      <Dialog open={!!profile || profileLoading} onClose={() => setProfile(null)} title="Employee Profile & History" wide>
        {profileLoading || !profile ? (
          <Spinner label="Loading profile…" />
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-4 rounded-xl bg-greybg p-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-xl font-bold text-white">
                {profile.user.full_name.charAt(0)}
              </div>
              <div>
                <p className="text-lg font-bold text-navy">{profile.user.full_name}</p>
                <p className="text-xs text-navy-400">
                  {profile.user.employee_code} · {profile.user.designation || "Employee"} · {profile.user.mobile}
                </p>
              </div>
              <div className="ml-auto flex gap-2">
                {profile.user.is_active ? <Badge tone="success">Active</Badge> : <Badge tone="danger">Inactive</Badge>}
                <Badge tone="neutral">{profile.user.role === "super_admin" ? "Super Admin" : "Employee"}</Badge>
              </div>
            </div>

            {profile.metrics && (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Present Days", profile.metrics.present_days],
                  ["Total Calls", profile.metrics.total_calls],
                  ["Completed", profile.metrics.completed_calls],
                  ["Cylinders", profile.metrics.cylinders_inspected],
                  ["Collected", "₹" + profile.metrics.total_collection.toLocaleString("en-IN")],
                  ["Completion %", Math.round(profile.metrics.completion_rate * 100) + "%"],
                  ["Attendance %", profile.metrics.working_days ? Math.round((profile.metrics.present_days / profile.metrics.working_days) * 100) + "%" : "—"],
                  ["Score", profile.metrics.performance_score ?? "n/a"],
                ].map(([k, v]) => (
                  <div key={k as string} className="rounded-lg border border-navy-50 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-navy-400">{k}</p>
                    <p className="mt-1 text-lg font-bold text-navy">{v}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5">
              <Tabs
                tabs={[
                  { id: "overview", label: "Attendance", count: profile.attendance.length },
                  { id: "calls", label: "Calls", count: profile.calls.length },
                  { id: "inspections", label: "Inspections", count: profile.inspections.length },
                  { id: "collections", label: "Collections", count: profile.collections.length },
                  { id: "reports", label: "Day Reports", count: profile.reports.length },
                  { id: "advances", label: "Advances", count: profile.advances.length },
                ]}
                active={profileTab}
                onChange={setProfileTab}
              />
            </div>

            <div className="mt-4 max-h-[42vh] overflow-y-auto rounded-xl border border-navy-50">
              {profileTab === "overview" && (
                <DataTable
                  columns={[
                    { key: "date", label: "Date", render: (r: any) => r.date },
                    { key: "status", label: "Status", render: (r: any) => <StatusBadge value={r.status} /> },
                    { key: "service_location", label: "Location", render: (r: any) => r.service_location || "—" },
                  ]}
                  rows={profile.attendance}
                  keyOf={(r) => r.id}
                />
              )}
              {profileTab === "calls" && (
                <DataTable
                  columns={[
                    { key: "date", label: "Date", render: (r: any) => r.date },
                    { key: "call_code", label: "Call ID", render: (r: any) => <span className="font-mono text-xs">{r.call_code}</span> },
                    { key: "bill_number", label: "Bill" },
                    { key: "customer_number", label: "Customer" },
                    { key: "status", label: "Status", render: (r: any) => <StatusBadge value={r.status} /> },
                  ]}
                  rows={profile.calls}
                  keyOf={(r) => r.id}
                />
              )}
              {profileTab === "inspections" && (
                <DataTable
                  columns={[
                    { key: "date", label: "Date", render: (r: any) => r.date },
                    { key: "cylinder_number", label: "Cylinder", render: (r: any) => <span className="font-mono text-xs">{r.cylinder_number}</span> },
                    { key: "cylinder_type", label: "Type" },
                    { key: "result", label: "Result", render: (r: any) => <StatusBadge value={r.result} /> },
                  ]}
                  rows={profile.inspections}
                  keyOf={(r) => r.id}
                />
              )}
              {profileTab === "collections" && (
                <DataTable
                  columns={[
                    { key: "date", label: "Date", render: (r: any) => r.date },
                    { key: "amount", label: "Amount", render: (r: any) => "₹" + Number(r.amount).toLocaleString("en-IN") },
                    { key: "payment_method", label: "Method" },
                    { key: "reference_number", label: "Reference", render: (r: any) => r.reference_number || "—" },
                    { key: "status", label: "Status", render: (r: any) => <StatusBadge value={r.status} /> },
                  ]}
                  rows={profile.collections}
                  keyOf={(r) => r.id}
                />
              )}
              {profileTab === "reports" && (
                <DataTable
                  columns={[
                    { key: "date", label: "Date", render: (r: any) => r.date },
                    { key: "total_calls", label: "Calls" },
                    { key: "completed_calls", label: "Done" },
                    { key: "total_collection", label: "Collected", render: (r: any) => "₹" + Number(r.total_collection).toLocaleString("en-IN") },
                    { key: "status", label: "Status", render: (r: any) => <StatusBadge value={r.status} /> },
                  ]}
                  rows={profile.reports}
                  keyOf={(r) => r.id}
                />
              )}
              {profileTab === "advances" && (
                <DataTable
                  columns={[
                    { key: "advance_date", label: "Date", render: (r: any) => r.advance_date },
                    { key: "amount", label: "Amount", render: (r: any) => "₹" + Number(r.amount).toLocaleString("en-IN") },
                    { key: "reason", label: "Reason", render: (r: any) => r.reason || "—" },
                    { key: "status", label: "Status", render: (r: any) => <StatusBadge value={r.status} /> },
                  ]}
                  rows={profile.advances}
                  keyOf={(r) => r.id}
                />
              )}
            </div>
          </>
        )}
      </Dialog>
    </PageEnter>
  );
}
