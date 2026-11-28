'use client'

import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen w-full min-w-0">
      <Navbar />
      <main className="flex-grow pt-16 w-full min-w-0">{children}</main>
      <Footer />
    </div>
  )
}