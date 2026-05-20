"use client";

import React from "react";
import AdminSidebar from "@/components/layout/AdminSidebar";
import AdminHeader from "@/components/layout/AdminHeader";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col font-body-md text-on-background">
      <AdminSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((p) => !p)} />
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${sidebarCollapsed ? "md:ml-16" : "md:ml-64"}`}>
        <AdminHeader collapsed={sidebarCollapsed} />
        <main className="pt-24 pb-20 px-4 md:px-6 lg:px-10 max-w-[1400px] mx-auto w-full flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
