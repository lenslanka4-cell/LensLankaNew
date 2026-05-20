# Snapfind (Ceylon Wedding) — Vendor Pricing Plans

> **Document Version:** 1.0  
> **Platform:** Snapfind — Sri Lanka's premier AI-powered wedding vendor marketplace  
> **Audience:** Wedding photographers, videographers, and creative studios

---

## Overview

Snapfind operates on a **subscription-based model**. Vendors pay a fixed annual fee for a tiered plan — there are **no per-booking commissions**. All transactions happen directly between the vendor and the couple. This model aligns with the platform's premium, curated positioning and provides predictable revenue for both Snapfind and its vendor partners.

---

## Pricing Tiers

### Essential — LKR 12,500/yr

| Feature | Details |
|---|---|
| **Target** | New studios establishing an online presence |
| **Studio Profile** | Basic listing with studio name, bio, logo, and contact info |
| **Portfolio** | Up to 10 image uploads |
| **Lead Generation** | Contact form inquiries from couples |
| **Search Visibility** | Standard placement in search results |
| **Analytics** | ❌ Not included |

**Ideal for:** Photographers just starting their wedding business who want a professional online presence without a large investment.

---

### Professional — LKR 28,000/yr *(Most Popular)*

| Feature | Details |
|---|---|
| **Target** | Established studios ready to grow |
| **Everything in Essential** | ✅ Full studio profile + 10 portfolio uploads + contact inquiries |
| **Portfolio** | Full masonry gallery with unlimited uploads |
| **Messaging** | WhatsApp integration for instant client communication |
| **Analytics** | Advanced dashboard — profile views, inquiry sources, conversion tracking |
| **Search Visibility** | Boosted placement in category searches |
| **Badge** | "Professional" trust badge on profile |

**Ideal for:** Active wedding studios looking to increase inquiries and track performance metrics.

---

### Elite — LKR 45,000/yr

| Feature | Details |
|---|---|
| **Target** | Top-tier studios seeking market dominance |
| **Everything in Professional** | ✅ All Professional features |
| **Search Placement** | Premium placement in "Top Wedding Photographers" and featured search results |
| **Badge** | Verified "Featured Studio" badge + priority placement |
| **Support** | Priority 24/7 dedicated support and account manager |
| **Competitor Insights** | Regional trend data and portfolio benchmarking |
| **Promotion** | Featured placement on landing page and category pages |

**Ideal for:** Premium studios that want maximum visibility and are serious about dominating the Sri Lankan wedding market.

---

## Billing

| Term | Discount | Example (Professional) |
|---|---|---|
| **Monthly** | None | LKR 2,800/month (annual commitment required) |
| **Annual** | ~20% savings | LKR 28,000/year |

- All plans are billed annually by default
- Upgrades are pro-rated for the remainder of the billing cycle
- Accepted payment methods: Credit/debit cards, bank transfers (Sri Lanka), MintPay, Genie

---

## Feature Comparison Matrix

| Feature | Essential | Professional | Elite |
|---|---|---|---|
| Studio Profile | ✅ Basic | ✅ Enhanced | ✅ Premium |
| Portfolio Uploads | 10 images | Unlimited | Unlimited |
| Contact Form Inquiries | ✅ | ✅ | ✅ |
| WhatsApp Integration | ❌ | ✅ | ✅ |
| Analytics Dashboard | ❌ | ✅ | ✅ |
| Search Boost | ❌ | ✅ | ✅ Premium |
| Verified Badge | ❌ | ✅ Standard | ✅ Featured |
| Competitor Insights | ❌ | ❌ | ✅ |
| Priority Support | ❌ | ❌ | ✅ 24/7 |
| Landing Page Feature | ❌ | ❌ | ✅ |
| Annual Price | LKR 12,500 | LKR 28,000 | LKR 45,000 |

---

## Upgrade & Downgrade Policy

- **Upgrade:** Available at any time via the vendor dashboard. The remaining balance on the current plan is pro-rated and applied to the new plan.
- **Downgrade:** Takes effect at the next billing cycle. No retroactive refunds.
- **Cancellation:** Vendors can cancel anytime. Access continues until the end of the paid billing period.

---

## Frequently Asked Questions

**Q: Does Snapfind charge a commission on bookings?**  
A: No. Snapfind is 100% subscription-based. You keep every rupee you earn from couples.

**Q: Can I try before I buy?**  
A: A free trial period may be offered periodically. Check the vendor registration flow for current promotions.

**Q: What happens if I exceed my portfolio limit on Essential?**  
A: You'll need to upgrade to Professional or Elite for unlimited uploads. The platform will notify you when you're approaching the limit.

**Q: Can I switch between monthly and annual billing?**  
A: Annual billing is the default. Monthly billing may be introduced in future iterations.

---

## Implementation Notes (for Development)

- **Page route:** `/vendor/packages` (currently a stub at `app/(vendor)/vendor/packages/page.tsx`)
- **Design reference:** `new design/photographer_pricing_plans_no_sidebar_ceylon_wedding/`
- **Design system:** Material Design 3 tokens — see `app/globals.css` for CSS custom properties
- **Typography:** Noto Serif (headings) + Manrope (body/labels)
- **Icons:** Material Symbols Outlined (`material-symbols-outlined`)
- **State:** Pricing data should eventually come from a backend endpoint (MongoDB + Express); for MVP it can be hardcoded
- **Checkout flow:** Needs integration with a payment gateway (future work)

---

## Future Considerations

- Free tier / trial period for new vendors
- Monthly billing option
- Add-on features (e.g., featured listing per event, video portfolio upgrade)
- Dynamic pricing based on location/demand
- Multi-currency support (USD for destination wedding vendors)
