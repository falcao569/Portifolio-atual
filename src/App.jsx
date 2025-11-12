import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import NotFound from './pages/NotFound'

export default function App(){
  return (
    <div className='min-h-screen bg-neutral-900 text-white overflow-x-hidden'>
      <Suspense fallback={<div className='p-12'>Loading...</div>}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/case/:id' element={<CaseStudy />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  )
}
