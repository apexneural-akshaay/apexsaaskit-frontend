import React from "react";

export default function Hero() {

  // Scroll to Pricing section
  const goToPricing = () => {
    const section = document.getElementById("pricing");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative z-10 max-w-[1440px] w-full px-4 sm:px-12 pb-12 pt-32 mx-auto animate-fade-in">
      <div className="flex justify-between lg:items-center flex-col lg:flex-row gap-12">
        <div className="lg:w-[45%] max-w-[600px] animate-slide-up">
          
          {/* Badge */}
          <div className="text-black1 dark:text-white mb-6 px-4 py-2.5 gap-2 text-sm font-semibold border-2 border-primary/30 bg-primary/5 rounded-full w-fit flex items-center shadow-soft animate-scale-in">
            <span className="text-white bg-gradient-to-r from-primary to-primary-hover py-1 px-3 rounded-full font-bold text-xs uppercase tracking-wide">New</span> 
            <span className="text-black1 dark:text-white">ApexSaaSKit v2 is now available 🚀</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-tight font-extrabold text-black1 dark:text-white mb-6 text-balance">
            Launch Your SaaS <span className="text-black1 dark:text-white">Startup </span>
            <span className="line-through text-gray1 dark:text-gray3 opacity-70">in 3 Month,</span> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-hover"> 1 Day</span>
          </h1>

          {/* Description */}
          <p className="text-gray1 dark:text-gray2 text-lg sm:text-xl font-medium leading-relaxed mb-8">
            This Python boilerplate and SaaS starter kit with pre built modules is all what you need to ship 
            your SaaS, AI tool or a startup in 25 min and start making money FAST
          </p>

          {/* CTA Button */}
          <div className="w-fit">
            <button 
              onClick={goToPricing}
              className="group font-semibold whitespace-nowrap text-base rounded-xl w-full hover:scale-105 active:scale-95 transition-all duration-200 bg-gradient-to-r from-primary to-primary-hover hover:shadow-glow text-white px-8 py-4 shadow-medium"
            >
              <span className="flex items-center justify-center gap-3">
                <span>Get ApexSaaSKit</span>
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 16 16" className="transition-transform group-hover:translate-x-1">
                  <path d="M9.62 3.95361L13.6667 8.00028L9.62 12.0469" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M2.33301 8.00049H13.6663" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </span>
            </button>
          </div>

          {/* Subtext */}
          <p className="mt-6 mb-8 text-sm font-semibold text-gray1 dark:text-gray4 tracking-wide">
            For <span className="text-primary">Developers</span> | <span className="text-primary">Entrepreneurs</span> | <span className="text-primary">No-code lovers</span>
          </p>

          {/* Avatars + Ratings */}
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="flex -space-x-3">
              <div className="inline-block size-12 rounded-full bg-gradient-to-br from-primary to-primary-hover border-2 border-white dark:border-black1 shadow-medium hover:scale-110 hover:z-10 transition-transform" />
              <div className="inline-block size-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 border-2 border-white dark:border-black1 shadow-medium hover:scale-110 hover:z-10 transition-transform" />
              <div className="inline-block size-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 border-2 border-white dark:border-black1 shadow-medium hover:scale-110 hover:z-10 transition-transform" />
              <div className="inline-block size-12 rounded-full bg-gradient-to-br from-pink-500 to-pink-600 border-2 border-white dark:border-black1 shadow-medium hover:scale-110 hover:z-10 transition-transform" />
              <div className="inline-block size-12 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 border-2 border-white dark:border-black1 shadow-medium hover:scale-110 hover:z-10 transition-transform" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-medium text-black1 dark:text-white">
                <span className="font-bold text-primary">60+</span> makers ship faster
              </span>
            </div>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="flex-1 flex items-center justify-center animate-scale-in">
          <div className="relative w-full max-w-[550px] rounded-2xl border border-white dark:border-black1 overflow-hidden shadow-2xl">
            <img 
              src="/hero.png" 
              alt="Integration diagram showing PayPal, n8n, Make, Clerk, Database, Email connections around Your Idea" 
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
