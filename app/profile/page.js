"use client"

import React from "react";
import { useSession } from "next-auth/react";
import {useRouter} from "next/navigation";

const Profile = () => {
    const router = useRouter();

  const { data: session } = useSession();

  return (

    <div className="min-h-screen bg-black text-white">

      {/* Cover Image */}
      <div className="relative">

        <img
          src="/cover.jpg"
          alt="Cover"
          className="w-full h-75 object-cover"
        />

        {/* Profile Image */}
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-16">

          <img
            src={session?.user?.image || "/avatar.png"}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-xl"
          />

        </div>

      </div>

      {/* Main Content */}
      <div className="w-[90%] lg:w-[80%] mx-auto mt-24">

        {/* User Info Card */}
        <div className="bg-[#111827] rounded-2xl border border-gray-800 shadow-lg p-8">

          <h1 className="text-3xl font-bold text-center">
            {session?.user?.name || "Tea Lover"}
          </h1>

          <p className="text-gray-400 text-center mt-2">
            {session?.user?.email}
          </p>

          {/* Profile Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

            {/* Username */}
            <div className="flex flex-col">
              <label className="mb-2 text-gray-300 font-semibold">
                Username
              </label>

              <input
                type="text"
                placeholder="Enter username"
                className="bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-yellow-500"
              />
            </div>

            {/* Tea Name */}
            <div className="flex flex-col">
              <label className="mb-2 text-gray-300 font-semibold">
                Tea Stall Name
              </label>

              <input
                type="text"
                placeholder="Pankaj Tea House"
                className="bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-yellow-500"
              />
            </div>

            {/* Favourite Tea */}
            <div className="flex flex-col">
              <label className="mb-2 text-gray-300 font-semibold">
                Favourite Tea
              </label>

              <select
                className="bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-yellow-500"
              >
                <option>Masala Chai</option>
                <option>Green Tea</option>
                <option>Black Tea</option>
                <option>Lemon Tea</option>
                <option>Cold Tea</option>
              </select>
            </div>

            {/* UPI ID */}
            <div className="flex flex-col">
              <label className="mb-2 text-gray-300 font-semibold">
                UPI ID
              </label>

              <input
                type="text"
                placeholder="yourname@upi"
                className="bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-yellow-500"
              />
            </div>

          </div>

          {/* Bio */}
          <div className="mt-8">

            <label className="mb-2 text-gray-300 font-semibold block">
              About Your Tea Journey
            </label>

            <textarea
              rows="5"
              placeholder="Tell supporters about yourself and your chai journey..."
              className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-yellow-500 resize-none"
            ></textarea>

          </div>

          {/* Save Button */}
          <div className="flex justify-center mt-10">

            <button onClick={() => router.push(`/${session.user.email.split("@")[0]}`)} className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-3 rounded-xl transition-all cursor-pointer shadow-lg">
              Save Profile
            </button>

          </div>

        </div>

      </div>

    </div>

  );
};

export default Profile;