import { useForm } from "react-hook-form/resolvers/zod"
import { zodResolver } from "@hookform/resolvers/zod"
import loginSchema from "./login-schema"

const login = () => {
  // oxlint-disable-next-line react-hooks/rules-of-hooks
  const [isSubmit, setIsSubmit] = useState(false)

  const {
    login,
    handleSubmit,
    formState: { errors }
    // oxlint-disable-next-line react-hooks/rules-of-hooks
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      name: ' ',
      email: ' ',
      password: ' ',
    },
  })

  const onSubmit = async (data) => {
    setIsSubmit(true)

    console.log(data)

    await new Promise((resolve) => setTimeout(resolve, 5000))

    setIsSubmit(false)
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
              {...login('email')} />
          </label>
          <label className="floating-label">
            <span>Password</span>
            <input
              type="password"
              placeholder="Masukkan password"
              className="input input-md"
              {...login('password')} />
          </label>

          <button type="submit" className="btn btn-primary" disabled={isSubmit}>
            {isSubmit ? <span class="loading loading-spinner loading-sm"></span> : "Buat Akun"}
          </button>
          <button type="reset" className="btn btn-primary">
            Reset
          </button>
        </form>
      </div>
    </div>
  </div>
}

export default login