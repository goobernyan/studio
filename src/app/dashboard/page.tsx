import React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { VoucherStats } from "@/components/vouchers/voucher-stats";
import { UsageReport } from "@/components/dashboard/usage-report";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-12 pb-12">
        <VoucherStats />
        <UsageReport />
      </div>
    </AppShell>
  );
}