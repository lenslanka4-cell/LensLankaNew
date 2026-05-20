"use client";

import React from "react";
import LoadingScreen from "@/components/ui/LoadingScreen";
import Toast, { ToastContainer } from "@/components/ui/Toast";

type ToastItem = {
  id: number;
  message: string;
  type: "success" | "error" | "warning" | "info";
};

export default function TestComponentPage() {
  const [loading, setLoading] = React.useState(false);
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  let nextId = React.useRef(0);

  const handleShowLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 3000);
  };

  const addToast = (type: ToastItem["type"], message: string) => {
    const id = nextId.current++;
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <>
      {loading && <LoadingScreen />}
      <ToastContainer>
        {toasts.map((t) => (
          <Toast key={t.id} message={t.message} type={t.type} onClose={() => removeToast(t.id)} />
        ))}
      </ToastContainer>
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-8 bg-background">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">Component Test Lab</h1>
        <p className="font-body-md text-on-surface-variant text-center max-w-md">
          Click the buttons below to test components.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button onClick={handleShowLoading} className="px-8 py-4 bg-primary text-on-primary font-label-sm text-label-sm rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition-all uppercase tracking-widest">
            Loading Screen
          </button>
          <button onClick={() => addToast("success", "Operation completed successfully!")} className="px-8 py-4 bg-[#2e7d32] text-white font-label-sm text-label-sm rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition-all uppercase tracking-widest">
            Success Toast
          </button>
          <button onClick={() => addToast("error", "Something went wrong. Please try again.")} className="px-8 py-4 bg-[#d32f2f] text-white font-label-sm text-label-sm rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition-all uppercase tracking-widest">
            Error Toast
          </button>
          <button onClick={() => addToast("warning", "Your session is about to expire.")} className="px-8 py-4 bg-[#ed6c02] text-white font-label-sm text-label-sm rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition-all uppercase tracking-widest">
            Warning Toast
          </button>
          <button onClick={() => addToast("info", "New updates are available.")} className="px-8 py-4 bg-[#0277bd] text-white font-label-sm text-label-sm rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition-all uppercase tracking-widest">
            Info Toast
          </button>
        </div>
      </div>
    </>
  );
}
