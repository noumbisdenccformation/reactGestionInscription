import { getCurrentYear } from '../utils/helpers'

export default function Footer() {
  const currentYear = getCurrentYear()

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p>&copy; {currentYear} Plateforme Inscription. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
