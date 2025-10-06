# Настройка системы аутентификации

## Обзор

Система аутентификации включает в себя:

1. **LoginPage** - страница входа с формой логина/пароля
2. **Auth Store** - Pinia store для управления состоянием аутентификации
3. **HTTP Client** - автоматическая обработка токенов и refresh
4. **Route Guards** - защита маршрутов от неавторизованного доступа

## Настройка API

Создайте файл `.env` в корне проекта:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

## API Endpoints

Ваш бэкенд должен предоставлять следующие endpoints на `https://api.medcontact.kz/auth/api/v1/auth/`:

### POST /login
```json
// Request
{
  "username": "string",
  "password": "string"
}

// Response (200)
{
  "user": {
    "id": "string",
    "username": "string",
    "email": "string"
  },
  "accessToken": "string",
  "refreshToken": "string"
}

// Response (401)
{
  "message": "Invalid credentials"
}
```

### POST /refresh
```json
// Request
{
  "refreshToken": "string"
}

// Response (200)
{
  "accessToken": "string"
}

// Response (401)
{
  "message": "Invalid refresh token"
}
```

### POST /logout
```json
// Request Headers
Authorization: Bearer <accessToken>

// Response (200)
{
  "message": "Logged out successfully"
}
```

## Как это работает

### 1. Автоматическая аутентификация
- При загрузке приложения система проверяет localStorage на наличие сохраненных токенов
- Если токены найдены, пользователь автоматически авторизуется

### 2. Защита маршрутов
- Все маршруты кроме `/login` требуют аутентификации
- При попытке доступа к защищенному маршруту без авторизации происходит редирект на `/login`

### 3. Автоматическое обновление токенов
- При получении 401 ошибки система автоматически пытается обновить access token
- Если refresh token тоже недействителен, пользователь перенаправляется на страницу логина

### 4. Персистентность
- Данные аутентификации сохраняются в localStorage
- При перезагрузке страницы состояние восстанавливается

## Использование

### В компонентах
```javascript
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

// Проверка авторизации
if (authStore.isLoggedIn) {
  // Пользователь авторизован
}

// Получение данных пользователя
console.log(authStore.user)

// Выход из системы
await authStore.logout()
```

### HTTP запросы
```javascript
import http from '@/utils/https'

// Автоматически добавляет токен авторизации
const response = await http.get('/api/protected-endpoint')
const data = response.data
```

## Безопасность

- Токены хранятся в localStorage (можно заменить на httpOnly cookies)
- Автоматическое обновление токенов предотвращает неожиданные разлогинивания
- Все HTTP запросы автоматически включают токен авторизации
- При истечении refresh token происходит автоматический logout
