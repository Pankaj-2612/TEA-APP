"use client"
import React, { useCallback, useEffect } from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import { useRouter } from 'next/navigation';


const Login = () => {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.push("/profile");
    }
  }, [session, router]);

  return(


  <div className="container mx-auto py-10 flex flex-col items-center">

    <h1 className="text-white text-3xl font-bold mb-8 text-center">
      Login to Get Me Tea
    </h1>

    <div className="flex flex-col gap-4 w-full max-w-sm">

      {/* Google */}
      <button
        onClick={() => signIn("google")}
        type="button"
        className="bg-white text-black hover:bg-gray-300 border border-gray-300 font-medium rounded-lg text-sm px-5 py-3 inline-flex items-center justify-center shadow-md transition-all duration-200"
      >
        <img
          src="https://www.svgrepo.com/show/475656/google-color.svg"
          alt="Google"
          className="w-5 h-5 me-3"
        />
        Continue with Google
      </button>

      {/* GitHub */}
      <button
        type="button"
        onClick={() => signIn("github")}
        className="bg-white text-black hover:bg-gray-300 border border-gray-300 font-medium rounded-lg text-sm px-5 py-3 inline-flex items-center justify-center shadow-md transition-all duration-200"
      >
        <svg
          className="w-5 h-5 me-3"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.866-.013-1.7-2.782.605-3.37-1.344-3.37-1.344-.454-1.157-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.03-2.688-.103-.253-.447-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.018 10.018 0 0 0 22 12.017C22 6.484 17.523 2 12 2Z"
            clipRule="evenodd"
          />
        </svg>
        Continue with GitHub
      </button>

      {/* Facebook */}
      <button
        onClick={() => signIn("facebook")}
        type="button"
        className="bg-white text-black hover:bg-gray-300 border border-gray-300 font-medium rounded-lg text-sm px-5 py-3 inline-flex items-center justify-center shadow-md transition-all duration-200"
      >
        <svg
          className="w-5 h-5 me-3 text-blue-600"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M22 12a10 10 0 1 0-11.563 9.88v-6.99H7.898V12h2.539V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46H15.19c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89H13.56v6.99A10 10 0 0 0 22 12Z" />
        </svg>
        Continue with Facebook
      </button>

      {/* Apple */}
      <button
        onClick={() => signIn("apple")}
        type="button"
        className="bg-white text-black hover:bg-gray-300 border border-gray-300 font-medium rounded-lg text-sm px-5 py-3 inline-flex items-center justify-center shadow-md transition-all duration-200"
      >
        <svg
          className="w-5 h-5 me-3"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M16.365 1.43c0 1.14-.465 2.196-1.24 2.99-.84.86-2.21 1.52-3.38 1.43-.15-1.09.44-2.25 1.18-3 .82-.84 2.25-1.45 3.44-1.42Zm4.14 16.24c-.59 1.34-.88 1.94-1.64 3.1-1.06 1.63-2.55 3.67-4.39 3.69-1.64.02-2.06-1.06-4.29-1.05-2.22.01-2.68 1.07-4.32 1.05-1.84-.02-3.25-1.86-4.31-3.49C-1.36 15.91-.5 8.43 3.58 6.16c1.66-.93 3.56-.91 4.66-.91 1.12 0 3.18-.98 5.37-.84.92.04 3.5.37 5.16 2.8-4.53 2.49-3.8 8.94 1.74 10.46Z" />
        </svg>
        Continue with Apple
      </button>

      {/* X/Twitter */}
      <button
        onClick={() => signIn("twitter")}
        type="button"
        className="bg-white text-black hover:bg-gray-300 border border-gray-300 font-medium rounded-lg text-sm px-5 py-3 inline-flex items-center justify-center shadow-md transition-all duration-200"
      >
        <svg
          className="w-5 h-5 me-3"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M18.244 2H21l-6.56 7.5L22.5 22h-6.3l-4.94-6.46L5.6 22H2.84l7-8L1.5 2h6.45l4.46 5.9L18.244 2Z" />
        </svg>
        Continue with X
      </button>

      {/* LinkedIn */}
      <button
        onClick={() => signIn("linkedin")}
        type="button"
        className="bg-white text-black hover:bg-gray-300 border border-gray-300 font-medium rounded-lg text-sm px-5 py-3 inline-flex items-center justify-center shadow-md transition-all duration-200"
      >
        <svg
          className="w-5 h-5 me-3 text-blue-700"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.48 1 4.98 2.12 4.98 3.5ZM.5 8h4V24h-4V8Zm7 0h3.8v2.2h.1c.53-1 1.84-2.2 3.8-2.2 4.06 0 4.8 2.67 4.8 6.14V24h-4v-7.1c0-1.7-.03-3.88-2.37-3.88-2.37 0-2.73 1.85-2.73 3.76V24h-4V8Z" />
        </svg>
        Continue with LinkedIn
      </button>

    </div>
  </div>
  )
    
}

export default Login
