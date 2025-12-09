'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { FaBook, FaSignOutAlt, FaStar, FaCalendarAlt, FaChartBar } from 'react-icons/fa'

export default function DashboardPage() {
  const router = useRouter()
  const [userName, setUserName] = useState('')
  const [userEmail, setUserEmail] = useState('')

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    const name = localStorage.getItem('userName')
    const email = localStorage.getItem('userEmail')

    if (!isLoggedIn) {
      router.push('/login')
    } else {
      setUserName(name || 'Reader')
      setUserEmail(email || '')
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userName')
    localStorage.removeItem('userEmail')
    router.push('/login')
  }

  return (
    <div className="dashboard-container">
      <div className="welcome-message">
        <h1>Welcome back, {userName}!</h1>
        <p>Email: {userEmail}</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
        <button onClick={handleLogout} className="logout-button">
          <FaSignOutAlt /> Logout
        </button>
      </div>

      <h2>Your Book Collection</h2>
      <p>Track and manage your reading journey</p>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <FaBook size={24} style={{ marginBottom: '1rem', color: '#4f46e5' }} />
          <h3>Total Books</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4f46e5' }}>0</p>
          <p>Books in your collection</p>
        </div>

        <div className="dashboard-card">
          <FaStar size={24} style={{ marginBottom: '1rem', color: '#f59e0b' }} />
          <h3>Favorites</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f59e0b' }}>0</p>
          <p>Books marked as favorite</p>
        </div>

        <div className="dashboard-card">
          <FaCalendarAlt size={24} style={{ marginBottom: '1rem', color: '#10b981' }} />
          <h3>Reading Goal</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981' }}>0/12</p>
          <p>Books read this year</p>
        </div>

        <div className="dashboard-card">
          <FaChartBar size={24} style={{ marginBottom: '1rem', color: '#8b5cf6' }} />
          <h3>Statistics</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#8b5cf6' }}>0</p>
          <p>Pages read this month</p>
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button className="auth-button" style={{ padding: '0.75rem 1.5rem' }}>
            Add New Book
          </button>
          <button className="auth-button" style={{ padding: '0.75rem 1.5rem', background: '#10b981' }}>
            View All Books
          </button>
          <button className="auth-button" style={{ padding: '0.75rem 1.5rem', background: '#f59e0b' }}>
            Set Reading Goal
          </button>
        </div>
      </div>
    </div>
  )
}