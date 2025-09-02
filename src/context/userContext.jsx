import React from 'react'
import axios from "axios";
import { createContext, useEffect, useState } from "react";
import Cookies from 'js-cookie'
import { useQuery } from '@tanstack/react-query';

export const UserContext = createContext()



export default function UserContextProvider({ children }) {


    const [userName, setuserName] = useState(null)
    const [userId, setuserId] = useState(null)
    const [userToken, setuserToken] = useState(null)


    function getUser() {
        return axios.get(`http://localhost:3000/saraha/user`, {
            headers: {
                "token": Cookies.get('userToken')
            }
        })
    }
    const { data, isLoading } = useQuery({
        queryKey: ['getUser'],
        queryFn: getUser
    })


    useEffect(() => {
        Cookies.get('userToken') ? setuserToken(Cookies.get('userToken')) : setuserToken(null)
        data?.data?.user?.name && setuserName(data?.data?.user?.name)
        data?.data?.user?._id && setuserId(data?.data?.user?._id)
    }, [data])


    return <UserContext.Provider value={{ userName, userId, userToken, setuserToken, isLoading, getUser }}>
        {children}
    </UserContext.Provider>


}
