import axios from 'axios'
import router from '@/router'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const token = localStorage.getItem('token')
    if (error.response?.status === 401 || !token) {
      console.log('Unauthorized! Redirect to login?')
      router.push('/login')
    }

    return Promise.reject(error)
  }
)

export default api
