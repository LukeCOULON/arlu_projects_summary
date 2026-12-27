window.arluProjects = [
  {
    id: "atk",
    name: "ATK — ARLU Dev Tools Kits",
    category: "Outil de développement",
    summary: "Une application locale pour organiser des projets, leurs sauvegardes et leurs environnements Python.",
    description: "ATK rassemble dans une interface de bureau la gestion de projets de développement, les sauvegardes ZIP, les environnements Python et des outils complémentaires.",
    features: [
      "Créer, importer et organiser des projets",
      "Créer et restaurer des sauvegardes ZIP",
      "Gérer les environnements et dépendances Python",
      "Suivre l'activité et accéder aux paramètres",
      "Installer des outils depuis le Shop intégré",
      "Connecter un client compatible au serveur MCP"
    ],
    requirements: "Python 3.12 ou plus récent. Le lanceur prépare l'environnement virtuel et installe les dépendances au premier démarrage.",
    commands: [
      {
        label: "Cloner le projet",
        platform: "Tous systèmes",
        command: "git clone https://github.com/LukeCOULON/ATK_public.git\ncd ATK_public"
      },
      {
        label: "Lancer ATK",
        platform: "Linux / macOS",
        command: "python3 ATK_launcher.py"
      },
      {
        label: "Lancer ATK",
        platform: "Windows",
        command: "py -3 ATK_launcher.py"
      }
    ],
    platform: "Windows, Linux et macOS",
    technology: "Python, PySide6",
    source: "repo_update/ATK_public",
    github: "https://github.com/LukeCOULON/ATK_public",
    page: "pages/atk.html"
  },
  {
    id: "web-deploy-kit",
    name: "Web Deploy Kit",
    category: "Déploiement web",
    summary: "Un kit Python pour lancer un site et le rendre accessible sur un réseau local ou depuis Internet.",
    description: "Web Deploy Kit détecte et démarre une application web. Il propose un mode simple et un mode avancé avec proxy, HTTPS, authentification et tunnel.",
    features: [
      "Détecter et configurer le serveur du projet",
      "Choisir les ports et valider la configuration",
      "Utiliser Caddy comme proxy avec HTTPS",
      "Configurer un tunnel Cloudflare facultatif",
      "Lancer un assistant graphique ou en terminal",
      "Consulter les diagnostics du déploiement"
    ],
    requirements: "Python 3.10 ou plus récent. Tkinter est requis pour le mode graphique. Caddy et Cloudflared sont des programmes facultatifs à installer séparément.",
    commands: [
      {
        label: "Télécharger et lancer",
        platform: "Linux / macOS",
        command: "git clone https://github.com/LukeCOULON/web_deploy_kit.git\ncd web_deploy_kit\npython3 deploy.py"
      },
      {
        label: "Lancer après le clonage",
        platform: "Windows",
        command: "python deploy.py"
      },
      {
        label: "Mode interactif en terminal",
        platform: "Tous systèmes",
        command: "python3 deploy.py --command"
      }
    ],
    platform: "Windows, Linux et macOS",
    technology: "Python, Tkinter",
    source: "repo_update/web_deploy_kit",
    github: "https://github.com/LukeCOULON/web_deploy_kit",
    page: "pages/web-deploy-kit.html"
  },
  {
    id: "spotify-auto",
    name: "spotify_auto",
    category: "Compagnon de bureau",
    summary: "Un compagnon pour contrôler Spotify depuis la zone de notification et gérer ses instances.",
    description: "spotify_auto propose des commandes de lecture et une interface de gestion des instances, des paramètres et des journaux. Le contrôle média s'appuie sur les services disponibles sur chaque système.",
    features: [
      "Contrôler la lecture depuis la zone de notification",
      "Démarrer, arrêter et redémarrer le compagnon",
      "Gérer plusieurs instances et leurs paramètres",
      "Afficher les journaux et diagnostics",
      "Installer et actualiser le programme",
      "Utiliser MPRIS sous Linux et WinRT sous Windows"
    ],
    requirements: "Python 3.10 ou plus récent, Spotify et une session graphique. Linux nécessite MPRIS et playerctl.",
    commands: [
      {
        label: "Télécharger et installer",
        platform: "Linux",
        command: "git clone https://github.com/LukeCOULON/spotify_auto.git\ncd spotify_auto\npython3 setup.py"
      },
      {
        label: "Télécharger et installer",
        platform: "Windows",
        command: "git clone https://github.com/LukeCOULON/spotify_auto.git\ncd spotify_auto\npy -3 setup.py"
      },
      {
        label: "Afficher l'état du compagnon",
        platform: "Après installation",
        command: "spotify_auto status"
      }
    ],
    platform: "Linux et Windows",
    technology: "Python",
    source: "repo_update/spotify_auto",
    github: "https://github.com/LukeCOULON/spotify_auto",
    page: "pages/spotify-auto.html"
  },
  {
    id: "updater-kit",
    name: "Updater Kit",
    category: "Mise à jour logicielle",
    summary: "Un module réutilisable pour configurer et appliquer les mises à jour d'une application Python.",
    description: "Updater Kit télécharge une mise à jour depuis un dépôt GitHub configuré. Il préserve les données déclarées, sauvegarde les fichiers remplacés et propose une API locale facultative.",
    features: [
      "Configurer le dépôt et la branche de l'application",
      "Préserver les fichiers et dossiers de données",
      "Créer des sauvegardes datées avant remplacement",
      "Appliquer une mise à jour depuis la ligne de commande",
      "Lancer une API locale de mise à jour",
      "S'intégrer à Web Deployer pour redémarrer un serveur"
    ],
    requirements: "Python 3.9 ou plus récent, Tkinter et Git. Updater Kit s'intègre dans une application Python existante : il ne s'agit pas d'une application autonome.",
    commands: [
      {
        label: "Récupérer le kit et l'intégrer",
        platform: "Linux / macOS",
        command: "git clone https://github.com/LukeCOULON/updater_kit.git\ncp updater_kit/updater.py mon_application/\ncp -R updater_kit/updater_core mon_application/\ncd mon_application\npython3 updater.py --config"
      },
      {
        label: "Récupérer le kit et l'intégrer",
        platform: "Windows PowerShell",
        command: "git clone https://github.com/LukeCOULON/updater_kit.git\nCopy-Item updater_kit/updater.py mon_application/\nCopy-Item updater_kit/updater_core mon_application/ -Recurse\nSet-Location mon_application\npython updater.py --config"
      },
      {
        label: "Appliquer une mise à jour",
        platform: "Depuis le dossier de l'application",
        command: "python3 updater.py --update"
      }
    ],
    platform: "Windows, Linux et macOS",
    technology: "Python, Tkinter",
    source: "repo_update/updater_kit",
    github: "https://github.com/LukeCOULON/updater_kit",
    page: "pages/updater-kit.html"
  },
  {
    id: "venv-cleaner",
    name: "ARLU Venv Cleaner",
    category: "Maintenance Python",
    summary: "Un outil interactif pour analyser et nettoyer des environnements virtuels et caches sélectionnés.",
    description: "Venv Cleaner analyse des emplacements choisis, classe les éléments détectés et permet de sélectionner les cibles à supprimer. Une confirmation explicite est demandée avant toute suppression.",
    features: [
      "Repérer les environnements virtuels Python",
      "Identifier plusieurs caches connus",
      "Parcourir les résultats en arborescence",
      "Filtrer les catégories et le périmètre d'analyse",
      "Afficher les tailles et la sélection",
      "Confirmer explicitement les suppressions"
    ],
    requirements: "Python 3.10 ou plus récent. Aucune dépendance Python externe.",
    commands: [
      {
        label: "Télécharger et lancer",
        platform: "Linux",
        command: "git clone https://github.com/lukeCOULON/.venv-cleaner.git\ncd .venv-cleaner\nbash start.sh"
      },
      {
        label: "Lancer après extraction",
        platform: "Windows",
        command: "start.bat"
      },
      {
        label: "Analyser un dossier précis",
        platform: "Linux / macOS",
        command: "python3 venv_cleaner.py --root \"$HOME\""
      }
    ],
    platform: "Windows et Linux",
    technology: "Python, bibliothèque standard",
    source: "repo_update/.venv-cleaner",
    github: "https://github.com/lukeCOULON/.venv-cleaner",
    page: "pages/venv-cleaner.html"
  },
  {
    id: "qrnativegen",
    name: "QRNativeGen",
    category: "Génération de QR codes",
    summary: "Un générateur local de QR codes en Python, sans dépendance externe.",
    description: "QRNativeGen transforme un texte, une URL ou une adresse IP en QR code. Il peut l'afficher dans le terminal ou l'exporter en PNG.",
    features: [
      "Encoder du texte UTF-8, une URL ou une adresse IP",
      "Afficher le QR code dans le terminal",
      "Exporter une image PNG sans bibliothèque externe",
      "Choisir le nom du fichier et la résolution",
      "Générer les QR codes entièrement en local"
    ],
    requirements: "Python 3.8 ou plus récent. Aucune dépendance externe ni installation supplémentaire.",
    commands: [
      {
        label: "Télécharger le projet",
        platform: "Tous systèmes",
        command: "git clone https://github.com/LukeCOULON/native_qrcode_pygenerator.git\ncd native_qrcode_pygenerator"
      },
      {
        label: "Générer un QR code PNG",
        platform: "Linux / macOS",
        command: "python3 qrnativegen.py https://example.com --save qrcode.png"
      },
      {
        label: "Générer un QR code PNG",
        platform: "Windows",
        command: "py -3 qrnativegen.py https://example.com --save qrcode.png"
      }
    ],
    platform: "Systèmes avec Python 3.8 ou plus",
    technology: "Python, bibliothèque standard",
    source: "repo_update/native_qrcode_pygenerator",
    github: "https://github.com/LukeCOULON/native_qrcode_pygenerator",
    page: "pages/qrnativegen.html"
  },
  {
    id: "hometransfert",
    name: "Hometransfer by ARLU",
    category: "Partage de fichiers",
    summary: "Un service à héberger chez soi pour transférer des fichiers et partager des liens.",
    description: "Hometransfer permet d'envoyer des fichiers, de partager des liens temporaires ou de gérer un drive personnel depuis une application web auto-hébergée.",
    features: [
      "Transférer des fichiers avec des liens temporaires",
      "Créer un compte et gérer un drive personnel",
      "Partager un fichier du drive avec un lien révocable",
      "Générer localement des QR codes de partage",
      "Gérer les comptes réservés et consulter des statistiques d'administration",
      "Choisir entre les thèmes clair et sombre"
    ],
    requirements: "Python 3.10 ou plus récent et un accès Internet pendant l'installation. L'installateur prépare l'environnement, les dépendances et la base SQLite.",
    commands: [
      {
        label: "Télécharger et installer",
        platform: "Linux / macOS",
        command: "git clone https://github.com/lukecoulon/arlu-hometransfert.git\ncd arlu-hometransfert\npython3 setup.py"
      },
      {
        label: "Télécharger et installer",
        platform: "Windows",
        command: "git clone https://github.com/lukecoulon/arlu-hometransfert.git\ncd arlu-hometransfert\npy -3 setup.py"
      },
      {
        label: "Lancer le service",
        platform: "Après installation",
        command: "python start.py"
      }
    ],
    platform: "Application web auto-hébergée",
    technology: "Python, Flask, SQLite",
    source: "hometransfert",
    github: "https://github.com/lukecoulon/arlu-hometransfert",
    page: "pages/hometransfert.html"
  },
  {
    id: "arlu-multideploy",
    name: "ARLU MultiDeploy",
    category: "Gestion de déploiements",
    summary: "Une interface de bureau en préparation pour gérer plusieurs projets web depuis un tableau de bord.",
    description: "ARLU MultiDeploy rassemble dans une interface de bureau les réglages, commandes et outils de déploiement de plusieurs projets web.",
    features: [
      "Ajouter des projets depuis Git, une archive ZIP ou un dossier",
      "Configurer les serveurs, ports et options de déploiement de chaque site",
      "Ouvrir une console dédiée à chaque projet",
      "Démarrer et arrêter les sites avec Web Deploy Kit",
      "Suivre l'espace utilisé et consulter les journaux",
      "Exporter un projet en archive ZIP"
    ],
    requirements: "Python 3.10 ou plus récent et Tkinter. Git est nécessaire pour cloner des dépôts. Aucun paquet Python externe n'est requis.",
    commands: [
      {
        label: "Télécharger et installer",
        platform: "Linux / macOS",
        command: "git clone https://github.com/lukecoulon/arlu-multideploy.git\ncd arlu-multideploy\npython3 setup.py"
      },
      {
        label: "Télécharger et installer",
        platform: "Windows",
        command: "git clone https://github.com/lukecoulon/arlu-multideploy.git\ncd arlu-multideploy\npy -3 setup.py"
      },
      {
        label: "Lancer après installation",
        platform: "Linux / macOS",
        command: ".venv/bin/python app.py"
      }
    ],
    platform: "Windows, Linux et macOS",
    technology: "Python, Tkinter",
    source: "arlu_multideploy",
    github: "https://github.com/lukecoulon/arlu-multideploy",
    githubAvailabilityUrl: "https://api.github.com/repos/lukecoulon/arlu-multideploy",
    page: "pages/arlu-multideploy.html"
  }
];
