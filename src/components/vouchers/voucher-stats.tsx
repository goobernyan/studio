import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ticket, Clock, CheckCircle, AlertCircle } from "lucide-react";

export function VoucherStats() {
  const stats = [
    { title: "Total Vouchers", value: "1,248", icon: Ticket, color: "text-primary" },
    { title: "Active Vouchers", value: "842", icon: CheckCircle, color: "text-green-600" },
    { title: "Redeemed", value: "312", icon: Clock, color: "text-blue-600" },
    { title: "Expired", value: "94", icon: AlertCircle, color: "text-destructive" },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-none shadow-md hover:shadow-lg transition-shadow bg-white overflow-hidden group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-5 w-5 ${stat.color} group-hover:scale-110 transition-transform`} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-1">
              +12% from last month
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}