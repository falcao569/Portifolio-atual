import React, { lazy, Suspense } from 'react'
const ThreeBg = lazy(() => import('./ThreeBg'))

export default function ThreeBgLazy(){
  return (
    <Suspense fallback={<div aria-hidden='true'/>}>
      <ThreeBg />
    </Suspense>
  )
}
