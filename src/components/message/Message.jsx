import React, { useContext, useRef, useState } from 'react'
import { UserContext } from '../../context/userContext.jsx'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function Message() {
    const { userName } = useContext(UserContext)
    const inputText = useRef()
    const { userId } = useParams()
    const [loading, setLoading] = useState(false)

    async function addMessage() {
        setLoading(true)
        if(inputText?.current?.value.length<=2){
            toast.error('The message must be greater than 2')
            setLoading(false)
        }
        const { data } = await axios.post(`http://localhost:3000/saraha/message/${userId}`, {
            "message": inputText?.current?.value
        })
        if (data?.message == 'success') {
            toast.success('success')
            setLoading(false)
        }
    }

    return <div className='pt-15 h-lvh   '>
        <div className='  container p-1 h-11/12 '>
            <div className='mt-20  '>

                <div className='w-full rounded-md border-gray-400 border-2 p-5 relative h-full'>
                    <div className=' rounded-full w-20 h-20   absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center bg-gray-200'>
                        <i class="fa-solid fa-user-secret text-6xl"></i>
                    </div>
                    <div className='text-center font-semibold text-5xl my-5 p-3'>{userName}</div>
                    <div className='flex justify-center items-center flex-col my-2'>
                        <textarea ref={inputText} className='w-full outline-0 border-0' name="" rows={10} placeholder='send message'></textarea>
                        <button onClick={() => addMessage()} className='bg-cyan-500 my-2 cursor-pointer text-white font-semibold rounded-2xl p-4'>
                        {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : 'send'}  </button>
                    </div>

                </div>


            </div>
        </div>

    </div>
}
