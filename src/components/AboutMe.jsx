import React from "react";

export default function AboutMe() {
  return (
    <section className="flex justify-center items-center w-full bg-white dark:bg-black1 py-24">
      <div className="max-w-[1440px] w-full px-4 sm:px-12">
        <div className="text-center mb-16">
          <h2 className="text-[42px] leading-[50px] font-bold mb-4 text-black1 dark:text-white">
            About Company
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-full h-96 bg-gray-100 dark:bg-[#222] rounded-lg flex items-center justify-center">
              <p className="text-gray-400">Company Photo</p>
            </div>
          </div>

          <div className="space-y-4 text-base text-[#7B7E83] dark:text-[#808389]">
            <p>
              <span className="text-primary font-semibold">ApexNeural</span> builds cloud, AI, and talent-driven ecosystems for modern businesses. We help teams solve complex challenges, improve efficiency, and adopt future-ready systems.
            </p>

            <p>
              We offer consulting, implementations, managed services, and resource augmentation. Our focus is fast onboarding, reliable delivery, and measurable growth.
            </p>

            <p>
              <span className="text-black1 dark:text-white font-semibold">Our Story</span> — Founded with a vision of “Building Ecosystems Together,” we combine experience in healthcare, IT, and talent solutions to create powerful transformation frameworks.
            </p>

            <ul className="space-y-2">
              <li>
                <span className="text-primary mr-2">1.</span>
                <span className="text-black1 dark:text-white font-semibold">Our Approach</span> — Client-first, collaborative, and tailored to each industry’s needs.
              </li>

              <li>
                <span className="text-primary mr-2">2.</span>
                <span className="text-black1 dark:text-white font-semibold">Our Ecosystem</span> — Strong partnerships with Salesforce, AWS, Azure, and Google Cloud power secure, scalable solutions.
              </li>
            </ul>

            <div className="pt-4">
              <p className="text-black1 dark:text-white font-semibold">
                Our Team — Experts in AI, cloud, data engineering, and digital transformation committed to driving results.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video w-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-card-dark dark:to-borderdark rounded-2xl shadow-hard border-2 border-borderlight dark:border-borderdark overflow-hidden group hover:shadow-glow transition-all duration-300">
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-primary/20 dark:bg-primary/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-primary ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </div>
                <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">Watch Company Video</p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">Learn more about ApexNeural</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-400 dark:text-gray-600 mt-6">
          © 2024 ApexNeural. All Rights Reserved.
        </p>
      </div>
    </section>
  );
}
