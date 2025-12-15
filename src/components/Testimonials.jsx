import React from "react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Alex Johnson",
      role: "Founder @ StartupCo",
      content: "ApexSaaSKit saved me weeks of development time. The Stripe integration alone was worth it. Launched my SaaS in 2 days!",
      rating: 5
    },
    {
      name: "Sarah Chen",
      role: "Indie Hacker",
      content: "Best investment I made this year. The code quality is excellent and the documentation is crystal clear. Highly recommend!",
      rating: 5
    },
    {
      name: "Mike Rodriguez",
      role: "Developer",
      content: "Finally, a boilerplate that actually works out of the box. No more spending hours on authentication and payments setup.",
      rating: 5
    }
  ];

  return (
    <section className="flex justify-center items-center w-full bg-white dark:bg-black1 py-24">
      <div className="max-w-[1440px] w-full px-4 sm:px-12">
        <div className="max-w-[600px] mx-auto mb-16 text-center">
          <h2 className="text-[42px] leading-[50px] font-bold mb-4 text-black1 dark:text-white">
            Loved by makers
          </h2>
          <p className="text-[#7B7E83] dark:text-[#808389] text-lg font-medium">
            Join 60+ makers who are shipping faster with ApexSaaSKit
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="border border-[#222] dark:border-[#222] rounded-[20px] bg-white dark:bg-[#0C0E14] p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-base text-[#7B7E83] dark:text-[#808389] mb-4">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray1" />
                <div>
                  <p className="text-sm font-semibold text-black1 dark:text-white">{testimonial.name}</p>
                  <p className="text-xs text-[#7B7E83] dark:text-[#808389]">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

