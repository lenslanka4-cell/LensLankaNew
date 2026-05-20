"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = React.useState(false);
  const [showModal, setShowModal] = React.useState(false);
  const [vCode, setVCode] = React.useState(["", "", "", "", "", ""]);
  const router = useRouter();

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleVCodeChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const newCode = [...vCode];
    newCode[index] = value;
    setVCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`vcode-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVCodeKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !vCode[index] && index > 0) {
      const prevInput = document.getElementById(`vcode-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = () => {
    // In a real app, verify the code here
    router.push("/admin/dashboard");
  };

  return (
    <div className="h-screen bg-background flex flex-row overflow-hidden font-sans">
      <section className="hidden md:block relative md:w-1/2 lg:w-[55%] h-screen overflow-hidden">
        <div className="absolute inset-0 bg-background/60 z-10" />
        <img
          src="/login.png"
          alt="Admin Portal"
          className="absolute inset-0 w-full h-full object-cover grayscale-[20%]"
          referrerPolicy="no-referrer"
        />

        <div className="absolute bottom-12 left-12 z-20 hidden md:block max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-2"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/60 font-bold">Administration</span>
            <h2 className="font-headline-xl text-[35px] text-white">Aura Platform Control</h2>
            <p className="text-white/80 italic font-headline-md text-lg">
              Manage the curated community of discerning collectors and elite professionals.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="w-full md:w-1/2 lg:w-[45%] h-screen overflow-y-auto bg-background flex flex-col justify-center px-8 md:px-16 lg:px-24 py-12 md:py-16 relative">
        <div className="absolute top-4 right-4 md:top-8 md:right-8 lg:right-12">
          <Link
            href="/"
            className="flex items-center gap-2 text-secondary hover:text-primary transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-label-sm text-[10px] uppercase tracking-[0.2em] font-bold">Back to Home</span>
          </Link>
        </div>

        <div className="max-w-md w-full mx-auto space-y-5">
          <header className="space-y-1 mb-10">
            <h1 className="text-2xl md:text-3xl font-headline-lg text-on-surface leading-tight font-bold">
              Admin Access
            </h1>
            <p className="font-body-md text-secondary text-sm leading-relaxed">
              Sign in to manage the LankaLens platform.
            </p>
          </header>

          <form onSubmit={handleLoginSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-1.5 group">
                <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="email">Admin Email</label>
                <input
                  className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 px-0 text-sm md:text-base text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all duration-300 outline-none"
                  id="email"
                  placeholder="admin@lankalens.com"
                  type="email"
                  required
                />
              </div>

              <div className="space-y-1.5 group">
                <div className="flex justify-between items-center">
                  <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="password">Password</label>
                  <button type="button" className="font-label-sm text-[12px] text-secondary uppercase tracking-widest hover:text-on-surface transition-colors">Forgot?</button>
                </div>
                <div className="relative">
                  <input
                    className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 px-0 text-sm md:text-base text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all duration-300 outline-none pr-8"
                    id="password"
                    placeholder="••••••••"
                    type={showPassword ? "text" : "password"}
                    required
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors"
                    type="button"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            <button type="submit" className="w-full py-4 bg-primary hover:opacity-90 text-on-primary font-label-sm text-[11px] uppercase tracking-[0.3em] font-bold transition-all duration-500 shadow-2xl active:scale-[0.98] rounded">
              Sign In
            </button>
          </form>
        </div>
      </section>

      {/* Verification Code Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-surface border border-outline-variant p-8 rounded-2xl shadow-2xl glass-card z-10"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>

              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  <span className="material-symbols-outlined text-[32px]">shield_person</span>
                </div>
                <h3 className="font-headline-md text-2xl text-on-surface font-bold">Admin Verification</h3>
                <p className="font-body-md text-on-surface-variant mt-2 text-sm">
                  Please enter the 6-digit verification code sent to your admin device.
                </p>
              </div>

              <div className="flex justify-between gap-2 mb-8">
                {vCode.map((digit, index) => (
                  <input
                    key={index}
                    id={`vcode-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleVCodeChange(index, e.target.value)}
                    onKeyDown={(e) => handleVCodeKeyDown(index, e)}
                    className="w-12 h-14 text-center font-headline-md text-2xl bg-surface-container-lowest border border-outline-variant rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                ))}
              </div>

              <button 
                onClick={handleVerify}
                disabled={vCode.join('').length !== 6}
                className="w-full py-4 bg-primary hover:opacity-90 text-on-primary font-label-sm text-[11px] uppercase tracking-[0.3em] font-bold transition-all duration-300 rounded disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Verify &amp; Access Dashboard
              </button>
              
              <div className="mt-6 text-center">
                <button className="text-xs font-bold text-primary hover:underline uppercase tracking-widest">Resend Code</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

