import { useState } from 'react'
import { Search, Filter, Download, Eye, CheckCircle, XCircle } from 'lucide-react'
import Navbar from '../../components/Navbar'
import { toast } from 'sonner'

export default function AdminApplications() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const applications = [
    {
      id: 1,
      name: 'Marie Dubois',
      email: 'marie.dubois@email.com',
      program: 'Master Data Science',
      date: '2024-01-20',
      status: 'pending',
      documents: 5,
    },
    {
      id: 2,
      name: 'Jean Martin',
      email: 'jean.martin@email.com',
      program: 'Master IA',
      date: '2024-01-20',
      status: 'approved',
      documents: 5,
    },
    {
      id: 3,
      name: 'Sophie Bernard',
      email: 'sophie.bernard@email.com',
      program: 'MBA Management',
      date: '2024-01-19',
      status: 'pending',
      documents: 4,
    },
    {
      id: 4,
      name: 'Pierre Leroy',
      email: 'pierre.leroy@email.com',
      program: 'Master Cybersécurité',
      date: '2024-01-18',
      status: 'rejected',
      documents: 5,
    },
  ]

  const getStatusBadge = (status) => {
    const badges = {
      pending: { label: 'En attente', class: 'badge-warning' },
      approved: { label: 'Approuvé', class: 'badge-success' },
      rejected: { label: 'Rejeté', class: 'badge-danger' },
    }
    return badges[status]
  }

  const handleApprove = (id) => {
    toast.success('Candidature approuvée')
  }

  const handleReject = (id) => {
    toast.error('Candidature rejetée')
  }

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.program.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterStatus === 'all' || app.status === filterStatus

    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Gestion des Candidatures
          </h1>
          <p className="text-gray-600 mt-2">
            Consultez et gérez toutes les candidatures
          </p>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par nom, email ou programme..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full"
              />
            </div>

            {/* Status Filter */}
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="input-field"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="approved">Approuvés</option>
                <option value="rejected">Rejetés</option>
              </select>

              <button className="btn-primary flex items-center gap-2">
                <Download className="w-5 h-5" />
                Exporter
              </button>
            </div>
          </div>
        </div>

        {/* Applications Table */}
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Candidat
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Programme
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Date
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Documents
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Statut
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((app) => {
                  const badge = getStatusBadge(app.status)
                  return (
                    <tr key={app.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {app.name}
                          </p>
                          <p className="text-sm text-gray-600">{app.email}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {app.program}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(app.date).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {app.documents}/5
                      </td>
                      <td className="py-3 px-4">
                        <span className={`badge ${badge.class}`}>
                          {badge.label}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Voir détails"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          {app.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleApprove(app.id)}
                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                title="Approuver"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleReject(app.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Rejeter"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {filteredApplications.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">Aucune candidature trouvée</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
