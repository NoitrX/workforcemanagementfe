import React from 'react'
import { Outlet } from 'react-router'

function AuthTemplate() {
  return (
    <div className='bg-blue-50/50'>
        <Outlet/>
    </div>
  )
}

export default AuthTemplate