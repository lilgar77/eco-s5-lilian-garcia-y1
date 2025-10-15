import { Link } from 'react-router-dom'

const Home = () => {
  const sections = [
    {
      title: 'Analyse des Outils',
      description: 'Benchmark de 4 solutions professionnelles pour mesurer l\'impact environnemental',
      icon: 'fa-chart-bar',
      path: '/comparaison-outils',
      color: 'bg-blue-500'
    },
    {
      title: 'Mesure d\'Impact Carbone',
      description: 'Méthodologie de calcul et estimation de l\'empreinte environnementale',
      icon: 'fa-calculator',
      path: '/website-carbon-calculator',
      color: 'bg-green-500'
    },
    {
      title: 'Stratégie RGESN',
      description: 'Plan d\'action basé sur le référentiel officiel français (79 bonnes pratiques)',
      icon: 'fa-leaf',
      path: '/rgesn',
      color: 'bg-emerald-500'
    },
    {
      title: 'Accessibilité Numérique',
      description: 'Audit et recommandations pour garantir l\'inclusion de tous les utilisateurs',
      icon: 'fa-universal-access',
      path: '/wave-audit',
      color: 'bg-purple-500'
    },
    {
      title: 'Conformité RGAA',
      description: 'Mise en conformité légale et amélioration de l\'expérience utilisateur',
      icon: 'fa-check-circle',
      path: '/rgaa-audit',
      color: 'bg-indigo-500'
    },
    {
      title: 'Plan d\'Action',
      description: 'Roadmap détaillée et chiffrée pour la transformation numérique responsable',
      icon: 'fa-rocket',
      path: '/conclusion',
      color: 'bg-orange-500'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-emerald-600 via-green-600 to-teal-600 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="section-container text-center relative z-10">
          <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
            <span className="text-sm font-semibold">Dossier Stratégique 2025</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Stratégie Numérique<br/>Responsable
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto font-light">
            Recommandations pour une transformation digitale durable et rentable
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30">
              <i className="fas fa-chart-line mr-2"></i>
              <span className="font-semibold">ROI Mesurable</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30">
              <i className="fas fa-balance-scale mr-2"></i>
              <span className="font-semibold">Conformité Légale</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30">
              <i className="fas fa-trophy mr-2"></i>
              <span className="font-semibold">Avantage Concurrentiel</span>
            </div>
          </div>
        </div>
      </div>

      {/* Context Section */}
      <div id="contexte" className="section-container py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Pourquoi Agir Maintenant ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Le numérique responsable n'est plus une option, c'est une nécessité stratégique
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="card bg-gradient-to-br from-red-50 to-orange-50 border-l-4 border-red-500">
              <div className="flex items-center mb-4">
                <div className="bg-red-500 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <i className="fas fa-exclamation-triangle text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Urgence Climatique</h3>
              </div>
              <p className="text-gray-700 mb-3">
                Le numérique représente <strong className="text-red-600">4% des émissions mondiales de GES</strong>, 
                soit plus que l'aviation civile.
              </p>
              <p className="text-sm text-gray-600">
                Source : ADEME, 2023
              </p>
            </div>

            <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-l-4 border-blue-500">
              <div className="flex items-center mb-4">
                <div className="bg-blue-500 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <i className="fas fa-balance-scale text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Obligations Légales</h3>
              </div>
              <p className="text-gray-700 mb-3">
                Loi REEN 2021 : obligation de conformité pour les services publics et grandes entreprises.
              </p>
              <p className="text-sm text-gray-600">
                Sanctions jusqu'à <strong className="text-blue-600">25 000€/an</strong>
              </p>
            </div>

            <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-l-4 border-green-500">
              <div className="flex items-center mb-4">
                <div className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <i className="fas fa-chart-line text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Opportunité Business</h3>
              </div>
              <p className="text-gray-700 mb-3">
                <strong className="text-green-600">15% de la population</strong> en situation de handicap = 
                marché potentiel significatif.
              </p>
              <p className="text-sm text-gray-600">
                + Amélioration image de marque
              </p>
            </div>
          </div>

          <div className="card bg-gradient-to-r from-primary to-secondary text-white">
            <div className="flex items-start">
              <i className="fas fa-lightbulb text-4xl mr-6 mt-1"></i>
              <div>
                <h3 className="text-2xl font-bold mb-3">Notre Recommandation</h3>
                <p className="text-lg mb-4">
                  Adopter une stratégie numérique responsable permet de :
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <i className="fas fa-check-circle mr-3"></i>
                    <span>Réduire les coûts d'infrastructure de <strong>30 à 50%</strong></span>
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle mr-3"></i>
                    <span>Se conformer aux obligations légales et éviter les sanctions</span>
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle mr-3"></i>
                    <span>Améliorer l'expérience utilisateur et élargir l'audience</span>
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle mr-3"></i>
                    <span>Renforcer l'image de marque et la RSE de l'entreprise</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Objectives Section */}
      <div className="bg-gray-100 py-16">
        <div className="section-container">
          <h2 className="text-4xl font-bold mb-4 text-center text-gray-900">
            Objectifs de ce Dossier
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Une analyse complète pour guider votre transformation numérique responsable
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: 'fa-book',
                title: 'Comprendre les enjeux',
                description: 'Maîtriser les cadres réglementaires (RGESN, RGAA) et les enjeux du numérique responsable'
              },
              {
                icon: 'fa-tools',
                title: 'Utiliser des outils d\'audit',
                description: 'Mesurer l\'impact environnemental et l\'accessibilité avec des outils professionnels'
              },
              {
                icon: 'fa-project-diagram',
                title: 'Intégrer l\'écoconception',
                description: 'Appliquer les bonnes pratiques à chaque étape du projet de développement'
              },
              {
                icon: 'fa-file-alt',
                title: 'Documenter les choix',
                description: 'Rédiger un plan d\'action et justifier les démarches auprès des décideurs'
              },
              {
                icon: 'fa-code',
                title: 'Développer responsable',
                description: 'Créer un projet sobre, performant et accessible selon les méthodologies'
              },
              {
                icon: 'fa-graduation-cap',
                title: 'Acquérir des compétences',
                description: 'Développer une expertise recherchée en écoconception et accessibilité'
              }
            ].map((objective, index) => (
              <div key={index} className="card text-center">
                <i className={`fas ${objective.icon} text-4xl text-primary mb-4`}></i>
                <h3 className="text-xl font-semibold mb-2">{objective.title}</h3>
                <p className="text-gray-600">{objective.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sections Grid */}
      <div className="section-container">
        <h2 className="text-3xl font-bold mb-8 text-center">
          <i className="fas fa-list-ul text-primary mr-3"></i>
          Contenu du TP
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section, index) => (
            <Link
              key={index}
              to={section.path}
              className="card hover:scale-105 transition-transform cursor-pointer group"
            >
              <div className={`${section.color} w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <i className={`fas ${section.icon} text-2xl text-white`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {section.title}
              </h3>
              <p className="text-gray-600">{section.description}</p>
              <div className="mt-4 text-primary font-semibold group-hover:translate-x-2 transition-transform inline-block">
                Voir plus <i className="fas fa-arrow-right ml-2"></i>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ROI Section */}
      <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-600 text-white py-16">
        <div className="section-container">
          <h2 className="text-4xl font-bold mb-4 text-center">
            Retour sur Investissement
          </h2>
          <p className="text-xl text-center mb-12 opacity-90 max-w-3xl mx-auto">
            Les bénéfices mesurables d'une stratégie numérique responsable
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border-2 border-white/20 hover:bg-white/20 transition-all">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-euro-sign text-4xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-3">Réduction des Coûts</h3>
              <div className="text-5xl font-bold mb-4">-40%</div>
              <p className="text-lg opacity-90">
                Économies sur l'hébergement, la bande passante et la maintenance grâce à l'optimisation
              </p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-sm opacity-75">Exemple : Pour un budget IT de 100K€, économie de 40K€/an</p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border-2 border-white/20 hover:bg-white/20 transition-all">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-users text-4xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-3">Élargissement d'Audience</h3>
              <div className="text-5xl font-bold mb-4">+25%</div>
              <p className="text-lg opacity-90">
                Augmentation du trafic grâce à l'accessibilité et au meilleur référencement SEO
              </p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-sm opacity-75">15% de la population = nouveau marché potentiel</p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border-2 border-white/20 hover:bg-white/20 transition-all">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-tachometer-alt text-4xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-3">Performance Accrue</h3>
              <div className="text-5xl font-bold mb-4">+60%</div>
              <p className="text-lg opacity-90">
                Amélioration de la vitesse de chargement et de l'expérience utilisateur globale
              </p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-sm opacity-75">Chaque seconde gagnée = +7% de conversions</p>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 max-w-4xl mx-auto border-2 border-white/30">
              <p className="text-xl font-semibold mb-2">
                <i className="fas fa-calculator mr-2"></i>
                ROI Estimé sur 12 mois
              </p>
              <p className="text-4xl font-bold mb-2">250%</p>
              <p className="opacity-90">Investissement initial récupéré en moins de 5 mois</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
