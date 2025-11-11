import { useInscriptionStore } from '../../../store/inscriptionStore'
import FileUpload from '../../../components/FileUpload'
import { FileText, AlertCircle } from 'lucide-react'

export default function Step3Documents() {
  const { formData, updateDocument } = useInscriptionStore()
  const { documents } = formData

  const handleFileSelect = (docType) => (file) => {
    updateDocument(docType, file)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Documents Requis
        </h2>
        <p className="text-gray-600">
          Téléchargez les documents nécessaires pour votre inscription
        </p>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-yellow-800">
          <p className="font-medium mb-1">Documents acceptés:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Formats: PDF, PNG, JPG, JPEG</li>
            <li>Taille maximale: 5 MB par fichier</li>
            <li>Documents clairs et lisibles</li>
            <li>Tous les documents doivent être en français ou traduits</li>
          </ul>
        </div>
      </div>

      <div className="space-y-6">
        {/* Pièce d'identité */}
        <FileUpload
          label="Pièce d'identité (CNI ou Passeport)"
          onFileSelect={handleFileSelect('idCard')}
          existingFile={documents.idCard}
          required
        />

        {/* Photo d'identité */}
        <FileUpload
          label="Photo d'identité récente"
          accept={{ 'image/*': ['.png', '.jpg', '.jpeg'] }}
          onFileSelect={handleFileSelect('photo')}
          existingFile={documents.photo}
          required
        />

        {/* Diplôme */}
        <FileUpload
          label="Dernier diplôme obtenu"
          onFileSelect={handleFileSelect('diploma')}
          existingFile={documents.diploma}
          required
        />

        {/* Relevé de notes */}
        <FileUpload
          label="Relevé de notes (optionnel)"
          onFileSelect={handleFileSelect('transcript')}
          existingFile={documents.transcript}
          required={false}
        />

        {/* CV */}
        <FileUpload
          label="Curriculum Vitae (optionnel)"
          accept={{ 'application/pdf': ['.pdf'] }}
          onFileSelect={handleFileSelect('cv')}
          existingFile={documents.cv}
          required={false}
        />
      </div>

      <div className="card bg-blue-50 border-blue-200">
        <div className="flex gap-3">
          <FileText className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-2">Vérification automatique</p>
            <p>
              Vos documents seront vérifiés automatiquement pour s'assurer qu'ils
              respectent les critères requis (format, taille, lisibilité). Vous
              recevrez une notification en cas de problème.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
