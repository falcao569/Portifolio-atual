import React from 'react'
import { Link } from 'react-router-dom'
export default function NotFound(){
  return (
    <div className='p-12'>
      <h2 className='text-3xl'>Página não encontrada</h2>
      <Link to='/' className='underline mt-4 inline-block'>Voltar</Link>
    </div>
  )
}
