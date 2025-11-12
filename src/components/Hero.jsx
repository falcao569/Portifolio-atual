import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Hero(){
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title', { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 })
      gsap.from('.hero-cta', { y: 20, opacity: 0, duration: 0.9, delay: 0.4 })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className='pt-32 pb-12'>
      <div className='max-w-4xl'>
        <h1 className='hero-title text-6xl font-extrabold leading-tight'>Design-driven <span className='text-accent'>front-end</span> development</h1>
        <p className='mt-6 text-lg opacity-90 hero-title'>Eu sou João Paulo — crio sites institucionais, landing pages e experiências interativas com foco em performance.</p>
        <div className='mt-8 flex gap-4 hero-cta'>
          <a href='#work' className='px-6 py-3 bg-primary rounded-full font-semibold'>Ver trabalhos</a>
          <a href='#contact' className='px-6 py-3 border border-white/20 rounded-full'>Fale comigo</a>
        </div>
      </div>
    </section>
  )
}
