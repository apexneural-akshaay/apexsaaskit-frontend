import React from "react";
import DbImg from "../assets/dbimg.png";

export default function Database() {
  return (
    <section className="flex justify-center items-center w-full bg-white dark:bg-black1 py-12">
      <div className="max-w-[1440px] w-full px-2 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-[42px] leading-[50px] font-bold mb-4 text-black1 dark:text-white">
              Database ORM
            </h2>

            <p className="text-[#7B7E83] dark:text-[#808389] text-base mb-6">
              Easy tables for your fast boost & future scalability
            </p>

            <ul className="space-y-3">
              <li className="text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mr-2">✓</span>
                PostgreSQL (project)
              </li>
              <li className="text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mr-2">✓</span>
                User Signup
              </li>
              <li className="text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mr-2">✓</span>
                Database scheme with Prisma
              </li>
              <li className="text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mr-2">✓</span>
                Ready data transaction
              </li>
            </ul>

            {/* Get access now → scroll to #pricing */}
<button
  onClick={() => {
    const pricing = document.getElementById("pricing");
    if (pricing) {
      pricing.scrollIntoView({ behavior: "smooth" });
    }
  }}
  className="mt-8 font-semibold text-sm rounded-lg bg-primary text-white px-6 py-3 hover:bg-primary/90 transition-all"
>
  Get access now
</button>

{/* Check code → go to # */}
<button
  onClick={() => {
    window.location.href = "#";
  }}
  className="ml-4 mt-8 font-semibold text-sm rounded-lg border border-primary text-primary px-6 py-3 hover:bg-primary/10 transition-all"
>
  Check code
</button>

          </div>

          <div>
            <div className="w-full h-96 bg-gray-100 dark:bg-[#222] rounded-lg overflow-hidden">
              <img 
                src={DbImg} 
                alt="Database ORM Preview" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
