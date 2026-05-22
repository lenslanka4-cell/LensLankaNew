"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = React.useState(true);
  const [showPassword, setShowPassword] = React.useState(false);
  const [role, setRole] = React.useState<"user" | "vendor">("user");

  const signin = () => {
    router.push("/");
  }

  return (

    <div className="h-screen bg-background flex flex-row overflow-hidden font-sans">
      <section className="hidden md:block relative md:w-1/2 lg:w-[55%] h-screen overflow-hidden">
        <div className="absolute inset-0 bg-background/40 z-10" />
        <img
          src="/login.png"
          alt="Featured Photography"
          className="absolute inset-0 w-full h-full object-cover   brightness-100"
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

        <div className="absolute top-8 left-8 z-20 md:hidden">
          <h1 className="text-2xl font-headline-md text-white tracking-[0.2em] font-bold">LankaLens</h1>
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
          <header className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-headline-lg text-on-surface leading-tight ">
              Let's Get Started <br />
            </h1>
            {/* <h1 className="text-3xl md:text-3xl font-headline-lg text-on-surface leading-tight italic">
              Let's Get Started <span className="text-on-surface not-italic">LankaLens</span> <br /> 
            </h1> 
            <p className="font-body-md text-secondary text-sm leading-relaxed">
              Join a community of discerning collectors and professional creators.
            </p> */}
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
                      onClick={() => setRole("user")}
                      className={`flex flex-col items-center gap-1.5 p-3 border rounded-lg transition-all duration-300 ${role === "user" ? "border-primary bg-primary/5 text-on-surface" : "border-outline-variant text-outline hover:border-secondary"}`}
                    >
                      <span className="material-symbols-outlined text-xl" style={role === "user" ? { fontVariationSettings: "'FILL' 1" } : {}}>person</span>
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
                    defaultValue=""
                    className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 text-sm md:text-base text-on-surface focus:ring-0 focus:border-primary transition-all duration-300 outline-none"
                  >
                    <option value="0">Select your service</option>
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
                    <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="firstName">
                      First Name
                    </label>
                    <input
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 text-sm md:text-base text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all duration-300 outline-none"
                      id="firstName"
                      placeholder="John"
                      type="text"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-label-sm text-[12px] text-secondary uppercase tracking-[0.2em] font-bold block" htmlFor="lastName">
                      Last Name
                    </label>
                    <input
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-2.5 text-sm md:text-base text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all duration-300 outline-none"
                      id="lastName"
                      placeholder="Doe"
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

            <button onClick={signin} className="w-full py-4 mt-2 bg-primary hover:opacity-90 text-on-primary font-label-sm text-[11px] uppercase tracking-[0.3em] font-bold transition-all duration-500 shadow-2xl active:scale-[0.98]">{isLogin ? "Sign In" : "Create Account"}</button>
          </motion.form>

          {/* <div className="relative flex items-center justify-center py-4">
            <div className="w-full border-t border-foreground/5" />
            <span className="absolute px-6 bg-background text-[9px] text-stone-600 uppercase tracking-[0.2em] font-bold">Or Authenticate via</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 py-4 border border-foreground/5 bg-transparent hover:bg-foreground/5 text-stone-400 hover:text-foreground transition-all duration-300 rounded-sm">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="currentColor" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="currentColor" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="currentColor" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="currentColor" />
              </svg>
              <span className="text-[10px] uppercase tracking-widest font-bold">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 py-4 border border-foreground/5 bg-transparent hover:bg-foreground/5 text-stone-400 hover:text-foreground transition-all duration-300 rounded-sm">
              
              <span className="text-[10px] uppercase tracking-widest font-bold">GitHub</span>
            </button>
          </div>

          <footer className="pt-8 border-t border-foreground/5">
            <p className="text-[9px] text-stone-600 uppercase tracking-[0.2em] leading-loose">
              By continuing, you agree to LankaLens&apos; <br />
              <a className="text-stone-400 hover:text-accent transition-colors" href="#">Terms of Service</a> &amp; <a className="text-stone-400 hover:text-accent transition-colors" href="#">Privacy Policy</a>.
            </p>
          </footer> */}
        </div>

        {/* <div className="absolute bottom-8 right-8 hidden lg:block z-50 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="max-w-xs bg-surface-high p-6 shadow-2xl border-l-2 border-accent"
          >
            <h4 className="text-[9px] text-accent uppercase tracking-[0.3em] font-bold mb-3">Curator&apos;s Note</h4>
            <p className="font-serif italic text-sm text-stone-300 leading-relaxed">
              &quot;Authentication is the first step toward a more personal collection. We&apos;re honored to have you.&quot;
            </p>
          </motion.div>
        </div> */}
      </section>
    </div>
  );
}
