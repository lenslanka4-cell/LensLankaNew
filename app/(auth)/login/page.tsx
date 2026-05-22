"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [isLogin, setIsLogin] = React.useState(true);
  const [showPassword, setShowPassword] = React.useState(false);
  const [role, setRole] = React.useState<"couple" | "vendor">("couple");
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  // Form state
  const [formData, setFormData] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    setError(""); // clear error on typing
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (isLogin) {
        // ── LOGIN ──
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
          { email: formData.email, password: formData.password }
        );
        login(res.data.token, res.data.user);

        // Redirect based on role
        const userRole = res.data.user.role;
        if (userRole === "admin") router.push("/admin/dashboard");
        else if (userRole === "vendor") router.push("/vendor/dashboard");
        else router.push("/");

      } else {
        // ── REGISTER ──
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
          {
            username: `${formData.firstName} ${formData.lastName}`.trim(),
            email: formData.email,
            password: formData.password,
            role: role === "vendor" ? "vendor" : "couple",
          }
        );
        // Auto-login after register
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
          { email: formData.email, password: formData.password }
        );
        login(res.data.token, res.data.user);
        router.push("/");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen bg-background flex flex-row overflow-hidden font-sans">
      <section className="hidden md:block relative md:w-1/2 lg:w-[55%] h-screen overflow-hidden">
        <div className="absolute inset-0 bg-background/40 z-10" />
        <img
          src="/login.png"
          alt="Featured Photography"
          className="absolute inset-0 w-full h-full object-cover brightness-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-12 left-12 z-20 hidden md:block max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-2"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/60 font-bold">Featured Work</span>
            <h2 className="font-headline-xl text-[35px] text-white">Welcome to the LankaLens</h2>
            <p className="text-white/80 italic font-headline-md text-lg">
              Join a community of discerning collectors and professional creators.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="w-full md:w-1/2 lg:w-[45%] h-screen overflow-y-auto bg-background flex flex-col justify-center px-8 md:px-16 lg:px-24 py-12 md:py-16 relative">
        <div className="absolute top-4 right-4 md:top-8 md:right-8 lg:right-12">
          <Link href="/" className="flex items-center gap-2 text-secondary hover:text-primary transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-label-sm text-[10px] uppercase tracking-[0.2em] font-bold">Back to Home</span>
          </Link>
        </div>

        <div className="max-w-md w-full mx-auto space-y-5">
          <header className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-headline-lg text-on-surface leading-tight">
              Let's Get Started
            </h1>
          </header>

          <div className="flex gap-6 border-b border-outline-variant">
            <button type="button" onClick={() => { setIsLogin(true); setError(""); }}
              className={`pb-2.5 font-label-sm text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 relative ${isLogin ? "text-on-surface" : "text-outline hover:text-secondary"}`}>
              Sign In
              {isLogin && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
            <button type="button" onClick={() => { setIsLogin(false); setError(""); }}
              className={`pb-2.5 font-label-sm text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 relative ${!isLogin ? "text-on-surface" : "text-outline hover:text-secondary"}`}>
              Create Account
              {!isLogin && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
          </div>

          <form key={isLogin ? "login" : "register"} className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-3">

              {!isLogin && (
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setRole("couple")}
                    className={`flex flex-col items-center gap-1.5 p-3 border rounded-lg transition-all duration-300 ${role === "couple" ? "border-primary bg-primary/5 text-on-surface" : "border-outline-variant text-outline hover:border-secondary"}`}>
                    <span className="material-symbols-outlined text-xl" style={role === "couple" ? { fontVariationSettings: "'FILL' 1" } : {}}>person</span>
                    <span className="font-label-sm text-[10px] uppercase tracking-widest">Client</span>
                  </button>
                  <button type="button" onClick={() => setRole("vendor")}
                    className={`flex flex-col items-center gap-1.5 p-3 border rounded-lg transition-all duration-300 ${role === "vendor" ? "border-primary bg-primary/5 text-on-surface" : "border-outline-variant text-outline hover:border-secondary"}`}>
                    <span className="material-symbols-outlined text-xl" style={role === "vendor" ? { fontVariationSettings: "'FILL' 1" } : {}}>photo_camera</span>
                    <span className="font-label-sm text-[10px] uppercase tracking-widest">Photographer</span>
                  </button>
                </div>
              )}

              {!isLogin && (
                <div className="flex gap-4">
                  <div className="space-y-1.5 flex-1">
                    <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="firstName">First Name</label>
                    <input className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 text-sm text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all outline-none"
                      id="firstName" placeholder="John" type="text" value={formData.firstName} onChange={handleChange} required />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="lastName">Last Name</label>
                    <input className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 text-sm text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all outline-none"
                      id="lastName" placeholder="Doe" type="text" value={formData.lastName} onChange={handleChange} required />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="email">Email Address</label>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 px-0 text-sm text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all outline-none"
                  id="email" placeholder="name@domain.com" type="email" value={formData.email} onChange={handleChange} required />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="password">Password</label>
                  {isLogin && <button type="button" className="font-label-sm text-[12px] text-secondary uppercase tracking-widest hover:text-on-surface transition-colors">Forgot?</button>}
                </div>
                <div className="relative">
                  <input className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 px-0 text-sm text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all outline-none pr-8"
                    id="password" placeholder="••••••••" type={showPassword ? "text" : "password"} value={formData.password} onChange={handleChange} required />
                  <button onClick={() => setShowPassword(!showPassword)} className="absolute right-0 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors" type="button">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <p className="text-red-500 text-[12px] font-label-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 mt-2 bg-primary hover:opacity-90 text-on-primary font-label-sm text-[11px] uppercase tracking-[0.3em] font-bold transition-all duration-500 shadow-2xl active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}