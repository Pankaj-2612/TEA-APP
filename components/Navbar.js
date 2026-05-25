"use client"
import React from 'react'
import Link from 'next/link'
import { useSession, signIn, signOut } from "next-auth/react"


const Navbar = () => {
  const { data: session } = useSession()
  


  return (

    <nav className="flex items-center justify-around flex-wrap bg-blue-950 p-2">
      <Link href="/">
      <div className="logo font-bold text-lg text-white flex items-center ">Get Me Tea
        <span><lord-icon
          src="https://cdn.lordicon.com/tonguyuk.json"
          trigger="loop"

          style={{ width: "50px", height: "50px" }}
        >
        </lord-icon></span>
      </div>
      </Link>
      <div className="flex items-center gap-5">
        {session && (<span className="text-white">
          Welcome , {session.user.email}
        </span>
        )}
        

        {session && 
          <button onClick={() => signOut({ callbackUrl: "/" })} className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 cursor-pointer">Logout</button>
          }

          {session &&
          <Link href="/profile">
            <button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 cursor-pointer">Profile</button>
          </Link>}

        {!session &&

          <Link href="/login">
            <button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 cursor-pointer">Login</button>
          </Link>}

      </div>
    </nav>


  )
}

export default Navbar
