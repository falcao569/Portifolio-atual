import React from 'react'
import Header from '../shared/Header'
import ThreeBgLazy from '../shared/ThreeBgLazy'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import About from '../components/About'
import Contact from '../components/Contact'

export default function Home(){
  return (
    <div>
      <ThreeBgLazy />
      <Header />
      <main className='relative z-20 px-6 py-24 max-w-7xl mx-auto'>
        <Hero />
        <Projects />
        <About />
        <Contact />
        <footer className='mt-24 text-sm opacity-60'>© {new Date().getFullYear()} João Paulo — All rights reserved.</footer>
      </main>
    </div>
  )
}
