import React from "react";

export default function Features() {
  return (
    <section className="flex justify-center items-center w-full bg-white dark:bg-black1 py-24">
      <div className="max-w-[1100px] w-full px-4">

        {/* Title */}
        <div className="max-w-[650px] mx-auto mb-16 text-center">
          <h2 className="text-5xl font-bold text-black1 dark:text-white mb-4">
            Ship SaaS Fast
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            No need to write the SaaS wrapper code anymore, just add your idea,
            script, no-code tool inside and go live now
          </p>
        </div>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-10 relative">

          {/* Left – Software Development */}
          <div className="relative flex-1 bg-white dark:bg-[#111] border border-red-500 dark:border-red-600 rounded-2xl px-6 py-8 shadow-lg">
            <h3 className="text-xl font-semibold text-black1 dark:text-white mb-6">
              Software development
            </h3>

            <div className="space-y-3">
              {[
                ["+ 15 hrs", "to code Auth & User Profile"],
                ["+ 3 hrs", "to setup & design Email"],
                ["+ 8 hrs", "to setup PayPal, Payments, Webhooks"],
                ["+ 4 hrs", "WordPress SEO Blogging"],
                ["+ 2 hrs", "DB setup"],
              ].map(([time, text], idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <span className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-bold whitespace-nowrap">
                    {time}
                  </span>
                  <p className="text-gray-800 dark:text-white text-sm sm:text-base">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold text-sm transition-colors">
                = 32 HOURS OF PROBLEMS
              </button>
            </div>
          </div>

          {/* VS Divider (Desktop) */}
          <div className="hidden lg:flex flex-col items-center justify-center px-4">
            <div className="h-24 w-px border-l border-dashed border-gray-600 mb-2"></div>
            <span className="text-4xl font-extrabold text-gray-500">Vs</span>
            <div className="h-24 w-px border-l border-dashed border-gray-600 mt-2"></div>
          </div>

          {/* Right – MicroSaasFast */}
          <div className="relative flex-1 bg-white dark:bg-[#111] border border-green-500 dark:border-green-600 rounded-2xl px-6 py-8 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <h3 className="text-xl font-semibold text-black1 dark:text-white">
                ApexSaaSKit
              </h3>
              {/* <span className="bg-black1 dark:bg-white text-white dark:text-black font-bold text-sm px-2 py-0.5 rounded">
                Fast
              </span> */}
            </div>

            <div className="space-y-3">
              {[
                "Auth & User Profile",
                "Email setup & design",
                "PayPal, Payments, Webhooks",
                "WordPress SEO Blogging",
                "DB setup",
              ].map((text, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <span className="text-green-500 text-lg">✔</span>
                  <p className="text-gray-800 dark:text-white text-sm sm:text-base">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold text-sm transition-colors">
                = 15 MIN SETUP
              </button>
            </div>
          </div>

          {/* VS Mobile */}
          <div className="lg:hidden flex items-center justify-center my-6">
            <span className="text-3xl font-bold text-gray-500">Vs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
