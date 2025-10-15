const Conclusion = () => {
  const tools = [
    { name: 'EcoIndex', usage: 'Audit écoconception', icon: 'fa-leaf' },
    { name: 'Website Carbon', usage: 'Audit écoconception', icon: 'fa-calculator' },
    { name: 'GreenIT Analysis', usage: 'Audit écoconception', icon: 'fa-chart-line' },
    { name: 'WAVE', usage: 'Audit accessibilité', icon: 'fa-universal-access' },
    { name: 'RGAA', usage: 'Audit accessibilité', icon: 'fa-check-circle' },
    { name: 'TinyPNG', usage: 'Optimisation images', icon: 'fa-compress' },
    { name: 'Squoosh', usage: 'Optimisation images', icon: 'fa-image' },
    { name: 'Lighthouse', usage: 'Test de performances', icon: 'fa-tachometer-alt' },
    { name: 'GreenWeb Foundation', usage: 'Hébergement vert', icon: 'fa-server' }
  ]

  const checklist = [
    {
      phase: 'Cadrage et gouvernance',
      icon: 'fa-chess',
      tasks: [
        'Définir des objectifs écoresponsables clairs',
        'Nommer un référent écoconception dans l\'équipe',
        'Intégrer l\'écoconception dans le cahier des charges',
        'Choisir un hébergeur vert',
        'Prévoir un budget temps pour les audits'
      ]
    },
    {
      phase: 'Design et expérience utilisateur',
      icon: 'fa-paint-brush',
      tasks: [
        'Limiter le nombre de polices (max 2 familles)',
        'Éviter les animations inutiles',
        'Utiliser des couleurs sobres et vérifier les contrastes',
        'Concevoir des maquettes légères',
        'Prévoir un mode sombre'
      ]
    },
    {
      phase: 'Développement front-end',
      icon: 'fa-code',
      tasks: [
        'Optimiser les images (WebP, AVIF, compression)',
        'Minifier et regrouper les fichiers CSS/JS',
        'Limiter l\'usage de librairies externes',
        'Implémenter le lazy loading',
        'Utiliser un système de cache efficace'
      ]
    },
    {
      phase: 'Développement back-end',
      icon: 'fa-server',
      tasks: [
        'Choisir un langage et framework sobre',
        'Optimiser les requêtes base de données',
        'Mettre en place une API légère',
        'Désactiver les logs inutiles en production',
        'Implémenter la compression Gzip/Brotli'
      ]
    },
    {
      phase: 'Hébergement et infrastructure',
      icon: 'fa-cloud',
      tasks: [
        'Vérifier que l\'hébergeur utilise des énergies renouvelables',
        'Configurer un CDN',
        'Activer la compression sur le serveur',
        'Planifier des sauvegardes optimisées',
        'Monitorer la consommation énergétique'
      ]
    },
    {
      phase: 'Tests et validation',
      icon: 'fa-check-square',
      tasks: [
        'Auditer avec EcoIndex / Website Carbon',
        'Tester avec Lighthouse',
        'Vérifier l\'accessibilité avec WAVE',
        'Corriger les erreurs bloquantes',
        'Documenter les choix d\'écoconception'
      ]
    },
    {
      phase: 'Livraison et communication',
      icon: 'fa-rocket',
      tasks: [
        'Rédiger une fiche d\'écoconception',
        'Communiquer sur les efforts (badge, mention)',
        'Prévoir un suivi post-livraison',
        'Former l\'équipe de maintenance',
        'Mettre en place des audits réguliers'
      ]
    }
  ]

  const weeklyTracking = [
    {
      week: 1,
      actions: 'Choix de l\'hébergeur vert, rédaction de la checklist',
      indicators: '—',
      next: 'Maquettes sobres'
    },
    {
      week: 2,
      actions: 'Optimisation des maquettes, test de contraste',
      indicators: '—',
      next: 'Développement'
    },
    {
      week: 3,
      actions: 'Minification CSS/JS, lazy loading images',
      indicators: 'Poids: -40%',
      next: 'Audit final'
    },
    {
      week: 4,
      actions: 'Correction des erreurs Lighthouse, documentation',
      indicators: 'CO₂: -50%',
      next: 'Livraison'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="section-container">
          <h1 className="text-4xl font-bold mb-4">
            <i className="fas fa-flag-checkered mr-3"></i>
            Conclusion
          </h1>
          <p className="text-xl">
            Synthèse et guide d'écoconception pour vos projets futurs
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="section-container">
        <div className="card">
          <h2 className="subsection-title">
            <i className="fas fa-book-open text-orange-600 mr-2"></i>
            Ce que nous avons appris
          </h2>
          <p className="text-gray-700 mb-6">
            Au cours de ce TP, vous avez exploré les enjeux majeurs d'un numérique responsable, à la fois sous 
            l'angle environnemental et social. Vous repartirez avec une boîte à outils concrète pour évaluer, 
            analyser et améliorer les services numériques.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
              <h3 className="font-semibold text-lg mb-3 text-green-700">
                <i className="fas fa-leaf mr-2"></i>
                Volet Écoconception
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mr-2 mt-1"></i>
                  <span>Manipulation d'outils d'audit (Website Carbon Calculator, EcoIndex, Scaphandre, Lighthouse)</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mr-2 mt-1"></i>
                  <span>Interprétation des indicateurs environnementaux (CO₂, poids, requêtes)</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mr-2 mt-1"></i>
                  <span>Application du RGESN et de ses 79 bonnes pratiques</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mr-2 mt-1"></i>
                  <span>Rédaction de rapports d'audit et plans d'action</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mr-2 mt-1"></i>
                  <span>Optimisation technique (images, hébergement, code)</span>
                </li>
              </ul>
            </div>

            <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
              <h3 className="font-semibold text-lg mb-3 text-purple-700">
                <i className="fas fa-universal-access mr-2"></i>
                Volet Accessibilité
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <i className="fas fa-check text-purple-600 mr-2 mt-1"></i>
                  <span>Identification des erreurs d'accessibilité avec WAVE</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-purple-600 mr-2 mt-1"></i>
                  <span>Maîtrise des 4 principes (perceptible, utilisable, compréhensible, robuste)</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-purple-600 mr-2 mt-1"></i>
                  <span>Application du RGAA et de ses 13 thèmes</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-purple-600 mr-2 mt-1"></i>
                  <span>Corrections concrètes (alt, contrastes, labels, structure)</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-purple-600 mr-2 mt-1"></i>
                  <span>Priorisation des actions selon impact et faisabilité</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mt-6 rounded-r-lg">
            <p className="text-blue-800 font-semibold">
              <i className="fas fa-lightbulb mr-2"></i>
              En combinant ces deux approches, vous disposez d'une vision globale du numérique responsable : 
              un service numérique idéal est à la fois <strong>sobre, performant et accessible</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Key Competencies */}
      <div className="bg-gray-100 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-graduation-cap mr-2"></i>
            Compétences Acquises
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: 'fa-search',
                title: 'Audit et Analyse',
                description: 'Capacité à évaluer l\'impact environnemental et l\'accessibilité d\'un service numérique avec des outils professionnels'
              },
              {
                icon: 'fa-wrench',
                title: 'Solutions Techniques',
                description: 'Proposer des corrections concrètes et priorisées pour améliorer la sobriété et l\'accessibilité'
              },
              {
                icon: 'fa-file-alt',
                title: 'Documentation',
                description: 'Rédiger des rapports d\'audit, plans d\'action et argumentaires pour décideurs'
              },
              {
                icon: 'fa-users',
                title: 'Mobilisation',
                description: 'Convaincre et mobiliser les parties prenantes autour des enjeux du numérique responsable'
              },
              {
                icon: 'fa-balance-scale',
                title: 'Conformité',
                description: 'Comprendre et appliquer les référentiels officiels (RGESN, RGAA, WCAG)'
              },
              {
                icon: 'fa-chart-line',
                title: 'Amélioration Continue',
                description: 'Mettre en place des processus de suivi et d\'optimisation durables'
              }
            ].map((competency, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-shadow">
                <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`fas ${competency.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="font-semibold text-lg mb-2">{competency.title}</h3>
                <p className="text-gray-600 text-sm">{competency.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Guide for SAE */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-map mr-2"></i>
          Guide d'Écoconception pour un Projet de Développement (SAE)
        </h2>
        <div className="card max-w-6xl mx-auto mb-6">
          <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mb-6">
            <p className="text-orange-800">
              <i className="fas fa-info-circle mr-2"></i>
              <strong>Objectif :</strong> Intégrer l'écoconception à chaque étape du projet, de la conception 
              à la livraison, en utilisant les outils et référentiels vus en TP.
            </p>
          </div>

          <h3 className="font-semibold text-xl mb-4 text-orange-600">
            <i className="fas fa-calendar-alt mr-2"></i>
            Organisation et Planning Type (4 semaines)
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border rounded-lg">
              <thead className="bg-orange-500 text-white">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold">Semaine</th>
                  <th className="px-6 py-3 text-left font-semibold">Étape du projet</th>
                  <th className="px-6 py-3 text-left font-semibold">Tâches écoconception</th>
                  <th className="px-6 py-3 text-left font-semibold">Livrables/Outils</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-orange-600">1</td>
                  <td className="px-6 py-4 font-semibold">Cadre et conception</td>
                  <td className="px-6 py-4 text-sm">
                    • Définir objectifs écoresponsables<br/>
                    • Choisir hébergement vert<br/>
                    • Rédiger checklist bonnes pratiques
                  </td>
                  <td className="px-6 py-4 text-sm">
                    Charte d'écoconception, RGESN, Comparatif hébergeurs, Checklist
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-orange-600">2</td>
                  <td className="px-6 py-4 font-semibold">Design et maquettes</td>
                  <td className="px-6 py-4 text-sm">
                    • Concevoir maquettes sobres<br/>
                    • Limiter animations, couleurs, polices<br/>
                    • Valider accessibilité dès les maquettes
                  </td>
                  <td className="px-6 py-4 text-sm">
                    Figma/Adobe XD, Contrast Checker, Rapport accessibilité
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-orange-600">3</td>
                  <td className="px-6 py-4 font-semibold">Développement</td>
                  <td className="px-6 py-4 text-sm">
                    • Développer selon checklist<br/>
                    • Optimiser code, images, requêtes<br/>
                    • Tester régulièrement l'empreinte
                  </td>
                  <td className="px-6 py-4 text-sm">
                    Code commenté, Lighthouse, EcoIndex, Tableau de suivi
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-orange-600">4</td>
                  <td className="px-6 py-4 font-semibold">Tests, optimisation, livraison</td>
                  <td className="px-6 py-4 text-sm">
                    • Auditer le projet final<br/>
                    • Optimiser points bloquants<br/>
                    • Rédiger documentation
                  </td>
                  <td className="px-6 py-4 text-sm">
                    Rapport d'audit (RGESN, RGAA, WAVE), Liste optimisations, Guide
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white py-12">
        <div className="section-container">
          <h2 className="text-3xl font-bold mb-6 text-center">
            <i className="fas fa-clipboard-list mr-3"></i>
            Checklist d'Écoconception Complète
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {checklist.map((section, index) => (
              <div key={index} className="card bg-white/10 backdrop-blur-sm border-2 border-white/30">
                <div className="flex items-center mb-4">
                  <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mr-3">
                    <i className={`fas ${section.icon} text-white text-xl`}></i>
                  </div>
                  <h3 className="font-bold text-lg">{section.phase}</h3>
                </div>
                <ul className="space-y-2 text-sm">
                  {section.tasks.map((task, taskIndex) => (
                    <li key={taskIndex} className="flex items-start">
                      <i className="fas fa-check-circle mr-2 mt-1 text-xs"></i>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tools Recap */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-toolbox mr-2"></i>
          Outils Recommandés pour Chaque Étape
        </h2>
        <div className="card max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-4">
            {tools.map((tool, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 flex items-center hover:shadow-md transition-shadow">
                <div className="bg-orange-100 w-10 h-10 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <i className={`fas ${tool.icon} text-orange-600`}></i>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{tool.name}</h4>
                  <p className="text-xs text-gray-600">{tool.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Best Practices */}
      <div className="bg-blue-50 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-star mr-2"></i>
            Conseils pour Réussir l'Intégration de l'Écoconception
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: 'fa-users',
                title: 'Impliquez toute l\'équipe',
                description: 'L\'écoconception n\'est pas seulement l\'affaire des développeurs. Designers, chefs de projet et rédacteurs doivent aussi adopter ces bonnes pratiques.'
              },
              {
                icon: 'fa-sort-amount-down',
                title: 'Priorisez',
                description: 'Concentrez-vous d\'abord sur les actions à fort impact et faciles à mettre en œuvre (optimisation images, choix hébergeur).'
              },
              {
                icon: 'fa-file-alt',
                title: 'Documentez',
                description: 'Notez chaque choix d\'écoconception et ses justifications pour faciliter la maintenance future.'
              },
              {
                icon: 'fa-vial',
                title: 'Testez tôt et souvent',
                description: 'Intégrez les audits dès les premières maquettes et à chaque sprint de développement.'
              },
              {
                icon: 'fa-bullhorn',
                title: 'Sensibilisez',
                description: 'Expliquez à vos utilisateurs ou clients pourquoi ces efforts sont importants (page "Notre engagement écoresponsable").'
              },
              {
                icon: 'fa-chart-line',
                title: 'Mesurez les progrès',
                description: 'Suivez les indicateurs (poids, CO₂, accessibilité) pour visualiser les améliorations et motiver l\'équipe.'
              }
            ].map((tip, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow">
                <div className="bg-blue-500 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <i className={`fas ${tip.icon} text-white text-xl`}></i>
                </div>
                <h3 className="font-semibold text-lg mb-2">{tip.title}</h3>
                <p className="text-gray-600 text-sm">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Tracking */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-calendar-check mr-2"></i>
          Exemple de Fiche de Suivi Hebdomadaire
        </h2>
        <div className="card max-w-5xl mx-auto">
          <p className="text-gray-700 mb-6">
            À remplir chaque semaine pour suivre l'avancement de votre projet :
          </p>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border rounded-lg">
              <thead className="bg-orange-500 text-white">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold">Semaine</th>
                  <th className="px-6 py-3 text-left font-semibold">Actions écoconception réalisées</th>
                  <th className="px-6 py-3 text-left font-semibold">Indicateurs (avant/après)</th>
                  <th className="px-6 py-3 text-left font-semibold">Prochaines étapes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {weeklyTracking.map((week, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-bold text-orange-600">{week.week}</td>
                    <td className="px-6 py-4 text-sm">{week.actions}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-green-600">{week.indicators}</td>
                    <td className="px-6 py-4 text-sm">{week.next}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Why This Guide */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white py-12">
        <div className="section-container">
          <h2 className="text-3xl font-bold mb-6 text-center">
            <i className="fas fa-question-circle mr-3"></i>
            Pourquoi ce guide est utile ?
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border-2 border-white/30">
              <i className="fas fa-check-circle text-4xl mb-4"></i>
              <p className="mb-2">
                <strong>Intégration progressive et réaliste</strong>
              </p>
              <p className="text-sm opacity-90">
                Permet d'intégrer l'écoconception de manière progressive sur un mois, sans bouleverser le workflow
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border-2 border-white/30">
              <i className="fas fa-tools text-4xl mb-4"></i>
              <p className="mb-2">
                <strong>Outils concrets et référentiels officiels</strong>
              </p>
              <p className="text-sm opacity-90">
                S'appuie sur des outils professionnels et des référentiels reconnus (RGESN, RGAA)
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border-2 border-white/30">
              <i className="fas fa-comments text-4xl mb-4"></i>
              <p className="mb-2">
                <strong>Justification et argumentation</strong>
              </p>
              <p className="text-sm opacity-90">
                Prépare à justifier les choix face à un client ou un jury, avec des arguments solides
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border-2 border-white/30">
              <i className="fas fa-book text-4xl mb-4"></i>
              <p className="mb-2">
                <strong>Documentation et communication</strong>
              </p>
              <p className="text-sm opacity-90">
                Habitue à documenter et communiquer sur les démarches écoresponsables
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final Conclusion */}
      <div className="section-container">
        <div className="card max-w-4xl mx-auto border-l-4 border-orange-500">
          <h2 className="subsection-title">
            <i className="fas fa-heart text-orange-600 mr-2"></i>
            Mot de la Fin
          </h2>
          <p className="text-gray-700 text-lg mb-4">
            Ce TP vous a fourni les fondamentaux du numérique responsable. Vous disposez maintenant d'une 
            méthodologie complète, d'outils professionnels et de référentiels reconnus pour concevoir des 
            services numériques sobres, performants et accessibles.
          </p>
          <p className="text-gray-700 text-lg mb-4">
            L'écoconception et l'accessibilité ne sont pas des contraintes mais des leviers d'innovation et 
            de qualité. En les intégrant dès la conception, vous créez des services qui :
          </p>
          <ul className="space-y-2 mb-6">
            <li className="flex items-start">
              <i className="fas fa-leaf text-green-600 text-xl mr-3 mt-1"></i>
              <span className="text-gray-700"><strong>Respectent la planète</strong> en réduisant leur empreinte environnementale</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-users text-blue-600 text-xl mr-3 mt-1"></i>
              <span className="text-gray-700"><strong>Incluent tous les utilisateurs</strong> en garantissant l'accessibilité</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-rocket text-purple-600 text-xl mr-3 mt-1"></i>
              <span className="text-gray-700"><strong>Performent mieux</strong> grâce à l'optimisation technique</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-euro-sign text-orange-600 text-xl mr-3 mt-1"></i>
              <span className="text-gray-700"><strong>Coûtent moins cher</strong> en ressources et en maintenance</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-trophy text-yellow-600 text-xl mr-3 mt-1"></i>
              <span className="text-gray-700"><strong>Se différencient</strong> par une démarche responsable valorisée</span>
            </li>
          </ul>
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-6 text-center">
            <p className="text-xl font-bold mb-2">
              <i className="fas fa-star mr-2"></i>
              Chaque ligne de code compte pour un numérique plus durable et inclusif !
            </p>
            <p className="text-sm opacity-90">
              Ces compétences sont de plus en plus recherchées dans le monde professionnel. 
              Vous êtes maintenant prêts à les appliquer dans vos projets et à faire la différence.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Conclusion
