import { Check } from 'lucide-react'

const steps = [
  { id: 1, name: 'Informations personnelles' },
  { id: 2, name: 'Informations académiques' },
  { id: 3, name: 'Documents' },
  { id: 4, name: 'Paiement' },
  { id: 5, name: 'Confirmation' },
]

export default function ProgressStepper({ currentStep }) {
  return (
    <div className="w-full py-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            {/* Step Circle */}
            <div className="relative flex flex-col items-center">
              <div
                className={`
                  w-12 h-12 rounded-full flex items-center justify-center font-semibold
                  transition-all duration-300 border-2
                  ${
                    currentStep > step.id
                      ? 'bg-green-500 border-green-500 text-white'
                      : currentStep === step.id
                      ? 'bg-primary-600 border-primary-600 text-white scale-110'
                      : 'bg-white border-gray-300 text-gray-400'
                  }
                `}
              >
                {currentStep > step.id ? (
                  <Check className="w-6 h-6" />
                ) : (
                  <span>{step.id}</span>
                )}
              </div>
              
              {/* Step Name */}
              <div
                className={`
                  absolute top-16 text-sm font-medium text-center w-32
                  ${currentStep >= step.id ? 'text-gray-900' : 'text-gray-400'}
                `}
              >
                {step.name}
              </div>
            </div>
            
            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={`
                  flex-1 h-1 mx-4 transition-all duration-300
                  ${currentStep > step.id ? 'bg-green-500' : 'bg-gray-300'}
                `}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
