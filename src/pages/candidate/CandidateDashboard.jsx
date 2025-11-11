import { Link } from 'react-router-dom'
import { FileText, Clock, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react'
import Navbar from '../../components/Navbar'
import { useAuthStore } from '../../store/authStore'
import { useInscriptionStore } from '../../store/inscriptionStore'

export default function CandidateDashboard() {
  const { user } = useAuthStore()
  const { formData, getProgress } = useInscriptionStore()
  const progress = getProgress()

  const applications = [
    {
      id: 1,
      program: 'Master Data Science',
      status: 'in_progress',
      date: '2024-01-15',
      progress: 60,
    },
  ]

  const getStatusBadge = (status) => {
    const badges = {
      in_progress: { label: 'En cours', class: 'badge-warning' },
      submitted: { label: 'Soumis', class: 'badge-info' },
      approved: { label: 'Approuvé', class: 'badge-success' },
      rejected: { label: 'Rejeté', class: 'badge-danger' },
    }
    return badges[status] || badges.in_progress
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Bienvenue, {user?.firstName}!
          </h1>
          <p className="text-gray-600 mt-2">
            Gérez vos inscriptions et suivez leur progression
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/candidate/inscription"
            className="card hover:shadow-lg transition-shadow group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Nouvelle inscription
                </h3>
                <p className="text-sm text-gray-600">
                  Commencer une nouvelle candidature
                </p>
              </div>
              <ArrowRight className="w-6 h-6 text-primary-600 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {applications.length}
                </p>
                <p className="text-sm text-gray-600">Candidatures</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(progress)}%
                </p>
                <p className="text-sm text-gray-600">Progression</p>
              </div>
            </div>
          </div>
        </div>

        {/* Applications List */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Mes Candidatures
            </h2>
            <Link
              to="/candidate/inscription"
              className="btn-primary text-sm"
            >
              Nouvelle candidature
            </Link>
          </div>

          <div className="space-y-4">
            {applications.map((app) => {
              const badge = getStatusBadge(app.status)
              return (
                <div
                  key={app.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {app.program}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Soumis le {new Date(app.date).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    <span className={`badge ${badge.class}`}>
                      {badge.label}
                    </span>
                  </div>

                  <div className="mb-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">Progression</span>
                      <span className="font-medium text-gray-900">
                        {app.progress}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${app.progress}%` }}
                      />
                    </div>
                  </div>

                  <Link
                    to="/candidate/inscription"
                    className="text-primary-600 text-sm font-medium hover:underline inline-flex items-center gap-1"
                  >
                    Continuer
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>

        {/* Notifications */}
        <div className="card mt-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Notifications
          </h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  Complétez votre inscription
                </p>
                <p className="text-sm text-gray-600">
                  Il vous reste quelques étapes pour finaliser votre candidature
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
