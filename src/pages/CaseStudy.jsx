import React from 'react'
import { useParams, Link } from 'react-router-dom'
import projects from '../data/projects.json'

export default function CaseStudy(){
  const { id } = useParams()
  const project = projects.find(p => p.id === id)
  if(!project) return <div className='p-12'>Case study not found. <Link to='/'>Voltar</Link></div>

  return (
    <div className='px-6 py-12 max-w-5xl mx-auto'>
      <Link to='/' className='underline mb-6 inline-block'>← Voltar</Link>
      <h1 className='text-4xl font-bold'>{project.title}</h1>
      <p className='mt-4 opacity-80'>{project.long}</p>

      <div className='mt-8 grid md:grid-cols-2 gap-6'>
        <div>
          <img src={project.image} alt={project.title} className='rounded-xl shadow-lg w-full object-cover' />
        </div>
        <div className='bg-white/5 p-6 rounded-xl'>
          <h3 className='text-xl font-semibold'>Desafio</h3>
          <p className='mt-2 opacity-80'>{project.challenge}</p>
          <h3 className='text-xl font-semibold mt-4'>Soluções técnicas</h3>
          <ul className='list-disc list-inside mt-2 opacity-80'>
            {project.tech.map(t => <li key={t}>{t}</li>)}
          </ul>
          <h3 className='text-xl font-semibold mt-4'>Resultados</h3>
          <ul className='list-disc list-inside mt-2 opacity-80'>
            {project.results.map((r,i) => <li key={i}>{r}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}
