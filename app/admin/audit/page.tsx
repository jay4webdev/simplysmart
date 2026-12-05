"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, Input, Badge } from "@/components/ui";
import { PageHeader, DataTable, FilterBar, FilterField } from "@/components/widgets";
import { PageEnter } from "@/components/anim";
import { api } from "@/lib/client";

export default function AuditPage() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [from, setFrom] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return d.toLocaleDateString("en-CA");
  });
  const [to, setTo] = useState(() => new Date().toLocaleDateString("en-CA"));
  const [action, setAction] = useState("");

  useEffect(() => {
    setLoading(true);
    const q = new URLSearchParams({ from, to });
    if (action) q.set("action", action);
    api(`admin/audit?${q}`)
      .then((d) => setRows(d.rows || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [from, to, action]);

  return (
    <PageEnter>
      <PageHeader
        title="Audit Trail"
        subtitle="Every privileged action — attendance corrections, unlocks, password resets, payroll and settings — with actor and before/after detail."
      />

      <FilterBar>
        <FilterField label="From">
          <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
        </FilterField>
        <FilterField label="To">
          <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
        </FilterField>
        <FilterField label="Action">
          <Input placeholder="e.g. attendance_correct" value={action} onChange={(e) => setAction(e.target.value)} />
        </FilterField>
      </FilterBar>

      <Card>
        <DataTable
          columns={[
            { key: "created_at", label: "When", render: (r) => <span className="text-xs">{r.created_at}</span> },
            { key: "actor_name", label: "Actor", render: (r) => <span className="font-medium">{r.actor_name || "System"}</span> },
            {
              key: "action",
              label: "Action",
              render: (r) => <Badge tone={r.action.includes("failed") ? "danger" : "info"}>{r.action}</Badge>,
            },
            { key: "entity", label: "Entity", render: (r) => `${r.entity} #${r.entity_id}`, hideOnMobile: true },
            {
              key: "details",
              label: "Details",
              render: (r) => (
                <details className="text-xs">
                  <summary className="cursor-pointer text-sky2-dark">View</summary>
                  <pre className="mt-1 max-w-md whitespace-pre-wrap rounded bg-greybg p-2 text-[10px] text-navy-500">
                    {String(r.details).slice(0, 600)}
                  </pre>
                </details>
              ),
              hideOnMobile: true,
            },
            { key: "ip", label: "IP", render: (r) => r.ip || "—", hideOnMobile: true },
          ]}
          rows={rows}
          keyOf={(r) => r.id}
          loading={loading}
        />
      </Card>
    </PageEnter>
  );
}
