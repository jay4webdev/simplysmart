"use client";

import { AdminRecordsPage } from "@/components/admin-records";

export default function AdminCallsPage() {
  return (
    <AdminRecordsPage
      entity="calls"
      title="Customer Calls — All Employees"
      subtitle="Complete customer service call register with filters, search and CSV export."
    />
  );
}
