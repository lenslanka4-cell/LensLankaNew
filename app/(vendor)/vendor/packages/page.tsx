"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useAuth } from "@/context/AuthContext";

const API_URL = "http://localhost:4000";

type PlanKey = "essential" | "professional" | "elite";

const plans: {
  key: PlanKey;
  name: string;
  price: string;
  description: string;
  features: string[];
  notIncluded: string[];
  popular: boolean;
}[] = [
  {
    key: "essential",
    name: "Essential",
    price: "12,500",
    description: "New studios establishing an online presence",
    features: [
      "Basic studio profile",
      "Up to 10 image uploads",
      "Contact form inquiries",
      "Standard search visibility",
    ],
    notIncluded: [
      "WhatsApp integration",
      "Analytics dashboard",
      "Verified trust badge",
      "Priority support",
    ],
    popular: false,
  },
  {
    key: "professional",
    name: "Professional",
    price: "28,000",
    description: "Established studios ready to grow their business",
    features: [
      "Full studio profile",
      "Unlimited portfolio uploads",
      "Contact form inquiries",
      "WhatsApp integration",
      "Advanced analytics dashboard",
      "Boosted search visibility",
      '"Professional" trust badge',
    ],
    notIncluded: [
      "Priority 24/7 support",
      "Competitor insights",
      "Featured placement",
    ],
    popular: true,
  },
  {
    key: "elite",
    name: "Elite",
    price: "45,000",
    description: "Top-tier studios seeking market dominance",
    features: [
      "Premium studio profile",
      "Unlimited portfolio uploads",
      "WhatsApp integration",
      "Advanced analytics dashboard",
      "Premium search placement",
      '"Featured Studio" badge',
      "Priority 24/7 support",
      "Competitor insights",
      "Featured placement on landing page",
    ],
    notIncluded: [],
    popular: false,
  },
];

const planOrder: PlanKey[] = ["essential", "professional", "elite"];

export default function VendorPackagesPage() {
  const { user: authUser, token } = useAuth();
  const [currentPlan, setCurrentPlan] = useState<PlanKey>("essential");
  const [loading, setLoading] = useState(true);
  const [upgrading, setUpgrading] = useState<PlanKey | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!authUser || !token) { setLoading(false); return; }
    fetch(`${API_URL}/api/users/${authUser.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.user?.plan) setCurrentPlan(data.user.plan as PlanKey);
      })
      .finally(() => setLoading(false));
  }, [authUser, token]);

  const handlePlanChange = async (planKey: PlanKey) => {
    if (planKey === currentPlan) return;
    setMessage("");
    setUpgrading(planKey);
    try {
      const res = await fetch(`${API_URL}/api/users/${authUser!.id}/plan`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ plan: planKey }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update plan.");
      setCurrentPlan(data.user.plan);
      setMessage(`Successfully switched to the ${data.user.plan} plan!`);
      setTimeout(() => setMessage(""), 4000);
    } catch (err: any) {
      setMessage(err.message);
    } finally {
      setUpgrading(null);
    }
  };

  const getButtonLabel = (planKey: PlanKey) => {
    if (planKey === currentPlan) return "Current Plan";
    const currentIdx = planOrder.indexOf(currentPlan);
    const targetIdx = planOrder.indexOf(planKey);
    return targetIdx > currentIdx ? `Upgrade to ${plans.find(p => p.key === planKey)?.name}` : `Downgrade to ${plans.find(p => p.key === planKey)?.name}`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-container-max mx-auto pb-24 md:pb-8">
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <h1 className="font-headline-lg text-headline-lg text-on-surface mb-4">Choose Your Path to Success</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Elevate your studio's presence on Ceylon Wedding. No commission fees — just a predictable annual subscription to grow your business.
        </p>
        {message && (
          <p className={`mt-4 text-sm font-body-md ${message.includes("Successfully") ? "text-green-600" : "text-red-500"}`}>
            {message}
          </p>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-8 items-start">
        {plans.map((plan, i) => {
          const isCurrent = plan.key === currentPlan;
          const isUpgrading = upgrading === plan.key;
          const currentIdx = planOrder.indexOf(currentPlan);
          const planIdx = planOrder.indexOf(plan.key);
          const isDowngrade = planIdx < currentIdx;

          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={plan.key}
              className={`relative bg-surface rounded-3xl p-8 soft-shadow border-2 transition-transform hover:-translate-y-1 flex flex-col h-full text-center ${
                isCurrent
                  ? "border-primary ring-2 ring-primary/20"
                  : plan.popular
                  ? "border-primary/40"
                  : "border-transparent"
              }`}
            >
              {/* Badges */}
              {isCurrent && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-on-primary px-4 py-1 rounded-full font-label-sm text-[10px] uppercase tracking-widest font-bold">
                  Current Plan
                </div>
              )}
              {!isCurrent && plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-surface-container-highest text-on-surface px-4 py-1 rounded-full font-label-sm text-[10px] uppercase tracking-widest font-bold">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h2 className="font-headline-md text-headline-md text-on-surface mb-2">{plan.name}</h2>
                <p className="font-body-md text-body-md text-on-surface-variant h-10">{plan.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-headline-sm text-headline-sm text-on-surface">LKR</span>
                  <span className="font-headline-xl text-headline-xl font-bold text-on-surface">{plan.price}</span>
                </div>
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mt-1">per year</p>
              </div>

              <button
                onClick={() => handlePlanChange(plan.key)}
                disabled={isCurrent || isUpgrading !== null}
                className={`w-full py-3 rounded-full font-label-sm text-label-sm transition-colors mb-8 cursor-pointer disabled:cursor-default ${
                  isCurrent
                    ? "border border-primary text-primary bg-primary/5 cursor-default"
                    : isDowngrade
                    ? "border border-outline text-on-surface-variant hover:bg-surface-variant"
                    : "bg-primary text-on-primary hover:bg-primary/90"
                }`}
              >
                {isUpgrading ? "Updating..." : getButtonLabel(plan.key)}
              </button>

              <div className="space-y-4 flex-grow text-left">
                <p className="font-label-sm text-label-sm font-semibold uppercase tracking-widest text-on-surface text-center">Included</p>
                <ul className="space-y-3">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary text-xl flex-shrink-0">check_circle</span>
                      <span className="font-body-md text-body-md text-on-surface-variant">{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.notIncluded.length > 0 && (
                  <>
                    <div className="h-px w-full bg-outline-variant my-4"></div>
                    <ul className="space-y-3">
                      {plan.notIncluded.map((feature, j) => (
                        <li key={j} className="flex items-start gap-3 opacity-60">
                          <span className="material-symbols-outlined text-outline text-xl flex-shrink-0">cancel</span>
                          <span className="font-body-md text-body-md text-on-surface-variant line-through">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-16 text-center">
        <p className="font-body-md text-body-md text-on-surface-variant">
          Need help deciding?{" "}
          <a href="#" className="text-primary hover:underline">Contact our vendor support team.</a>
        </p>
      </div>
    </div>
  );
}