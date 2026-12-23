import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import registerSchema from "./schemas/register-schema"
import { useState } from "react"
import http from "../../utils/http"
import { useNavigate } from "react-router-dom"

const Register = () => {
    const [isSubmit, setIsSubmit] = useState(false)

    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: ' ',
            email: ' ',
            password: ' ',
        },
    })

    const onSubmit = async (data) => {
        setIsSubmit(true)

        console.log(data)

        try {
            const response = await http.post("/register", {
                name: data.name,
                email: data.email,
                password: data.password
            })

            if (response.status === 201) {
                console.log(response.data)

                navigate("/login")
            }

        } catch (error) {
            console.error(error)

            const apiErrors = error.response?.data?.errors

            if (apiErrors) {
                for (const field in apiErrors) {
                    setError(field, {
                        message: apiErrors[field]
                    })
                }

                return
            }
        } finally {
            setIsSubmit(false)
        }
    }

    return <div className="flex w-full items-center justify-center">
        <div className="card card-border card-md min-w-md">
            <div className="card-body">
                <h2 className="card-title">Selamat Datang</h2>
                <p>Silahkan lengkapi form dibawah ini</p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <label className="floating-label flex-flex-col">
                        <span>Full Name</span>
                        <input
                            type="text"
                            placeholder="Masukkan nama kamu"
                            className="input input-md"
                            {...register('name')} />
                        {
                            errors.name && (
                                <p className="text-rose-500">
                                    {errors.name.message}
                                </p>)
                        }
                    </label>
                    <label className="floating-label">
                        <span>Email</span>
                        <input
                            type="email"
                            placeholder="Masukkan email"
                            className="input input-md"
                            {...register('email')} />
                    </label>
                    <label className="floating-label">
                        <span>Password</span>
                        <input
                            type="password"
                            placeholder="Masukkan password"
                            className="input input-md"
                            {...register('password')} />
                    </label>

                    <button type="submit" className="btn btn-primary" disabled={isSubmit}>
                        {isSubmit ? <span className="loading loading-spinner loading-sm"></span> : "Buat Akun"}
                    </button>
                    <button type="reset" className="btn btn-primary">
                        Reset
                    </button>
                </form>
            </div>
        </div>
    </div>
}

export default Register