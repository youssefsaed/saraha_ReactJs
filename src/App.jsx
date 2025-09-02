

import { Toaster } from 'react-hot-toast'
import './App.css'
import Home from './components/Home/Home.jsx'
import Login from './components/Login/Login.jsx'
import Register from './components/Register/Register.jsx'
import UserContextProvider from './context/userContext.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Message from './components/message/Message.jsx'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import NotFound from './components/notFound/NotFound.jsx'

function App() {
  const query = new QueryClient
  const router = createBrowserRouter([
    {
      path: '', element: <Layout />, errorElement: <NotFound />, children: [
        { index: true, element: <ProtectedRoute><Home /></ProtectedRoute> },
        { path: 'message/:userId', element: <Message /> },
        { path: 'register', element: <Register /> },
        { path: 'login', element: <Login /> },

      ]
    }
  ])


  return <QueryClientProvider client={query}>
    <UserContextProvider>

      <RouterProvider router={router} />
      <Toaster />

    </UserContextProvider>
  </QueryClientProvider>





}

export default App
