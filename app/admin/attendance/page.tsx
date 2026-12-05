"use client";

import { AdminRecordsPage } from "@/components/admin-records";

export default function AdminAttendancePage() {
  return (
    <AdminRecordsPage
      entity="attendance"
      title="Attendance Monitoring"
      subtitle="Agency-wide attendance register with administrative corrections (audit logged) and day-unlock controls."
    />
  );
}
