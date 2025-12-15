import React from "react";

export default function SaveMoney() {
  return (
    <section className="flex justify-center items-center w-full bg-white dark:bg-black1 py-0">
      <div className="max-w-[1440px] w-full px-4 sm:px-12">

        {/* Heading */}
        <div className="text-center mt-10 mb-4">
          <h2 className="text-[48px] font-bold text-black1 dark:text-white">
            Save Money
          </h2>
          <p className="text-[#7B7E83] dark:text-[#808389] text-lg mt-3">
            You don’t have to invest an arm and a leg or spend months launching your micro SaaS
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pb-12">

          {/* Card 1 */}
          <div
            className="
              rounded-[20px] bg-white dark:bg-black1 text-black1 dark:text-white 
              border border-[#EA2222]
              flex flex-col justify-between
              transition-all duration-300 hover:scale-[1.03] 
              hover:shadow-xl hover:border-opacity-80 cursor-pointer
            "
          >
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3">Software agency</h3>
              <ul className="space-y-2 text-[#808389] dark:text-[#808389] text-sm">
                <li>Hiring headaches</li>
                <li>Management horror</li>
                <li>Over price</li>
                <li>No guarantee result</li>
              </ul>
            </div>
            <div className="bg-[#EA2222] text-white text-center py-4 text-lg font-semibold rounded-b-[20px]">
              $10,000 - $25,000
            </div>
          </div>

          {/* Card 2 */}
          <div
            className="
              rounded-[20px] bg-white dark:bg-black1 text-black1 dark:text-white 
              border border-[#EA2222]
              flex flex-col justify-between
              transition-all duration-300 hover:scale-[1.03] 
              hover:shadow-xl hover:border-opacity-80 cursor-pointer
            "
          >
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3">No-code</h3>
              <ul className="space-y-2 text-[#808389] dark:text-[#808389] text-sm">
                <li>30 days learning course</li>
                <li>Limitations</li>
                <li>Not your IP</li>
                <li>No SEO</li>
              </ul>
            </div>
            <div className="bg-[#EA2222] text-white text-center py-4 text-lg font-semibold rounded-b-[20px]">
              $34 - $160 / monthly
            </div>
          </div>

          {/* Card 3 */}
          <div
            className="
              rounded-[20px] bg-white dark:bg-black1 text-black1 dark:text-white 
              border border-[#EA2222]
              flex flex-col justify-between
              transition-all duration-300 hover:scale-[1.03] 
              hover:shadow-xl hover:border-opacity-80 cursor-pointer
            "
          >
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3">Personal coding</h3>
              <ul className="space-y-2 text-[#808389] dark:text-[#808389] text-sm">
                <li>Find time</li>
                <li>Identify what needed</li>
                <li>Do not overthink</li>
                <li>Code</li>
              </ul>
            </div>
            <div className="bg-[#EA2222] text-white text-center py-4 text-lg font-semibold rounded-b-[20px]">
              55 hours and your rate: $6,000
            </div>
          </div>

          {/* Card 4 */}
          <div
            className="
              rounded-[20px] bg-white dark:bg-black1 text-black1 dark:text-white 
              border border-green-500
              flex flex-col justify-between
              transition-all duration-300 hover:scale-[1.03] 
              hover:shadow-xl hover:border-opacity-80 cursor-pointer
            "
          >
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2 text-green-500 dark:text-green-400">
                🚀 ApexSaaSKit
                {/* <span className="bg-white dark:bg-black text-black dark:text-white rounded px-1 text-sm">
                  Fast
                </span> */}
              </h3>

              <ul className="space-y-2 text-[#808389] dark:text-[#808389] text-sm">
                <li>Ready to use</li>
                <li>15 min setup</li>
                <li>LIVE in 1 day</li>
              </ul>
            </div>

            <div className="bg-green-600 text-white text-center py-4 text-lg font-semibold rounded-b-[20px]">
              One time $247 payment
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
