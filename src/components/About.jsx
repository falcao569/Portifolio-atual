import React from 'react'
export default function About(){
  return (
    <section id='about' className='mt-24'>
      <h2 className='text-4xl font-semibold mb-6'>About Me</h2>
      <div className='grid md:grid-cols-3 gap-6 items-center'>
        <div className='md:col-span-2'>
          <p className='text-lg opacity-90'>Sou desenvolvedor front-end com experiência em WordPress, Elementor, e criação de experiências ricas com WebGL e animações. Gosto de entregar interfaces elegantes e performáticas.</p>
          <ul className='mt-4 list-disc list-inside opacity-80'>
            <li>HTML5, CSS3, JavaScript ES6+</li>
            <li>React, Vite, Tailwind</li>
            <li>Three.js — efeitos e cenas 3D</li>
            <li>WordPress + Elementor — integrações e temas</li>
          </ul>
        </div>
        <div className='bg-white/5 p-4 rounded-xl text-center'>
          <img src='/assets/avatar.jpg' alt='João Paulo' className='w-40 h-40 rounded-full mx-auto object-cover' />
          <p className='mt-4 font-semibold'>João Paulo</p>
          <p className='text-sm opacity-80'>Front-end Developer</p>
        </div>
      </div>
    </section>
  )
}
