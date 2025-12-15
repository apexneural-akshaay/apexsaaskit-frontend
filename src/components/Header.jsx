import React, { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="flex justify-center items-center w-full fixed top-0 z-50 bg-white/80 dark:bg-black1/80 backdrop-blur-md border-b border-borderlight dark:border-borderdark shadow-soft transition-all">
      <div className="max-w-[1440px] w-full flex justify-between items-center gap-4 px-4 sm:px-12 py-4">

        {/* Logo - Removed green box */}
        <a href="/" className="flex items-center gap-1">
          <div className="flex gap-1 items-center">
            <p className="text-black1 dark:text-white text-[20px] leading-[20px] font-semibold">
            🚀ApexSaaSKit
            </p>
            {/* <p className="text-white dark:text-black1 bg-black dark:bg-white font-semibold px-2 rounded-[3px] pb-[3px] pt-[2px] text-[20px] leading-[20px]">
              Fast
            </p> */}
          </div>
        </a>

        {/* NAV LINKS */}
        <div className="hidden lg:block">
          <div className="flex flex-col lg:flex-row lg:items-center gap-x-8 gap-y-6">

            {/* Demo → AboutMe */}
            <a
              href="#aboutme"
              className="text-black1 dark:text-white cursor-pointer hover:text-primary dark:hover:text-primary text-center flex items-center font-semibold text-lg"
            >
              🎥Demo
            </a>

            {/* Pricing → Pricing */}
            <a
              href="#pricing"
              className="text-black1 dark:text-white cursor-pointer hover:text-primary dark:hover:text-primary text-center flex items-center font-semibold text-lg"
            >
              💰Pricing
            </a>

            {/* Feedback → FAQ */}
            <a
              href="#faq"
              className="text-black1 dark:text-white cursor-pointer hover:text-primary dark:hover:text-primary text-center flex items-center font-semibold text-lg"
            >
              📧Feedback
            </a>

          </div>
        </div>

        {/* BUTTONS */}
        <div className="hidden lg:flex gap-8 items-center">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="relative w-16 h-8 rounded-full bg-gray-200 dark:bg-gray-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <span
              className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white dark:bg-primary shadow-md transform transition-transform duration-300 flex items-center justify-center ${
                theme === "dark" ? "translate-x-8" : "translate-x-0"
              }`}
            >
              {theme === "dark" ? (
                <svg
                  className="w-4 h-4 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4 text-yellow-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </span>
          </button>

          {/* Get MicroSaaSFast → Scroll to Pricing */}
          <a
            href="#pricing"
            className="font-semibold whitespace-nowrap text-sm rounded-lg hover:scale-105 active:scale-95 transition-all duration-200 bg-primary hover:bg-primary-hover text-white px-6 py-3 shadow-md hover:shadow-glow"
          >
            <span className="flex items-center justify-center gap-2">
              <span>Get ApexSaaSKit</span>
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 16 16"
                className="transition-transform group-hover:translate-x-1"
              >
                <path
                  d="M9.62 3.95361L13.6667 8.00028L9.62 12.0469"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M2.33301 8.00049H13.6663"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
