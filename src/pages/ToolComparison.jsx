import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts'

const ToolComparison = () => {
  const toolsData = [
    {
      name: 'Website Carbon Calculator',
      url: 'https://www.websitecarbon.com/',
      gratuite: 'OUI',
      facilite: 3,
      precision: 4,
      criteres: 'CO₂ estimé par page, énergie par chargement, empreinte carbone/an',
      export: 'Non',
      documentation: 'OUI',
      integration: 'OUI',
      pointsForts: 'Simple, très visuel, accessible aux non-techniques',
      limites: 'Estimation approximative (basée sur moyennes)',
      color: '#3b82f6'
    },
    {
      name: 'EcoIndex',
      url: 'https://github.com/cnumr/GreenIT-Analysis',
      gratuite: 'OUI',
      facilite: 3,
      precision: 4,
      criteres: 'Poids des pages, requêtes HTTP, taille DOM, énergie, CO₂',
      export: 'OUI',
      documentation: 'OUI',
      integration: 'OUI',
      pointsForts: 'Très précis, multi-critères (empreinte, complexité DOM, poids)',
      limites: 'Nécessite compétences techniques, pas pour débutants',
      color: '#10b981'
    },
    {
      name: 'Scaphandre',
      url: 'https://github.com/hubblo-org/scaphandre',
      gratuite: 'OUI',
      facilite: 2,
      precision: 5,
      criteres: 'Consommation énergétique des processus, CPU, machines virtuelles',
      export: 'OUI',
      documentation: 'OUI',
      integration: 'OUI',
      pointsForts: 'Méthodologie basée sur des hypothèses réelles, mesure réelle de la consommation électrique',
      limites: 'Compliqué à comprendre et complexe à intégrer',
      color: '#8b5cf6'
    },
    {
      name: 'Lighthouse',
      url: 'https://developers.google.com/web/tools/lighthouse',
      gratuite: 'OUI',
      facilite: 4,
      precision: 4,
      criteres: 'Performance, accessibilité, SEO, bonnes pratiques, poids des ressources',
      export: 'OUI',
      documentation: 'OUI',
      integration: 'OUI',
      pointsForts: 'Standard de l\'industrie, complet, intégré à Chrome',
      limites: 'Pas spécifiquement orienté environnement, nécessite interprétation',
      color: '#f59e0b'
    }
  ]

  const radarData = [
    {
      criterion: 'Facilité',
      'Website Carbon': 3,
      'EcoIndex': 3,
      'Scaphandre': 2,
      'Lighthouse': 4,
    },
    {
      criterion: 'Précision',
      'Website Carbon': 4,
      'EcoIndex': 4,
      'Scaphandre': 5,
      'Lighthouse': 4,
    },
    {
      criterion: 'Export',
      'Website Carbon': 0,
      'EcoIndex': 5,
      'Scaphandre': 5,
      'Lighthouse': 5,
    },
    {
      criterion: 'Documentation',
      'Website Carbon': 5,
      'EcoIndex': 5,
      'Scaphandre': 5,
      'Lighthouse': 5,
    },
    {
      criterion: 'Intégration',
      'Website Carbon': 5,
      'EcoIndex': 5,
      'Scaphandre': 5,
      'Lighthouse': 5,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-16">
        <div className="section-container">
          <h1 className="text-4xl font-bold mb-4">
            <i className="fas fa-chart-bar mr-3"></i>
            Comparaison d'outils d'écoconception
          </h1>
          <p className="text-xl">
            Analyse comparative de 4 outils d'évaluation de l'impact environnemental du numérique
          </p>
        </div>
      </div>

      {/* Introduction */}
      <div className="section-container">
        <div className="card">
          <h2 className="subsection-title">
            <i className="fas fa-info-circle text-primary mr-2"></i>
            Vue d'ensemble
          </h2>
          <p className="text-gray-700 mb-4">
            Cette analyse compare quatre outils d'évaluation de l'impact environnemental du numérique, 
            chacun répondant à des besoins spécifiques selon le niveau technique de l'utilisateur et le 
            contexte d'utilisation.
          </p>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-table mr-2"></i>
          Tableau comparatif
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-primary text-white">
              <tr>
                <th className="px-6 py-4 text-left font-semibold">Critère</th>
                {toolsData.map((tool, index) => (
                  <th key={index} className="px-6 py-4 text-left font-semibold">{tool.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-gray-700">URL</td>
                {toolsData.map((tool, index) => (
                  <td key={index} className="px-6 py-4">
                    <a href={tool.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      <i className="fas fa-external-link-alt mr-1"></i>
                      Lien
                    </a>
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-gray-700">Gratuité</td>
                {toolsData.map((tool, index) => (
                  <td key={index} className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                      <i className="fas fa-check mr-1"></i>
                      {tool.gratuite}
                    </span>
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-gray-700">Facilité d'utilisation (1-5)</td>
                {toolsData.map((tool, index) => (
                  <td key={index} className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="text-2xl font-bold text-primary mr-2">{tool.facilite}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className={`fas fa-star ${i < tool.facilite ? 'text-yellow-400' : 'text-gray-300'}`}></i>
                        ))}
                      </div>
                    </div>
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-gray-700">Précision des résultats (1-5)</td>
                {toolsData.map((tool, index) => (
                  <td key={index} className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="text-2xl font-bold text-primary mr-2">{tool.precision}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className={`fas fa-star ${i < tool.precision ? 'text-yellow-400' : 'text-gray-300'}`}></i>
                        ))}
                      </div>
                    </div>
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-gray-700">Critères évalués</td>
                {toolsData.map((tool, index) => (
                  <td key={index} className="px-6 py-4 text-sm text-gray-600">{tool.criteres}</td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-gray-700">Export des résultats</td>
                {toolsData.map((tool, index) => (
                  <td key={index} className="px-6 py-4">
                    {tool.export === 'OUI' ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        <i className="fas fa-check mr-1"></i>
                        OUI
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                        <i className="fas fa-times mr-1"></i>
                        Non
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-gray-700">Documentation</td>
                {toolsData.map((tool, index) => (
                  <td key={index} className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                      <i className="fas fa-check mr-1"></i>
                      {tool.documentation}
                    </span>
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-gray-700">Intégration possible</td>
                {toolsData.map((tool, index) => (
                  <td key={index} className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                      <i className="fas fa-check mr-1"></i>
                      {tool.integration}
                    </span>
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50 bg-green-50">
                <td className="px-6 py-4 font-semibold text-gray-700">
                  <i className="fas fa-thumbs-up text-green-600 mr-2"></i>
                  Points forts
                </td>
                {toolsData.map((tool, index) => (
                  <td key={index} className="px-6 py-4 text-sm text-gray-700">{tool.pointsForts}</td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50 bg-red-50">
                <td className="px-6 py-4 font-semibold text-gray-700">
                  <i className="fas fa-exclamation-triangle text-red-600 mr-2"></i>
                  Limites
                </td>
                {toolsData.map((tool, index) => (
                  <td key={index} className="px-6 py-4 text-sm text-gray-700">{tool.limites}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Radar Chart */}
      <div className="section-container bg-gray-100 py-12">
        <h2 className="section-title text-center mb-8">
          <i className="fas fa-chart-area mr-2"></i>
          Graphique radar comparatif
        </h2>
        <div className="card max-w-5xl mx-auto">
          <ResponsiveContainer width="100%" height={500}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="criterion" />
              <PolarRadiusAxis angle={90} domain={[0, 5]} />
              <Radar name="Website Carbon" dataKey="Website Carbon" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              <Radar name="EcoIndex" dataKey="EcoIndex" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
              <Radar name="Scaphandre" dataKey="Scaphandre" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
              <Radar name="Lighthouse" dataKey="Lighthouse" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
          <p className="text-center text-gray-600 mt-4 italic">
            Ce graphique met en lumière la complémentarité essentielle de la boîte à outils de l'écoconception
          </p>
        </div>
      </div>

      {/* Analysis by Profile */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-users mr-2"></i>
          Analyse par profil d'usage
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card border-l-4 border-blue-500">
            <div className="flex items-center mb-4">
              <div className="bg-blue-500 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <i className="fas fa-user-graduate text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold">Pour les débutants et sensibilisation</h3>
            </div>
            <h4 className="font-bold text-blue-600 mb-2">Website Carbon Calculator</h4>
            <p className="text-gray-700">
              Cet outil se distingue par sa simplicité d'accès et son approche pédagogique. Bien que ses 
              estimations soient approximatives, il constitue un excellent point d'entrée pour sensibiliser aux 
              enjeux environnementaux du web.
            </p>
          </div>

          <div className="card border-l-4 border-green-500">
            <div className="flex items-center mb-4">
              <div className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <i className="fas fa-laptop-code text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold">Pour l'audit web complet</h3>
            </div>
            <h4 className="font-bold text-green-600 mb-2">EcoIndex</h4>
            <p className="text-gray-700">
              Particulièrement adapté aux professionnels du web, EcoIndex offre le meilleur équilibre entre 
              simplicité d'utilisation et complétude des analyses. Son approche multi-critères en fait un choix 
              optimal pour les audits réguliers.
            </p>
          </div>

          <div className="card border-l-4 border-purple-500">
            <div className="flex items-center mb-4">
              <div className="bg-purple-500 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <i className="fas fa-server text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold">Pour la mesure technique précise</h3>
            </div>
            <h4 className="font-bold text-purple-600 mb-2">Scaphandre</h4>
            <p className="text-gray-700">
              Outil de référence pour les infrastructures serveurs et cloud, Scaphandre excelle par la précision 
              de ses mesures bas niveau. Sa complexité technique le réserve aux équipes DevOps expérimentées.
            </p>
          </div>

          <div className="card border-l-4 border-orange-500">
            <div className="flex items-center mb-4">
              <div className="bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <i className="fas fa-cogs text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold">Pour l'intégration dans les workflows</h3>
            </div>
            <h4 className="font-bold text-orange-600 mb-2">Lighthouse</h4>
            <p className="text-gray-700">
              Standard de l'industrie déjà intégré dans les navigateurs, Lighthouse présente l'avantage d'être 
              universellement connu des développeurs. Sa facilité d'intégration en fait un complément naturel.
            </p>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="section-container">
          <h2 className="text-3xl font-bold mb-6 text-center">
            <i className="fas fa-lightbulb mr-3"></i>
            Recommandations d'usage
          </h2>
          <div className="card bg-white/10 backdrop-blur-sm border-2 border-white/30">
            <div className="text-white">
              <h3 className="text-xl font-semibold mb-4">
                <i className="fas fa-star mr-2"></i>
                Approche combinée recommandée
              </h3>
              <p className="mb-4">
                Utiliser <strong>EcoIndex</strong> pour les audits web réguliers, complété par 
                <strong> Website Carbon Calculator</strong> pour la sensibilisation des équipes non-techniques.
              </p>
              <p>
                <strong>Scaphandre</strong> s'impose pour les mesures d'infrastructure précises, tandis que 
                <strong> Lighthouse</strong> peut servir de passerelle pour intégrer progressivement les 
                préoccupations environnementales dans les processus de développement existants.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Conclusion */}
      <div className="section-container">
        <div className="card max-w-4xl mx-auto border-l-4 border-primary">
          <h2 className="subsection-title">
            <i className="fas fa-check-circle text-primary mr-2"></i>
            Conclusion
          </h2>
          <p className="text-gray-700 text-lg">
            Aucun outil unique ne couvre parfaitement tous les besoins. Le choix optimal dépend du niveau 
            technique de l'utilisateur, du contexte d'utilisation (sensibilisation, audit, production) et des 
            exigences de précision. Une stratégie combinant plusieurs outils selon les phases du projet 
            maximise l'efficacité de la démarche d'éco-conception numérique.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ToolComparison
