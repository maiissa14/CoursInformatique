## Programme 1re année (lignes 203-226)

```
2.1     Méthodes de programmation et analyse des algorithmes
On formalise par des leçons et travaux pratiques le travail entrepris au premier semestre concernant la disci-
pline et les méthodes de programmation.
Même si on ne prouve pas systématiquement tous les algorithmes, on dégage l’idée qu’un algorithme doit se
prouver et que sa programmation doit se tester.

 Notions                                              Commentaires
 Instruction et expression. Effet de bord.            On peut signaler par exemple que le fait que l’affectation soit une
                                                      instruction est un choix des concepteurs du langage Python et
                                                      en expliquer les conséquences.
 Spécification des données attendues en               On entraîne les étudiants à accompagner leurs programmes et
 entrée, et fournies en sortie/retour.                leurs fonctions d’une spécification. Les signatures des fonctions
                                                      sont toujours précisées.
 Annotation d’un bloc d’instructions                  Ces annotations se font à l’aide de commentaires.
 par une précondition, une postcondi-
 tion, une propriété invariante.
 Assertion.                                           L’utilisation d’assertions est encouragée par exemple pour vali-
                                                      der des entrées. La levée d’une assertion entraîne l’arrêt du pro-
                                                      gramme. Ni la définition ni le rattrapage des exceptions ne sont
                                                      au programme.
 Explicitation et justification des choix             Les parties complexes de codes ou d’algorithmes font l’objet de
 de conception ou programmation.                      commentaires qui l’éclairent en évitant la paraphrase. Le choix
                                                      des collections employées (par exemple, liste ou dictionnaire)
                                                      est un choix éclairé.
```

## Programme 1re année (lignes 235-240)

```
 Jeu de tests associé à un programme.                 Il n’est pas attendu de connaissances sur la génération automa-
                                                      tique de jeux de tests ; un étudiant doit savoir écrire un jeu de
                                                      tests à la main, donnant à la fois des entrées et les sorties cor-
                                                      respondantes attendues. On sensibilise, par des exemples, à la
                                                      notion de partitionnement des domaines d’entrée et au test des
                                                      limites.
```

## Programme 1re année (lignes 315-361)

```
A     Langage Python
Cette annexe liste limitativement les éléments du langage Python (version 3 ou supérieure) dont la connais-
sance est exigible des étudiants. Aucun concept sous-jacent n’est exigible au titre de la présente annexe.
Aucune connaissance sur un module particulier n’est exigible des étudiants.
Toute utilisation d’autres éléments du langage que ceux que liste cette annexe, ou d’une fonction d’un mo-
dule, doit obligatoirement être accompagnée de la documentation utile, sans que puisse être attendue une
quelconque maîtrise par les étudiants de ces éléments.

Traits généraux
    — Typage dynamique : l’interpréteur détermine le type à la volée lors de l’exécution du code.
    — Principe d’indentation.
    — Portée lexicale : lorsqu’une expression fait référence à une variable à l’intérieur d’une fonction, Python
      cherche la valeur définie à l’intérieur de la fonction et à défaut la valeur dans l’espace global du module.
    — Appel de fonction par valeur : l’exécution de 𝑓(𝑥)évalue d’abord 𝑥 puis exécute 𝑓 avec la valeur calcu-
      lée.

Types de base
    — Opérations sur les entiers (int) : +, -, *, //, **, % avec des opérandes positifs.
    — Opérations sur les flottants (float) : +, -, *, /, **.
    — Opérations sur les booléens (bool) : not, or, and (et leur caractère paresseux).
    — Comparaisons ==, !=, <, >, <=, >=.

Types structurés
    — Structures indicées immuables (chaînes, tuples) : len, accès par indice positif valide, concaténation
      +, répétition *, tranche.
    — Listes : création par compréhension [𝑒 for 𝑥 in 𝑠], par [𝑒] * 𝑛, par append successifs ; len, ac-
      cès par indice positif valide ; concaténation +, extraction de tranche, copie (y compris son caractère
      superficiel) ; pop en dernière position.
    — Dictionnaires : création {𝑐1 : 𝑣1 , …, 𝑐𝑛 : 𝑣𝑛 }, accès, insertion, présence d’une clé 𝑘 in 𝑑, len,
      copy.

Structures de contrôle
    — Instruction d’affectation avec =. Dépaquetage de tuples.
    — Instruction conditionnelle : if, elif, else.
    — Boucle while (sans else). break, return dans un corps de boucle.
    — Boucle for (sans else) et itération sur range(𝑎, 𝑏), une chaîne, un tuple, une liste, un dictionnaire
      au travers des méthodes keys et items.
    — Définition d’une fonction def 𝑓(𝑝1 , …, 𝑝𝑛 ), return.

Divers
    — Introduction d’un commentaire avec #.
    — Utilisation simple de print, sans paramètre facultatif.
    — Importation de modules avec import module, import module as alias, from module import 𝑓, 𝑔, …

    — Manipulation de fichiers texte (la documentation utile de ces fonctions doit être rappelée ; tout pro-
      blème relatif aux encodages est éludé) : open, read, readline, readlines, split, write, close.
    — Assertion : assert (sans message d’erreur).
```

# Autres mentions

## Programme 1re année (lignes 153-154)

```
Aucune connaissance relative aux modules éventuellement rencontrés lors de ces séances n’est exigible des
étudiants.
```

## Programme 1re année (lignes 168-169)

```
 Utilisation de modules, de biblio-                   Lecture d’un fichier de données simples. Calculs statistiques sur
 thèques.                                             ces données. Représentation graphique (histogrammes, etc.).
```

## Programme 1re année (lignes 273-275)

```
 Précision des calculs en flottants.                  On insiste sur les limites de précision dans le calcul avec des flot-
                                                      tants, en particulier pour les comparaisons. Le comparatif des
                                                      différents modes d’arrondi n’est pas au programme.
```
