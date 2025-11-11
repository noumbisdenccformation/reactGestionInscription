import { useState } from 'react'
import { useInscriptionStore } from '../../../store/inscriptionStore'
import { CheckCircle, Mail, Download } from 'lucide-react'
import { toast } from 'sonner'

export default function Step5Confirmation() {
  const { formData, updateFormData } = useInscriptionStore()
  const { confirmation, personalInfo, academicInfo, payment } = formData
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleCheckboxChange = (field) => (e) => {
    updateFormData('confirmation', { [field]: e.target.checked })
  }

  const handleSubmit = async () => {
    if (!confirmation.termsAccepted || !confirmation.dataProcessingAccepted) {
      toast.error('Veuillez accepter les conditions pour continuer')
      return
    }

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      toast.success('Votre inscription a été soumise avec succès!')
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Félicitations!</h2>
        <p className="text-gray-600">Vous avez complété toutes les étapes</p>
      </div>

      <div className="card space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
          Récapitulatif de votre inscription
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Nom complet</p>
            <p className="font-medium">{personalInfo.firstName} {personalInfo.lastName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="font-medium">{personalInfo.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Programme</p>
            <p className="font-medium">{academicInfo.desiredProgram}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Paiement</p>
            <p className="font-medium text-green-600">{payment.amount} € - Payé</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmation.termsAccepted}
            onChange={handleCheckboxChange('termsAccepted')}
            className="mt-1"
          />
          <span className="text-sm text-gray-700">
            J'accepte les <a href="#" className="text-primary-600 hover:underline">conditions générales</a>
          </span>
        </label>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmation.dataProcessingAccepted}
            onChange={handleCheckboxChange('dataProcessingAccepted')}
            className="mt-1"
          />
          <span className="text-sm text-gray-700">
            J'accepte le traitement de mes données personnelles
          </span>
        </label>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!confirmation.termsAccepted || !confirmation.dataProcessingAccepted || isSubmitting}
        className="w-full btn-primary py-4 text-lg"
      >
        {isSubmitting ? 'Soumission...' : 'Soumettre mon inscription'}
      </button>

      <div className="card bg-blue-50 border-blue-200 flex gap-3">
        <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
        <div className="text-sm text-blue-800">
          <p className="font-medium mb-1">Prochaines étapes</p>
          <p>Vous recevrez un email de confirmation avec vos identifiants dans les 24h.</p>
        </div>
      </div>
    </div>
  )
}
