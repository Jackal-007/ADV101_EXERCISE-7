'use client'

import Link from 'next/link'
import { FaBookOpen } from 'react-icons/fa'

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/" className="logo">
        <FaBookOpen />
        BookCollection
      </Link>
      <div className="nav-links">
        <Link href="/" className="nav-link">
          Home
        </Link>
        <Link href="/login" className="nav-link">
          Login
        </Link>
        <Link href="/register" className="nav-link">
          Register
        </Link>
      </div>
    </nav>
  )
}