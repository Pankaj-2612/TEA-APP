"use client";

import React from "react";

const LearnMore = () => {
  return (
    <div className="min-h-screen text-white px-6 py-12 flex flex-col items-center">

      <h1 className="text-4xl font-bold text-yellow-400 mb-6">
         About Get Me Tea
      </h1>

      <p className="text-gray-300 max-w-2xl text-center leading-relaxed text-2xl">
        Get Me Tea is a creator support platform where users can support their
        favorite creators by buying them a virtual cup of tea .
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3 w-full max-w-5xl">

        <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">
          <h2 className="text-2xl font-bold text-yellow-400 mb-2"> Easy Payments</h2>
          <p className="text-gray-400 text-lg">
            Support creators instantly using Razorpay with secure payments.
          </p>
        </div>

        <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">
          <h2 className="text-2xl font-bold text-yellow-400 mb-2"> Creator Profiles</h2>
          <p className="text-gray-400 text-lg">
            Each creator gets a unique page with supporters & messages.
          </p>
        </div>

        <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">
          <h2 className="text-2xl font-bold text-yellow-400 mb-2"> Support System</h2>
          <p className="text-gray-400 text-lg">
            Fans can send messages along with payments to encourage creators.
          </p>
        </div>

      </div>

      

    </div>
  );
};

export default LearnMore;