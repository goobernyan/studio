import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Ticket, ShieldCheck, Zap, BarChart3 } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="h-20 px-8 flex items-center justify-between max-w-7xl mx-auto w-full border-b border-border/50">
        <div className="flex items-center gap-2">
          <Ticket className="h-8 w-8 text-primary" />
          <span className="font-headline font-bold text-2xl tracking-tighter">VoucherVault</span>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Login</Link>
          </Button>
          <Button asChild className="shadow-lg">
            <Link href="/dashboard">Go to Console</Link>
          </Button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center space-y-12">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tight text-foreground leading-[1.1]">
            Management simplified for <span className="text-primary italic">modern rewards.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            VoucherVault empowers admins to create, manage, and analyze promotional campaigns with AI-driven insights and batch generation tools.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="h-14 px-10 text-lg font-bold rounded-full shadow-xl" asChild>
              <Link href="/dashboard">Get Started Free</Link>
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-10 text-lg font-bold rounded-full" asChild>
              <Link href="/vouchers">View Vouchers</Link>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl w-full pt-12">
          <div className="p-8 rounded-2xl bg-white shadow-sm border border-border/50 flex flex-col items-center space-y-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-2">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-bold text-xl">Batch Generation</h3>
            <p className="text-muted-foreground">Instantly create hundreds of unique, secure codes with GenAI templates.</p>
          </div>
          <div className="p-8 rounded-2xl bg-white shadow-sm border border-border/50 flex flex-col items-center space-y-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-bold text-xl">Full Audit Trail</h3>
            <p className="text-muted-foreground">Every redemption is logged. Full control over activation and expiry dates.</p>
          </div>
          <div className="p-8 rounded-2xl bg-white shadow-sm border border-border/50 flex flex-col items-center space-y-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-2">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-bold text-xl">AI Reporting</h3>
            <p className="text-muted-foreground">Get deep insights into campaign performance and actionable recommendations.</p>
          </div>
        </div>
      </main>

      <footer className="h-20 border-t border-border flex items-center justify-center text-muted-foreground text-sm">
        &copy; 2024 VoucherVault. All rights reserved. Professional Voucher Management System.
      </footer>
    </div>
  );
}