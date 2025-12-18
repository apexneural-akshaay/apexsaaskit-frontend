import React from "react";
import PaymentImg from "../assets/paymentimg.png";

export default function Payments() {
  return (
    <section className="flex justify-center items-center w-full bg-white dark:bg-black1 py-12">
      <div className="max-w-[1440px] w-full px-2 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-full h-96 bg-gray-100 dark:bg-[#222] rounded-lg overflow-hidden">
              <img 
                src={PaymentImg} 
                alt="PayPal Payments Preview" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <h2 className="text-[42px] leading-[50px] font-bold mb-4 text-black1 dark:text-white">
              Payments
            </h2>

            <p className="text-[#7B7E83] dark:text-[#808389] text-base mb-6">
              Let collecting revenue be easy, platforms and user time payment in &lt; 5 minutes
            </p>

            <ul className="space-y-3">
              <li className="text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mr-2">✓</span>
                Webhook to update the subscriptions
              </li>
              <li className="text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mr-2">✓</span>
                Checkout sessions & subscriptions
              </li>
              <li className="text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mr-2">✓</span>
                Return page after payment
              </li>
              <li className="text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mr-2">✓</span>
                Manage subscriptions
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
        </div>
      </div>
    </section>
  );
}
