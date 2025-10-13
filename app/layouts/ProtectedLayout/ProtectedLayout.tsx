import React from 'react'
import { Navigate, Outlet } from 'react-router'
import { useAuth } from '~/context/AuthContext'

export default function ProtectedLayout() {
    const { isAuthenticated } = useAuth()

    if(!isAuthenticated) {
        return <Navigate to={'/signin'} />
    }
  return (
    <Outlet/>
  )
}
