import axios from 'axios'

const result = registerSchema.safeParse(req.body)

if (!result.success) {
  return apiResponseValidation({
    res,
    errors: result.error,
  })
}
const http = axios.create({
  baseURL: 'http://localhost:3000/api',
})

http.interceptors.request.use(
  (config) => {
    const token = localStorage.get('paw2-auth')

    if (token) {
      config.headers.Authorization = 'Bearer ${token}'
    }

    return config
  },
  (error) => Promise.reject(error)
)

http.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    return Promise.reject(error)
  },
)

export default http