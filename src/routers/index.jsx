import { createBrowserRouter, Navigate, redirect } from "react-router";
import PublicLayout from "../layout/PublicLayout";
import ProtectedLayout from "../layout/ProtectedLayout";
import http from "../utils/http";
import { da } from "zod/locales";

function clearSession() {
    localStorage.removeItem('paw2-auth')
    localStorage.removeItem('paw2-user')
}

const router = createBrowserRouter([
    {
        id: 'root-user',
        path: "/",
        loader: async () => {
            const token = localStorage.getItem('paw2-auth')

            if (!token) {
                throw redirect('/')
            }

            const storedUser = localStorage.getItem('paw2-user')
            let currentUser = null

            try {
                currentUser = storedUser ? JSON.parse(storedUser) : null
            } catch {
                clearSession()
                throw redirect('/')
            }
            return {
                token, currentUser
            }
        },
        component: ProtectedLayout,
        children: [
            {
                path: "/home",
                loader: async () => {
                    if (!localStorage.getItem('paw2-auth')) {
                        throw redirect('/')
                    }

                    try {
                        const response = await http.get('/fakultas')
                        const data = response.data.data

                        if (!Array.isArray(data?.items)) {
                            throw new Error('Format response fakultas harus memiliki data.items berupa array.')
                        }

                        return data
                    } catch (error) {
                        if (error.response?.status === 401) {
                            clearSession()
                            throw redirect('/')
                        }

                        throw error
                    }
                },
                lazy: async () => {
                    const module = await import("..pages/home/Home")

                    return { 
                        Component: module.default 
                    }
                },
            },
        ],
    },
    {
        path: "/",
        Component: PublicLayout,
        children: [
            {
                index: "true",
                lazy: async () => {
                    const module = await import("..pages/login/Login")

                    return {
                        Component: module.default
                    }
                }
            },
            {
                path: "/login",
                element: <Navigate to ="/" replace />,
            },
            {
                path: "/about",
                lazy: async () => {
                    const module = await import("..pages/about/About")

                    return {
                        Component: module.default
                    }
                }
            },
            {
                path: "/register",
                lazy: async () => {
                    const module = await import("..pages/register/Register")

                    return {
                        Component: module.default
                    }
                }
            }
        ]
    },
])

export default router