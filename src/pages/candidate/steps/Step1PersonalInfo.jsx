import { useInscriptionStore } from '../../../store/inscriptionStore'
import { User, Mail, Phone, Calendar, MapPin, Globe } from 'lucide-react'

export default function Step1PersonalInfo() {
  const { formData, updateFormData } = useInscriptionStore()
  const { personalInfo } = formData

  const handleChange = (e) => {
    const { name, value } = e.target
    updateFormData('personalInfo', { [name]: value })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Informations Personnelles
        </h2>
        <p className="text-gray-600">
          Veuillez renseigner vos informations personnelles
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Prénom */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Prénom <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="firstName"
              value={personalInfo.firstName}
              onChange={handleChange}
              className="input-field pl-10"
              placeholder="Votre prénom"
              required
            />
          </div>
        </div>

        {/* Nom */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nom <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="lastName"
              value={personalInfo.lastName}
              onChange={handleChange}
              className="input-field pl-10"
              placeholder="Votre nom"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              name="email"
              value={personalInfo.email}
              onChange={handleChange}
              className="input-field pl-10"
              placeholder="votre.email@example.com"
              required
            />
          </div>
        </div>

        {/* Téléphone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Téléphone <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="tel"
              name="phone"
              value={personalInfo.phone}
              onChange={handleChange}
              className="input-field pl-10"
              placeholder="+33 6 12 34 56 78"
              required
            />
          </div>
        </div>

        {/* Date de naissance */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date de naissance <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="date"
              name="dateOfBirth"
              value={personalInfo.dateOfBirth}
              onChange={handleChange}
              className="input-field pl-10"
              required
            />
          </div>
        </div>

        {/* Lieu de naissance */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Lieu de naissance
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="placeOfBirth"
              value={personalInfo.placeOfBirth}
              onChange={handleChange}
              className="input-field pl-10"
              placeholder="Ville, Pays"
            />
          </div>
        </div>

        {/* Nationalité */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nationalité
          </label>
          <div className="relative">
            <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              name="nationality"
              value={personalInfo.nationality}
              onChange={handleChange}
              className="input-field pl-10"
            >
              <option value="">Sélectionnez</option>
              <option value="FR">Française</option>
              <option value="BE">Belge</option>
              <option value="CH">Suisse</option>
              <option value="CA">Canadienne</option>
              <option value="OTHER">Autre</option>
            </select>
          </div>
        </div>

        {/* Genre */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Genre
          </label>
          <select
            name="gender"
            value={personalInfo.gender}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Sélectionnez</option>
            <option value="M">Masculin</option>
            <option value="F">Féminin</option>
            <option value="OTHER">Autre</option>
          </select>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Les champs marqués d'un astérisque (*) sont obligatoires.
          Vos informations sont sécurisées et ne seront pas partagées.
        </p>
      </div>
    </div>
  )
}
