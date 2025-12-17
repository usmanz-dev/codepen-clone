import React from 'react'

function Navbar() {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-[#020617] border-b border-gray-800">
      <img
        className="w-36"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-xoZKZxF68pIVPmw4_Bv_XzhEIUYnbb_IVQ&s"
        alt="logo"
      />
      <span className="text-gray-400 text-sm hidden sm:block">
        Live Code Editor
      </span>
    </div>
  )
}

export default Navbar
