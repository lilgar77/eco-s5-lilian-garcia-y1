const RGAAAudit = () => {
  const principles = [
    {
      name: 'Perceptible',
      icon: 'fa-eye',
      description: 'L\'information et les composants de l\'interface doivent être présentés de manière perceptible',
      examples: ['Alternatives textuelles', 'Sous-titres pour vidéos', 'Contrastes suffisants']
    },
    {
      name: 'Utilisable',
      icon: 'fa-hand-pointer',
      description: 'Les composants de l\'interface et la navigation doivent être utilisables',
      examples: ['Navigation au clavier', 'Temps suffisant', 'Pas de pièges au clavier']
    },
    {
      name: 'Compréhensible',
      icon: 'fa-brain',
      description: 'L\'information et l\'utilisation de l\'interface doivent être compréhensibles',
      examples: ['Texte lisible', 'Fonctionnement prévisible', 'Aide à la saisie']
    },
    {
      name: 'Robuste',
      icon: 'fa-shield-alt',
      description: 'Le contenu doit être suffisamment robuste pour être interprété par diverses technologies',
      examples: ['Code valide', 'Compatible assistive tech', 'Sémantique HTML']
    }
  ]

  const auditData = [
    {
      theme: 'Images',
      critere: '1.1 - Chaque image a-t-elle une alternative textuelle ?',
      conforme: 'Non conforme',
      observations: "Logo lié sans attribut alt; pictogrammes décoratifs non neutralisés (alt='') dans les sections Brèves/accès rapides",
      outils: 'WAVE, Inspection manuelle',
      color: 'red'
    },
    {
      theme: 'Couleurs',
      critere: '3.2 - Le contraste entre texte et arrière-plan est-il suffisant ?',
      conforme: 'Partiellement conforme',
      observations: '9 erreurs de contraste identifiées (badges/icônes/accès rapides). Objectif ≥ 4.5:1 pour texte normal',
      outils: 'WAVE, Contrast Checker',
      color: 'orange'
    },
    {
      theme: 'Structure',
      critere: "9.1 - L'information est-elle structurée par l'utilisation appropriée de titres ?",
      conforme: 'À vérifier',
      observations: 'Vérifier la continuité H2/H3 notamment sur la section « Brèves »; absence de saut de niveau sur l’ensemble de la page',
      outils: 'HeadingsMap, Inspection manuelle',
      color: 'orange'
    },
    {
      theme: 'Navigation et Liens',
      critere: '12.x - Les mécanismes de navigation et les liens sont-ils cohérents et compréhensibles ?',
      conforme: 'Partiellement conforme',
      observations: 'Risque de liens redondants (carte cliquable + « En savoir plus »). Lien d’évitement: aria-labelledby cassé',
      outils: 'WAVE, Inspection manuelle',
      color: 'orange'
    },
    {
      theme: 'Formulaires',
      critere: '11.1 - Chaque champ de formulaire a-t-il une étiquette ?',
      conforme: 'Non applicable',
      observations: 'Aucun formulaire audité sur la page analysée',
      outils: 'N/A',
      color: 'green'
    }
  ]

  const recommendations = [
    {
      theme: 'Images',
      solution: 'Ajouter un alt pertinent sur le logo lié; neutraliser les pictogrammes décoratifs avec alt=""',
      acteurs: 'Développeurs, Rédacteurs de contenu',
      example: '<a href="/"><img src="logo.png" alt="Ville de Savigny-le-Temple"></a>\n<img src="pictogramme.svg" alt="">',
      priority: 1
    },
    {
      theme: 'Couleurs',
      solution: 'Corriger les 9 contrastes faibles pour atteindre ≥ 4.5:1 (texte normal) et ≥ 3:1 (gros texte)',
      acteurs: 'Designers, Développeurs',
      example: 'Ex: color: #595959 sur fond #FFFFFF (≈4.6:1) à la place de #999999',
      priority: 1
    },
    {
      theme: 'Navigation/ARIA',
      solution: 'Remplacer aria-labelledby cassé par aria-label ou créer l’élément référencé',
      acteurs: 'Développeurs',
      example: '<nav aria-label="Liens d\'évitement">...<\/nav>\n<!-- ou -->\n<span id="skip-links-label">Liens d\'évitement</span>',
      priority: 1
    }
  ]

  const themes = [
    'Images', 'Cadres', 'Couleurs', 'Multimédia', 'Tableaux', 'Liens', 
    'Scripts', 'Éléments obligatoires', 'Structuration', 'Présentation', 
    'Formulaires', 'Navigation', 'Consultation'
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white py-16">
        <div className="section-container">
          <h1 className="text-4xl font-bold mb-4">
            <i className="fas fa-check-circle mr-3"></i>
            Audit RGAA
          </h1>
          <p className="text-xl">
            Référentiel Général d'Amélioration de l'Accessibilité
          </p>
          <div className="mt-4">
            <a
              href="https://www.savigny-le-temple.fr/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-white/20 px-3 py-1 rounded-full text-sm hover:bg-white/30 transition"
            >
              <i className="fas fa-link mr-2" aria-hidden="true"></i>
              Site audité: savigny-le-temple.fr
              <i className="fas fa-external-link-alt ml-2 text-xs" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <div className="section-container">
        <div className="card">
          <h2 className="subsection-title">
            <i className="fas fa-info-circle text-indigo-600 mr-2"></i>
            Qu'est-ce que le RGAA ?
          </h2>
          <p className="text-gray-700 mb-4">
            Le <strong>Référentiel Général d'Amélioration de l'Accessibilité (RGAA)</strong> est un cadre 
            réglementaire en France qui vise à standardiser et à améliorer l'accessibilité des services web 
            publics et privés. Il est basé sur les <strong>WCAG (Web Content Accessibility Guidelines)</strong> 
            du W3C.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4">
              <h3 className="font-semibold mb-2 text-indigo-700">
                <i className="fas fa-balance-scale mr-2"></i>
                Cadre légal
              </h3>
              <p className="text-sm text-gray-700">
                Obligation pour les services publics et entreprises de plus de 250M€ de CA depuis 2019
              </p>
            </div>
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4">
              <h3 className="font-semibold mb-2 text-indigo-700">
                <i className="fas fa-globe mr-2"></i>
                Standards internationaux
              </h3>
              <p className="text-sm text-gray-700">
                Aligné sur les WCAG 2.1 niveau AA, reconnu internationalement
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Principles */}
      <div className="bg-gray-100 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-compass mr-2"></i>
            Les 4 Grands Principes
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((principle, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-shadow">
                <div className="bg-indigo-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`fas ${principle.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="font-bold text-lg mb-2">{principle.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{principle.description}</p>
                <div className="text-left">
                  <p className="text-xs font-semibold text-gray-500 mb-2">Exemples :</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {principle.examples.map((example, idx) => (
                      <li key={idx} className="flex items-start">
                        <i className="fas fa-check text-indigo-500 mr-2 mt-1 text-xs"></i>
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 13 Themes */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-th mr-2"></i>
          Les 13 Thèmes du RGAA
        </h2>
        <div className="card max-w-5xl mx-auto">
          <p className="text-gray-700 mb-6">
            Le RGAA organise ses critères en 13 thématiques couvrant tous les aspects de l'accessibilité web :
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {themes.map((theme, index) => (
              <div key={index} className="bg-indigo-50 rounded-lg p-3 flex items-center">
                <div className="bg-indigo-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0 font-bold text-sm">
                  {index + 1}
                </div>
                <span className="font-semibold text-gray-700">{theme}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Criteria */}
      <div className="bg-indigo-50 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-list-check mr-2"></i>
            5 Critères Sélectionnés (Niveau A/AA)
          </h2>
          <div className="card max-w-4xl mx-auto">
            <p className="text-gray-700 mb-6">
              Pour un site grand public, voici 5 critères essentiels du RGAA qui garantissent 
              une accessibilité de base :
            </p>
            <div className="space-y-4">
              {auditData.map((item, index) => (
                <div key={index} className="bg-white border-l-4 border-indigo-500 rounded-r-lg shadow p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">
                        {item.theme}
                      </span>
                      <h4 className="font-semibold text-lg mt-2">{item.critere}</h4>
                    </div>
                    <span className={`ml-4 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${
                      item.color === 'green' ? 'bg-green-100 text-green-800' :
                      item.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {item.conforme}
                    </span>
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
          </div>
        </div>
      </div>

      {/* Audit Table */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-table mr-2"></i>
          Tableau d'Audit Détaillé
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <caption className="sr-only">Tableau détaillé des critères RGAA évalués avec thème, critère, conformité, observations et outils utilisés.</caption>
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th scope="col" className="px-6 py-4 text-left font-semibold">Thème RGAA</th>
                <th scope="col" className="px-6 py-4 text-left font-semibold">Critère</th>
                <th scope="col" className="px-6 py-4 text-left font-semibold">Conforme ?</th>
                <th scope="col" className="px-6 py-4 text-left font-semibold">Preuves/Observations</th>
                <th scope="col" className="px-6 py-4 text-left font-semibold">Outils utilisés</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {auditData.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700">{item.theme}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{item.critere}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      item.color === 'green' ? 'bg-green-100 text-green-800' :
                      item.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {item.conforme}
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

      {/* Correspondance WAVE → RGAA */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-link mr-2"></i>
          Correspondance WAVE → RGAA
        </h2>
        <div className="card max-w-5xl mx-auto">
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• <strong>Images (RGAA 1.1)</strong> ↔ WAVE « Image liée sans alt (logo) » et pictogrammes: ajouter alt pertinent ou alt="" si décoratifs.</li>
            <li>• <strong>Couleurs (RGAA 3.2)</strong> ↔ WAVE « 9 contrastes »: viser ≥ 4.5:1 (texte normal), ≥ 3:1 (gros texte).</li>
            <li>• <strong>Structuration (RGAA 9.x)</strong> ↔ WAVE « Niveaux de titres à vérifier »: continuité H1 → H2 → H3 sans saut.</li>
            <li>• <strong>Navigation/Liens (RGAA 12.x)</strong> ↔ WAVE « Liens redondants »: éviter carte cliquable + lien identique; libellés descriptifs.</li>
            <li>• <strong>Comportements/ARIA (RGAA 7.x/8.x)</strong> ↔ WAVE « Référence ARIA cassée »: remplacer aria-labelledby cassé par aria-label ou créer l’ID manquant.</li>
          </ul>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-12">
        <div className="section-container">
          <h2 className="text-3xl font-bold mb-6 text-center">
            <i className="fas fa-wrench mr-3"></i>
            Analyse et Recommandations
          </h2>
          <div className="card bg-white/10 backdrop-blur-sm border-2 border-white/30">
            <h3 className="text-xl font-semibold mb-4 text-white">
              <i className="fas fa-exclamation-triangle mr-2"></i>
              Les 3 critères les moins respectés
            </h3>
            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <div key={index} className="bg-white text-gray-800 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center mr-3 bg-red-500 text-white font-bold">
                        {rec.priority}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{rec.theme}</h4>
                        <p className="text-sm text-gray-600">{rec.solution}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 whitespace-nowrap">
                      Priorité {rec.priority}
                    </span>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 mb-3">
                    <p className="text-xs text-gray-500 mb-2">
                      <i className="fas fa-code mr-1"></i>
                      Exemple de code corrigé :
                    </p>
                    <code className="text-sm text-gray-800 block bg-white p-3 rounded border border-gray-300 whitespace-pre-wrap">
                      {rec.example}
                    </code>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="fas fa-users mr-2"></i>
                    <strong className="mr-2">Acteurs concernés :</strong>
                    <span>{rec.acteurs}</span>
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
          Plan d'Action et Argumentaire
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-semibold text-lg mb-4 text-indigo-600">
              <i className="fas fa-sort-amount-down mr-2"></i>
              Priorisation des actions
            </h3>
            <div className="space-y-4">
              <div className="border-l-4 border-red-500 pl-4">
                <h4 className="font-semibold mb-1">Priorité 1 - Immédiate</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Ajouter attributs alt aux images</li>
                  <li>• Corriger contrastes insuffisants</li>
                  <li>• Associer labels aux formulaires</li>
                </ul>
                <p className="text-xs text-gray-500 mt-2">
                  <strong>Impact :</strong> Élevé • <strong>Facilité :</strong> Moyenne • <strong>Délai :</strong> 1-2 semaines
                </p>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <h4 className="font-semibold mb-1">Priorité 2 - Court terme</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Améliorer navigation clavier</li>
                  <li>• Ajouter landmarks ARIA</li>
                  <li>• Optimiser ordre de tabulation</li>
                </ul>
                <p className="text-xs text-gray-500 mt-2">
                  <strong>Impact :</strong> Moyen • <strong>Facilité :</strong> Moyenne • <strong>Délai :</strong> 2-3 semaines
                </p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold mb-1">Priorité 3 - Moyen terme</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Audit complet de toutes les pages</li>
                  <li>• Formation de l'équipe</li>
                  <li>• Mise en place de tests automatisés</li>
                </ul>
                <p className="text-xs text-gray-500 mt-2">
                  <strong>Impact :</strong> Durable • <strong>Facilité :</strong> Complexe • <strong>Délai :</strong> 1-2 mois
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold text-lg mb-4 text-indigo-600">
              <i className="fas fa-bullhorn mr-2"></i>
              Argumentaire pour la direction
            </h3>
            <div className="space-y-4">
              <div className="bg-red-50 border-l-4 border-red-500 p-4">
                <h4 className="font-semibold text-red-700 mb-2">
                  <i className="fas fa-balance-scale mr-2"></i>
                  Obligation légale
                </h4>
                <p className="text-sm text-gray-700">
                  Non-conformité = risque de sanctions (jusqu'à 25 000€ par an) et d'actions en justice
                </p>
              </div>
              <div className="bg-green-50 border-l-4 border-green-500 p-4">
                <h4 className="font-semibold text-green-700 mb-2">
                  <i className="fas fa-users mr-2"></i>
                  Inclusion sociale
                </h4>
                <p className="text-sm text-gray-700">
                  15% de la population en situation de handicap = marché potentiel significatif
                </p>
              </div>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
                <h4 className="font-semibold text-blue-700 mb-2">
                  <i className="fas fa-chart-line mr-2"></i>
                  Bénéfices business
                </h4>
                <p className="text-sm text-gray-700">
                  Meilleur SEO, image de marque responsable, expérience utilisateur améliorée pour tous
                </p>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
                <h4 className="font-semibold text-purple-700 mb-2">
                  <i className="fas fa-rocket mr-2"></i>
                  Performance technique
                </h4>
                <p className="text-sm text-gray-700">
                  Code plus propre, maintenance facilitée, compatibilité accrue avec tous les appareils
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="card mt-6 max-w-4xl mx-auto">
          <h3 className="font-semibold text-lg mb-4 text-indigo-600">
            <i className="fas fa-calendar-alt mr-2"></i>
            Échéancier réaliste
          </h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="bg-indigo-500 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0 font-bold">
                S1-2
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Semaines 1-2 : Corrections critiques</h4>
                <p className="text-sm text-gray-600">
                  Développeurs corrigent les erreurs prioritaires (images, contrastes, formulaires)
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-indigo-500 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0 font-bold">
                S3-4
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Semaines 3-4 : Améliorations structurelles</h4>
                <p className="text-sm text-gray-600">
                  Équipe technique améliore navigation, landmarks, et structure sémantique
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-indigo-500 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0 font-bold">
                M2
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Mois 2 : Audit complet et formation</h4>
                <p className="text-sm text-gray-600">
                  Audit de toutes les pages, formation de l'équipe, mise en place de processus
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-indigo-500 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0 font-bold">
                M3+
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Mois 3+ : Suivi et amélioration continue</h4>
                <p className="text-sm text-gray-600">
                  Tests réguliers, intégration dans le workflow, veille sur les évolutions du RGAA
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RGAA vs WCAG */}
      <div className="bg-gray-100 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-balance-scale-right mr-2"></i>
            RGAA vs WCAG
          </h2>
          <div className="card max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-2 border-indigo-500 rounded-lg p-6">
                <h3 className="font-bold text-xl mb-4 text-indigo-600">
                  <i className="fas fa-flag mr-2"></i>
                  RGAA (France)
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start">
                    <i className="fas fa-check text-indigo-600 mr-2 mt-1"></i>
                    <span>Référentiel français officiel</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-indigo-600 mr-2 mt-1"></i>
                    <span>Basé sur WCAG 2.1 niveau AA</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-indigo-600 mr-2 mt-1"></i>
                    <span>106 critères organisés en 13 thèmes</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-indigo-600 mr-2 mt-1"></i>
                    <span>Méthodologie de test détaillée</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-indigo-600 mr-2 mt-1"></i>
                    <span>Obligation légale en France</span>
                  </li>
                </ul>
              </div>
              <div className="border-2 border-blue-500 rounded-lg p-6">
                <h3 className="font-bold text-xl mb-4 text-blue-600">
                  <i className="fas fa-globe mr-2"></i>
                  WCAG (International)
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start">
                    <i className="fas fa-check text-blue-600 mr-2 mt-1"></i>
                    <span>Standard international du W3C</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-blue-600 mr-2 mt-1"></i>
                    <span>3 niveaux : A, AA, AAA</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-blue-600 mr-2 mt-1"></i>
                    <span>78 critères de succès</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-blue-600 mr-2 mt-1"></i>
                    <span>Principes généraux et flexibles</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-blue-600 mr-2 mt-1"></i>
                    <span>Reconnu mondialement</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mt-6">
              <p className="text-indigo-800">
                <i className="fas fa-info-circle mr-2"></i>
                <strong>En résumé :</strong> Le RGAA est une transposition française des WCAG avec une 
                méthodologie de test plus détaillée. Être conforme au RGAA garantit la conformité aux WCAG 2.1 niveau AA.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-clipboard-check mr-2"></i>
          Checklist Simplifiée pour Développeurs
        </h2>
        <div className="card max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3 text-indigo-600">
                <i className="fas fa-code mr-2"></i>
                Code et Structure
              </h3>
              <ul className="space-y-2 text-sm">
                {[
                  'HTML valide et sémantique',
                  'Un seul h1 par page',
                  'Hiérarchie de titres logique',
                  'Landmarks ARIA (header, nav, main, footer)',
                  'Lang défini sur html',
                  'Titre de page descriptif'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <input type="checkbox" className="mt-1 mr-2" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-indigo-600">
                <i className="fas fa-image mr-2"></i>
                Images et Médias
              </h3>
              <ul className="space-y-2 text-sm">
                {[
                  'Alt sur toutes les images',
                  'Alt="" pour images décoratives',
                  'Sous-titres pour vidéos',
                  'Transcription pour audio',
                  'Pas d\'autoplay',
                  'Contrôles accessibles'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <input type="checkbox" className="mt-1 mr-2" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-indigo-600">
                <i className="fas fa-keyboard mr-2"></i>
                Navigation et Interaction
              </h3>
              <ul className="space-y-2 text-sm">
                {[
                  'Navigation au clavier complète',
                  'Focus visible',
                  'Ordre de tabulation logique',
                  'Pas de piège au clavier',
                  'Skip links présents',
                  'Liens descriptifs'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <input type="checkbox" className="mt-1 mr-2" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-indigo-600">
                <i className="fas fa-wpforms mr-2"></i>
                Formulaires et Couleurs
              </h3>
              <ul className="space-y-2 text-sm">
                {[
                  'Labels associés aux inputs',
                  'Messages d\'erreur clairs',
                  'Instructions explicites',
                  'Contraste minimum 4.5:1',
                  'Info non basée que sur couleur',
                  'Texte redimensionnable'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <input type="checkbox" className="mt-1 mr-2" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Conclusion */}
      <div className="section-container">
        <div className="card max-w-4xl mx-auto border-l-4 border-indigo-500">
          <h2 className="subsection-title">
            <i className="fas fa-flag-checkered text-indigo-600 mr-2"></i>
            Conclusion
          </h2>
          <p className="text-gray-700 text-lg mb-4">
            Le RGAA est un cadre rigoureux et complet pour garantir l'accessibilité des services numériques. 
            Sa conformité n'est pas seulement une obligation légale, mais une démarche éthique qui améliore 
            l'expérience de tous les utilisateurs.
          </p>
          <p className="text-gray-700 text-lg mb-4">
            En appliquant méthodiquement ses critères et en priorisant les actions selon leur impact, 
            il est possible d'atteindre progressivement la conformité tout en améliorant la qualité 
            technique du service.
          </p>
          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4">
            <p className="text-indigo-800 font-semibold">
              <i className="fas fa-heart mr-2"></i>
              L'accessibilité n'est pas une contrainte mais une opportunité de créer des services 
              numériques inclusifs, performants et de qualité pour tous.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RGAAAudit
