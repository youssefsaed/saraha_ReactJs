import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from '../../context/userContext.jsx'
import Cookies from 'js-cookie'
export default function Navbar() {
    const Navigate = useNavigate()
    const { userToken, setuserToken } = useContext(UserContext)
    function logOut() {
        Cookies.remove('userToken')
        setuserToken(null)
        Navigate('/login')
    }
    return <nav className='bg-cyan-500 fixed top-0 left-0 right-0 p-2 z-50'>
        <div className='flex justify-between items-center '>
            <i className="fa-solid fa-mask text-5xl text-white mx-2"></i>
            <div>
                {userToken && <i onClick={logOut} className="fa-solid fa-arrow-right-from-bracket mx-2 cursor-pointer"></i>}
                {!userToken && <>
                    <span><Link className='mx-1 cursor-pointer' to={'/register'}>Register</Link></span>
                    <span><Link className='mx-1 cursor-pointer' to={'/login'}>Login</Link></span>

                </>}
            </div>
        </div>
    </nav>
}
