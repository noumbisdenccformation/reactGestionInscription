import { useState } from 'react'
import { useInscriptionStore } from '../../../store/inscriptionStore'
import { CreditCard, Building, Smartphone, CheckCircle, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'

export default function Step4Payment() {
  const { formData, updateFormData } = useInscriptionStore()
  const { payment } = formData
  const [selectedMethod, setSelectedMethod] = useState(payment.method || '')
  const [isProcessing, setIsProcessing] = useState(false)

  const REGISTRATION_FEE = 150 // Frais d'inscription en euros

  const paymentMethods = [
    {
      id: 'card',
      name: 'Carte bancaire',
      icon: CreditCard,
      description: 'Visa, Mastercard, American Express',
    },
    {
      id: 'bank',
      name: 'Virement bancaire',
      icon: Building,
      description: 'Délai de traitement: 2-3 jours',
    },
    {
      id: 'mobile',
      name: 'Paiement mobile',
      icon: Smartphone,
      description: 'Mobile Money, Orange Money',
    },
  ]

  const handleMethodSelect = (methodId) => {
    setSelectedMethod(methodId)
    updateFormData('payment', { method: methodId })
  }

  const handlePayment = async () => {
    if (!selectedMethod) {
      toast.error('Veuillez sélectionner un mode de paiement')
      return
    }

    setIsProcessing(true)

    // Simulation du paiement
    setTimeout(() => {
      const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      
      updateFormData('payment', {
        amount: REGISTRATION_FEE,
        method: selectedMethod,
        status: 'completed',
        transactionId: transactionId,
      })

      setIsProcessing(false)
      toast.success('Paiement effectué avec succès!')
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Paiement des Frais d'Inscription
        </h2>
        <p className="text-gray-600">
          Finalisez votre inscription en réglant les frais
        </p>
      </div>

      {/* Montant */}
      <div className="card bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">Montant à payer</p>
          <p className="text-5xl font-bold text-primary-700">{REGISTRATION_FEE} €</p>
          <p className="text-sm text-gray-600 mt-2">Frais d'inscription</p>
        </div>
      </div>

      {payment.status === 'completed' ? (
        // Paiement réussi
        <div className="card bg-green-50 border-green-200">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-green-900 mb-1">
                Paiement confirmé
              </h3>
              <p className="text-green-700 mb-2">
                Votre paiement a été traité avec succès
              </p>
              <div className="text-sm text-green-600">
                <p>Montant: {payment.amount} €</p>
                <p>Méthode: {paymentMethods.find(m => m.id === payment.method)?.name}</p>
                <p>Transaction ID: {payment.transactionId}</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Sélection du mode de paiement */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Choisissez votre mode de paiement
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {paymentMethods.map((method) => {
                const Icon = method.icon
                return (
                  <button
                    key={method.id}
                    onClick={() => handleMethodSelect(method.id)}
                    className={`
                      p-6 rounded-lg border-2 transition-all duration-200 text-left
                      ${
                        selectedMethod === method.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300'
                      }
                    `}
                  >
                    <Icon
                      className={`w-8 h-8 mb-3 ${
                        selectedMethod === method.id
                          ? 'text-primary-600'
                          : 'text-gray-400'
                      }`}
                    />
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {method.name}
                    </h4>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Formulaire de paiement */}
          {selectedMethod === 'card' && (
            <div className="card space-y-4">
              <h4 className="font-semibold text-gray-900">
                Informations de carte bancaire
              </h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Numéro de carte
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="input-field"
                    maxLength="19"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date d'expiration
                    </label>
                    <input
                      type="text"
                      placeholder="MM/AA"
                      className="input-field"
                      maxLength="5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      className="input-field"
                      maxLength="3"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bouton de paiement */}
          <button
            onClick={handlePayment}
            disabled={!selectedMethod || isProcessing}
            className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Traitement en cours...
              </span>
            ) : (
              `Payer ${REGISTRATION_FEE} €`
            )}
          </button>

          {/* Informations de sécurité */}
          <div className="flex items-start gap-3 text-sm text-gray-600">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p>
              Votre paiement est sécurisé. Nous utilisons le cryptage SSL pour
              protéger vos informations bancaires. Vous recevrez un reçu par email
              après confirmation du paiement.
            </p>
          </div>
        </>
      )}
    </div>
  )
}
