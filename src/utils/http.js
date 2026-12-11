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
s
export default http