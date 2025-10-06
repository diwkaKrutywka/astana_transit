import axios from 'axios'

const http = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor для добавления токена авторизации
http.interceptors.request.use(
  (config) => {
    // Получаем токен из localStorage
    const token = localStorage.getItem('auth_access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor для автоматического обновления токенов
http.interceptors.response.use(
  (response) => {
    return response
  },
  async (error) => {
    const originalRequest = error.config

    // Если получили 401 и это не повторный запрос
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem('auth_refresh_token')
        if (refreshToken) {
          // Пытаемся обновить токен
          const response = await axios.post('https://api.medcontact.kz/auth/api/v1/auth/refresh', {
            refreshToken: refreshToken
          })

          if (response.status === 200) {
            const newAccessToken = response.data.accessToken
            localStorage.setItem('auth_access_token', newAccessToken)
            
            // Обновляем заголовок авторизации для повторного запроса
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
            
            // Повторяем оригинальный запрос
            return http(originalRequest)
          }
        }
      } catch (refreshError) {
        // Если refresh не удался, очищаем данные и перенаправляем на логин
        localStorage.removeItem('auth_access_token')
        localStorage.removeItem('auth_refresh_token')
        localStorage.removeItem('auth_user')
        
        // Перенаправляем на страницу логина
        window.location.href = '/login'
      }
    }

    return Promise.reject(error)
  }
)

export default http
