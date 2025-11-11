import api from './api'

export const adminService = {
  // Statistiques du dashboard
  getDashboardStats: async () => {
    const response = await api.get('/admin/dashboard/stats')
    return response.data
  },
  
  // Récupérer toutes les inscriptions
  getAllInscriptions: async (filters = {}) => {
    const response = await api.get('/admin/inscriptions', { params: filters })
    return response.data
  },
  
  // Récupérer une inscription spécifique
  getInscriptionDetails: async (id) => {
    const response = await api.get(`/admin/inscriptions/${id}`)
    return response.data
  },
  
  // Valider une inscription
  validateInscription: async (id, validationData) => {
    const response = await api.post(`/admin/inscriptions/${id}/validate`, validationData)
    return response.data
  },
  
  // Rejeter une inscription
  rejectInscription: async (id, reason) => {
    const response = await api.post(`/admin/inscriptions/${id}/reject`, { reason })
    return response.data
  },
  
  // Valider un document
  validateDocument: async (inscriptionId, documentId, status) => {
    const response = await api.post(
      `/admin/inscriptions/${inscriptionId}/documents/${documentId}/validate`,
      { status }
    )
    return response.data
  },
  
  // Export des données
  exportInscriptions: async (format = 'excel', filters = {}) => {
    const response = await api.get('/admin/inscriptions/export', {
      params: { format, ...filters },
      responseType: 'blob',
    })
    return response.data
  },
  
  // Envoyer un email à un candidat
  sendEmail: async (inscriptionId, emailData) => {
    const response = await api.post(
      `/admin/inscriptions/${inscriptionId}/email`,
      emailData
    )
    return response.data
  },
  
  // Récupérer les logs d'audit
  getAuditLogs: async (filters = {}) => {
    const response = await api.get('/admin/audit-logs', { params: filters })
    return response.data
  },
  
  // Statistiques par période
  getStatsByPeriod: async (startDate, endDate) => {
    const response = await api.get('/admin/stats/period', {
      params: { startDate, endDate },
    })
    return response.data
  },
  
  // Carte thermique des inscriptions
  getHeatmapData: async () => {
    const response = await api.get('/admin/stats/heatmap')
    return response.data
  },
}
