# CLAUDE.md

Ce fichier guide Claude Code lorsqu'il travaille dans ce dossier (`workshop-3`).

## Projet

Site vitrine / portfolio personnel en une page (sections : accueil, articles, portfolio, contact), réalisé à partir d'une maquette fournie.

## Source de vérité

Les exigences fonctionnelles et techniques sont dans **[docs/specifications.md](docs/specifications.md)**.
Lis ce fichier avant toute tâche et respecte-le strictement. En cas de conflit entre une demande et la spécification, signale-le avant d'agir.

@docs/specifications.md

## Règles de travail

- **Technos** : HTML5 + CSS3 uniquement ; JavaScript vanilla seulement si utile. Aucun framework, aucun bundler, aucune dépendance npm utilisée par le site.
- **Serveur local** : uniquement via npm (`npm install` puis `npm start`, port 3000, paquet `serve` en `devDependencies`). Ne pas utiliser ni documenter Python ou une autre méthode. Ne jamais déployer `node_modules/` ni `package.json` sur l'hébergement.
- **Validité** : le HTML et le CSS doivent passer les validateurs W3C (https://validator.w3.org et https://jigsaw.w3.org/css-validator). N'utilise pas de syntaxe non standard.
- **Typo** : Heebo via Google Fonts (repli : Poppins, puis sans-serif).
- **Responsive** : approche mobile-first, Flexbox/Grid, au moins un point de rupture desktop + mobile, tablette soignée.
- **Accessibilité** : `lang="fr"`, un seul `h1` puis hiérarchie h2/h3 sans saut, `alt` descriptifs, `label` pour chaque champ de formulaire, landmarks sémantiques (`header`, `nav`, `main`, `section`, `footer`), contrastes suffisants (WCAG AA).
- **Navigation** : menu fixe au défilement, liens d'ancre vers `#accueil`, `#articles`, `#portfolio`, `#contact`.
- **CV** : le bouton « Télécharger le CV » pointe vers un PDF (`assets/cv.pdf`) avec l'attribut `download`.
- **Métadonnées** : `charset`, `viewport`, `title`, `meta description`, favicon.
- **Images** : optimisées (WebP/JPEG compressés, dimensions adaptées, `width`/`height` renseignés, `loading="lazy"` hors écran initial).

## Organisation des fichiers

```
workshop-3/
├── index.html
├── css/
│   └── style.css
├── js/              (optionnel)
│   └── main.js
├── assets/
│   ├── images/
│   ├── favicon.svg
│   └── cv.pdf
├── docs/
│   └── specifications.md
├── examples/
│   └── hello-world.html   (page de test du serveur local)
├── package.json           (scripts npm du serveur local)
└── .gitignore
```

## Conventions

- Code, noms de classes et commentaires : noms de classes en anglais (kebab-case ou BEM), contenu et commentaires en français.
- Variables CSS (`:root`) pour les couleurs, typographies et espacements issus de la maquette.
- Pas de styles inline ; un seul fichier CSS principal.
- Vérifier le rendu à 375 px, 768 px et 1280 px avant de considérer une tâche terminée.
- Tenir le [README.md](README.md) à jour (URL publique, structure, instructions).
