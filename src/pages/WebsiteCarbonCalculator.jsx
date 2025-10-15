const WebsiteCarbonCalculator = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white py-16">
        <div className="section-container">
          <h1 className="text-4xl font-bold mb-4">
            <i className="fas fa-calculator mr-3"></i>
            Website Carbon Calculator
          </h1>
          <p className="text-xl">
            Décryptage technique et pédagogique de l'outil
          </p>
        </div>
      </div>

      {/* Introduction */}
      <div className="section-container">
        <div className="card border-l-4 border-green-500">
          <h2 className="subsection-title">
            <i className="fas fa-smog text-green-600 mr-2"></i>
            La Pollution Invisible du Numérique
          </h2>
          <div className="prose max-w-none text-gray-700">
            <p className="mb-4">
              Le secteur du numérique, souvent perçu comme immatériel, a un impact environnemental bien 
              réel et croissant. Il représente aujourd'hui près de <strong className="text-green-600">4% des émissions mondiales de gaz à effet de 
              serre</strong>, un chiffre supérieur à celui de l'aviation civile.
            </p>
            <p className="mb-4">
              Chaque interaction en ligne, de la simple visite d'un site web au visionnage d'une vidéo, déclenche une chaîne de consommation 
              énergétique : les serveurs fonctionnent en continu, les réseaux de télécommunication 
              transportent des milliards de données et nos appareils (ordinateurs, smartphones) les traitent et 
              les affichent.
            </p>
            <div className="bg-green-50 border-l-4 border-green-500 p-4 my-6">
              <p className="font-semibold text-green-800">
                <i className="fas fa-quote-left mr-2"></i>
                L'utilité de cet outil en écoconception : il traduit un concept abstrait (la pollution numérique) 
                en une donnée concrète et mesurable (grammes de CO₂), rendant possible l'optimisation et la mesure des progrès.
              </p>
            </div>
            <p className="mb-4">
              Créé par l'agence web britannique engagée <strong>Wholegrain Digital</strong>, cet outil en ligne, gratuit et 
              accessible, a pour objectif de permettre à quiconque – développeurs, designers, chefs de projet, 
              ou simples citoyens curieux – d'estimer l'empreinte carbone d'une page web en quelques 
              secondes.
            </p>
          </div>
        </div>
      </div>

      {/* Technical Functioning */}
      <div className="bg-gray-100 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-cogs mr-2"></i>
            Fonctionnement Technique Détaillé
          </h2>

          {/* Data Analysis */}
          <div className="card mb-6">
            <h3 className="text-xl font-semibold mb-4 text-green-600">
              <i className="fas fa-database mr-2"></i>
              Quelles données l'outil analyse-t-il ?
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center">
                  <i className="fas fa-weight-hanging text-green-600 mr-2"></i>
                  Le poids de la page
                </h4>
                <p className="text-gray-700 text-sm">
                  Facteur principal. L'outil mesure le volume total des données transférées (HTML, CSS, JavaScript, images, vidéos, polices, etc.)
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center">
                  <i className="fas fa-leaf text-green-600 mr-2"></i>
                  Le type d'hébergement
                </h4>
                <p className="text-gray-700 text-sm">
                  Vérifie via The Green Web Foundation si le serveur est alimenté par des énergies renouvelables
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center">
                  <i className="fas fa-network-wired text-green-600 mr-2"></i>
                  Les requêtes réseau
                </h4>
                <p className="text-gray-700 text-sm">
                  Comptabilise le nombre de fichiers individuels que le navigateur doit demander au serveur
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center">
                  <i className="fas fa-exchange-alt text-green-600 mr-2"></i>
                  Volume du transfert
                </h4>
                <p className="text-gray-700 text-sm">
                  Quantité totale de données échangées entre le serveur et l'utilisateur final
                </p>
              </div>
            </div>
          </div>

          {/* Calculation Method */}
          <div className="card mb-6">
            <h3 className="text-xl font-semibold mb-4 text-green-600">
              <i className="fas fa-calculator mr-2"></i>
              Comment calcule-t-il l'empreinte carbone ?
            </h3>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold text-lg mb-2">
                  <span className="bg-blue-500 text-white rounded-full w-8 h-8 inline-flex items-center justify-center mr-2">1</span>
                  Calcul de l'Énergie Consommée
                </h4>
                <p className="text-gray-700 mb-2">
                  L'outil convertit le poids de la page en énergie consommée (kWh) en utilisant un coefficient énergétique 
                  issu du modèle Sustainable Web Design.
                </p>
                <div className="bg-blue-50 p-4 rounded-lg font-mono text-sm">
                  Énergie (kWh) = Poids de la page (GB) × Coefficient Énergétique (kWh/GB)
                </div>
                <p className="text-gray-600 text-sm mt-2">
                  <i className="fas fa-info-circle mr-1"></i>
                  Le coefficient standard utilisé est d'environ <strong>1,8 kWh par Gigabyte</strong> de données transférées.
                </p>
              </div>

              <div className="border-l-4 border-orange-500 pl-4">
                <h4 className="font-semibold text-lg mb-2">
                  <span className="bg-orange-500 text-white rounded-full w-8 h-8 inline-flex items-center justify-center mr-2">2</span>
                  Conversion de l'Énergie en Émissions de CO₂
                </h4>
                <p className="text-gray-700 mb-2">
                  La consommation d'énergie est convertie en grammes de CO₂ selon l'intensité carbone 
                  moyenne de l'électricité produite dans le monde (données AIE).
                </p>
                <div className="bg-orange-50 p-4 rounded-lg font-mono text-sm">
                  CO₂ (g) = Énergie (kWh) × Intensité Carbone de l'Électricité (gCO₂/kWh)
                </div>
                <p className="text-gray-600 text-sm mt-2">
                  <i className="fas fa-info-circle mr-1"></i>
                  La moyenne mondiale retenue est d'environ <strong>442g de CO₂ par kWh</strong>.
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold text-lg mb-2">
                  <span className="bg-green-500 text-white rounded-full w-8 h-8 inline-flex items-center justify-center mr-2">3</span>
                  Ajustement selon le Type d'Hébergement
                </h4>
                <p className="text-gray-700 mb-2">
                  Si le site est hébergé sur un serveur utilisant 100% d'énergies renouvelables (hébergement "vert"), 
                  l'outil applique un abattement significatif.
                </p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <i className="fas fa-leaf text-green-600 mr-2"></i>
                  Le résultat final des émissions est alors <strong>réduit de 50%</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Data Sources */}
          <div className="card mb-6">
            <h3 className="text-xl font-semibold mb-4 text-green-600">
              <i className="fas fa-source mr-2"></i>
              D'où proviennent les données utilisées ?
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <i className="fas fa-globe text-green-600 text-2xl mt-1"></i>
                <div>
                  <h4 className="font-semibold">The Green Web Foundation</h4>
                  <p className="text-gray-600 text-sm">Base de données mondiale recensant les hébergeurs web utilisant des énergies renouvelables</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-chart-line text-green-600 text-2xl mt-1"></i>
                <div>
                  <h4 className="font-semibold">Agence Internationale de l'Énergie (AIE)</h4>
                  <p className="text-gray-600 text-sm">Statistiques mondiales sur l'intensité carbone des mix énergétiques</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-recycle text-green-600 text-2xl mt-1"></i>
                <div>
                  <h4 className="font-semibold">Modèle "Sustainable Web Design"</h4>
                  <p className="text-gray-600 text-sm">Méthodologie communautaire affinant les coefficients de consommation énergétique</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-clock text-green-600 text-2xl mt-1"></i>
                <div>
                  <h4 className="font-semibold">Analyse en temps réel</h4>
                  <p className="text-gray-600 text-sm">Le poids de la page testée est mesuré directement au moment de la requête</p>
                </div>
              </div>
            </div>
          </div>

          {/* Results Provided */}
          <div className="card">
            <h3 className="text-xl font-semibold mb-4 text-green-600">
              <i className="fas fa-chart-pie mr-2"></i>
              Quels sont les résultats fournis ?
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg">
                <i className="fas fa-cloud text-green-600 text-xl"></i>
                <div>
                  <strong>Émissions par visite :</strong>
                  <span className="text-gray-600 ml-2">Le chiffre principal, exprimé en grammes de CO₂</span>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg">
                <i className="fas fa-calendar-alt text-green-600 text-xl"></i>
                <div>
                  <strong>Projection annuelle :</strong>
                  <span className="text-gray-600 ml-2">Estimation sur une année (basée sur 10 000 visites/mois)</span>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg">
                <i className="fas fa-trophy text-green-600 text-xl"></i>
                <div>
                  <strong>Classement comparatif :</strong>
                  <span className="text-gray-600 ml-2">Performance par rapport à l'ensemble des sites testés</span>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg">
                <i className="fas fa-balance-scale text-green-600 text-xl"></i>
                <div>
                  <strong>Équivalences concrètes :</strong>
                  <span className="text-gray-600 ml-2">Comparaisons (km en voiture, arbres nécessaires, etc.)</span>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg">
                <i className="fas fa-server text-green-600 text-xl"></i>
                <div>
                  <strong>Statut de l'hébergement :</strong>
                  <span className="text-gray-600 ml-2">Mention "Vert" (renouvelable) ou "Gris" (énergie fossile)</span>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg">
                <i className="fas fa-award text-green-600 text-xl"></i>
                <div>
                  <strong>Badge de performance :</strong>
                  <span className="text-gray-600 ml-2">Code HTML à intégrer sur son site pour afficher son score</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Practical Example */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-flask mr-2"></i>
          Exemple Pratique : Test sur Wikipedia.org
        </h2>
        <div className="card max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg mb-6">
            <h3 className="text-2xl font-bold mb-4">
              <i className="fab fa-wikipedia-w mr-2"></i>
              Résultats Obtenus
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-3xl font-bold mb-1">0,29g</div>
                <div className="text-sm">CO₂ par visite</div>
                <div className="text-xs mt-2 opacity-90">Extrêmement performant</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-3xl font-bold mb-1">90%</div>
                <div className="text-sm">Plus propre que</div>
                <div className="text-xs mt-2 opacity-90">Des pages testées</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-3xl font-bold mb-1 flex items-center">
                  <i className="fas fa-leaf mr-2"></i>
                  Vert
                </div>
                <div className="text-sm">Hébergement</div>
                <div className="text-xs mt-2 opacity-90">Énergies renouvelables</div>
              </div>
            </div>
          </div>

          <h4 className="font-semibold text-lg mb-3">
            <i className="fas fa-search mr-2 text-green-600"></i>
            Interprétation des indicateurs
          </h4>
          <p className="text-gray-700 mb-4">
            Le score de <strong>0,29g de CO₂ par visite</strong> est remarquablement bas, sachant que la moyenne 
            du web se situe plutôt autour de 2 à 3 grammes. Cette excellente performance s'explique par plusieurs facteurs clés :
          </p>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="bg-green-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="font-bold text-green-600">1</span>
              </div>
              <div>
                <strong>Un poids plume :</strong>
                <p className="text-gray-600">La page d'accueil de Wikipedia est très légère car elle privilégie le contenu 
                textuel et limite au strict minimum les images, animations et scripts externes.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-green-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="font-bold text-green-600">2</span>
              </div>
              <div>
                <strong>Un code optimisé :</strong>
                <p className="text-gray-600">Le code source du site est conçu pour être efficace et rapide à charger.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-green-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="font-bold text-green-600">3</span>
              </div>
              <div>
                <strong>L'impact de l'hébergement vert :</strong>
                <p className="text-gray-600">Le fait que les serveurs de Wikipedia fonctionnent aux énergies renouvelables 
                divise presque par deux son empreinte carbone. Sans cet hébergement, son score avoisinerait 0,6g.</p>
              </div>
            </div>
          </div>
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mt-6">
            <p className="text-green-800 font-semibold">
              <i className="fas fa-check-circle mr-2"></i>
              Cet exemple démontre qu'un design sobre et une architecture technique optimisée sont les piliers 
              d'une performance écologique de premier plan.
            </p>
          </div>
        </div>
      </div>

      {/* Limits and Biases */}
      <div className="bg-red-50 py-12">
        <div className="section-container">
          <h2 className="section-title text-center">
            <i className="fas fa-exclamation-triangle text-red-600 mr-2"></i>
            Limites et Biais de l'Outil
          </h2>
          <div className="card max-w-4xl mx-auto">
            <p className="text-gray-700 mb-6">
              Bien qu'extrêmement utile, le Website Carbon Calculator reste un outil d'estimation et comporte 
              des limites qu'il est essentiel de connaître pour interpréter correctement ses résultats.
            </p>

            <h3 className="font-semibold text-lg mb-4 text-red-600">
              <i className="fas fa-times-circle mr-2"></i>
              Principales limites
            </h3>
            <div className="space-y-4 mb-6">
              <div className="bg-white border-l-4 border-red-400 p-4">
                <strong>1. Méthodologie basée sur des moyennes :</strong>
                <p className="text-gray-600 mt-1">L'outil utilise des coefficients moyens mondiaux. Il ne peut pas refléter la réalité 
                spécifique d'un serveur en France (énergie décarbonée) vs Pologne (très carbonée).</p>
              </div>
              <div className="bg-white border-l-4 border-red-400 p-4">
                <strong>2. Analyse limitée à une seule page :</strong>
                <p className="text-gray-600 mt-1">L'outil teste l'URL soumise, généralement la page d'accueil. Le résultat ne représente 
                pas l'ensemble du site dont les pages intérieures peuvent être beaucoup plus lourdes.</p>
              </div>
              <div className="bg-white border-l-4 border-red-400 p-4">
                <strong>3. Non-prise en compte du cache navigateur :</strong>
                <p className="text-gray-600 mt-1">Le calcul est effectué comme s'il s'agissait d'une première visite. Il ne prend pas 
                en compte que pour les visiteurs récurrents, une grande partie est stockée en cache.</p>
              </div>
              <div className="bg-white border-l-4 border-red-400 p-4">
                <strong>4. Estimation du trafic arbitraire :</strong>
                <p className="text-gray-600 mt-1">La projection annuelle est basée sur une hypothèse fixe de 10 000 visites par mois, 
                un chiffre qui peut être très éloigné de la réalité.</p>
              </div>
            </div>

            <h3 className="font-semibold text-lg mb-4 text-red-600">
              <i className="fas fa-ban mr-2"></i>
              Éléments non pris en compte
            </h3>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start">
                <i className="fas fa-circle text-red-400 text-xs mt-2 mr-3"></i>
                <span className="text-gray-700">L'empreinte carbone liée à la fabrication et à la fin de vie des équipements</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-circle text-red-400 text-xs mt-2 mr-3"></i>
                <span className="text-gray-700">L'énergie consommée par l'appareil de l'utilisateur pendant le temps passé sur la page</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-circle text-red-400 text-xs mt-2 mr-3"></i>
                <span className="text-gray-700">L'impact des contenus dynamiques complexes (animations JavaScript, flux vidéo en auto-play)</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-circle text-red-400 text-xs mt-2 mr-3"></i>
                <span className="text-gray-700">L'empreinte complète des services tiers (régies publicitaires, outils d'analyse, trackers)</span>
              </li>
            </ul>

            <h3 className="font-semibold text-lg mb-4">
              <i className="fas fa-question-circle text-gray-700 mr-2"></i>
              Peut-on lui faire confiance ?
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 border-2 border-green-400 rounded-lg p-4">
                <h4 className="font-semibold text-green-700 mb-2 flex items-center">
                  <i className="fas fa-check-circle mr-2"></i>
                  OUI, c'est un outil fiable pour :
                </h4>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Sensibiliser aux enjeux de l'écoconception web</li>
                  <li>• Obtenir un ordre de grandeur de l'impact d'une page</li>
                  <li>• Comparer différentes versions d'une même page</li>
                  <li>• Identifier rapidement les pages anormalement lourdes</li>
                </ul>
              </div>
              <div className="bg-red-50 border-2 border-red-400 rounded-lg p-4">
                <h4 className="font-semibold text-red-700 mb-2 flex items-center">
                  <i className="fas fa-times-circle mr-2"></i>
                  NON, ce n'est pas l'outil adéquat pour :
                </h4>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Réaliser une mesure scientifique exacte</li>
                  <li>• Comparer des sites aux structures très différentes</li>
                  <li>• Fonder des décisions financières</li>
                  <li>• Un audit officiel de conformité</li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
              <p className="text-blue-800 font-semibold">
                <i className="fas fa-gavel mr-2"></i>
                Verdict : Le Website Carbon Calculator est un excellent outil de sensibilisation et d'orientation. 
                Il doit être considéré comme un thermomètre qui donne une première indication, mais pas 
                comme un instrument de mesure de laboratoire.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Memo Sheet */}
      <div className="section-container">
        <h2 className="section-title text-center">
          <i className="fas fa-clipboard-list mr-2"></i>
          Fiche Mémo Récapitulative
        </h2>
        <div className="card max-w-4xl mx-auto bg-gradient-to-br from-green-50 to-blue-50">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 shadow">
              <h4 className="font-semibold mb-2 text-green-600">
                <i className="fas fa-question mr-2"></i>
                Qu'est-ce que c'est ?
              </h4>
              <p className="text-sm text-gray-700">Un outil en ligne gratuit qui estime l'empreinte carbone d'une page 
              web en se basant sur son poids et le type d'énergie de son hébergement.</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <h4 className="font-semibold mb-2 text-green-600">
                <i className="fas fa-cog mr-2"></i>
                Comment ça marche ?
              </h4>
              <p className="text-sm text-gray-700">Selon une logique simple : Poids de la page → Énergie consommée → CO₂ émis</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <h4 className="font-semibold mb-2 text-green-600">
                <i className="fas fa-chart-line mr-2"></i>
                Indicateurs clés
              </h4>
              <p className="text-sm text-gray-700">Les grammes de CO₂ par visite et le statut de l'hébergement (Vert ou Gris)</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <h4 className="font-semibold mb-2 text-green-600">
                <i className="fas fa-thumbs-up mr-2"></i>
                Points forts
              </h4>
              <p className="text-sm text-gray-700">Simple, rapide, visuel, très efficace pour la sensibilisation</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <h4 className="font-semibold mb-2 text-orange-600">
                <i className="fas fa-exclamation-triangle mr-2"></i>
                Limites à connaître
              </h4>
              <p className="text-sm text-gray-700">Estimation basée sur des moyennes mondiales, n'analyse qu'une seule page, 
              ne tient pas compte du cache</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <h4 className="font-semibold mb-2 text-blue-600">
                <i className="fas fa-lightbulb mr-2"></i>
                Quand l'utiliser ?
              </h4>
              <p className="text-sm text-gray-700">Idéal pour un premier audit rapide, pour comparer des optimisations ou 
              pour sensibiliser une équipe</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pedagogical Application */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white py-12">
        <div className="section-container">
          <h2 className="text-3xl font-bold mb-6 text-center">
            <i className="fas fa-graduation-cap mr-3"></i>
            Application Pédagogique
          </h2>
          <div className="card bg-white/10 backdrop-blur-sm border-2 border-white/30 max-w-4xl mx-auto">
            <h3 className="text-xl font-semibold mb-4">
              <i className="fas fa-comment-dots mr-2"></i>
              Question fréquente : "Mon site affiche 2,5g de CO₂ par visite. Est-ce beaucoup ?"
            </h3>
            <div className="bg-white text-gray-800 rounded-lg p-6">
              <h4 className="font-semibold mb-4">Échelle d'évaluation :</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 font-bold">
                    A+
                  </div>
                  <div>
                    <strong className="text-green-600">EXCELLENT (&lt; 0,5g)</strong>
                    <p className="text-sm text-gray-600">Votre site fait partie des 10% les plus écologiques. Félicitations !</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 font-bold">
                    B
                  </div>
                  <div>
                    <strong className="text-blue-600">BON (0,5g à 1,5g)</strong>
                    <p className="text-sm text-gray-600">Votre site est plus performant que la moyenne. Bon résultat qui peut encore être optimisé.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-orange-500 text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 font-bold">
                    C
                  </div>
                  <div>
                    <strong className="text-orange-600">MOYEN (1,5g à 3g)</strong>
                    <p className="text-sm text-gray-600">Votre site se situe dans la moyenne actuelle du web. Le potentiel d'amélioration est important.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-500 text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 font-bold">
                    D
                  </div>
                  <div>
                    <strong className="text-red-600">ÉLEVÉ (&gt; 3g)</strong>
                    <p className="text-sm text-gray-600">Votre site pollue plus que 80% des sites testés. Une intervention est fortement recommandée.</p>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mt-6">
                <p className="font-semibold text-orange-800 mb-2">
                  Pour notre cas (2,5g), vous êtes dans la catégorie "MOYEN".
                </p>
                <p className="text-sm text-gray-700 mb-3">Ce n'est pas catastrophique, mais on peut facilement diviser ce score par deux. Voici les actions prioritaires :</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start">
                    <i className="fas fa-check text-orange-600 mt-1 mr-2"></i>
                    <span><strong>Compresser les images :</strong> Utilisation d'outils comme TinyPNG ou des formats modernes (WebP)</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-orange-600 mt-1 mr-2"></i>
                    <span><strong>Passage à un hébergement vert :</strong> Ce simple changement peut réduire votre score de 50%</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-orange-600 mt-1 mr-2"></i>
                    <span><strong>Réduire les scripts externes :</strong> Analyser et ne conserver que les scripts essentiels</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conclusion */}
      <div className="section-container">
        <div className="card max-w-4xl mx-auto border-l-4 border-green-500">
          <h2 className="subsection-title">
            <i className="fas fa-flag-checkered text-green-600 mr-2"></i>
            Conclusion
          </h2>
          <p className="text-gray-700 text-lg mb-4">
            Le Website Carbon Calculator s'est imposé comme un outil incontournable dans le paysage de 
            l'écoconception web. Sa grande force réside dans son accessibilité et sa puissance pédagogique. 
            En quelques secondes, il rend tangible un impact jusqu'alors abstrait, créant une prise de 
            conscience essentielle.
          </p>
          <p className="text-gray-700 text-lg mb-4">
            Bien qu'il faille garder à l'esprit ses limites méthodologiques (estimations basées sur des 
            moyennes, analyse partielle), il remplit parfaitement son rôle d'outil de diagnostic initial et de 
            sensibilisation. Il est le point de départ idéal pour quiconque souhaite s'engager dans une 
            démarche de sobriété numérique.
          </p>
          <div className="bg-green-50 border-l-4 border-green-500 p-4">
            <p className="text-green-800 font-semibold">
              <i className="fas fa-leaf mr-2"></i>
              L'essentiel à retenir est que le web a une empreinte écologique, mais que nous avons les leviers 
              pour la réduire. Le Website Carbon Calculator est l'un des premiers outils à nous mettre sur la voie.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WebsiteCarbonCalculator
