// Format file size
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

// Get current year
export const getCurrentYear = () => {
  return new Date().getFullYear()
}

// Format date
export const formatDate = (date, format = 'long') => {
  const d = new Date(date)
  
  if (format === 'short') {
    return d.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }
  
  return d.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Format time
export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Validate email
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

// Validate phone
export const isValidPhone = (phone) => {
  const re = /^[\d\s\+\-\(\)]+$/
  return re.test(phone) && phone.replace(/\D/g, '').length >= 10
}

// Generate unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// Truncate text
export const truncate = (text, length = 50) => {
  if (text.length <= length) return text
  return text.substr(0, length) + '...'
}

// Debounce function
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Calculate progress percentage
export const calculateProgress = (current, total) => {
  return Math.round((current / total) * 100)
}

// Check if file is valid
export const isValidFile = (file, maxSize, acceptedTypes) => {
  if (!file) return { valid: false, error: 'Aucun fichier sélectionné' }
  
  if (file.size > maxSize) {
    return {
      valid: false,
      error: `Le fichier est trop volumineux (max ${formatFileSize(maxSize)})`,
    }
  }
  
  if (acceptedTypes && !acceptedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Type de fichier non autorisé',
    }
  }
  
  return { valid: true }
}

// Get initials from name
export const getInitials = (firstName, lastName) => {
  return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase()
}

// Sort array by key
export const sortBy = (array, key, order = 'asc') => {
  return [...array].sort((a, b) => {
    if (order === 'asc') {
      return a[key] > b[key] ? 1 : -1
    }
    return a[key] < b[key] ? 1 : -1
  })
}

// Group array by key
export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const group = item[key]
    if (!result[group]) {
      result[group] = []
    }
    result[group].push(item)
    return result
  }, {})
}
