# FloraDesk 🌿

FloraDesk est une application web pour gérer les plantes d'une pépinière. C'est un projet que je réalise pendant ma formation de développeur web.

> Projet en cours (du 30/11/2026 au 04/12/2026).

## Ce que l'application doit faire

- Afficher les plantes depuis un fichier JSON
- Ajouter, modifier et supprimer une plante
- Vérifier le formulaire avec des Regex
- Afficher « Stock critique » quand la quantité est de 5 ou moins
- Calculer le nombre de références, la quantité totale et la valeur du stock
- Rechercher, filtrer et trier les plantes
- Afficher la météo d'une ville avec un conseil d'entretien
- Afficher un message en cas de chargement, de liste vide ou d'erreur
- S'adapter au mobile, à la tablette et à l'ordinateur

## Technologies utilisées

- HTML
- CSS
- JavaScript (sans framework)
- API Open-Meteo pour la météo

## Comment lancer le projet

1. Télécharger ou cloner le projet
2. Ouvrir le dossier dans VS Code
3. Lancer `index.html` avec l'extension **Live Server**

## Exemple de plante

```json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 46,
  "price": 15,
  "image": "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80"
}
```

## Ce que j'apprends avec ce projet

- Manipuler le DOM
- Travailler avec un tableau d'objets
- Utiliser `fetch` avec `async` / `await`
- Gérer les erreurs avec `try` / `catch`
- Utiliser Git, GitHub et Jira

## Auteur

YASSINE GAMRANI