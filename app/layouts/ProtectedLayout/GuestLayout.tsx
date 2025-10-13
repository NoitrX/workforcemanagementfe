import React from 'react'
import { Navigate, Outlet } from 'react-router'
import { useAuth } from '~/context/AuthContext'

export default function GuestLayout() {
    const { isAuthenticated } = useAuth()

    if(isAuthenticated) {
        return <Navigate to={'/'} />
    }
  return (
    <Outlet/>
  )
}
