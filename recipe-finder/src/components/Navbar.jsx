import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between">
      <div>
        <Link to="/" className="text-xl font-bold">Recipe Finder</Link>
      </div>

      <div className="space-x-4">
        <Link to="/" className="text-gray-700 hover:text-black">Home</Link>
        <Link to="/about" className="text-gray-700 hover:text-black">About</Link>
        <Link to="/services" className="text-gray-700 hover:text-black">Services</Link>
        <Link to="/contact" className="text-gray-700 hover:text-black">Contact</Link>
      </div>
    </nav>
  )
}
