import React from 'react'
import { Navigate } from 'react-router-dom'
import Cookies from 'js-cookie'

export default function ProtectedRoute({children}) {

  return Cookies.get('userToken')?children:<Navigate to={'/login'}/>
    
}
