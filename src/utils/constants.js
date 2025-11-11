// Application Status
export const APPLICATION_STATUS = {
  DRAFT: 'draft',
  IN_PROGRESS: 'in_progress',
  SUBMITTED: 'submitted',
  UNDER_REVIEW: 'under_review',
  APPROVED: 'approved',
  REJECTED: 'rejected',
}

// Document Types
export const DOCUMENT_TYPES = {
  ID_CARD: 'idCard',
  PHOTO: 'photo',
  DIPLOMA: 'diploma',
  TRANSCRIPT: 'transcript',
  CV: 'cv',
}

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
}

// User Roles
export const USER_ROLES = {
  CANDIDATE: 'candidate',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
}

// Notification Types
export const NOTIFICATION_TYPES = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
}

// File Upload Limits
export const FILE_LIMITS = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ACCEPTED_FORMATS: {
    DOCUMENTS: ['application/pdf'],
    IMAGES: ['image/jpeg', 'image/jpg', 'image/png'],
  },
}

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    VERIFY_EMAIL: '/auth/verify-email',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  INSCRIPTIONS: {
    BASE: '/inscriptions',
    USER: '/inscriptions/user',
    SUBMIT: (id) => `/inscriptions/${id}/submit`,
    DOCUMENTS: (id) => `/inscriptions/${id}/documents`,
    PAYMENT: (id) => `/inscriptions/${id}/payment`,
  },
  ADMIN: {
    DASHBOARD: '/admin/dashboard/stats',
    INSCRIPTIONS: '/admin/inscriptions',
    VALIDATE: (id) => `/admin/inscriptions/${id}/validate`,
    REJECT: (id) => `/admin/inscriptions/${id}/reject`,
    EXPORT: '/admin/inscriptions/export',
  },
}
