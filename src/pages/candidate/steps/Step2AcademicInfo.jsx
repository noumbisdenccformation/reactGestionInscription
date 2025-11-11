import { useInscriptionStore } from '../../../store/inscriptionStore'
import { GraduationCap, Building, Calendar, BookOpen, Target } from 'lucide-react'

export default function Step2AcademicInfo() {
  const { formData, updateFormData } = useInscriptionStore()
  const { academicInfo } = formData

  const handleChange = (e) => {
    const { name, value } = e.target
    updateFormData('academicInfo', { [name]: value })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Informations Académiques
        </h2>
        <p className="text-gray-600">
          Renseignez votre parcours académique et vos objectifs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Dernier diplôme */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Dernier diplôme obtenu <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              name="lastDiploma"
              value={academicInfo.lastDiploma}
              onChange={handleChange}
              className="input-field pl-10"
              required
            >
              <option value="">Sélectionnez</option>
              <option value="BAC">Baccalauréat</option>
              <option value="BAC+2">Bac+2 (BTS, DUT, DEUG)</option>
              <option value="LICENCE">Licence (Bac+3)</option>
              <option value="MASTER1">Master 1 (Bac+4)</option>
              <option value="MASTER2">Master 2 (Bac+5)</option>
              <option value="DOCTORAT">Doctorat</option>
            </select>
          </div>
        </div>

        {/* Établissement */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Établissement
          </label>
          <div className="relative">
            <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="institution"
              value={academicInfo.institution}
              onChange={handleChange}
              className="input-field pl-10"
              placeholder="Nom de l'établissement"
            />
          </div>
        </div>

        {/* Année d'obtention */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Année d'obtention
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="number"
              name="graduationYear"
              value={academicInfo.graduationYear}
              onChange={handleChange}
              className="input-field pl-10"
              placeholder="2023"
              min="1950"
              max={new Date().getFullYear()}
            />
          </div>
        </div>

        {/* Domaine d'études */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Domaine d'études
          </label>
          <div className="relative">
            <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              name="fieldOfStudy"
              value={academicInfo.fieldOfStudy}
              onChange={handleChange}
              className="input-field pl-10"
            >
              <option value="">Sélectionnez</option>
              <option value="INFORMATIQUE">Informatique</option>
              <option value="GESTION">Gestion / Management</option>
              <option value="COMMERCE">Commerce / Marketing</option>
              <option value="INGENIERIE">Ingénierie</option>
              <option value="SCIENCES">Sciences</option>
              <option value="LETTRES">Lettres / Langues</option>
              <option value="DROIT">Droit</option>
              <option value="SANTE">Santé</option>
              <option value="ARTS">Arts</option>
              <option value="OTHER">Autre</option>
            </select>
          </div>
        </div>

        {/* Programme souhaité */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Programme souhaité <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Target className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              name="desiredProgram"
              value={academicInfo.desiredProgram}
              onChange={handleChange}
              className="input-field pl-10"
              required
            >
              <option value="">Sélectionnez un programme</option>
              <optgroup label="Licence (Bac+3)">
                <option value="LICENCE_INFO">Licence Informatique</option>
                <option value="LICENCE_GESTION">Licence Gestion</option>
                <option value="LICENCE_COMMERCE">Licence Commerce</option>
              </optgroup>
              <optgroup label="Master (Bac+5)">
                <option value="MASTER_DATA">Master Data Science</option>
                <option value="MASTER_IA">Master Intelligence Artificielle</option>
                <option value="MASTER_CYBER">Master Cybersécurité</option>
                <option value="MASTER_MBA">MBA Management</option>
                <option value="MASTER_MARKETING">Master Marketing Digital</option>
              </optgroup>
              <optgroup label="Formations Courtes">
                <option value="CERT_DEVWEB">Certification Développement Web</option>
                <option value="CERT_DATAVIZ">Certification Data Visualization</option>
              </optgroup>
            </select>
          </div>
        </div>

        {/* Niveau souhaité */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Niveau souhaité
          </label>
          <select
            name="desiredLevel"
            value={academicInfo.desiredLevel}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Sélectionnez</option>
            <option value="LICENCE">Licence (Bac+3)</option>
            <option value="MASTER1">Master 1 (Bac+4)</option>
            <option value="MASTER2">Master 2 (Bac+5)</option>
            <option value="CERTIFICATION">Certification</option>
          </select>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm text-green-800">
          <strong>Conseil:</strong> Assurez-vous que le programme choisi correspond à votre
          niveau académique actuel. En cas de doute, contactez notre service d'orientation.
        </p>
      </div>
    </div>
  )
}
