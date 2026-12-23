import React, { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router'

const ProtectedLayout = () => {
    // const navigate = useNavigate()

    // useEffect(() => {
    //     const isLogin = localStorage.getItem("paw2-auth", response?.data?.data?.access_token)

    //     if (!isLogin) {
    //         navigate('/')
    //     }
    // }, [])

    return (
        <main>
            <Outlet />
        </main>
    )
}

export default ProtectedLayout