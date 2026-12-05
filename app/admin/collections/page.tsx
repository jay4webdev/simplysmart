"use client";

import { AdminRecordsPage } from "@/components/admin-records";

export default function AdminCollectionsPage() {
  return (
    <AdminRecordsPage
      entity="collections"
      title="Collection Monitoring"
      subtitle="All employee collections with payment-method detail, references and export."
    />
  );
}
