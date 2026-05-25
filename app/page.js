
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";


export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center justify-center text-white min-h-[40vh] ">
        <div className="text-6xl font-bold flex justify-center items-baseline ">Buy me a Chai
          <span><lord-icon
            src="https://cdn.lordicon.com/tonguyuk.json"
            trigger="loop"
            
            style={{ width: "50px", height: "50px" }}
          >
          </lord-icon></span>
        </div>
        <p className="text-lg max-w-md text-center mt-4">
          Support my tea addiction by buying me a cup of chai! Your contribution
          will help fuel my caffeine cravings and keep me going. Thank you for
          your generosity!
        </p>
        <div className="flex gap-4 py-2">
          
          <Link href="/learnmore">
          <button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 gap-4 cursor-pointer">
            Learn More
          </button>
          </Link>
        </div>

      </div>
      <div className="bg-white h-1 opacity-12"></div>

      <div className="text-white container mx-auto py-5">
        <h1 className=" font-bold mb-4 text-white text-2xl text-center">Every Great Idea Starts with Chai</h1>
        <div className="flex gap-5 justify-around my-10">

          <div className="item space-y-5 flex flex-col items-center justify-center">
            <img src="/man.gif" alt="Tea 1" className="w-30 h-30 object-cover rounded-full bg-slate-400" />
            <p className="text-white font-bold text-lg flex flex-col items-center justify-center">Coding With Chai</p>
            <p className="text-center">Fuel your creativity with every sip of chai.</p>
          </div>

          <div className="item space-y-5 flex flex-col items-center justify-center">
            <img src="/coin.gif" alt="Tea 1" className="w-30 h-30 object-cover rounded-full bg-slate-400" />
            <p className="text-white font-bold text-lg flex flex-col items-center justify-center">Every Sip Counts</p>
            <p className="text-center">Support creativity, one sip at a time.</p>
          </div>

          <div className="item space-y-5 flex flex-col items-center justify-center">
            <img src="/group.gif" alt="Tea 1" className="w-30 h-30 object-cover rounded-full bg-slate-400" />
            <p className="text-white font-bold text-lg flex flex-col items-center justify-center">Built for the Community</p>
            <p className="text-center">A community built around conversations and chai.</p>
          </div>

        </div>
      </div>

    </>

  );

}
