import { defineStore } from "pinia";
import { auth } from "../utils/auth";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  }),

  getters: {
    isLoggedIn: (state) => state.isAuthenticated && state.user !== null,
    hasValidTokens: (state) => state.accessToken && state.refreshToken,
  },

  actions: {
    // Сохранение данных пользователя после успешного логина
    setAuthData(userData, accessToken, refreshToken) {
      this.user = userData;
      this.accessToken = accessToken;
      this.refreshToken = refreshToken;
      this.isAuthenticated = true;
      this.error = null;
      
      // Сохраняем в localStorage для персистентности
      localStorage.setItem('auth_user', JSON.stringify(userData));
      localStorage.setItem('auth_access_token', accessToken);
      localStorage.setItem('auth_refresh_token', refreshToken);
    },

    // Очистка данных аутентификации
    clearAuthData() {
      this.user = null;
      this.accessToken = null;
      this.refreshToken = null;
      this.isAuthenticated = false;
      this.error = null;
      
      // Очищаем localStorage
      localStorage.removeItem('auth_user');
      localStorage.removeItem('auth_access_token');
      localStorage.removeItem('auth_refresh_token');
    },

    // Установка нового access token
    setAccessToken(token) {
      this.accessToken = token;
      localStorage.setItem('auth_access_token', token);
    },

    // Установка ошибки
    setError(error) {
      this.error = error;
    },

    // Очистка ошибки
    clearError() {
      this.error = null;
    },

    // Установка состояния загрузки
    setLoading(loading) {
      this.isLoading = loading;
    },

    // Восстановление данных из localStorage при инициализации
    restoreAuthData() {
      try {
        const user = localStorage.getItem('auth_user');
        const accessToken = localStorage.getItem('auth_access_token');
        const refreshToken = localStorage.getItem('auth_refresh_token');

        if (user && accessToken && refreshToken) {
          this.user = JSON.parse(user);
          this.accessToken = accessToken;
          this.refreshToken = refreshToken;
          this.isAuthenticated = true;
          return true;
        }
      } catch (error) {
        console.error('Ошибка восстановления данных аутентификации:', error);
        this.clearAuthData();
      }
      return false;
    },

    // Логин пользователя
    async login(credentials) {
      this.setLoading(true);
      this.clearError();

      try {
        const response = await auth('login', credentials, 'POST');
        const data = response.data;

        if (response.status === 200) {
          this.setAuthData(data.user, data.accessToken, data.refreshToken);
          return { success: true, data };
        } else {
          this.setError(data.message || 'Ошибка входа');
          return { success: false, error: data.message || 'Ошибка входа' };
        }
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Ошибка сети';
        this.setError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        this.setLoading(false);
      }
    },

    // Обновление токена
    async refreshAccessToken() {
      if (!this.refreshToken) {
        this.clearAuthData();
        return false;
      }

      try {
        const response = await auth('refresh', { 
          refreshToken: this.refreshToken 
        }, 'POST');

        if (response.status === 200) {
          const data = response.data;
          this.setAccessToken(data.accessToken);
          return true;
        } else if (response.status === 401) {
          // Refresh token тоже недействителен
          this.clearAuthData();
          return false;
        }
      } catch (error) {
        console.error('Ошибка обновления токена:', error);
        this.clearAuthData();
        return false;
      }

      return false;
    },

    // Выход из системы
    async logout() {
      try {
        if (this.accessToken) {
          await auth('logout', {}, 'POST');
        }
      } catch (error) {
        console.error('Ошибка при выходе:', error);
      } finally {
        this.clearAuthData();
      }
    },
  },
});
