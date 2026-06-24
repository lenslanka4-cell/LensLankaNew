"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import UserSidebar from "@/components/layout/UserSidebar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user?.role === "vendor") {
      router.replace("/vendor/dashboard");
    }
  }, [user, isLoading, router]);

  if (isLoading) return null;
  if (user?.role === "vendor") return null;

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md flex">
      <UserSidebar />
      <div className="flex-1 md:pl-64 flex flex-col w-full min-w-0">
        <main className="flex-1 px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full pb-20">
          {children}
        </main>
      </div>
    </div>
  );
}
