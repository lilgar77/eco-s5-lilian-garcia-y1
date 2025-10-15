const WaveAudit = () => {
  const auditData = [
    {
      type: 'Erreur',
      element: 'Image liée sans texte alternatif (logo)',
      localisation: 'En-tête - Logo "Ville de Savigny-le-Temple"',
      impact: 'Impossible d’identifier le lien/brand au lecteur d’écran',
      solution: 'Ajouter alt="Ville de Savigny-le-Temple" sur l\'image liée',
      color: 'red'
    },
    {
      type: 'Erreur',
      element: 'Référence ARIA cassée',
      localisation: 'En-tête - aria-labelledby="skip-links-label"',
      impact: 'Annonce incomplète/incohérente des liens d\'évitement',
      solution: 'Créer un élément avec id="skip-links-label" ou remplacer par un libellé visible',
      color: 'red'
    },
    {
      type: 'Alerte',
      element: 'Contrastes très faibles (x9)',
      localisation: 'Badges/icônes et éléments colorés (accès rapides, pictos, boutons)',
      impact: 'Lisibilité réduite, difficulté pour malvoyants',
      solution: 'Augmenter le contraste (≥4.5:1) ou ajouter un texte contrasté suffisant',
      color: 'orange'
    },
    {
      type: 'Alerte',
      element: 'Liens redondants',
      localisation: 'Cartes d’actualité et potentiellement pied de page',
      impact: 'Répétition de liens vers la même destination, confusion à la lecture de la liste des liens',
      solution: 'Éviter carte cliquable + lien identique; garder un seul lien descriptif',
      color: 'orange'
    },
    {
      type: 'Alerte',
      element: 'Niveau de titre à vérifier',
      localisation: 'Section « Brèves » (H2/H3), autres sections',
      impact: 'Risque de saut de niveau, structure moins prévisible',
      solution: 'Garantir une hiérarchie continue (H1 > H2 > H3 …)',
      color: 'orange'
    },
    {
      type: 'Alerte',
      element: 'Accesskey présent',
      localisation: 'Global (1 occurrence)',
      impact: 'Conflits possibles avec raccourcis système/AT',
      solution: 'Supprimer les accesskeys ou documenter soigneusement',
      color: 'orange'
    },
    {
      type: 'À vérifier',
      element: 'Ordre de tabulation au clavier',
      localisation: 'Navigation principale et cartes cliquables',
      impact: 'Parcours non linéaire possible, gêne pour la navigation clavier',
      solution: 'Vérifier l’ordre naturel du DOM; éviter tabindex positif; s’assurer que les cartes ne piègent pas le focus',
      color: 'blue'
    }
  ]

  const criticalErrors = [
    {
      error: 'Image liée sans attribut alt (logo)',
      before: '<a href="/"><img src="logo.png"></a>',
      after: '<a href="/"><img src="logo.png" alt="Ville de Savigny-le-Temple"></a>',
      explanation: 'L\'alt sur le logo lié permet d\'annoncer correctement la marque et la destination du lien.',
      impact: 'Critique'
    },
    {
      error: 'Contrastes très faibles (exemple)',
      before: 'couleur texte/badge avec ratio < 3:1',
      after: 'couleur ajustée pour atteindre ≥ 4.5:1 (texte normal)',
      explanation: 'Améliore la lisibilité, en particulier pour les personnes malvoyantes, et respecte WCAG 2.1 AA.',
      impact: 'Critique'
    },
    {
      error: 'Référence ARIA cassée',
      before: '<nav aria-labelledby="skip-links-label"> … </nav>',
      after: '<nav aria-label="Liens d\'évitement"> … </nav>  // ou ajouter <span id="skip-links-label">Liens d\'évitement</span>',
      explanation: 'Une référence ARIA cassée empêche l\'AT d\'annoncer correctement le label.',
      impact: 'Élevé'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white py-16">
        <div className="section-container">
          <h1 className="text-4xl font-bold mb-4">
            <i className="fas fa-universal-access mr-3"></i>
            Audit WAVE
          </h1>
          <p className="text-xl">
            Découverte de l'accessibilité numérique avec l'outil WAVE
          </p>
          <div className="mt-4 flex flex-col md:flex-row md:items-center md:space-x-4 space-y-2 md:space-y-0">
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
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="bg-red-500/30 px-2 py-1 rounded">2 erreurs</span>
              <span className="bg-yellow-500/30 px-2 py-1 rounded">10 alertes</span>
              <span className="bg-pink-500/30 px-2 py-1 rounded">9 contrastes</span>
              <span className="bg-blue-500/30 px-2 py-1 rounded">50 ARIA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Context */}
      <div className="section-container">
        <div className="card">
          <h2 className="subsection-title">
            <i className="fas fa-info-circle text-purple-600 mr-2"></i>
            Contexte
          </h2>
          <p className="text-gray-700 mb-4">
            L'accessibilité numérique est un enjeu social majeur, permettant à tous les utilisateurs, y compris les 
            personnes en situation de handicap, d'accéder aux services en ligne. L'outil <strong>WAVE (Web Accessibility 
            Evaluation Tool)</strong> permet d'identifier rapidement les problèmes d'accessibilité sur une page web.
          </p>
          <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
            <p className="text-purple-800">
              <i className="fas fa-users mr-2"></i>
              <strong>Rappel :</strong> 15% de la population mondiale vit avec un handicap. L'accessibilité web 
              garantit l'égalité d'accès à l'information et aux services numériques pour tous.
            </p>
          </div>
        </div>
      </div>

      {/* Objectives */}
      <div className="bg-gray-100 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-bullseye mr-2"></i>
            Objectifs
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card text-center">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-book text-white text-2xl"></i>
              </div>
              <h3 className="font-semibold text-lg mb-2">Comprendre</h3>
              <p className="text-gray-600">Les bases de l'accessibilité numérique et son importance</p>
            </div>
            <div className="card text-center">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-tools text-white text-2xl"></i>
              </div>
              <h3 className="font-semibold text-lg mb-2">Utiliser WAVE</h3>
              <p className="text-gray-600">Pour auditer une page web et identifier les problèmes</p>
            </div>
            <div className="card text-center">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-wrench text-white text-2xl"></i>
              </div>
              <h3 className="font-semibold text-lg mb-2">Proposer des corrections</h3>
              <p className="text-gray-600">Simples pour améliorer l'accessibilité du site</p>
            </div>
          </div>
        </div>
      </div>

      {/* WAVE Discovery */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-wave-square mr-2"></i>
          Découverte de WAVE
        </h2>
        <div className="card max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-semibold text-lg mb-3 text-purple-600">
                <i className="fas fa-link mr-2"></i>
                Site officiel
              </h3>
              <a 
                href="https://wave.webaim.org/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-purple-600 hover:underline flex items-center"
              >
                https://wave.webaim.org/
                <i className="fas fa-external-link-alt ml-2 text-sm"></i>
              </a>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3 text-purple-600">
                <i className="fas fa-book-open mr-2"></i>
                Documentation
              </h3>
              <p className="text-gray-600 text-sm">
                Comprendre les icônes et les erreurs détectées par l'outil
              </p>
            </div>
          </div>

          <h3 className="font-semibold text-lg mb-4 text-purple-600">
            <i className="fas fa-icons mr-2"></i>
            Types d'indicateurs WAVE
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <i className="fas fa-times-circle text-red-600 text-2xl mr-2"></i>
                <strong className="text-red-700">Erreurs</strong>
              </div>
              <p className="text-sm text-gray-700">Problèmes d'accessibilité confirmés qui doivent être corrigés</p>
            </div>
            <div className="bg-orange-50 border-2 border-orange-500 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <i className="fas fa-exclamation-triangle text-orange-600 text-2xl mr-2"></i>
                <strong className="text-orange-700">Alertes</strong>
              </div>
              <p className="text-sm text-gray-700">Problèmes potentiels nécessitant une vérification manuelle</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-500 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <i className="fas fa-question-circle text-blue-600 text-2xl mr-2"></i>
                <strong className="text-blue-700">À vérifier</strong>
              </div>
              <p className="text-sm text-gray-700">Éléments à examiner pour confirmer leur accessibilité</p>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Results */}
      <div className="bg-purple-50 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-clipboard-check mr-2"></i>
            Résultats de l'Audit
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
              <caption className="sr-only">
                Résultats WAVE pour savigny-le-temple.fr : 2 erreurs (1 image sans texte alternatif, 1 référence ARIA cassée), 9 erreurs de contraste, 10 alertes, 50 éléments ARIA détectés.
              </caption>
              <thead className="bg-purple-600 text-white">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left font-semibold">Type</th>
                  <th scope="col" className="px-6 py-4 text-left font-semibold">Élément concerné</th>
                  <th scope="col" className="px-6 py-4 text-left font-semibold">Localisation</th>
                  <th scope="col" className="px-6 py-4 text-left font-semibold">Impact pour l'utilisateur</th>
                  <th scope="col" className="px-6 py-4 text-left font-semibold">Solution proposée</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {auditData.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        item.color === 'red' ? 'bg-red-100 text-red-800' :
                        item.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {item.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-700">{item.element}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.localisation}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.impact}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{item.solution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detailed breakdown by location */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-list-ul mr-2"></i>
          Résumé WAVE détaillé (localisation des problèmes)
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="card">
            <h3 className="font-semibold mb-3 text-purple-600">En-tête (header)</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Image liée: logo principal — <strong>alt manquant</strong> (ajouter alt="Ville de Savigny-le-Temple").</li>
              <li>• <code>aria-labelledby="skip-links-label"</code> — <strong>référence ARIA cassée</strong> (créer l’élément avec id="skip-links-label" ou remplacer par un libellé visible).</li>
            </ul>
          </div>
          <div className="card">
            <h3 className="font-semibold mb-3 text-purple-600">Section « Brèves »</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Pictogrammes début de paragraphe — <strong>alt manquant</strong> (mettre <code>alt=""</code> si décoratifs, sinon décrire la signification).</li>
              <li>• Hiérarchie titres: H2 « Brèves » puis H3 par carte — vérifier absence de <strong>saut de niveau</strong> sur l’ensemble de la page.</li>
            </ul>
          </div>
          <div className="card">
            <h3 className="font-semibold mb-3 text-purple-600">Carte d’actualité (ICPE)</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Pictogrammes près des titres/boutons — <strong>alt manquant</strong> (mettre <code>alt=""</code> si décoratifs).</li>
              <li>• Boutons/lien « En savoir plus » — risque de <strong>liens redondants</strong> si la carte entière est cliquable en plus du lien texte.</li>
            </ul>
          </div>
          <div className="card">
            <h3 className="font-semibold mb-3 text-purple-600">Accès rapides (grille d’icônes)</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Images liées d’illustration — <strong>alt non pertinent</strong> ou manquant (remplacer par un texte décrivant la destination du lien, ex. « Portail famille »).</li>
              <li>• Plusieurs éléments contribuent aux <strong>9 erreurs de contraste</strong> (icônes/badges colorés). Augmenter le contraste ou ajouter texte alternatif suffisant.</li>
            </ul>
          </div>
          <div className="card md:col-span-2">
            <h3 className="font-semibold mb-3 text-purple-600">Autres points globaux</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• <strong>10 alertes</strong> (vérifications manuelles: titres, liens, alternatives).</li>
              <li>• <strong>1 accesskey</strong> détecté — éviter pour ne pas entrer en conflit avec raccourcis système.</li>
              <li>• <strong>50 ARIA</strong> dont <code>aria-hidden</code>, <code>aria-expanded</code>, <code>aria-label</code> — vérifier cohérence et utilité de chaque attribut.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Critical Errors and Corrections */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-tools mr-2"></i>
          Analyse et Corrections des Erreurs Critiques
        </h2>
        <div className="space-y-6">
          {criticalErrors.map((error, index) => (
            <div key={index} className="card border-l-4 border-red-500">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-800">
                  <span className="bg-red-500 text-white rounded-full w-8 h-8 inline-flex items-center justify-center mr-2">
                    {index + 1}
                  </span>
                  {error.error}
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  error.impact === 'Critique' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                }`}>
                  Impact {error.impact}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="bg-red-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2 text-red-700 flex items-center">
                    <i className="fas fa-times mr-2"></i>
                    Avant (Incorrect)
                  </h4>
                  <code className="text-sm text-gray-800 block bg-white p-2 rounded border border-red-300">
                    {error.before}
                  </code>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2 text-green-700 flex items-center">
                    <i className="fas fa-check mr-2"></i>
                    Après (Correct)
                  </h4>
                  <code className="text-sm text-gray-800 block bg-white p-2 rounded border border-green-300">
                    {error.after}
                  </code>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
                <h4 className="font-semibold mb-2 text-blue-700">
                  <i className="fas fa-info-circle mr-2"></i>
                  Explication
                </h4>
                <p className="text-gray-700 text-sm">{error.explanation}</p>
              </div>

              <div className="mt-4 bg-purple-50 rounded-lg p-4">
                <h4 className="font-semibold mb-2 text-purple-700">
                  <i className="fas fa-user-friends mr-2"></i>
                  Amélioration pour l'utilisateur
                </h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  {index === 0 && (
                    <>
                      <li>• Les utilisateurs de lecteurs d'écran peuvent identifier et comprendre l'image</li>
                      <li>• Améliore le référencement SEO</li>
                      <li>• Fournit un contexte si l'image ne se charge pas</li>
                    </>
                  )}
                  {index === 1 && (
                    <>
                      <li>• Meilleure lisibilité pour les personnes malvoyantes</li>
                      <li>• Confort de lecture accru dans différentes conditions d'éclairage</li>
                      <li>• Conformité aux normes WCAG 2.1</li>
                    </>
                  )}
                  {index === 2 && (
                    <>
                      <li>• Navigation plus claire et intuitive</li>
                      <li>• Compréhension immédiate de la destination du lien</li>
                      <li>• Meilleure expérience pour tous les utilisateurs</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Synthesis Report */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white py-12">
        <div className="section-container">
          <h2 className="text-3xl font-bold mb-6 text-center">
            <i className="fas fa-file-alt mr-3"></i>
            Rapport de Synthèse
          </h2>
          <div className="card bg-white/10 backdrop-blur-sm border-2 border-white/30 max-w-4xl mx-auto">
            <div className="text-white">
              <h3 className="text-xl font-semibold mb-4">
                <i className="fas fa-exclamation-circle mr-2"></i>
                Problèmes majeurs identifiés (savigny-le-temple.fr)
              </h3>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <i className="fas fa-circle text-red-300 text-xs mt-2 mr-3"></i>
                  <span><strong>2 erreurs</strong> (logo sans alt; aria-labelledby cassé)</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-circle text-pink-300 text-xs mt-2 mr-3"></i>
                  <span><strong>9 erreurs de contraste</strong> (badges/icônes, accès rapides, éléments colorés)</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-circle text-orange-300 text-xs mt-2 mr-3"></i>
                  <span><strong>10 alertes</strong> (liens redondants, niveaux de titres, accesskey)</span>
                </li>
              </ul>

              <h3 className="text-xl font-semibold mb-4">
                <i className="fas fa-check-circle mr-2"></i>
                Corrections prioritaires
              </h3>
              <div className="space-y-3">
                <div className="bg-white/20 rounded-lg p-3">
                  <strong>1. Ajouter l'alt sur le logo lié</strong>
                  <p className="text-sm mt-1 opacity-90">Annonce correcte de la marque et de la destination</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <strong>2. Corriger les contrastes (9 occurrences)</strong>
                  <p className="text-sm mt-1 opacity-90">Ajuster couleurs ou ajouter texte contrasté</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <strong>3. Corriger la référence ARIA cassée</strong>
                  <p className="text-sm mt-1 opacity-90">Utiliser aria-label ou créer l’élément manquant</p>
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-4 mt-6">
                <i className="fas fa-exclamation-triangle mr-2"></i>
                Limites de l'outil WAVE
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <i className="fas fa-minus text-white mr-2 mt-1"></i>
                  <span>Ne détecte pas tous les problèmes d'accessibilité (tests manuels nécessaires)</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-minus text-white mr-2 mt-1"></i>
                  <span>Ne teste pas la navigation au clavier de manière exhaustive</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-minus text-white mr-2 mt-1"></i>
                  <span>N'évalue pas la qualité du contenu alternatif (seulement sa présence)</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-minus text-white mr-2 mt-1"></i>
                  <span>Limité aux pages statiques (difficultés avec le contenu dynamique)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Best Practices */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-star mr-2"></i>
          Bonnes Pratiques d'Accessibilité
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: 'fa-images',
              title: 'Images',
              tips: ['Toujours ajouter un attribut alt', 'Décrire le contenu, pas l\'apparence', 'alt="" pour images décoratives']
            },
            {
              icon: 'fa-palette',
              title: 'Couleurs',
              tips: ['Contraste minimum 4.5:1', 'Ne pas utiliser uniquement la couleur', 'Tester avec des simulateurs']
            },
            {
              icon: 'fa-heading',
              title: 'Structure',
              tips: ['Hiérarchie de titres logique', 'Un seul h1 par page', 'Pas de saut de niveau']
            },
            {
              icon: 'fa-keyboard',
              title: 'Navigation',
              tips: ['Accessible au clavier', 'Ordre de tabulation logique', 'Focus visible']
            },
            {
              icon: 'fa-wpforms',
              title: 'Formulaires',
              tips: ['Labels associés aux champs', 'Messages d\'erreur clairs', 'Instructions explicites']
            },
            {
              icon: 'fa-link',
              title: 'Liens',
              tips: ['Textes descriptifs', 'Éviter "cliquez ici"', 'Indiquer les ouvertures externes']
            }
          ].map((practice, index) => (
            <div key={index} className="card hover:shadow-xl transition-shadow">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <i className={`fas ${practice.icon} text-purple-600 text-xl`}></i>
              </div>
              <h3 className="font-semibold text-lg mb-3">{practice.title}</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                {practice.tips.map((tip, tipIndex) => (
                  <li key={tipIndex} className="flex items-start">
                    <i className="fas fa-check text-purple-600 mr-2 mt-1 text-xs"></i>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Conclusion */}
      <div className="section-container">
        <div className="card max-w-4xl mx-auto border-l-4 border-purple-500">
          <h2 className="subsection-title">
            <i className="fas fa-flag-checkered text-purple-600 mr-2"></i>
            Conclusion
          </h2>
          <p className="text-gray-700 text-lg mb-4">
            WAVE est un outil précieux pour identifier rapidement les problèmes d'accessibilité d'une page web. 
            Bien qu'il ne remplace pas un audit manuel complet, il permet de détecter la majorité des erreurs 
            courantes et de sensibiliser les équipes aux enjeux de l'accessibilité.
          </p>
          <p className="text-gray-700 text-lg">
            L'accessibilité n'est pas une option mais une nécessité. En corrigeant ces erreurs, nous garantissons 
            que notre service numérique est utilisable par tous, conformément aux principes d'inclusion et d'égalité 
            d'accès à l'information.
          </p>
        </div>
      </div>
    </div>
  )
}

export default WaveAudit
