"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, Button, Field, Input, Select, useToast, Badge } from "@/components/ui";
import { PageHeader } from "@/components/widgets";
import { PageEnter, Reveal } from "@/components/anim";
import { api, errorMessage } from "@/lib/client";

export default function SettingsPage() {
  const toast = useToast();
  const [s, setS] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api("admin/settings")
      .then((d) => setS(d.settings))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const set = (k: string, v: string) => setS((old) => ({ ...old, [k]: v }));

  const save = async () => {
    setSaving(true);
    try {
      const d = await api("admin/settings", {
        method: "PUT",
        body: {
          company_name: s.company_name,
          timezone: s.timezone,
          work_start: s.work_start,
          work_end: s.work_end,
          late_grace_minutes: s.late_grace_minutes,
          service_charge_per_call: s.service_charge_per_call,
          perf_score_enabled: s.perf_score_enabled,
          perf_w_completion: s.perf_w_completion,
          perf_w_collection: s.perf_w_collection,
          perf_w_attendance: s.perf_w_attendance,
          perf_w_inspection: s.perf_w_inspection,
          daily_collection_target: s.daily_collection_target,
          monthly_target_calls: s.monthly_target_calls,
          payroll_payable_days: s.payroll_payable_days,
        },
      });
      setS(d.settings);
      toast("Settings saved (audit logged).");
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-navy-400">Loading settings…</p>;

  const weightSum =
    (Number(s.perf_w_completion) || 0) +
    (Number(s.perf_w_collection) || 0) +
    (Number(s.perf_w_attendance) || 0) +
    (Number(s.perf_w_inspection) || 0);

  return (
    <PageEnter>
      <PageHeader
        title="System Settings"
        subtitle="Configurable working hours, service charges, targets and the transparent performance formula."
        actions={<Button onClick={save} loading={saving}>Save Settings</Button>}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <Card>
            <CardHeader title="Agency Profile" subtitle="Company identity and day-boundary timezone" />
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              <Field label="Company Name">
                <Input value={s.company_name || ""} onChange={(e) => set("company_name", e.target.value)} />
              </Field>
              <Field label="Timezone" hint="Used for 'today' boundaries (e.g. Asia/Kolkata)">
                <Input value={s.timezone || ""} onChange={(e) => set("timezone", e.target.value)} />
              </Field>
            </div>
          </Card>
        </Reveal>

        <Reveal>
          <Card>
            <CardHeader title="Working Hours & Attendance" subtitle="Drives automatic Late marking" />
            <div className="grid gap-4 p-5 sm:grid-cols-3">
              <Field label="Work Start">
                <Input type="time" value={s.work_start || "09:30"} onChange={(e) => set("work_start", e.target.value)} />
              </Field>
              <Field label="Work End">
                <Input type="time" value={s.work_end || "18:00"} onChange={(e) => set("work_end", e.target.value)} />
              </Field>
              <Field label="Late Grace (min)">
                <Input inputMode="numeric" value={s.late_grace_minutes || "15"} onChange={(e) => set("late_grace_minutes", e.target.value.replace(/\D/g, ""))} />
              </Field>
            </div>
          </Card>
        </Reveal>

        <Reveal>
          <Card>
            <CardHeader title="Business Rates & Targets" subtitle="Collection formula = successful calls × service charge" />
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              <Field label="Service Charge per Call (₹)" hint="Used in expected-collection calculations">
                <Input inputMode="numeric" value={s.service_charge_per_call || "236"} onChange={(e) => set("service_charge_per_call", e.target.value.replace(/\D/g, ""))} />
              </Field>
              <Field label="Default Daily Collection Target (₹)">
                <Input inputMode="numeric" value={s.daily_collection_target || ""} onChange={(e) => set("daily_collection_target", e.target.value.replace(/\D/g, ""))} />
              </Field>
              <Field label="Default Monthly Call Target">
                <Input inputMode="numeric" value={s.monthly_target_calls || ""} onChange={(e) => set("monthly_target_calls", e.target.value.replace(/\D/g, ""))} />
              </Field>
              <Field label="Payroll Payable Days" hint="Denominator in salary earned calculation">
                <Input inputMode="numeric" value={s.payroll_payable_days || "30"} onChange={(e) => set("payroll_payable_days", e.target.value.replace(/\D/g, ""))} />
              </Field>
            </div>
          </Card>
        </Reveal>

        <Reveal>
          <Card>
            <CardHeader
              title="Performance Score Formula"
              subtitle="Transparent and configurable — never arbitrary"
              right={
                <Select value={s.perf_score_enabled || "1"} onChange={(e) => set("perf_score_enabled", e.target.value)} className="!w-auto">
                  <option value="1">Enabled</option>
                  <option value="0">Disabled</option>
                </Select>
              }
            />
            <div className="p-5">
              <div className="rounded-xl border border-sky2/30 bg-sky2/5 p-4 font-mono text-xs leading-relaxed text-navy">
                score = (w1×Completion% + w2×CollectionAchievement% + w3×Attendance% + w4×InspectionPass%) ÷ (w1+w2+w3+w4)
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="w1 — Call Completion Weight">
                  <Input inputMode="numeric" value={s.perf_w_completion || ""} onChange={(e) => set("perf_w_completion", e.target.value.replace(/\D/g, ""))} />
                </Field>
                <Field label="w2 — Collection Achievement Weight">
                  <Input inputMode="numeric" value={s.perf_w_collection || ""} onChange={(e) => set("perf_w_collection", e.target.value.replace(/\D/g, ""))} />
                </Field>
                <Field label="w3 — Attendance Weight">
                  <Input inputMode="numeric" value={s.perf_w_attendance || ""} onChange={(e) => set("perf_w_attendance", e.target.value.replace(/\D/g, ""))} />
                </Field>
                <Field label="w4 — Inspection Pass Weight">
                  <Input inputMode="numeric" value={s.perf_w_inspection || ""} onChange={(e) => set("perf_w_inspection", e.target.value.replace(/\D/g, ""))} />
                </Field>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <Badge tone={weightSum > 0 ? "success" : "danger"}>Weight total: {weightSum}</Badge>
                <p className="text-xs text-navy-400">
                  Weights are normalized by their sum, so they do not need to add up to 100. Each component is capped at 100%.
                </p>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </PageEnter>
  );
}
