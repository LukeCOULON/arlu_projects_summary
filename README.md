# Catalogue des projets ARLU

Le site est statique. Pour synchroniser les projets affichés avec les fiches
HTML présentes dans `pages/`, lancez le générateur après avoir ajouté ou retiré
une page :

```bash
python3 build_catalog.py
```

Chaque fiche doit déclarer son identifiant dans `data-project` sur `<body>`.
Ses métadonnées et son lien doivent également être présents dans `projects.js`.
Le générateur met à jour `available-pages.js`, utilisé par `index.html` pour
afficher uniquement les fiches disponibles et calculer leur nombre.
