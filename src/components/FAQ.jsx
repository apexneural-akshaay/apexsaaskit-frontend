import React, { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is ApexSaaSKit?",
      answer: "ApexSaaSKit is a python boilerplate with all the essential modules pre-built for launching your SaaS, AI tool, or startup in record time. It includes authentication, payments, database, SEO, and more."
    },
    {
      question: "Do I get lifetime updates?",
      answer: "Yes! You get lifetime access to all updates and new features we add to the boilerplate. No recurring fees, ever."
    },
    {
      question: "What tech stack does it use?",
      answer: "Python, TypeScript, TailwindCSS, PostgreSQL, Prisma, PayPal, and more. All modern, production-ready technologies."
    },
    {
      question: "Can I use it for multiple projects?",
      answer: "Yes, with the Pro and Enterprise plans, you can use the boilerplate for unlimited projects."
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 30-day money-back guarantee. If you're not satisfied, we'll refund you in full, no questions asked."
    },
    {
      question: "Is there documentation?",
      answer: "Yes, we provide comprehensive documentation covering setup, deployment, and customization of all modules."
    }
  ];

  return (
    <section className="flex justify-center items-center w-full bg-white dark:bg-black1 py-24">
      <div className="max-w-[900px] w-full px-4 sm:px-12">
        <div className="text-center mb-16">
          <h2 className="text-[42px] leading-[50px] font-bold mb-4 text-black1 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-gray1 dark:text-gray2 text-lg font-medium">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-2 border-borderlight dark:border-borderdark rounded-2xl bg-white dark:bg-card-dark overflow-hidden hover:shadow-medium transition-all duration-300 animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 dark:hover:bg-borderdark/30 transition-all duration-200 group"
              >
                <span className="text-lg font-semibold text-black1 dark:text-white pr-4 group-hover:text-primary transition-colors">
                  {faq.question}
                </span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-primary/10 group-hover:bg-primary transition-all duration-300 ${openIndex === index ? "rotate-180 bg-primary" : ""}`}>
                  <svg
                    className={`w-5 h-5 flex-shrink-0 transition-colors ${openIndex === index ? "text-white" : "text-primary group-hover:text-white"}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 text-base text-gray1 dark:text-gray2 leading-relaxed animate-fade-in">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
