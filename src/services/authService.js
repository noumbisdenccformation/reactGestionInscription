import api from './api'

export const authService = {
  // Connexion avec email/password
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password })
    return response.data
  },
  
  // Inscription
  register: async (userData) => {
    const response = await api.post('/auth/register', userData)
    return response.data
  },
  
  // Connexion avec Google
  loginWithGoogle: async (googleToken) => {
    const response = await api.post('/auth/google', { token: googleToken })
    return response.data
  },
  
  // Connexion avec Microsoft
  loginWithMicrosoft: async (microsoftToken) => {
    const response = await api.post('/auth/microsoft', { token: microsoftToken })
    return response.data
  },
  
  // Vérification email
  verifyEmail: async (token) => {
    const response = await api.post('/auth/verify-email', { token })
    return response.data
  },
  
  // Réinitialisation mot de passe
  forgotPassword: async (email) => {
    const response = await api.post('/auth/forgot-password', { email })
    return response.data
  },
  
  resetPassword: async (token, newPassword) => {
    const response = await api.post('/auth/reset-password', { token, newPassword })
    return response.data
  },
  
  // Rafraîchir le token
  refreshToken: async () => {
    const response = await api.post('/auth/refresh')
    return response.data
  },
  
  // Déconnexion
  logout: async () => {
    const response = await api.post('/auth/logout')
    return response.data
  },
}
