import React from 'react'
import { Link } from 'react-router-dom'
export default function Header(){
  return (
    <header className='absolute top-6 left-6 right-6 z-30 flex justify-between items-center'>
      <div className='flex items-center gap-4'>
        <img src='/assets/logo.svg' alt='logo' className='w-12 h-12' />
        <div className='text-lg font-bold'>João Paulo</div>
      </div>
      <nav className='space-x-6'>
        <a href='#work' className='opacity-80 hover:opacity-100'>Work</a>
        <a href='#about' className='opacity-80 hover:opacity-100'>About</a>
        <a href='#contact' className='opacity-80 hover:opacity-100'>Contact</a>
      </nav>
    </header>
  )
}
