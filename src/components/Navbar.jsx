import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div className="w-[100%] mx-auto mt-4 bg-gradient-to-br from-gray-900 via-gray-800 to-black backdrop-blur-xl border border-gray-700 rounded-xl p-4 flex items-center justify-between shadow-xl">
      
      <h1 className="text-white text-2xl font-bold">
        🚀 Paste App
      </h1>

      <div className="flex gap-6">
        <NavLink
          to="/"
          className="text-gray-300 hover:text-white px-4 py-2 rounded-lg hover:bg-white transition-all"
        >
          Home
        </NavLink>

        <NavLink
          to="/pastes"
          className="text-gray-300 hover:text-white px-4 py-2 rounded-lg hover:bg-white transition-all"
        >
          Pastes
        </NavLink>
      </div>

    </div>
  )
}

export default Navbar
