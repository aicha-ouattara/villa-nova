# 🗓️ Connexion à l'API OpenAgenda — Guide de démarrage

Ce guide décrit les étapes pour accéder aux données d'un agenda via l'API OpenAgenda.

---

## Étape 1 — S'inscrire sur OpenAgenda

1. Rendez-vous sur [openagenda.com](https://openagenda.com)
2. Créez un compte (ou connectez-vous si vous en avez déjà un)
3. Une fois connecté, vous arrivez sur votre tableau de bord avec la liste des agendas disponibles

---

## Étape 2 — Choisir un agenda / événement

1. Depuis le tableau de bord, parcourez les agendas ouverts à la contribution
2. Cliquez sur **"QQQqÇÞÇÞVoir"** à côté de l'agenda qui vous intéresse (ex : *Rendez-vous aux jardins 2026 : Centre-Val de Loire*)
3. Vous accédez à la page de l'agenda avec la liste de ses événements

---

## Étape 3 — Récupérer l'URL de l'API (JSON)

1. Sur la page de l'agenda, cliquez sur le bouton **"Exporter"**
2. Dans la fenêtre qui s'ouvre, sélectionnez la section **"JSON / API"**
3. Notez que l'option **"Exporter la sélection en cours"** ou **"Exporter tous les événements"** est disponible
4. Cochez éventuellement **"Utiliser le format détaillé"** selon vos besoins
5. L'URL de l'API s'affiche sous cette forme :

```
https://api.openagenda.com/v2/agendas/{ID_AGENDA}/events?relative%5B0%5D=...
```

6. Cliquez sur **"Copier"** pour copier l'URL dans votre presse-papier

> ⚠️ **Note :** *L'utilisation de l'API nécessite une authentification* (indiqué dans l'interface).

---

## Étape 4 — Obtenir sa clé API

1. Cliquez sur votre nom en haut à droite, puis accédez à **"Paramètres"** (`openagenda.com/settings`)
2. Sur la page **"Paramètres du compte"**, repérez la ligne **"Clés API"**
3. Cliquez sur **"Voir vos clés API"**
4. Copiez votre clé API publique (et/ou secrète selon l'usage)

---

## Exemple d'appel API

Une fois l'URL et la clé en main, vous pouvez interroger l'API ainsi :

```bash
curl "https://api.openagenda.com/v2/agendas/{ID_AGENDA}/events" \
  -H "x-api-key: VOTRE_CLÉ_API"
```

Ou en JavaScript (fetch) :

```javascript
const response = await fetch(
  "https://api.openagenda.com/v2/agendas/{ID_AGENDA}/events",
  {
    headers: {
      "x-api-key": "VOTRE_CLÉ_API"
    }
  }
);
const data = await response.json();
console.log(data);
```

---

## Résumé des étapes

| # | Étape | Où |
|---|-------|----|
| 1 | S'inscrire / se connecter | `openagenda.com` |
| 2 | Choisir un agenda et un événement | Tableau de bord |
| 3 | Copier l'URL API via "Exporter > JSON / API" | Page de l'agenda |
| 4 | Récupérer sa clé API | `openagenda.com/settings` |

---

## Ressources

- 📖 Documentation officielle : [https://api.openagenda.com](https://api.openagenda.com)
- 🌐 Site OpenAgenda : [https://openagenda.com](https://openagenda.com)