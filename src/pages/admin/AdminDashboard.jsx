import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, FileText, CheckCircle, Clock, TrendingUp, Download } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Navbar from '../../components/Navbar'
import StatsCard from '../../components/StatsCard'

export default function AdminDashboard() {
  const stats = [
    {
      title: 'Total Inscriptions',
      value: '1,234',
      icon: Users,
      trend: 'up',
      trendValue: '+12%',
      color: 'blue',
    },
    {
      title: 'En attente',
      value: '45',
      icon: Clock,
      trend: 'down',
      trendValue: '-5%',
      color: 'yellow',
    },
    {
      title: 'Approuvées',
      value: '892',
      icon: CheckCircle,
      trend: 'up',
      trendValue: '+8%',
      color: 'green',
    },
    {
      title: 'Taux de réussite',
      value: '94%',
      icon: TrendingUp,
      color: 'purple',
    },
  ]

  const chartData = [
    { name: 'Jan', inscriptions: 65 },
    { name: 'Fév', inscriptions: 78 },
    { name: 'Mar', inscriptions: 90 },
    { name: 'Avr', inscriptions: 81 },
    { name: 'Mai', inscriptions: 95 },
    { name: 'Juin', inscriptions: 110 },
  ]

  const programData = [
    { name: 'Data Science', value: 45 },
    { name: 'IA', value: 38 },
    { name: 'Cybersécurité', value: 32 },
    { name: 'MBA', value: 28 },
    { name: 'Marketing', value: 25 },
  ]

  const recentApplications = [
    {
      id: 1,
      name: 'Marie Dubois',
      program: 'Master Data Science',
      date: '2024-01-20',
      status: 'pending',
    },
    {
      id: 2,
      name: 'Jean Martin',
      program: 'Master IA',
      date: '2024-01-20',
      status: 'approved',
    },
    {
      id: 3,
      name: 'Sophie Bernard',
      program: 'MBA Management',
      date: '2024-01-19',
      status: 'pending',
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Dashboard Administrateur
            </h1>
            <p className="text-gray-600 mt-2">
              Vue d'ensemble des inscriptions
            </p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-5 h-5" />
            Exporter
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Line Chart */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Évolution des inscriptions
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="inscriptions"
                  stroke="#2563eb"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Programmes populaires
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={programData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Applications */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Candidatures récentes
            </h2>
            <Link
              to="/admin/applications"
              className="text-primary-600 text-sm font-medium hover:underline"
            >
              Voir tout
            </Link>
          </div>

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
                    Statut
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentApplications.map((app) => {
                  const badge = getStatusBadge(app.status)
                  return (
                    <tr key={app.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {app.name}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {app.program}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(app.date).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`badge ${badge.class}`}>
                          {badge.label}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Link
                          to={`/admin/applications/${app.id}`}
                          className="text-primary-600 text-sm font-medium hover:underline"
                        >
                          Voir détails
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
