import React from 'react'

function login() {
  return (
    <main className='w-full grid grid-cols-1 gap-12 p-4 lg:grid-cols-2 min-h-screen'>
        <div className='flex flex-col gap-8 w-full items-center p-16'>
            <img className='w-64' src="../../../public/assets/images/logo-light.svg" alt="" />
            <div className='bg-white w-full rounded-md border border-gray-400/20 flex flex-col items-center p-8'>
                <h4 className='text-2xl font-bold'>Sign In</h4>
                <p className='text-gray-400 text-[14px]'>Welcome Back! Please Enter Your Details</p>

                <form action="">
                    <div></div>
                </form>
            </div>
        </div>
    </main>
  )
}

export default login