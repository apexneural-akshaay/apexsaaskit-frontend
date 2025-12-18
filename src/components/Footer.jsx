import React from "react";

export default function Footer() {
  return (
    <footer className="flex justify-center items-center w-full bg-gray-50 dark:bg-black1 border-t border-borderlight dark:border-borderdark py-8">
      <div className="max-w-[1440px] w-full px-4 sm:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">

          {/* Logo Section */}
          <div className="flex items-center gap-1">
            <div className="flex gap-1 items-center">
              <p className="text-black1 dark:text-white text-[18px] font-semibold">
                🚀ApexSaaSKit
              </p>
              {/* <p className="text-white dark:text-black1 bg-black dark:bg-white font-semibold px-2 rounded-[3px] text-[18px]">
                Fast
              </p> */}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <a href="#aboutme" className="text-[#7B7E83] dark:text-[#808389] hover:text-primary transition-colors">
              Demo
            </a>
            <a href="#pricing" className="text-[#7B7E83] dark:text-[#808389] hover:text-primary transition-colors">
              Pricing
            </a>
            <a href="#faq" className="text-[#7B7E83] dark:text-[#808389] hover:text-primary transition-colors">
              Feedback
            </a>
            <a href="#" className="text-[#7B7E83] dark:text-[#808389] hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#7B7E83] dark:text-[#808389] hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>

          {/* Social Icons */}
<div className="flex items-center gap-2">
{/* LinkedIn */}
<a
  href="https://www.linkedin.com/company/apexneural/posts/?feedView=all"
  target="_blank"
  rel="noopener noreferrer"
  className="w-8 h-8 rounded-full bg-gray1/10 dark:bg-gray2/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
>
  <svg
    className="w-4 h-4 text-black1 dark:text-white"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 
    2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 
    19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.79-1.75-1.764 
    0-.974.784-1.764 1.75-1.764s1.75.79 1.75 1.764c0 .974-.784 
    1.764-1.75 1.764zm13.5 11.268h-3v-5.604c0-1.337-.027-3.058-1.863-3.058
    -1.863 0-2.149 1.454-2.149 2.958v5.704h-3v-10h2.881v1.367h.041
    c.401-.761 1.379-1.562 2.838-1.562 3.036 0 3.6 2 3.6 4.604v5.591z" />
  </svg>
</a>

{/* Website */}
<a
  href="https://website.apexneural.cloud/"
  target="_blank"
  rel="noopener noreferrer"
  className="w-8 h-8 rounded-full bg-gray1/10 dark:bg-gray2/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
>
  <svg className="w-4 h-4 text-black1 dark:text-white" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 
    10-4.477 10-10S17.523 2 12 2zm6.93 6h-3.09a15.72 
    15.72 0 00-1.09-3.16A8.04 8.04 0 0118.93 8zM12 4.07
    c.84 1.16 1.49 2.6 1.9 4.93h-3.8c.41-2.33 1.06-3.77 1.9-4.93zM5.07 8
    a8.04 8.04 0 014.18-3.16A15.72 15.72 0 008.16 8H5.07zM4.07 12
    c0-.69.08-1.36.23-2h3.47c-.07.66-.11 1.32-.11 2s.04 1.34.11 2H4.3
    c-.15-.64-.23-1.31-.23-2zm1 4h3.09c.27 1.12.65 2.19 1.09 3.16
    A8.04 8.04 0 015.07 16zM12 19.93c-.84-1.16-1.49-2.6-1.9-4.93h3.8
    c-.41 2.33-1.06 3.77-1.9 4.93zM14.75 19.16c.44-.97.82-2.04 1.09-3.16
    h3.09a8.04 8.04 0 01-4.18 3.16zM16.32 14c.07-.66.11-1.32.11-2
    s-.04-1.34-.11-2h3.47c.15.64.23 1.31.23 2s-.08 1.36-.23 2h-3.47z"/>
  </svg>
</a>

{/* GitHub */}
<a
  href="https://github.com/"
  target="_blank"
  rel="noopener noreferrer"
  className="w-8 h-8 rounded-full bg-gray1/10 dark:bg-gray2/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
>
  <svg className="w-4 h-4 text-black1 dark:text-white" fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017
    c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483
    0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343
    -.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608
    1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832
    .092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951
    0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65
    0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004
    1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027
    .546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688
    0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855
    0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482
    A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    clipRule="evenodd" />
  </svg>
</a>

</div>

        </div>

        {/* Footer bottom */}
        <div className="mt-6 pt-4 border-t border-borderlight dark:border-borderdark text-center">
          <p className="text-gray1 dark:text-gray2 text-sm font-medium">
            © 2025 <span className="font-bold text-black1 dark:text-white">ApexSaaSKit</span>. All rights reserved.
          </p>
          <p className="text-gray1 dark:text-gray2 text-xs mt-1">
            Made with ❤️ for developers and entrepreneurs
          </p>
          
        </div>
      </div>
    </footer>
  );
}
