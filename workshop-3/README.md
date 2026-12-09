# Workshop 3 — Site portfolio

Site vitrine personnel en une page (accueil, articles, portfolio, contact), intégré à partir d'une maquette en HTML5 / CSS3.

## Spécifications

Les exigences fonctionnelles et techniques sont décrites dans [docs/specifications.md](docs/specifications.md).

En résumé :

- Rendu fidèle à la maquette, responsive (desktop, tablette, mobile)
- Menu fixe avec navigation par ancres
- Bouton de téléchargement du CV (PDF)
- HTML et CSS valides W3C, accessibilité de base (alt, labels, `lang="fr"`, hiérarchie des titres)
- Police Heebo (Google Fonts)

## Technologies

- HTML5
- CSS3 (Flexbox / Grid)
- JavaScript vanilla (optionnel)
- npm + `serve` (serveur local de développement uniquement)

## Structure du projet

```
workshop-3/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── images/
│   ├── favicon.svg
│   └── cv.pdf
├── docs/
│   └── specifications.md
├── examples/
│   └── hello-world.html
├── package.json
└── .gitignore
```

## Lancer le projet en local

Le site est fait uniquement de fichiers statiques (HTML, CSS, JS). Le serveur local est lancé avec **npm**, grâce au paquet [`serve`](https://www.npmjs.com/package/serve) installé comme dépendance de développement. Il ne sert qu'en local et n'est pas déployé.

### Prérequis

- [Node.js](https://nodejs.org) 18 ou plus récent (npm est inclus)

Vérifier l'installation :

```bash
node -v
npm -v
```

### 1. Installer les dépendances (une seule fois)

```bash
cd workshop-3
npm install
```

### 2. Démarrer le serveur

```bash
npm start
```

Le site est disponible sur http://localhost:3000

### 3. Vérifier avec le Hello World

```bash
npm run hello
```

Ouvrir http://localhost:3000/examples/hello-world

La page doit afficher **« Hello World ! »**. Si c'est le cas, le serveur fonctionne : cliquer sur **Voir le site** pour afficher le site.

### 4. Arrêter le serveur

Appuyer sur `Ctrl + C` dans le terminal.

### Scripts npm disponibles

| Commande | Rôle |
| --- | --- |
| `npm install` | Installe `serve` dans `node_modules/` |
| `npm start` | Démarre le serveur local sur http://localhost:3000 |
| `npm run hello` | Démarre le serveur et affiche l'adresse de la page Hello World |

### Problèmes fréquents

| Symptôme | Solution |
| --- | --- |
| `command not found: npm` | Installer Node.js (https://nodejs.org) |
| `sh: serve: command not found` | Lancer `npm install` avant `npm start` |
| Le serveur indique un autre port que 3000 | Le port 3000 est déjà utilisé : `serve` en choisit un autre automatiquement, utiliser l'adresse affichée dans le terminal |
| `Missing script: "start"` | La commande n'a pas été lancée depuis le dossier `workshop-3` |
| Modifications CSS non visibles | Forcer le rechargement : `Cmd + Shift + R` (macOS) ou `Ctrl + F5` (Windows) |

## Validation

- HTML : https://validator.w3.org
- CSS : https://jigsaw.w3.org/css-validator

## Déploiement

Hébergement sur un serveur mutualisé (FTP ou gestionnaire de fichiers).

- URL publique : _à compléter_
