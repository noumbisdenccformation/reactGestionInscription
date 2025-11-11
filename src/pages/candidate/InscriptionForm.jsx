import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useInscriptionStore } from '../../store/inscriptionStore'
import Navbar from '../../components/Navbar'
import ProgressStepper from '../../components/ProgressStepper'
import Step1PersonalInfo from './steps/Step1PersonalInfo'
import Step2AcademicInfo from './steps/Step2AcademicInfo'
import Step3Documents from './steps/Step3Documents'
import Step4Payment from './steps/Step4Payment'
import Step5Confirmation from './steps/Step5Confirmation'
import { ChevronLeft, ChevronRight, Save } from 'lucide-react'

export default function InscriptionForm() {
  const navigate = useNavigate()
  const { currentStep, nextStep, prevStep, formData, savedAt } = useInscriptionStore()
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    // Auto-save notification
    if (savedAt) {
      const savedDate = new Date(savedAt)
      const now = new Date()
      const diffMinutes = Math.floor((now - savedDate) / 1000 / 60)
      
      if (diffMinutes < 1) {
        toast.success('Progression sauvegardée automatiquement')
      }
    }
  }, [savedAt])

  const handleNext = () => {
    // Validation basique avant de passer à l'étape suivante
    if (validateCurrentStep()) {
      nextStep()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrev = () => {
    prevStep()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        const { firstName, lastName, email, phone } = formData.personalInfo
        if (!firstName || !lastName || !email || !phone) {
          toast.error('Veuillez remplir tous les champs obligatoires')
          return false
        }
        break
      case 2:
        const { lastDiploma, desiredProgram } = formData.academicInfo
        if (!lastDiploma || !desiredProgram) {
          toast.error('Veuillez remplir tous les champs obligatoires')
          return false
        }
        break
      case 3:
        const { idCard, photo, diploma } = formData.documents
        if (!idCard || !photo || !diploma) {
          toast.error('Veuillez télécharger tous les documents obligatoires')
          return false
        }
        break
      case 4:
        if (formData.payment.status !== 'completed') {
          toast.error('Veuillez effectuer le paiement')
          return false
        }
        break
      default:
        break
    }
    return true
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1PersonalInfo />
      case 2:
        return <Step2AcademicInfo />
      case 3:
        return <Step3Documents />
      case 4:
        return <Step4Payment />
      case 5:
        return <Step5Confirmation />
      default:
        return <Step1PersonalInfo />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Formulaire d'Inscription
          </h1>
          <p className="text-gray-600 mt-2">
            Complétez les étapes suivantes pour finaliser votre inscription
          </p>
        </div>

        {/* Progress Stepper */}
        <ProgressStepper currentStep={currentStep} />

        {/* Form Content */}
        <div className="card mt-8 animate-fade-in">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8">
          <button
            onClick={handlePrev}
            disabled={currentStep === 1}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            Précédent
          </button>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Save className="w-4 h-4" />
            {savedAt && (
              <span>
                Dernière sauvegarde: {new Date(savedAt).toLocaleTimeString()}
              </span>
            )}
          </div>

          {currentStep < 5 ? (
            <button
              onClick={handleNext}
              className="btn-primary flex items-center gap-2"
            >
              Suivant
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => navigate('/candidate/dashboard')}
              className="btn-primary"
            >
              Terminer
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
