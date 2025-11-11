import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const initialFormData = {
  // Étape 1: Informations personnelles
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    placeOfBirth: '',
    nationality: '',
    gender: '',
  },
  
  // Étape 2: Informations académiques
  academicInfo: {
    lastDiploma: '',
    institution: '',
    graduationYear: '',
    fieldOfStudy: '',
    desiredProgram: '',
    desiredLevel: '',
  },
  
  // Étape 3: Documents
  documents: {
    idCard: null,
    photo: null,
    diploma: null,
    transcript: null,
    cv: null,
  },
  
  // Étape 4: Paiement
  payment: {
    amount: 0,
    method: '',
    status: 'pending',
    transactionId: '',
  },
  
  // Étape 5: Confirmation
  confirmation: {
    termsAccepted: false,
    dataProcessingAccepted: false,
  },
}

export const useInscriptionStore = create(
  persist(
    (set, get) => ({
      currentStep: 1,
      formData: initialFormData,
      savedAt: null,
      applicationId: null,
      
      setCurrentStep: (step) => set({ currentStep: step }),
      
      nextStep: () => set((state) => ({ 
        currentStep: Math.min(state.currentStep + 1, 5) 
      })),
      
      prevStep: () => set((state) => ({ 
        currentStep: Math.max(state.currentStep - 1, 1) 
      })),
      
      updateFormData: (section, data) => {
        set((state) => ({
          formData: {
            ...state.formData,
            [section]: {
              ...state.formData[section],
              ...data,
            },
          },
          savedAt: new Date().toISOString(),
        }))
      },
      
      updateDocument: (docType, file) => {
        set((state) => ({
          formData: {
            ...state.formData,
            documents: {
              ...state.formData.documents,
              [docType]: file,
            },
          },
          savedAt: new Date().toISOString(),
        }))
      },
      
      setApplicationId: (id) => set({ applicationId: id }),
      
      resetForm: () => set({
        currentStep: 1,
        formData: initialFormData,
        savedAt: null,
        applicationId: null,
      }),
      
      getProgress: () => {
        const { formData, currentStep } = get()
        const totalSteps = 5
        return (currentStep / totalSteps) * 100
      },
    }),
    {
      name: 'inscription-storage',
    }
  )
)
