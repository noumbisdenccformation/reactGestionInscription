import api from './api'

export const inscriptionService = {
  // Créer une nouvelle inscription
  createInscription: async (formData) => {
    const response = await api.post('/inscriptions', formData)
    return response.data
  },
  
  // Mettre à jour une inscription
  updateInscription: async (id, formData) => {
    const response = await api.put(`/inscriptions/${id}`, formData)
    return response.data
  },
  
  // Récupérer une inscription
  getInscription: async (id) => {
    const response = await api.get(`/inscriptions/${id}`)
    return response.data
  },
  
  // Récupérer toutes les inscriptions de l'utilisateur
  getUserInscriptions: async () => {
    const response = await api.get('/inscriptions/user')
    return response.data
  },
  
  // Upload de document
  uploadDocument: async (inscriptionId, documentType, file) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('documentType', documentType)
    
    const response = await api.post(
      `/inscriptions/${inscriptionId}/documents`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return response.data
  },
  
  // Supprimer un document
  deleteDocument: async (inscriptionId, documentId) => {
    const response = await api.delete(
      `/inscriptions/${inscriptionId}/documents/${documentId}`
    )
    return response.data
  },
  
  // Soumettre l'inscription pour validation
  submitInscription: async (id) => {
    const response = await api.post(`/inscriptions/${id}/submit`)
    return response.data
  },
  
  // Paiement
  processPayment: async (inscriptionId, paymentData) => {
    const response = await api.post(
      `/inscriptions/${inscriptionId}/payment`,
      paymentData
    )
    return response.data
  },
  
  // Vérifier le statut du paiement
  checkPaymentStatus: async (inscriptionId) => {
    const response = await api.get(`/inscriptions/${inscriptionId}/payment/status`)
    return response.data
  },
}
