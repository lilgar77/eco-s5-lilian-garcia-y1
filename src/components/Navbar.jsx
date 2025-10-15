import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

const Navbar = () => {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { path: '/', label: 'Accueil', icon: 'fa-home' },
    { path: '/comparaison-outils', label: 'Comparaison d\'outils', icon: 'fa-chart-bar' },
    { path: '/website-carbon-calculator', label: 'Website Carbon Calculator', icon: 'fa-calculator' },
    { path: '/rgesn', label: 'RGESN', icon: 'fa-leaf' },
    { path: '/wave-audit', label: 'Audit WAVE', icon: 'fa-universal-access' },
    { path: '/rgaa-audit', label: 'Audit RGAA', icon: 'fa-check-circle' },
    { path: '/conclusion', label: 'Conclusion', icon: 'fa-flag-checkered' },
  ]

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50" role="navigation" aria-label="Navigation principale">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-white focus:text-black focus:p-2 focus:rounded">
        Aller au contenu principal
      </a>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <i className="fas fa-seedling text-primary text-2xl" aria-hidden="true"></i>
              <span className="text-xl font-bold text-gray-900">Numérique Responsable</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <i className={`fas ${item.icon} mr-2`} aria-hidden="true"></i>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary focus:outline-none"
              aria-expanded={isOpen}
              aria-controls="menu-mobile"
              aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`} aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div id="menu-mobile" className="lg:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  location.pathname === item.path
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <i className={`fas ${item.icon} mr-2`} aria-hidden="true"></i>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar

