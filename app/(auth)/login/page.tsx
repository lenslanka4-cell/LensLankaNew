"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [vendorType, setVendorType] = useState("");
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [isLogin, setIsLogin]     = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole]           = useState<"customer" | "vendor">("customer");

  const handleSignIn = async () => {
    setError("");
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post("http://localhost:4000/api/auth/login", {
        email,
        password,
      });
      // ✅ Use AuthContext login() — saves to cookies, updates state
      login(response.data.token, response.data.user);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async () => {
    setError("");
    if (!firstName || !email || !password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (role === "vendor" && !vendorType) {
      setError("Please select a vendor type.");
      return;
    }
    try {
      setLoading(true);
      await axios.post("http://localhost:4000/api/auth/register", {
        firstName,
        lastName,
        email,
        password,
        role: role === "vendor" ? "vendor" : "user",
        vendorType: role === "vendor" ? vendorType : undefined,
      });
      // Auto sign-in after registration
      const loginRes = await axios.post("http://localhost:4000/api/auth/login", {
        email,
        password,
      });
      // ✅ Use AuthContext login() — saves to cookies, updates state
      login(loginRes.data.token, loginRes.data.user);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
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
            <button
              type="button"
              onClick={() => setIsLogin(true)}
              className={`pb-2.5 font-label-sm text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 relative ${isLogin ? "text-on-surface" : "text-outline hover:text-secondary"}`}
            >
              Sign In
              {isLogin && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
            <button
              type="button"
              onClick={() => setIsLogin(false)}
              className={`pb-2.5 font-label-sm text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 relative ${!isLogin ? "text-on-surface" : "text-outline hover:text-secondary"}`}
            >
              Create Account
              {!isLogin && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
          </div>

          <motion.form
            key={isLogin ? "login" : "register"}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-3">
              {!isLogin && (
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRole("customer")}
                      className={`flex flex-col items-center gap-1.5 p-3 border rounded-lg transition-all duration-300 ${role === "customer" ? "border-primary bg-primary/5 text-on-surface" : "border-outline-variant text-outline hover:border-secondary"}`}
                    >
                      <span className="material-symbols-outlined text-xl" style={role === "customer" ? { fontVariationSettings: "'FILL' 1" } : {}}>person</span>
                      <span className="font-label-sm text-[10px] uppercase tracking-widest">Client</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole("vendor")}
                      className={`flex flex-col items-center gap-1.5 p-3 border rounded-lg transition-all duration-300 ${role === "vendor" ? "border-primary bg-primary/5 text-on-surface" : "border-outline-variant text-outline hover:border-secondary"}`}
                    >
                      <span className="material-symbols-outlined text-xl" style={role === "vendor" ? { fontVariationSettings: "'FILL' 1" } : {}}>storefront</span>
                      <span className="font-label-sm text-[10px] uppercase tracking-widest">Vendor</span>
                    </button>
                  </div>
                </div>
              )}

              {!isLogin && role === "vendor" && (
                <div className="space-y-1.5">
                  <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="vendorType">Vendor Type</label>
                  <select
                    id="vendorType"
                    value={vendorType}
                    onChange={(e) => setVendorType(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 text-sm md:text-base text-on-surface focus:ring-0 focus:border-primary transition-all duration-300 outline-none"
                  >
                    <option value="">Select your service</option>
                    <option value="photographer">Photographer</option>
                    <option value="videographer">Videographer</option>
                    <option value="planner">Wedding Planner</option>
                    <option value="makeup">Makeup Artist</option>
                    <option value="venue">Venue</option>
                    <option value="dj">DJ Artist</option>
                  </select>
                </div>
              )}

              {!isLogin && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="firstName">First Name</label>
                    <input
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 text-sm md:text-base text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all duration-300 outline-none"
                      id="firstName"
                      placeholder="John"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      type="text"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="lastName">Last Name</label>
                    <input
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 text-sm md:text-base text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all duration-300 outline-none"
                      id="lastName"
                      placeholder="Doe"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      type="text"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5 group">
                <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="email">Email Address</label>
                <input
                  className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 px-0 text-sm md:text-base text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all duration-300 outline-none"
                  id="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                />
              </div>

              <div className="space-y-1.5 group">
                <div className="flex justify-between items-center">
                  <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="password">Password</label>
                  {isLogin && <button type="button" className="font-label-sm text-[12px] text-secondary uppercase tracking-widest hover:text-on-surface transition-colors">Forgot?</button>}
                </div>
                <div className="relative">
                  <input
                    className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 px-0 text-sm md:text-base text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all duration-300 outline-none pr-8"
                    id="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type={showPassword ? "text" : "password"}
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

            <button
              onClick={isLogin ? handleSignIn : handleSignUp}
              className="w-full py-4 mt-2 bg-primary hover:opacity-90 text-on-primary font-label-sm text-[11px] uppercase tracking-[0.3em] font-bold transition-all duration-500 shadow-2xl active:scale-[0.98]"
            >
              {loading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
            </button>
            {error && <p className="text-red-500 text-xs text-center">{error}</p>}
          </motion.form>
        </div>
      </section>
    </div>
  );
}