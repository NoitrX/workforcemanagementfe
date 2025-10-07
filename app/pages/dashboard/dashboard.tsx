import { Input } from '@heroui/react'
import React from 'react'

function Dashboard() {
  return (
    <div className='text-blue-400'>Dashboard
    
     <div className="flex w-full flex-wrap md:flex-nowrap gap-4">
        <Input label="Email" type="email" />
        <Input label="Email" placeholder="Enter your email" type="email" />
      </div></div>
  )
}

export default Dashboard