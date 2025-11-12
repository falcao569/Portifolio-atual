import React, { useRef, useState } from 'react'
import emailjs from 'emailjs-com'

export default function Contact(){
  const formRef = useRef(null)
  const [status, setStatus] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const serviceId = 'YOUR_SERVICE_ID'
    const templateId = 'YOUR_TEMPLATE_ID'
    const userId = 'YOUR_USER_ID'
    emailjs.sendForm(serviceId, templateId, formRef.current, userId)
      .then(() => setStatus('SENT'), () => setStatus('ERROR'))
  }

  return (
    <section id='contact' className='mt-24'>
      <h2 className='text-3xl font-semibold mb-4'>Get in touch</h2>
      <div className='grid md:grid-cols-2 gap-6'>
        <form ref={formRef} onSubmit={handleSubmit} className='bg-white/5 p-6 rounded-xl'>
          <label className='block'>Name<input name='from_name' required className='w-full mt-2 p-3 rounded bg-transparent border border-white/10'/></label>
          <label className='block mt-4'>Email<input name='reply_to' type='email' required className='w-full mt-2 p-3 rounded bg-transparent border border-white/10'/></label>
          <label className='block mt-4'>Message<textarea name='message' required className='w-full mt-2 p-3 rounded bg-transparent border border-white/10 h-32'/></label>
          <button className='mt-4 px-6 py-3 bg-primary rounded-full' type='submit'>Send</button>
          {status === 'SENT' && <p className='mt-3 text-green-400'>Message sent!</p>}
          {status === 'ERROR' && <p className='mt-3 text-rose-400'>Error sending message.</p>}
        </form>
        <div className='p-6 rounded-xl bg-white/5'>
          <h3 className='font-semibold'>Contact info</h3>
          <p className='mt-2 opacity-80'>Email: <a className='underline' href='mailto:joaopaulo@example.com'>joaopaulo@example.com</a></p>
          <p className='mt-2 opacity-80'>Location: São Paulo, Brazil</p>
          <div className='mt-6'>
            <h4 className='font-semibold'>Resume</h4>
            <a href='/assets/resume.pdf' className='underline mt-2 inline-block'>Download</a>
          </div>
        </div>
      </div>
    </section>
  )
}
