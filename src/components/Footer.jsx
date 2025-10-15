const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="section-container">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-r from-primary to-secondary p-2 rounded-lg">
                <i className="fas fa-leaf text-white text-xl" aria-hidden="true"></i>
              </div>
              <div>
                <div className="text-lg font-bold">Numérique Responsable</div>
                <div className="text-sm text-gray-400">Dossier de Recommandations</div>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Un dossier stratégique complet pour guider votre transformation numérique responsable 
              avec des arguments chiffrés et un plan d'action concret.
            </p>
            <div className="flex space-x-4">
              <div className="bg-primary/20 px-4 py-2 rounded-lg">
                <i className="fas fa-leaf mr-2 text-primary" aria-hidden="true"></i>
                <span className="text-sm">Écoconception</span>
              </div>
              <div className="bg-purple-500/20 px-4 py-2 rounded-lg">
                <i className="fas fa-universal-access mr-2 text-purple-400" aria-hidden="true"></i>
                <span className="text-sm">Accessibilité</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Navigation</h3>
            <nav aria-label="Navigation de pied de page">
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="/" className="hover:text-primary transition-colors">
                  <i className="fas fa-home mr-2" aria-hidden="true"></i>
                    Accueil
                  </a>
                </li>
                <li>
                  <a href="/comparaison-outils" className="hover:text-primary transition-colors">
                  <i className="fas fa-chart-bar mr-2" aria-hidden="true"></i>
                    Analyse des Outils
                  </a>
                </li>
                <li>
                  <a href="/rgesn" className="hover:text-primary transition-colors">
                  <i className="fas fa-leaf mr-2" aria-hidden="true"></i>
                    Stratégie RGESN
                  </a>
                </li>
                <li>
                  <a href="/conclusion" className="hover:text-primary transition-colors">
                  <i className="fas fa-rocket mr-2" aria-hidden="true"></i>
                    Plan d'Action
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Ressources</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a 
                  href="https://ecoresponsable.numerique.gouv.fr/publications/referentiel-general-ecoconception/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  <i className="fas fa-external-link-alt mr-2" aria-hidden="true"></i>
                  RGESN
                </a>
              </li>
              <li>
                <a 
                  href="https://accessibilite.numerique.gouv.fr/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  <i className="fas fa-external-link-alt mr-2" aria-hidden="true"></i>
                  RGAA
                </a>
              </li>
              <li>
                <a 
                  href="https://www.websitecarbon.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  <i className="fas fa-external-link-alt mr-2" aria-hidden="true"></i>
                  Website Carbon
                </a>
              </li>
              <li>
                <a 
                  href="https://wave.webaim.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  <i className="fas fa-external-link-alt mr-2" aria-hidden="true"></i>
                  WAVE
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <div className="flex items-center">
                <i className="fas fa-leaf text-primary mr-2" aria-hidden="true"></i>
                <span>Site éco-conçu</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-universal-access text-purple-400 mr-2" aria-hidden="true"></i>
                <span>Accessible WCAG AA</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-check-circle text-green-400 mr-2" aria-hidden="true"></i>
                <span>Conforme RGAA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
