const WaveAudit = () => {
  const auditData = [
    {
      type: 'Erreur',
      element: 'Image sans texte alternatif',
      localisation: 'Page d\'accueil - Logo principal',
      impact: 'Les utilisateurs de lecteurs d\'écran ne peuvent pas identifier l\'image',
      solution: 'Ajouter un attribut alt descriptif : alt="Logo de l\'entreprise"',
      color: 'red'
    },
    {
      type: 'Erreur',
      element: 'Contraste insuffisant',
      localisation: 'Bouton CTA principal',
      impact: 'Texte difficile à lire pour les personnes malvoyantes',
      solution: 'Augmenter le contraste à un ratio minimum de 4.5:1 (WCAG AA)',
      color: 'red'
    },
    {
      type: 'Erreur',
      element: 'Liens non descriptifs',
      localisation: 'Footer - Liens "Cliquez ici"',
      impact: 'Navigation confuse pour les utilisateurs de technologies d\'assistance',
      solution: 'Remplacer par des textes descriptifs : "Consulter nos mentions légales"',
      color: 'red'
    },
    {
      type: 'Alerte',
      element: 'Titre h1 manquant',
      localisation: 'Page de contact',
      impact: 'Structure de page mal définie, navigation difficile',
      solution: 'Ajouter un titre h1 principal pour la page',
      color: 'orange'
    },
    {
      type: 'Alerte',
      element: 'Labels de formulaire manquants',
      localisation: 'Formulaire d\'inscription',
      impact: 'Champs de formulaire non identifiables par les lecteurs d\'écran',
      solution: 'Associer chaque input à un label avec l\'attribut for',
      color: 'orange'
    },
    {
      type: 'À vérifier',
      element: 'Ordre de tabulation',
      localisation: 'Navigation principale',
      impact: 'Navigation au clavier potentiellement non logique',
      solution: 'Vérifier et ajuster l\'ordre de tabulation avec tabindex si nécessaire',
      color: 'blue'
    }
  ]

  const criticalErrors = [
    {
      error: 'Images sans attribut alt',
      before: '<img src="logo.png">',
      after: '<img src="logo.png" alt="Logo de l\'entreprise XYZ">',
      explanation: 'L\'attribut alt permet aux lecteurs d\'écran de décrire l\'image aux utilisateurs malvoyants. Il est essentiel pour l\'accessibilité et le référencement.',
      impact: 'Critique'
    },
    {
      error: 'Contraste de couleurs insuffisant',
      before: 'color: #999 sur background: #fff (ratio 2.8:1)',
      after: 'color: #595959 sur background: #fff (ratio 4.6:1)',
      explanation: 'Un contraste minimum de 4.5:1 est requis pour le texte normal selon les WCAG 2.1 niveau AA. Cela garantit la lisibilité pour les personnes malvoyantes.',
      impact: 'Critique'
    },
    {
      error: 'Liens non descriptifs',
      before: '<a href="/legal">Cliquez ici</a>',
      after: '<a href="/legal">Consulter nos mentions légales</a>',
      explanation: 'Les lecteurs d\'écran listent souvent tous les liens d\'une page. Des textes descriptifs permettent aux utilisateurs de comprendre la destination sans contexte visuel.',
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
              <thead className="bg-purple-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Type</th>
                  <th className="px-6 py-4 text-left font-semibold">Élément concerné</th>
                  <th className="px-6 py-4 text-left font-semibold">Localisation</th>
                  <th className="px-6 py-4 text-left font-semibold">Impact pour l'utilisateur</th>
                  <th className="px-6 py-4 text-left font-semibold">Solution proposée</th>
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
                Problèmes majeurs identifiés
              </h3>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <i className="fas fa-circle text-red-300 text-xs mt-2 mr-3"></i>
                  <span><strong>6 erreurs critiques</strong> affectant directement l'accessibilité</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-circle text-orange-300 text-xs mt-2 mr-3"></i>
                  <span><strong>Manque de structure sémantique</strong> (titres, labels, landmarks)</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-circle text-yellow-300 text-xs mt-2 mr-3"></i>
                  <span><strong>Problèmes de contraste</strong> sur plusieurs éléments interactifs</span>
                </li>
              </ul>

              <h3 className="text-xl font-semibold mb-4">
                <i className="fas fa-check-circle mr-2"></i>
                Corrections prioritaires
              </h3>
              <div className="space-y-3">
                <div className="bg-white/20 rounded-lg p-3">
                  <strong>1. Ajouter les attributs alt manquants</strong>
                  <p className="text-sm mt-1 opacity-90">Impact immédiat sur l'accessibilité pour les utilisateurs de lecteurs d'écran</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <strong>2. Corriger les contrastes de couleurs</strong>
                  <p className="text-sm mt-1 opacity-90">Améliore la lisibilité pour tous, particulièrement les personnes malvoyantes</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <strong>3. Restructurer les formulaires avec labels appropriés</strong>
                  <p className="text-sm mt-1 opacity-90">Facilite la navigation et la compréhension des champs</p>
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
