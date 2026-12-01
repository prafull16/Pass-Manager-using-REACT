import React from 'react'

const Footer = () => {
  return (
    <div className='bg-slate-800 text-white flex flex-col justify-center items-center w-full py-2'>
      <div className='logo font-bold text-white text-xl'>
        <span className='text-green-500'>&lt;</span>
        <span>Pass</span>
        <span className='text-green-500'>OP/&gt;</span>
      </div>
      <div className='text-sm text-gray-300 mt-0.5'>
        Made with React &amp; LocalStorage
      </div>
    </div>
  )
}

export default Footer
