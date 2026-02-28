import React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { VoucherTable } from "@/components/vouchers/voucher-table";
import { VoucherForm } from "@/components/vouchers/voucher-form";
import { BatchGenerator } from "@/components/vouchers/batch-generator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function VouchersPage() {
  return (
    <AppShell>
      <div className="grid gap-8">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <VoucherForm />
          <BatchGenerator />
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-headline font-bold">Voucher Inventory</h2>
          </div>
          <VoucherTable />
        </div>
      </div>
    </AppShell>
  );
}