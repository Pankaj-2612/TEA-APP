"use client"
import React from "react";
import { useSession } from "next-auth/react";
import Script from "next/script";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";




const Username = () => {
  const params = useParams();

  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [SupporterName, setSupporterName] = useState("");
  const [payments, setPayments] = useState([]);
  

  const { data: session } = useSession();

  const fetchPayments = async () => {
    const res = await fetch(`/api/payment?username=${params.username}`);
    const data = await res.json();
    setPayments(data.payments || []);
  };

  useEffect(() => {
    fetchPayments();
  }, [params.username]);

  const handlePayment = async () => {

    const options = {

      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,

      amount: Number(amount) * 100,

      currency: "INR",

      name: SupporterName,

      description: "Support With Tea",

      image: session?.user?.image,

      handler: async function (response) {

        const paymentData = {

          name: SupporterName,

          amount: amount * 100,

          to_user: params.username,

          message: message,

          payment_id: response.razorpay_payment_id

        };

        const res = await fetch("/api/payment", {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(paymentData)

        });

        const data = await res.json();
        console.log(paymentData);
        console.log(data);

        if (data.success) {
          fetchPayments();
          setSupporterName("");
          setAmount("");
          setMessage("");
          toast.success("Payment successful!");
        } else {
          toast.error("Payment failed. Please try again.");
        }

      },

      prefill: {
        name: session?.user?.name,
        email: session?.user?.email,
      },

      theme: {
        color: "#eab308",
      },
    };

    const rzp = new window.Razorpay(options);

    rzp.open();
  };
  return (
    <>
      <div className="w-full">

        {/* Cover Image */}
        <div className="relative">
          <img
            src="/cover.jpg"
            alt="Cover Image"
            className="w-full h-[280] object-cover"
          />

          {/* Profile Picture */}
          <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-16">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">


              <img
                src={session?.user?.image || "https://images.unsplash.com/photo-1542181961-9590d0c79dab?auto=format&fit=crop&w=300&q=80"}
                alt="Profile"
                className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-xl"
              />

            </div>
          </div>
        </div>


        <div className="mt-20 text-center">
          <h1 className="text-white text-2xl font-bold">
            {session?.user?.name}
          </h1>
          <p className="text-gray-400">
            Brewing happiness one cup at a time ☕
          </p>
        </div>

      </div>

      <div className="w-[90%] lg:w-[80%] mx-auto mt-10 px-4 flex flex-col lg:flex-row gap-8">





        {/* Supporters Table */}
        <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800 shadow-lg w-full lg:w-3/4 mb-4">

          <h2 className="text-2xl font-bold text-white mb-6">
            Recent Supporters
          </h2>

          {/* Scrollable Table Container */}
          <div className="max-h-56 overflow-y-auto pr-2 no-scrollbar ">

            <table className="w-full text-left text-white">

              <thead className="sticky top-0 bg-[#111827]">
                <tr className="border-b border-gray-700">
                  <th className="py-3">Name</th>
                  <th className="py-3">Amount</th>
                  <th className="py-3">Message</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
                
                {/* get the data from the Db */}

              <tbody>
                {payments.map((p, i) => (
                  <tr key={i} className="border-b border-gray-800">
                    <td className="py-4">{p.name}</td>
                    <td className="py-4 text-green-400">₹{p.amount / 100}</td>
                    <td className="py-4">{p.message}</td>
                    <td className="py-4">{p.status}</td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>

        </div>
        {/* Razorpay Section */}
        <div className="bg-[#111827]  p-6 rounded-2xl border border-gray-800 shadow-lg w-full lg:w-1/4 flex flex-col justify-center items-center h-fit mb-4">

          <h2 className="text-2xl font-bold text-white mb-4 text-center">
            Support Me With Tea
          </h2>

          <input
            type="text"
            placeholder="Your Name"
            value={SupporterName}
            onChange={(e) => setSupporterName(e.target.value)}
            className="w-full mb-4 px-4 py-3 rounded-xl bg-black text-white border border-gray-700 outline-none"
          />

          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full mb-4 px-4 py-3 rounded-xl bg-black text-white border border-gray-700 outline-none"
          />

          <textarea
            placeholder="Write a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full mb-4 px-4 py-3 rounded-xl bg-black text-white border border-gray-700 outline-none resize-none"
          />

          <button onClick={handlePayment} className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-xl transition-all cursor-pointer">
            Pay with Razorpay
          </button>

        </div>
      </div>

      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} closeOnClick pauseOnHover draggable pauseOnFocusLoss />
    </>
  );
};

export default Username;