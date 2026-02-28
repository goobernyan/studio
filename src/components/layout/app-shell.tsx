"use client";

import React from "react";
import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { LayoutDashboard, Ticket, Settings, UserCircle, LogOut, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Vouchers", href: "/vouchers", icon: Ticket },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar collapsible="icon" className="border-r border-border bg-sidebar shadow-xl">
          <div className="flex h-16 items-center px-6 border-b border-border">
            <Ticket className="h-6 w-6 text-primary mr-2" />
            <span className="font-headline font-bold text-lg tracking-tight group-data-[collapsible=icon]:hidden">
              VoucherVault
            </span>
          </div>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground group-data-[collapsible=icon]:hidden">
                Management
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navItems.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === item.href}
                        tooltip={item.name}
                        className="transition-all hover:bg-muted"
                      >
                        <Link href={item.href} className="flex items-center gap-3 px-6 py-3">
                          <item.icon className={`h-5 w-5 ${pathname === item.href ? 'text-primary' : ''}`} />
                          <span className="font-medium group-data-[collapsible=icon]:hidden">{item.name}</span>
                          {pathname === item.href && (
                            <ChevronRight className="ml-auto h-4 w-4 text-primary group-data-[collapsible=icon]:hidden" />
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <div className="mt-auto p-4 border-t border-border group-data-[collapsible=icon]:p-2">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors rounded-lg">
                  <UserCircle className="h-5 w-5" />
                  <div className="flex flex-col text-left group-data-[collapsible=icon]:hidden">
                    <span className="text-sm font-semibold">Admin User</span>
                    <span className="text-xs text-muted-foreground">admin@vouchervault.com</span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 transition-colors px-4 py-3 rounded-lg group-data-[collapsible=icon]:hidden">
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </div>
        </Sidebar>
        <SidebarInset className="flex-1 flex flex-col overflow-hidden">
          <header className="h-16 flex items-center px-8 border-b border-border bg-white/50 backdrop-blur-md sticky top-0 z-20">
            <SidebarTrigger className="mr-4" />
            <div className="flex-1 h-1 bg-gradient-to-r from-primary/20 via-primary/5 to-transparent absolute bottom-0 left-0 w-full" />
            <h1 className="text-xl font-headline font-bold text-foreground">
              {navItems.find(n => n.href === pathname)?.name || "VoucherVault"}
            </h1>
          </header>
          <main className="flex-1 overflow-y-auto bg-background/50 p-8">
            <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {children}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}