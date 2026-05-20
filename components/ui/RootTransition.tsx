"use client";

import React from "react";
import LoadingScreen from "@/components/ui/LoadingScreen";
import { usePathname } from "next/navigation";

export default function RootTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 510);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {children}
      {loading && <LoadingScreen />}
    </>
  );
}
