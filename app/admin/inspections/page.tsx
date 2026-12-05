"use client";

import { AdminRecordsPage } from "@/components/admin-records";

export default function AdminInspectionsPage() {
  return (
    <AdminRecordsPage
      entity="inspections"
      title="Cylinder Inspection Reports"
      subtitle="Agency-wide cylinder inspection register — passed, failed and maintenance records."
    />
  );
}
