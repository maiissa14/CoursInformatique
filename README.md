# Bibliothèque d'informatique — CPGE

## [Ouvrir la bibliothèque](https://maiissa14.github.io/CoursInformatique/)

Des cours d'informatique approfondis, rangés par matière sur une étagère en 3D, que l'on feuillette comme de vrais livres.
Même fonctionnement que ma [bibliothèque de mathématiques](https://github.com/maiissa14/CoursMaths), adapté aux algorithmes et aux programmes.

| | |
|---|---|
| **Niveau** | Programme d'informatique commune des classes préparatoires (MPSI, PCSI, PTSI, MP, PC, PSI, PT), avec des compléments |
| **Langages** | Python et SQL, avec un peu de Scilab |
| **En ligne** | 1 cours : Écrire un programme ; [18 chapitres prévus](systeme/suivi%20chapitres%20faits%20et%20manquants) |
| **Outils** | LaTeX, Python, GitHub, Claude Code |

## Fabriquer un cours

1. Déposer les sources (un `.zip`, ou des `.md` avec leurs images) dans `sources/<nom_du_chapitre>/` : GitHub les range tout seul.
2. Facultatif : ajouter une ligne dans `systeme/outils/rangement.txt` pour choisir la matière et le titre du livre.
3. Dans Claude Code, sur ce dépôt :

   ```
   Suis prompts/PILOTE_COORDINATEUR.md. Chapitre : plus_courts_chemins. Titre : Plus courts chemins. Niveau : 1.
   ```

   Niveau : `1` = 1re année, `2` = 2e année, `1/2` = les deux.
4. Le PDF est fabriqué et rangé dans `bibliotheque/`. Lire ensuite `cours/<chapitre>/travail/bilan.md` : questions, corrections, étapes ajoutées.

```mermaid
flowchart LR
    S["Sources"] --> A1["Rangement (scripts)"]
    A1 --> A2["Lecture croisée et plan"]
    A2 --> A3["Rédaction par partie"]
    A3 --> A4["Contrôle et exécution des programmes (scripts)"]
    A4 --> A5["Correction des erreurs"]
    A5 --> A6["PDF et bilan (GitHub Actions)"]
```

## Ce que contient un cours

- les attendus du programme officiel ;
- les définitions et les algorithmes : entrée, sortie, idée, programme, coût ;
- les preuves de terminaison, de correction et de complexité données par les sources, en annexe ;
- des exemples corrigés, des traces d'exécution et des fiches de méthodes ;
- les figures des sources, et des renvois entre le cours, les preuves et les exemples.

Les programmes sont recopiés des sources, puis exécutés avec des tests avant la publication. Un programme faux est
signalé, corrigé avec une mention dans le cours, et listé dans le bilan.

## Organisation du dépôt

| Dossier | Contenu |
|---|---|
| `sources/` | Documents de départ, un dossier par chapitre |
| `bibliotheque/` | PDF publiés, un dossier par matière |
| `cours/` | Cours rédigés en LaTeX ; les programmes sont dans `latex/codes/` |
| `prompts/` | Consignes des agents |
| `systeme/` | Scripts, programme officiel, site de la bibliothèque |

## Gérer la bibliothèque

Dans [`bibliotheque/`](bibliotheque/), **un dossier est une matière, un PDF est un livre** dont le titre est le nom du fichier.

| Pour | Sur GitHub |
|---|---|
| Ajouter un cours | Ouvrir le dossier de la matière, puis **Add file → Upload files** |
| Mettre à jour un cours | Déposer le nouveau PDF au même endroit avec **exactement le même nom** |
| Retirer un cours | Ouvrir le PDF, puis **··· → Delete file** |
| Créer une matière | Dans `bibliotheque/`, **Add file → Create new file**, et taper `8 - Réseaux/.gitkeep` |
| Changer le titre ou le nom affiché | Modifier `bibliotheque/titre.txt` (ligne 1 : titre, ligne 2 : nom) |

Le numéro devant le nom du dossier fixe l'ordre et ne s'affiche pas. Les couleurs et les emblèmes sont dans
`systeme/site/js/matieres.js`. Après validation sur la branche `main`, le site se met à jour en quelques minutes.

### Mise en service (une seule fois)

**Settings → Pages → Build and deployment → Source : GitHub Actions**, puis **Actions → Publier la bibliothèque → Run workflow**.
Avec un compte GitHub gratuit, le dépôt doit être public.

## Crédit

Le site de la bibliothèque est adapté de [Folio](https://proclus381.github.io/folio/), de
[proclus381](https://github.com/proclus381/folio), avec son accord. Les bibliothèques et polices incluses gardent
leurs licences (dans `systeme/site/vendor/` et `systeme/site/fonts/`).
