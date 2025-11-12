import React, { useEffect, useRef } from 'react'
import projects from '../data/projects.json'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'

export default function Projects(){
  const ref = useRef(null)
  useEffect(() => {
    const cards = ref.current.querySelectorAll('.project-card')
    gsap.from(cards, { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12 })
  }, [])

  return (
    <section id='work' className='mt-16' ref={ref}>
      <h2 className='text-4xl font-semibold mb-6'>Selected Projects</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {projects.map(p => (
          <article key={p.id} className='project-card p-6 bg-white/5 rounded-2xl backdrop-blur-sm'>
            <img data-src={p.image} className='lazyload rounded-md mb-4 w-full object-cover h-44' alt={p.title} loading='lazy' />
            <h3 className='text-xl font-semibold'>{p.title}</h3>
            <p className='mt-2 text-sm opacity-80'>{p.short}</p>
            <div className='mt-4 flex gap-3'>
              <Link to={`/case/${p.id}`} className='text-primary underline'>Case study</Link>
              <a className='underline' href={p.link} target='_blank' rel='noreferrer'>Live</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
