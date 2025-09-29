import axios from 'axios'
import { Config } from '@/Config'
import { getToken } from '@/Utils/Storage'
import { logout } from '@/Services/LogoutService'

console.log('API URL: ', Config.API_URL)

const instance = axios.create({
  baseURL: Config.API_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 60 * 5 * 1000,
})

instance.interceptors.request.use(
  async function (config) {
    const token = await getToken()
    console.log("API Token : ", token)
    console.log("URL : ", config.url)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  function (err) {
    return Promise.reject(err)
  }
)

instance.interceptors.response.use(
  response => response,
  async error => {
    const data = error?.response?.data || { success: false }
    
    if (error.response.status === 403 && !error.request.responseURL.includes('/api/v1/remove_fcm_token')) {
      await logout()

      return Promise.reject({
        message: 'ログインセッションが切れました。お手数ですが再度ログインをお願いします。',
        success: false,
      })
    }

    console.log(error)
    return { data }
  }
)

export default instance
