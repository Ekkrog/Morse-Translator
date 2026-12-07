# Morse Translator

![Illustration du projet](morse.png)

Traducteur dans les deux sens entre le texte et le code morse, dans le navigateur. Projet réalisé à Ada Tech School pour travailler la logique JavaScript, la manipulation du DOM et les tests automatisés.

## Fonctionnalités

- **Texte → morse** : chaque lettre est convertie en morse, les lettres sont séparées par un espace et les mots par `/`.
- **Morse → texte** : la chaîne morse est découpée puis retraduite, avec une majuscule en début de phrase.
- **Caractères inconnus** : un caractère sans équivalent (ponctuation, accent) devient `?` à l'encodage. Un code morse inconnu affiche un message d'erreur au lieu de faire planter la page.

Exemple : `Hello, world` → `.... . .-.. .-.. --- ? / .-- --- .-. .-.. -..`

## Stack

- JavaScript (modules ES), HTML, CSS
- [Vitest](https://vitest.dev/) pour les tests unitaires

## Organisation du code

| Fichier | Rôle |
|---|---|
| `script.js` | Logique pure : découpage, dictionnaires, `encode()` et `decode()` |
| `DOM.js` | Interface : champs de saisie, boutons et affichage des résultats |
| `script.test.js` | Tests unitaires de chaque fonction de `script.js` |
| `index.html`, `style.css` | Structure et mise en forme de la page |

La logique est séparée de l'interface, ce qui permet de tester chaque fonction de traduction sans navigateur.

## Lancer le projet

```bash
git clone https://github.com/Ekkrog/Morse-Translator.git
cd Morse-Translator
npm install
```

- **Utiliser l'application** : ouvrir `index.html` avec un serveur local, par exemple l'extension Live Server de VS Code. Les modules ES ne se chargent pas en ouvrant le fichier directement.
- **Lancer les tests** :
  ```bash
  npm test
  ```
