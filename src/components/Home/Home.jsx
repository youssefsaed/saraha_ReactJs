import React, { useContext, useEffect, useState } from 'react'
import { UserContext } from '../../context/userContext.jsx'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Cookies from 'js-cookie'
import toast from 'react-hot-toast'
import { useQuery } from '@tanstack/react-query'

export default function Home() {
    const { userName, userId, isLoading } = useContext(UserContext)
    const [open, setOpen] = useState(false)
 

    async function getMessage() {
        return await axios.get(`http://localhost:3000/saraha/message`, {
            headers: {
                "token": Cookies.get('userToken')
            }
        })
    }
    const { data } = useQuery({
        queryKey: ['getMessage'],
        queryFn: getMessage
    })
    
    
    async function deleteMessage(id) {
        const { data } = await axios.delete(`http://localhost:3000/saraha/message/${id}`, {
            headers: {
                "token": Cookies.get('userToken')
            }
        })
        if (data.message === 'success') toast.success('deleted')


    }


    if (isLoading) return <div className='fixed top-0 bottom-0 left-0 right-0 '>
        <div className='flex justify-center items-center h-full'>
            <i className="fa-solid fa-spinner text-center text-4xl fa-spin text-cyan-500"></i>
        </div>
    </div>
    return <>
        <div className='pt-15   '>
            <div className='  container p-1  '>
                <div className='mt-20  '>
                    <div className='w-full rounded-md border-gray-400 border-2 p-5 relative h-full '>
                        <div className=' rounded-full w-20 h-20   absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center bg-gray-200'>
                            <i className="fa-solid fa-user-secret text-6xl"></i>
                        </div>
                        <div className='text-center font-semibold text-5xl my-5 p-3'>{userName}</div>
                        <div className='flex justify-center items-center my-10'>
                            <button onClick={() => setOpen(true)} className='bg-cyan-500 cursor-pointer text-white font-semibold rounded-2xl p-4'>share your profile</button>
                        </div>

                    </div>


                </div>
            </div>
            {data?.data?.msg?.length && <div className='text-center my-5 font-bold text-3xl'>Messages</div>}
            {data?.data?.msg?.map(msg => <div key={msg._id} className='shadow-md rounded-2xl p-5 m-2 flex justify-between  '>
                <div>{msg?.message}</div>
                <div><i onClick={() => deleteMessage(msg._id)} class="fa-solid fa-circle-minus cursor-pointer hover:text-red-500 text-black "></i></div>
            </div>)}
        </div>

        {/*/////////////////////////////////// link */}
        {open && <div className='fixed top-0 left-0 right-0 bottom-0 bg-black/50  z-40'>
            <div className='flex justify-center items-center h-full '>
                <div className='bg-white rounded-xl p-5 w-10/12 md:w-1/2   '>
                    <h5 className='font-semibold text-3xl'>
                        share profile
                    </h5>
                    <hr className='my-3' />
                    <div className='break-words p-5'>

                        <Link target='_blank' to={`/message/${userId}`} >http://localhost:3000/saraha/user/{userId}</Link>
                    </div>
                    <hr className='my-3' />
                    <div className='flex justify-end p-5'>
                        <button onClick={() => setOpen(false)} className='bg-cyan-500 cursor-pointer rounded-xl p-2'>close</button>
                    </div>
                </div>
            </div>
        </div>}
    </>
}
