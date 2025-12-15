import React from "react";

export default function Pricing() {
  return (
    <section className="flex justify-center items-center w-full bg-white dark:bg-black1 py-12">
      <div className="max-w-[1440px] w-full px-4 sm:px-12">
        <div className="max-w-[600px] mx-auto mb-16 text-center">
          <h2 className="text-[42px] leading-[50px] font-bold mb-4 text-black1 dark:text-white">
            Get ApexSaaSKit
          </h2>
          <p className="text-[#7B7E83] dark:text-[#808389] text-lg font-medium">
            One-time payment. Lifetime access. All modules included. Free updates forever.
          </p>
        </div>

        <div className="flex gap-8 items-stretch justify-center flex-col lg:flex-row">
          {/* Starter Plan */}
          <div className="relative max-w-[380px] w-full border-2 border-borderlight dark:border-borderdark rounded-2xl bg-white dark:bg-card-dark p-8 hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-black1 dark:text-white mb-2">Starter</h3>
              <p className="text-[#7B7E83] dark:text-[#808389] text-base">Perfect for getting started</p>
            </div>
            <div className="mb-6">
              <span className="text-5xl font-bold text-black1 dark:text-white">$99</span>
              <span className="text-[#7B7E83] dark:text-[#808389] text-lg ml-2">one-time</span>
            </div>
            <button className="w-full font-semibold text-sm rounded-xl hover:scale-105 active:scale-95 transition-all duration-200 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white px-6 py-4 mb-8 shadow-md hover:shadow-lg">
              Get Started
            </button>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>All basic modules</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Stripe payments</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Email integration</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>SEO setup</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Free updates</span>
              </li>
            </ul>
          </div>

          {/* Pro Plan - Featured */}
          <div className="relative max-w-[380px] w-full border-2 border-primary rounded-2xl bg-gradient-to-b from-white to-primary/5 dark:from-card-dark dark:to-primary/10 p-8 shadow-hard hover:shadow-glow transition-all duration-300 scale-105 lg:scale-110">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-gradient-to-r from-primary to-primary-hover text-white px-6 py-2 rounded-full text-sm font-bold shadow-medium animate-pulse">✨ Most Popular</span>
            </div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-black1 dark:text-white mb-2">Pro</h3>
              <p className="text-[#7B7E83] dark:text-[#808389] text-base">Everything you need to launch</p>
            </div>
            <div className="mb-6">
              <span className="text-5xl font-bold text-black1 dark:text-white">$199</span>
              <span className="text-[#7B7E83] dark:text-[#808389] text-lg ml-2">one-time</span>
            </div>
            <button className="w-full font-semibold text-sm rounded-xl hover:scale-105 active:scale-95 transition-all duration-200 bg-gradient-to-r from-primary to-primary-hover hover:shadow-glow text-white px-6 py-4 mb-8 shadow-lg">
              Get Pro
            </button>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Everything in Starter</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>PostgreSQL + Prisma</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>n8n & Make integration</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>WordPress CMS</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Full documentation</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Priority support</span>
              </li>
            </ul>
          </div>

          {/* Enterprise Plan
          <div className="relative max-w-[380px] w-full border-2 border-borderlight dark:border-borderdark rounded-2xl bg-white dark:bg-card-dark p-8 hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-black1 dark:text-white mb-2">Enterprise</h3>
              <p className="text-[#7B7E83] dark:text-[#808389] text-base">For serious builders</p>
            </div>
            <div className="mb-6">
              <span className="text-5xl font-bold text-black1 dark:text-white">$399</span>
              <span className="text-[#7B7E83] dark:text-[#808389] text-lg ml-2">one-time</span>
            </div>
            <button className="w-full font-semibold text-sm rounded-xl hover:scale-105 active:scale-95 transition-all duration-200 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white px-6 py-4 mb-8 shadow-md hover:shadow-lg">
              Get Enterprise
            </button>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Everything in Pro</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Advanced integrations</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Custom modules</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>White-label options</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>1-on-1 onboarding</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Lifetime support</span>
              </li>
            </ul>
          </div> */}
        </div>
      </div>
    </section>
  );
}
