const RGESN = () => {
  const auditData = [
    {
      famille: 'Stratégie',
      critere: 'Définir des objectifs écoresponsables',
      respecte: 'Partiellement',
      observations: 'Objectifs présents mais non quantifiés',
      outils: 'Analyse documentaire',
      color: 'orange'
    },
    {
      famille: 'Spécifications',
      critere: 'Limiter le poids des pages',
      respecte: 'Non',
      observations: 'Pages trop lourdes (>3MB), images non optimisées',
      outils: 'Website Carbon, Lighthouse',
      color: 'red'
    },
    {
      famille: 'Architecture',
      critere: 'Choisir un hébergement vert',
      respecte: 'Non',
      observations: 'Hébergeur non certifié énergies renouvelables',
      outils: 'Green Web Foundation',
      color: 'red'
    },
    {
      famille: 'UX/UI',
      critere: 'Éviter les animations inutiles',
      respecte: 'Oui',
      observations: 'Design sobre, animations limitées',
      outils: 'Analyse manuelle',
      color: 'green'
    },
    {
      famille: 'Contenus',
      critere: 'Optimiser les images',
      respecte: 'Non',
      observations: 'Formats non modernes (JPEG/PNG), pas de compression',
      outils: 'Lighthouse, DevTools',
      color: 'red'
    }
  ]

  const recommendations = [
    {
      action: 'Optimiser les images',
      acteurs: 'Développeurs, Designers',
      gains: '-60% du poids des pages',
      freins: 'Temps de conversion, formation aux outils',
      priorite: 1,
      details: 'Convertir en WebP/AVIF, compresser avec TinyPNG, implémenter lazy loading'
    },
    {
      action: 'Migrer vers hébergement vert',
      acteurs: 'Chef de projet, DevOps',
      gains: '-50% des émissions CO₂',
      freins: 'Coût de migration, changement de provider',
      priorite: 2,
      details: 'Choisir un hébergeur certifié (Infomaniak, GreenGeeks, OVH bas carbone)'
    },
    {
      action: 'Minifier CSS/JS et activer compression',
      acteurs: 'Développeurs',
      gains: '-30% du poids des ressources',
      freins: 'Configuration serveur',
      priorite: 1,
      details: 'Activer Gzip/Brotli, utiliser des outils de build pour minification'
    }
  ]

  const families = [
    { name: 'Stratégie', icon: 'fa-chess', description: 'Définir la vision et les objectifs écoresponsables du projet' },
    { name: 'Spécifications', icon: 'fa-file-alt', description: 'Intégrer les critères environnementaux dans le cahier des charges' },
    { name: 'Architecture', icon: 'fa-sitemap', description: 'Concevoir une infrastructure sobre et efficace' },
    { name: 'UX/UI', icon: 'fa-paint-brush', description: 'Designer des interfaces sobres et accessibles' },
    { name: 'Contenus', icon: 'fa-images', description: 'Optimiser les médias et contenus' },
    { name: 'Frontend', icon: 'fa-code', description: 'Développer un code front-end performant' },
    { name: 'Backend', icon: 'fa-server', description: 'Optimiser les traitements serveur et bases de données' }
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-16">
        <div className="section-container">
          <h1 className="text-4xl font-bold mb-4">
            <i className="fas fa-leaf mr-3"></i>
            Application du RGESN
          </h1>
          <p className="text-xl">
            Référentiel Général d'Écoconception des Services Numériques
          </p>
        </div>
      </div>

      {/* Introduction */}
      <div className="section-container">
        <div className="card">
          <h2 className="subsection-title">
            <i className="fas fa-info-circle text-emerald-600 mr-2"></i>
            Qu'est-ce que le RGESN ?
          </h2>
          <p className="text-gray-700 mb-4">
            Le <strong>Référentiel Général d'Écoconception des Services Numériques (RGESN)</strong> est un document 
            officiel français qui définit <strong>79 bonnes pratiques</strong> pour réduire l'impact environnemental 
            des services numériques. Il s'inscrit dans une démarche de responsabilité numérique et constitue un 
            cadre de référence pour les professionnels du secteur.
          </p>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4">
            <p className="text-emerald-800">
              <i className="fas fa-lightbulb mr-2"></i>
              <strong>Objectif :</strong> Découvrir, analyser et appliquer ce référentiel à un service numérique 
              existant, puis proposer un plan d'action pour le rendre plus sobre et responsable.
            </p>
          </div>
        </div>
      </div>

      {/* History and Context */}
      <div className="bg-gray-100 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-history mr-2"></i>
            Histoire et Contexte
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card">
              <div className="bg-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <i className="fas fa-calendar-alt text-white text-2xl"></i>
              </div>
              <h3 className="font-semibold text-lg mb-2">Création</h3>
              <p className="text-gray-600">
                Publié par la DINUM (Direction Interministérielle du Numérique) et l'ADEME en 2021
              </p>
            </div>
            <div className="card">
              <div className="bg-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <i className="fas fa-balance-scale text-white text-2xl"></i>
              </div>
              <h3 className="font-semibold text-lg mb-2">Cadre légal</h3>
              <p className="text-gray-600">
                S'inscrit dans la loi REEN (Réduire l'Empreinte Environnementale du Numérique) de 2021
              </p>
            </div>
            <div className="card">
              <div className="bg-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <i className="fas fa-users text-white text-2xl"></i>
              </div>
              <h3 className="font-semibold text-lg mb-2">Responsables</h3>
              <p className="text-gray-600">
                Élaboré par un collectif d'experts : DINUM, ADEME, collectif GreenIT, professionnels du secteur
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 7 Families */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-layer-group mr-2"></i>
          Les 7 Familles de Bonnes Pratiques
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {families.map((family, index) => (
            <div key={index} className="card hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-3">
                <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center mr-3">
                  <i className={`fas ${family.icon} text-emerald-600 text-xl`}></i>
                </div>
                <h3 className="font-semibold text-lg">{family.name}</h3>
              </div>
              <p className="text-gray-600 text-sm">{family.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Criteria */}
      <div className="bg-emerald-50 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-check-square mr-2"></i>
            5 Critères Sélectionnés pour l'Audit
          </h2>
          <div className="card max-w-4xl mx-auto">
            <p className="text-gray-700 mb-6">
              Pour un service numérique grand public auquel nous n'avons accès qu'au front-end, 
              voici les 5 critères les plus pertinents :
            </p>
            <div className="space-y-4">
              {auditData.map((item, index) => (
                <div key={index} className="bg-white border-l-4 border-emerald-500 p-4 rounded-r-lg shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
                          {item.famille}
                        </span>
                      </div>
                      <h4 className="font-semibold text-lg mb-2">{item.critere}</h4>
                    </div>
                    <div className={`ml-4 px-4 py-2 rounded-full text-sm font-semibold ${
                      item.color === 'green' ? 'bg-green-100 text-green-800' :
                      item.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {item.respecte}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">
                    <strong>Observations :</strong> {item.observations}
                  </p>
                  <p className="text-gray-500 text-xs">
                    <i className="fas fa-tools mr-1"></i>
                    <strong>Outils utilisés :</strong> {item.outils}
                  </p>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
              <p className="text-blue-800">
                <i className="fas fa-info-circle mr-2"></i>
                <strong>Justification :</strong> Ces critères sont directement observables et mesurables depuis le 
                front-end, sans nécessiter d'accès au code serveur ou aux bases de données. Ils couvrent les aspects 
                les plus impactants de l'écoconception web.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Results Table */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-table mr-2"></i>
          Tableau d'Audit Détaillé
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-emerald-600 text-white">
              <tr>
                <th className="px-6 py-4 text-left font-semibold">Famille RGESN</th>
                <th className="px-6 py-4 text-left font-semibold">Critère sélectionné</th>
                <th className="px-6 py-4 text-left font-semibold">Respecté ?</th>
                <th className="px-6 py-4 text-left font-semibold">Preuves/Observations</th>
                <th className="px-6 py-4 text-left font-semibold">Outils utilisés</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {auditData.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700">{item.famille}</td>
                  <td className="px-6 py-4 text-gray-700">{item.critere}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      item.color === 'green' ? 'bg-green-100 text-green-800' :
                      item.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {item.respecte}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.observations}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.outils}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Analysis and Recommendations */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-12">
        <div className="section-container">
          <h2 className="text-3xl font-bold mb-6 text-center">
            <i className="fas fa-lightbulb mr-3"></i>
            Analyse et Recommandations
          </h2>
          <div className="card bg-white/10 backdrop-blur-sm border-2 border-white/30">
            <h3 className="text-xl font-semibold mb-4">
              <i className="fas fa-exclamation-triangle mr-2"></i>
              Les 3 critères les moins respectés
            </h3>
            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <div key={index} className="bg-white text-gray-800 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                        rec.priorite === 1 ? 'bg-red-500' : 'bg-orange-500'
                      } text-white font-bold`}>
                        {rec.priorite}
                      </div>
                      <h4 className="font-bold text-lg">{rec.action}</h4>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      rec.priorite === 1 ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      Priorité {rec.priorite}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4 italic">{rec.details}</p>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">
                        <i className="fas fa-users mr-1"></i>
                        Acteurs concernés
                      </p>
                      <p className="font-semibold text-sm">{rec.acteurs}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">
                        <i className="fas fa-chart-line mr-1"></i>
                        Gains attendus
                      </p>
                      <p className="font-semibold text-sm text-green-600">{rec.gains}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">
                        <i className="fas fa-exclamation-circle mr-1"></i>
                        Freins possibles
                      </p>
                      <p className="font-semibold text-sm text-red-600">{rec.freins}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Plan */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-tasks mr-2"></i>
          Plan d'Action Priorisé
        </h2>
        <div className="card max-w-5xl mx-auto">
          <div className="mb-6">
            <h3 className="font-semibold text-lg mb-3">
              <i className="fas fa-sort-amount-down text-emerald-600 mr-2"></i>
              Classement par priorité
            </h3>
            <p className="text-gray-600 mb-4">
              Les recommandations sont classées selon trois critères : facilité de mise en œuvre, 
              impact environnemental et coût.
            </p>
          </div>

          {/* Timeline */}
          <div className="space-y-6">
            <div className="border-l-4 border-red-500 pl-6 relative">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                1
              </div>
              <h4 className="font-bold text-lg mb-2">Phase 1 : Actions immédiates (Semaine 1-2)</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mt-1 mr-2"></i>
                  <span><strong>Optimiser les images :</strong> Conversion WebP/AVIF, compression, lazy loading</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mt-1 mr-2"></i>
                  <span><strong>Minifier CSS/JS :</strong> Configuration des outils de build, activation compression serveur</span>
                </li>
              </ul>
              <div className="mt-3 text-sm text-gray-600">
                <strong>Responsables :</strong> Équipe développement • <strong>Budget :</strong> Faible • <strong>Impact :</strong> Élevé
              </div>
            </div>

            <div className="border-l-4 border-orange-500 pl-6 relative">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                2
              </div>
              <h4 className="font-bold text-lg mb-2">Phase 2 : Actions à moyen terme (Semaine 3-4)</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mt-1 mr-2"></i>
                  <span><strong>Migration hébergement vert :</strong> Sélection provider, planification migration, tests</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mt-1 mr-2"></i>
                  <span><strong>Audit complet :</strong> Vérification de toutes les pages, mesure des gains</span>
                </li>
              </ul>
              <div className="mt-3 text-sm text-gray-600">
                <strong>Responsables :</strong> Chef de projet, DevOps • <strong>Budget :</strong> Moyen • <strong>Impact :</strong> Très élevé
              </div>
            </div>

            <div className="border-l-4 border-blue-500 pl-6 relative">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                3
              </div>
              <h4 className="font-bold text-lg mb-2">Phase 3 : Suivi et amélioration continue (Mensuel)</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mt-1 mr-2"></i>
                  <span><strong>Monitoring :</strong> Mise en place d'indicateurs de suivi (poids pages, CO₂, performances)</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mt-1 mr-2"></i>
                  <span><strong>Documentation :</strong> Création d'un guide des bonnes pratiques pour l'équipe</span>
                </li>
              </ul>
              <div className="mt-3 text-sm text-gray-600">
                <strong>Responsables :</strong> Toute l'équipe • <strong>Budget :</strong> Faible • <strong>Impact :</strong> Durable
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Synthesis and Argumentation */}
      <div className="bg-gray-100 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-file-alt mr-2"></i>
            Synthèse et Argumentaire
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="font-semibold text-lg mb-4 text-emerald-600">
                <i className="fas fa-question-circle mr-2"></i>
                Pourquoi se conformer au RGESN ?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <i className="fas fa-balance-scale text-emerald-600 mt-1 mr-3"></i>
                  <div>
                    <strong>Obligation légale :</strong>
                    <p className="text-sm text-gray-600">La loi REEN impose aux services publics de réduire leur empreinte environnementale</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-leaf text-emerald-600 mt-1 mr-3"></i>
                  <div>
                    <strong>Responsabilité environnementale :</strong>
                    <p className="text-sm text-gray-600">Contribuer à la réduction de l'impact du numérique sur la planète</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-trophy text-emerald-600 mt-1 mr-3"></i>
                  <div>
                    <strong>Avantage concurrentiel :</strong>
                    <p className="text-sm text-gray-600">Se différencier par une démarche écoresponsable valorisée par les utilisateurs</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="card">
              <h3 className="font-semibold text-lg mb-4 text-blue-600">
                <i className="fas fa-gift mr-2"></i>
                Bénéfices attendus
              </h3>
              <div className="space-y-3">
                <div className="bg-green-50 border-l-4 border-green-500 p-3">
                  <strong className="text-green-700">Environnementaux</strong>
                  <p className="text-sm text-gray-600 mt-1">Réduction des émissions CO₂, économie d'énergie, sobriété numérique</p>
                </div>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-3">
                  <strong className="text-blue-700">Économiques</strong>
                  <p className="text-sm text-gray-600 mt-1">Réduction des coûts d'hébergement, optimisation des ressources, performances accrues</p>
                </div>
                <div className="bg-purple-50 border-l-4 border-purple-500 p-3">
                  <strong className="text-purple-700">Image de marque</strong>
                  <p className="text-sm text-gray-600 mt-1">Valorisation de l'engagement RSE, confiance des utilisateurs, différenciation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Memo Sheet */}
          <div className="card mt-6 max-w-4xl mx-auto border-l-4 border-emerald-500">
            <h3 className="font-semibold text-lg mb-4">
              <i className="fas fa-clipboard-list text-emerald-600 mr-2"></i>
              Fiche Mémo : Étapes clés d'un audit RGESN
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="bg-emerald-100 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-emerald-600">1</span>
                  </div>
                  <span className="text-gray-700">Découvrir le référentiel et ses 7 familles</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-emerald-100 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-emerald-600">2</span>
                  </div>
                  <span className="text-gray-700">Sélectionner les critères pertinents</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-emerald-100 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-emerald-600">3</span>
                  </div>
                  <span className="text-gray-700">Auditer avec des outils appropriés</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-emerald-100 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-emerald-600">4</span>
                  </div>
                  <span className="text-gray-700">Identifier les points d'amélioration</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="bg-emerald-100 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-emerald-600">5</span>
                  </div>
                  <span className="text-gray-700">Proposer des solutions concrètes</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-emerald-100 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-emerald-600">6</span>
                  </div>
                  <span className="text-gray-700">Prioriser les actions</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-emerald-100 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-emerald-600">7</span>
                  </div>
                  <span className="text-gray-700">Planifier la mise en œuvre</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-emerald-100 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-emerald-600">8</span>
                  </div>
                  <span className="text-gray-700">Documenter et communiquer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conclusion */}
      <div className="section-container">
        <div className="card max-w-4xl mx-auto border-l-4 border-emerald-500">
          <h2 className="subsection-title">
            <i className="fas fa-check-circle text-emerald-600 mr-2"></i>
            Conclusion
          </h2>
          <p className="text-gray-700 text-lg mb-4">
            Le RGESN est un outil précieux pour structurer une démarche d'écoconception. En appliquant 
            méthodiquement ses 79 bonnes pratiques, il est possible de réduire significativement l'impact 
            environnemental d'un service numérique tout en améliorant ses performances et son accessibilité.
          </p>
          <p className="text-gray-700 text-lg">
            La clé du succès réside dans l'implication de toutes les parties prenantes, une priorisation 
            intelligente des actions et un suivi régulier des indicateurs. L'écoconception n'est pas une 
            contrainte mais une opportunité d'innovation et de différenciation.
          </p>
        </div>
      </div>
    </div>
  )
}

export default RGESN
