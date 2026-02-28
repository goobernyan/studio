"use client";

import React from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MoreVertical, Ban, CheckCircle2, MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import type { Voucher, VoucherStatus } from "@/lib/types";

// Mock Data
const MOCK_VOUCHERS: Voucher[] = [
  { id: "1", code: "SUMMER25OFF", type: "PERCENTAGE_DISCOUNT", value: 25, status: "ACTIVE", creationDate: "2024-01-15T10:00:00Z", expiryDate: "2024-12-31T23:59:59Z", redemptionDate: null, usageLimit: 100, usageCount: 15, campaignName: "Summer Sale 2024" },
  { id: "2", code: "FIXED10USD", type: "FIXED_AMOUNT", value: 10, status: "USED", creationDate: "2024-01-20T10:00:00Z", expiryDate: "2024-06-30T23:59:59Z", redemptionDate: "2024-02-10T14:30:00Z", usageLimit: 1, usageCount: 1, campaignName: "Welcome Gift" },
  { id: "3", code: "EXPIREDCODE", type: "PERCENTAGE_DISCOUNT", value: 50, status: "EXPIRED", creationDate: "2023-11-01T10:00:00Z", expiryDate: "2023-12-31T23:59:59Z", redemptionDate: null, usageLimit: 10, usageCount: 0, campaignName: "Winter Clearance" },
  { id: "4", code: "INACTIVE999", type: "FIXED_AMOUNT", value: 100, status: "INACTIVE", creationDate: "2024-02-15T10:00:00Z", expiryDate: "2024-12-31T23:59:59Z", redemptionDate: null, usageLimit: 5, usageCount: 0, campaignName: "VIP Only" },
];

export function VoucherTable() {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("ALL");

  const filteredVouchers = MOCK_VOUCHERS.filter((v) => {
    const matchesSearch = v.code.toLowerCase().includes(search.toLowerCase()) || v.campaignName?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || v.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: VoucherStatus) => {
    switch (status) {
      case "ACTIVE": return <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100">Active</Badge>;
      case "USED": return <Badge className="bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100">Used</Badge>;
      case "EXPIRED": return <Badge variant="destructive">Expired</Badge>;
      case "INACTIVE": return <Badge variant="secondary">Inactive</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search codes or campaigns..."
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Statuses</SelectItem>
              <SelectItem value="ACTIVE">Active</SelectItem>
              <SelectItem value="USED">Used</SelectItem>
              <SelectItem value="EXPIRED">Expired</SelectItem>
              <SelectItem value="INACTIVE">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="font-bold">Code</TableHead>
              <TableHead className="font-bold">Campaign</TableHead>
              <TableHead className="font-bold">Type</TableHead>
              <TableHead className="font-bold">Value</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="font-bold">Usage</TableHead>
              <TableHead className="font-bold">Expiry</TableHead>
              <TableHead className="text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredVouchers.map((voucher) => (
              <TableRow key={voucher.id} className="group transition-colors">
                <TableCell className="font-mono font-medium">{voucher.code}</TableCell>
                <TableCell className="text-muted-foreground">{voucher.campaignName || "General"}</TableCell>
                <TableCell className="text-xs">
                  {voucher.type === "PERCENTAGE_DISCOUNT" ? "Percentage" : "Fixed Amount"}
                </TableCell>
                <TableCell className="font-semibold text-primary">
                  {voucher.type === "PERCENTAGE_DISCOUNT" ? `${voucher.value}%` : `$${voucher.value}`}
                </TableCell>
                <TableCell>{getStatusBadge(voucher.status)}</TableCell>
                <TableCell>
                  <span className="text-sm">
                    {voucher.usageCount} / {voucher.usageLimit}
                  </span>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {format(new Date(voucher.expiryDate), "MMM dd, yyyy")}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {voucher.status === "ACTIVE" ? (
                        <DropdownMenuItem className="text-destructive focus:text-destructive">
                          <Ban className="mr-2 h-4 w-4" /> Deactivate
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem className="text-green-600 focus:text-green-600">
                          <CheckCircle2 className="mr-2 h-4 w-4" /> Activate
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem>View Logs</DropdownMenuItem>
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}