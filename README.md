# Nuit européenne des musées 2026 — Occitanie

Application web qui affiche les événements de la Nuit européenne des musées 2026 en Occitanie, à partir de l'API OpenAgenda.

---

## Structure du projet

```
villa-nova/
├── index.html            → Page principale (liste des événements)
├── style.css             → CSS compilé (généré automatiquement par SASS)
├── style.css.map         → Fichier de debug SASS (généré automatiquement)
├── sass/
│   └── style.scss        → Source SASS (le fichier qu'on édite)
├── js/
│   ├── script.js         → JS de la page principale
│   └── detail.js         → JS de la page de détail
├── pages/
│   └── event-detail.html → Page de détail d'un événement
├── package.json          → Config Node.js (dépendances)
└── README.md             → Ce fichier
```

Pour compiler le SASS en CSS :
```bash
npx sass sass/style.scss style.css
```

Pour compiler automatiquement à chaque modification :
```bash
npx sass --watch sass/style.scss style.css
```

---

## La sémantique HTML

La **sémantique HTML** consiste à utiliser les balises qui correspondent au vrai sens du contenu, pas juste à sa mise en page. Cela aide les moteurs de recherche, les lecteurs d'écran et les autres développeurs à comprendre la structure de la page.

### Les balises utilisées dans ce projet

#### `<nav>`
Représente une **zone de navigation**. Elle contient les liens principaux du site (menu, logo). Les lecteurs d'écran annoncent aux utilisateurs qu'ils entrent dans une zone de navigation.

```html
<nav class="navbar">
  <a href="../index.html" class="navbar__brand">Nuit européenne des musées 2026</a>
  <ul class="navbar__links">
    <li><a href="../index.html">Événements</a></li>
  </ul>
</nav>
```

#### `<main>`
Représente le **contenu principal** de la page. Il ne doit y en avoir qu'un seul par page. Le contenu qui se répète sur plusieurs pages (navbar, footer) n'est pas dans `<main>`.

```html
<main class="main">
  <section id="events" class="events"></section>
</main>
```

#### `<section>`
Représente une **section thématique** du contenu. Ici elle regroupe tous les événements. L'attribut `aria-live="polite"` indique aux lecteurs d'écran d'annoncer les changements de contenu (utile quand les cartes se chargent dynamiquement).

```html
<section id="events" class="events" aria-live="polite"></section>
```

#### `<article>`
Représente un **élément autonome et réutilisable** — ici chaque carte d'événement. Un `<article>` doit avoir du sens tout seul, en dehors de son contexte.

```html
const card = document.createElement("article");
card.classList.add("card");
```

#### `<header>` et `<footer>`
- `<header>` → en-tête de la page (logo, titre, navigation)
- `<footer>` → pied de page (informations légales, copyright)

#### `<h1>`, `<h2>`
Les titres créent une **hiérarchie** dans la page. `<h1>` est le titre principal (un seul par page), `<h2>` sont les titres de second niveau (ici les titres de chaque événement).

**Mauvais exemple :**
```html
<div class="gros-titre">Mon titre</div>  <!-- ❌ pas sémantique -->
```

**Bon exemple :**
```html
<h1 class="detail__title">Mon titre</h1>  <!-- ✅ sémantique -->
```

---

## L'accessibilité et les règles WCAG

Les **WCAG** (Web Content Accessibility Guidelines) sont des règles internationales pour rendre le web accessible à tous, y compris les personnes avec des handicaps visuels, moteurs ou cognitifs. Il existe 3 niveaux : A, AA, AAA.

### Ce qui est mis en place dans ce projet

#### 1. L'attribut `lang` sur `<html>`
```html
<html lang="fr">
```
Il indique la langue de la page. Les lecteurs d'écran utilisent cette information pour prononcer correctement le contenu. **WCAG 3.1.1 — Niveau A.**

#### 2. Le `meta viewport`
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
Sans cette ligne, les navigateurs mobiles zooment pour afficher la page comme sur un écran desktop, ce qui rend le texte illisible. **WCAG 1.4.4 — Niveau AA.**

#### 3. L'attribut `alt` sur les images
```html
<img src="..." alt="Titre de l'événement">
```
Le texte alternatif décrit l'image aux personnes qui ne peuvent pas la voir (lecteurs d'écran, images qui ne se chargent pas). **WCAG 1.1.1 — Niveau A.**

#### 4. L'attribut `tabindex="0"` sur les cartes
```js
card.setAttribute("tabindex", "0");
```
Par défaut, seuls les liens et boutons sont accessibles au clavier (touche Tab). En ajoutant `tabindex="0"` sur les cartes `<article>`, on les rend navigables au clavier. **WCAG 2.1.1 — Niveau A.**

#### 5. L'événement `keypress` sur les cartes
```js
card.addEventListener("keypress", (e) => {
  if (e.key === "Enter") card.click();
});
```
Les utilisateurs qui naviguent au clavier s'attendent à pouvoir valider avec la touche Entrée, comme avec un clic souris. **WCAG 2.1.1 — Niveau A.**

#### 6. Le style `focus`
```scss
&:focus {
  outline: 3px solid $primary;
  outline-offset: 2px;
}
```
Quand un élément est sélectionné au clavier, un contour visible apparaît. Ne jamais supprimer `outline: none` sans le remplacer. **WCAG 2.4.7 — Niveau AA.**

#### 7. `aria-live="polite"` sur la section des événements
```html
<section id="events" class="events" aria-live="polite"></section>
```
Quand le contenu de cette section change (chargement des événements), les lecteurs d'écran l'annoncent automatiquement à l'utilisateur. `polite` signifie qu'il attend la fin de l'action en cours avant d'annoncer. **WCAG 4.1.3 — Niveau AA.**

---

## SASS

**SASS** (Syntactically Awesome Style Sheets) est un langage qui étend CSS avec des fonctionnalités supplémentaires. Le navigateur ne comprend pas le SASS directement — il faut le **compiler** en CSS.

### Les variables

Au lieu de répéter la même couleur ou valeur partout, on la stocke dans une variable et on l'utilise à plusieurs endroits. Si on veut changer la couleur principale, on n'a qu'un seul endroit à modifier.

```scss
$primary: #1a1a4e;   // on définit la variable
$radius:  10px;

.card {
  border-radius: $radius;   // on utilise la variable
  color: $primary;
}
```

### L'imbrication (nesting)

En CSS classique, on doit réécrire le sélecteur parent à chaque fois. En SASS, on peut **imbriquer** les sélecteurs pour éviter les répétitions. Le `&` représente le sélecteur parent.

**CSS classique :**
```css
.card { ... }
.card:hover { ... }
.card__title { ... }
.card__image { ... }
```

**SASS avec imbrication :**
```scss
.card {
  ...

  &:hover { ... }       /* devient .card:hover */

  &__title { ... }      /* devient .card__title */

  &__image { ... }      /* devient .card__image */
}
```

### La méthodologie BEM

**BEM** (Block Element Modifier) est une convention de nommage des classes CSS :
- **Block** → le composant principal : `.card`
- **Element** → une partie du composant : `.card__title`, `.card__image`
- **Modifier** → une variante : `.main--centered`

```html
<article class="card">                        <!-- Block -->
  <img class="card__image" ...>              <!-- Element -->
  <div class="card__body">                   <!-- Element -->
    <h2 class="card__title">...</h2>         <!-- Element -->
  </div>
</article>

<main class="main main--centered">           <!-- Block + Modifier -->
```

---

## Comprendre le JSON

### Qu'est-ce que le JSON ?

Le **JSON** (JavaScript Object Notation) est un format de données texte universel. Quand on interroge une API, elle nous répond en JSON. C'est une suite de **clés** et de **valeurs**, organisées en objets `{ }` et en tableaux `[ ]`.

### Le JSON réel reçu par notre API

Voici un exemple d'événement tel que l'API OpenAgenda nous le renvoie :

```json
{
  "uid": 19666590,
  "title": {
    "fr": "« La classe, l'oeuvre ! » - Confidences précolombiennes",
    "en": "\"La classe, l'œuvre!\" – Pre-Columbian Confidences"
  },
  "description": {
    "fr": "Des élèves de sixième du Collège Lucie Aubrac d'Aix-en-Provence présentent les collections préhispaniques exposées dans l'exposition permanente du musée."
  },
  "dateRange": {
    "fr": "Samedi 23 mai, 10h00, 14h00"
  },
  "firstTiming": {
    "begin": "2026-05-23T10:00:00.000+02:00",
    "end":   "2026-05-23T12:00:00.000+02:00"
  },
  "image": {
    "filename": "60b99eb01c7f4819916d44aedfa39a0e.base.image.jpg",
    "base": "https://cdn.openagenda.com/main/"
  },
  "imageCredits": "©Musée des Amériques-Auch",
  "location": {
    "name":      "Musée des Amériques",
    "city":      "Auch",
    "address":   "Rue Gilbert Bregail, 32000 Auch, France",
    "latitude":  43.647371,
    "longitude": 0.588349
  },
  "status": 1,
  "attendanceMode": 1
}
```

### Décrypter la structure

Le JSON est **imbriqué** : certaines valeurs sont elles-mêmes des objets. Par exemple :

- `title` est un objet qui contient plusieurs traductions (`fr`, `en`...)
- `location` est un objet qui regroupe toutes les infos du lieu
- `image` est un objet qui contient le nom du fichier et l'URL de base séparément

```
data (objet racine)
│
├── events (tableau de 20 événements)
│   ├── [0] (premier événement)
│   │   ├── uid            → 19666590
│   │   ├── title
│   │   │   └── fr         → "« La classe, l'oeuvre ! »..."
│   │   ├── description
│   │   │   └── fr         → "Des élèves de sixième..."
│   │   ├── dateRange
│   │   │   └── fr         → "Samedi 23 mai, 10h00, 14h00"
│   │   ├── image
│   │   │   ├── base       → "https://cdn.openagenda.com/main/"
│   │   │   └── filename   → "60b99eb0...jpg"
│   │   └── location
│   │       ├── name       → "Musée des Amériques"
│   │       ├── city       → "Auch"
│   │       └── address    → "Rue Gilbert Bregail..."
│   ├── [1] (deuxième événement)
│   └── ... (jusqu'à [19])
```

### Comment accéder aux données en JavaScript

Pour accéder à une valeur dans un objet JSON, on utilise le **point** `.` :

```js
// Accéder au titre en français
data.events[0].title.fr
// → "« La classe, l'oeuvre ! » - Confidences précolombiennes"

// Accéder au nom du lieu
data.events[0].location.name
// → "Musée des Amériques"

// Accéder à la ville
data.events[0].location.city
// → "Auch"

// Accéder à la date en français
data.events[0].dateRange.fr
// → "Samedi 23 mai, 10h00, 14h00"
```

Pour construire l'URL complète de l'image, on **concatène** `base` et `filename` :

```js
// image.base   → "https://cdn.openagenda.com/main/"
// image.filename → "60b99eb01c7f4819916d44aedfa39a0e.base.image.jpg"

const imageUrl = event.image.base + event.image.filename;
// → "https://cdn.openagenda.com/main/60b99eb01c7f4819916d44aedfa39a0e.base.image.jpg"
```

### Le chaînage optionnel `?.`

Certains événements peuvent ne pas avoir d'image, de description, ou de lieu. Si on essaie d'accéder à une propriété d'une valeur qui n'existe pas, JavaScript génère une erreur :

```js
event.location.name   // ❌ erreur si location est absent

event.location?.name  // ✅ retourne undefined si location est absent, sans erreur
```

On peut aussi définir une valeur par défaut avec `||` :

```js
event.location?.name || "Lieu inconnu"
// → si name existe : affiche le nom
// → si name est absent : affiche "Lieu inconnu"
```

### Comment on affiche les données dans la page

Une fois les données reçues, on les injecte dans le HTML grâce à `innerHTML` et aux **template literals** (les backticks `` ` `` ) :

```js
// Dans script.js — pour chaque événement on crée une carte
card.innerHTML = `
  <img class="card__image" src="${event.image.base + event.image.filename}" alt="${event.title.fr}">
  <div class="card__body">
    <h2 class="card__title">${event.title.fr}</h2>
    <p class="card__date">${event.dateRange?.fr || ""}</p>
    <p class="card__location">${event.location?.name || "Lieu inconnu"} — ${event.location?.city || ""}</p>
  </div>
`;
```

```js
// Dans detail.js — pour la page de détail
container.innerHTML = `
  <img class="detail__image" src="${event.image.base + event.image.filename}" alt="${event.title.fr}">
  <h1 class="detail__title">${event.title.fr}</h1>
  <p class="detail__date">${event.dateRange?.fr || ""}</p>
  <p class="detail__meta"><strong>Lieu :</strong> ${event.location?.name || "Inconnu"} — ${event.location?.city || ""}</p>
  <p class="detail__meta"><strong>Adresse :</strong> ${event.location?.address || ""}</p>
  <p class="detail__desc">${event.description?.fr || "Pas de description"}</p>
`;
```

`${ }` à l'intérieur des backticks permet d'insérer la valeur d'une variable ou d'une expression JavaScript directement dans le HTML généré.

### Visualiser le JSON reçu

Pour inspecter le JSON brut reçu par l'API, on utilise `console.log` dans le code :

```js
const data = await res.json();
console.log(data); // → affiche l'objet complet dans la console (F12)
```

Dans la console du navigateur (F12 > Console), on peut dérouler l'objet pour explorer toutes ses propriétés et comprendre exactement ce que l'API renvoie.

### Comment fonctionne `fetch` ?

`fetch` est une fonction JavaScript qui envoie une requête à une URL et attend la réponse. Comme la réponse peut prendre du temps (réseau, serveur...), on utilise `async/await` pour attendre sans bloquer le reste du code.

```js
async function fetchEvents() {
  try {
    // 1. On envoie la requête à l'API
    const res = await fetch(API_URL);

    // 2. On convertit la réponse en objet JavaScript
    const data = await res.json();

    // 3. On affiche les événements
    displayEvents(data.events);

  } catch (err) {
    // Si une erreur se produit (pas de réseau, serveur indisponible...)
    console.error(err);
    container.innerText = "Erreur de chargement";
  }
}
```

- **`async`** → indique que la fonction contient des opérations asynchrones (qui prennent du temps)
- **`await`** → met en pause l'exécution jusqu'à ce que la promesse soit résolue
- **`try/catch`** → si une erreur se produit dans le bloc `try`, elle est interceptée par `catch` au lieu de faire planter l'application
- **`.json()`** → convertit la réponse texte en objet JavaScript utilisable

### L'URL de l'API

```js
const API_URL = "https://api.openagenda.com/v2/agendas/1282232/events?key=...&relative[0]=current&relative[1]=upcoming";
```

L'URL contient des **paramètres de requête** (après le `?`) :
- `key=...` → la clé d'authentification
- `relative[0]=current` → événements en cours
- `relative[1]=upcoming` → événements à venir

---

## Les paramètres d'URL

Quand on clique sur une carte, on navigue vers la page de détail en passant l'identifiant de l'événement dans l'URL :

```js
window.location.href = `pages/event-detail.html?id=${event.uid}`;
// Exemple : pages/event-detail.html?id=19666590
```

La partie `?id=19666590` s'appelle un **query string** (paramètre d'URL).

Dans `detail.js`, on récupère cet identifiant pour savoir quel événement afficher :

```js
// URLSearchParams analyse tout ce qui est après le "?" dans l'URL
const params = new URLSearchParams(window.location.search);

// On récupère la valeur du paramètre "id"
const id = params.get("id");  // → "19666590"

// On utilise cet id dans l'URL de l'API
const API_URL = `https://api.openagenda.com/v2/agendas/1282232/events/${id}?key=...`;
```

---

## La boucle `forEach`

`forEach` est une méthode des tableaux (arrays) qui exécute une fonction pour **chaque élément** du tableau, un par un.

### Syntaxe

```js
tableau.forEach(element => {
  // code exécuté pour chaque élément
});
```

### Dans notre projet

```js
// data.events est un tableau de 20 événements
// Pour chaque événement, on crée une carte HTML

data.events.forEach(event => {
  // "event" représente l'événement en cours (change à chaque itération)

  const card = document.createElement("article"); // on crée une balise <article>
  card.classList.add("card");                      // on lui ajoute la classe "card"

  card.innerHTML = `
    <h2 class="card__title">${event.title.fr}</h2>
    <p class="card__location">${event.location?.name}</p>
  `;

  container.appendChild(card); // on ajoute la carte dans la page
});
```

### Le chaînage optionnel `?.`

```js
event.location?.name
```

Le `?.` (optional chaining) vérifie si `location` existe avant d'accéder à `name`. Si `location` est `undefined` ou `null`, au lieu de faire planter le code, il retourne simplement `undefined`.

```js
// Sans ?.  → erreur si location est null
event.location.name  // ❌ TypeError si location est null

// Avec ?.  → retourne undefined si location est null
event.location?.name  // ✅ sécurisé
```

---

## Les événements JavaScript

Les **événements** permettent d'écouter les actions de l'utilisateur (clic, touche clavier, déplacement de la souris...) et d'exécuter du code en réponse.

### `addEventListener`

```js
element.addEventListener("type_d_evenement", fonction);
```

- **Premier argument** → le type d'événement à écouter
- **Deuxième argument** → la fonction à exécuter quand l'événement se produit

### Les événements utilisés dans ce projet

#### Clic sur une carte
```js
card.addEventListener("click", () => {
  // Redirige vers la page de détail avec l'id de l'événement
  window.location.href = `pages/event-detail.html?id=${event.uid}`;
});
```

`() => { ... }` est une **fonction fléchée** (arrow function) — c'est une façon courte d'écrire une fonction anonyme.

#### Navigation clavier (touche Entrée)
```js
card.addEventListener("keypress", (e) => {
  // "e" est l'objet événement — il contient des infos sur ce qui s'est passé
  // e.key contient le nom de la touche appuyée
  if (e.key === "Enter") card.click(); // simule un clic si on appuie sur Entrée
});
```

### Différence entre les types d'événements courants

| Événement | Se déclenche quand... |
|-----------|----------------------|
| `click` | L'utilisateur clique sur l'élément |
| `keypress` | L'utilisateur appuie sur une touche |
| `input` | La valeur d'un champ change |
| `submit` | Un formulaire est soumis |
| `load` | La page a fini de charger |
| `mouseover` | La souris passe sur l'élément |

---

## Les template literals

Dans le projet on utilise beaucoup les **template literals** (chaînes avec backticks) pour construire du HTML dynamiquement :

```js
// Guillemets classiques → concaténation lourde
"<h2>" + event.title.fr + "</h2>"

// Template literal → plus lisible
`<h2>${event.title.fr}</h2>`
```

`${ }` permet d'insérer n'importe quelle expression JavaScript directement dans la chaîne.

On peut aussi s'en servir pour les conditions en ligne avec l'opérateur ternaire `condition ? si_vrai : si_faux` :

```js
// Si l'image existe, on affiche la balise <img>, sinon rien
${imageUrl ? `<img src="${imageUrl}" alt="${event.title.fr}">` : ""}
```

---

## Récapitulatif des technologies

| Technologie | Rôle |
|-------------|------|
| HTML sémantique | Structure et sens du contenu |
| SASS | Styles organisés et maintenables |
| JavaScript | Dynamisme, fetch API, affichage des données |
| OpenAgenda API | Source des données des événements |
| WCAG | Règles d'accessibilité |
| BEM | Convention de nommage des classes CSS |
