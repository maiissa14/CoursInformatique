# Dossier de la partie I

## Plan

I. Expressions, instructions et structures de contrôle
  A. Expressions et types de base
    1. Expression
    2. Division euclidienne
    3. Types de base, comparaisons et booléens
  B. Instructions
    1. Instruction simple, instruction composée
    2. Affectation
    3. Expression ou instruction : conséquences des choix de Python
  C. Structures de contrôle
    1. Branchement conditionnel
    2. Boucle while
    3. Boucle for
  D. Séquences
    1. Opérations communes
    2. Listes
  E. Écrire une boucle
    1. Parcourir une liste
    2. Créer une liste
    3. Choisir entre while et for
    4. Calculer une somme
    5. Écrire une boucle while
II. Fonctions, modules et fichiers
III. Spécifier, annoter, contrôler et tester
IV. Programmation orientée objet

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| I, II | liste quelconque dans une explication | `L` | - |
| I | séquences dans les opérations communes | `s` et `t` | - |
| I | numéro d'un élément, bornes d'une tranche et pas | `i`, `j`, `k` | - |
| I | division euclidienne | $a = bq + r$ | - |
| I | variable aléatoire et son espérance | $X$, $\mathbb{E}(X)$ | - |
| global | noms propres à un programme | ceux de la source | - |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | I | R2, R12, R19, R20 | Convention de L2 : une expression est une instruction particulière, la seule qui ait une valeur. La phrase de L3 « une instruction ne donne pas de valeur » s'écrit donc « excepté les expressions » |
| D8 | toutes | toutes | Ne pas recopier les renvois au livre d'origine (exercice 8.10, chapitre 12, section III.3, page 562, chapitre 0) |
| D9 | toutes | toutes | Indices à partir de 0, borne de droite exclue dans range et dans les tranches |
| D11 | I | R44 | Les lignes 414 à 418 sont des débris de la note 1 : seule la définition de la ligne 420 compte |

## Programme officiel (pour latex/attendus.tex)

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

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L3:l126-158 | s et t sont deux séquences du même type ; k, i, j sont des entiers ; le premier élément porte le numéro 0 |
| L3:l142-158 | s est une liste |
| L3:l399-408 | n est un entier naturel et f une fonction définie sur les entiers de 0 à n-1 |

## Énoncés des autres parties (pour les renvois)

R57 définir une fonction avec def
R59 return arrête l'exécution de la fonction
R60 absence de return, return seul
R61 expression lambda
R63 un argument est une variable locale
R68 modifier une variable globale : global
R69 sous-fonction : nonlocal
R79 formes de import et utilisation
R83 random, choice, shuffle
R89 os.getcwd et os.chdir
R92 ouvrir un fichier : open et ses options
R93 écrire et lire : write, readline, read, readlines
R94 fermer un fichier : close
R100 place de la docstring dans une fonction
R140 déclaration d'une classe
R143 méthode constructeur __init__
R147 paramètre par défaut du constructeur (loi de Bernoulli 1/2)
R153 définition d'une méthode ordinaire
R157 ordre de recherche d'une méthode : sous-classe puis classe
R163 méthode spéciale __add__ et opérateur +

## Erreurs des sources déjà repérées

ERREUR | R56 | - | L3 p.10 | commentaire « L[k] à la ligne 7 » | ligne 6 | S += L[k] est la sixième ligne du programme

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | un programme : instructions et commentaires | remarque | L2:l4 | I.A.1 | garder L2 |
| R2 | expression | définition | L2:l10-12,L3:l10 | I.A.1 | mixte |
| R3 | opérations usuelles et fonctions dans une expression | syntaxe | L3:l12 | I.A.1 | garder L3 |
| R4 | deux expressions évaluées | exemple | L3:l14-19 | I.A.1 | garder L3 |
| R5 | division euclidienne généralisée | théorème | L3:l25 | I.A.2 | garder L3 |
| R6 | quotient et reste en Python | syntaxe | L3:l25 | I.A.2 | garder L3 |
| R7 | types de base int, float, complex, bool, NoneType | définition | L3:l29-39 | I.A.3 | garder L3 |
| R8 | erreurs d'arrondi des float et complex | mise en garde | L3:l41-43 | I.A.3 | garder L3 |
| R9 | comparaisons et opérations booléennes | syntaxe | L3:l45 | I.A.3 | garder L3 |
| R10 | comparaisons enchaînées | remarque | L3:l47-49 | I.A.3 | garder L3 |
| R11 | valeur None, fonctions sans résultat | propriété | L3:l52 | I.A.3 | garder L3 |
| R12 | instruction | définition | L2:l24,L3:l58 | I.B.1 | mixte |
| R13 | instruction simple, points-virgules | définition | L2:l26 | I.B.1 | garder L2 |
| R14 | instructions simples : assert, return, break, import | syntaxe | L2:l28-36 | I.B.1 | garder L2 |
| R15 | instruction composée : if, for, while, def | définition | L2:l38 | I.B.1 | garder L2 |
| R16 | affectation et ses trois syntaxes | définition + syntaxe | L2:l14-18,L3:l60 | I.B.2 | mixte |
| R17 | affectation puis utilisation | exemple | L3:l60-66 | I.B.2 | garder L3 |
| R18 | rôles des deux côtés de =, confusion = et == | mise en garde | L3:l68-70 | I.B.2 | garder L3 |
| R19 | expression et affectation sont deux instructions particulières | remarque | L2:l20 | I.B.3 | garder L2 |
| R20 | une instruction n'a pas de valeur, excepté les expressions | propriété | L2:l40 | I.B.3 | garder L2 |
| R21 | erreurs de syntaxe dues à une affectation mise pour une expression | exemple | L2:l42 | I.B.3 | garder L2 |
| R22 | bugs possibles si l'affectation avait une valeur | remarque | L2:l45 | I.B.3 | garder L2 |
| R23 | valeur booléenne de toute expression : valeurs fausses, valeurs vraies | propriété | L2:l47 | I.B.3 | garder L2 |
| R24 | assert not print("!!!!") | exemple | L2:l47 | I.B.3 | garder L2 |
| R25 | raccourcis if x % 2 et while x, difficultés possibles | remarque | L2:l49 | I.B.3 | garder L2 |
| R26 | branchement conditionnel if, else | syntaxe | L3:l72,l80 | I.C.1 | garder L3 |
| R27 | if sans else | exemple | L3:l72-79 | I.C.1 | garder L3 |
| R28 | if avec else | exemple | L3:l80-88 | I.C.1 | garder L3 |
| R29 | boucle, deux types | définition | L3:l92 | I.C.2 | garder L3 |
| R30 | boucle while | syntaxe | L3:l94 | I.C.2 | garder L3 |
| R31 | while : divisions successives par 10 | exemple | L3:l96-104 | I.C.2 | garder L3 |
| R32 | boucle for | syntaxe | L3:l107 | I.C.3 | garder L3 |
| R33 | for avec range(5) | exemple | L3:l109-114 | I.C.3 | garder L3 |
| R34 | séquence : chaînes, tuples, listes | définition | L3:l118-126 | I.D.1 | garder L3 |
| R35 | opérations communes aux séquences | syntaxe | L3:l126-134 | I.D.1 | garder L3 |
| R36 | numéros négatifs | remarque | L3:l136-138 | I.D.1 | garder L3 |
| R37 | extraction avec un pas, bornes omises | syntaxe | L3:l140 | I.D.1 | garder L3 |
| R38 | opérations propres aux listes | syntaxe | L3:l142-150 | I.D.2 | garder L3 |
| R39 | affectation de tranche et extend | remarque | L3:l152-154 | I.D.2 | garder L3 |
| R40 | s + t crée une liste, s += t modifie s | mise en garde | L3:l156-158 | I.D.2 | garder L3 |
| R41 | parcourir une liste, par indices ou par éléments | méthode | L3:l381-385 | I.E.1 | garder L3 |
| R42 | deux éléments successifs : arrêter le parcours à temps | mise en garde | L3:l387-389 | I.E.1 | garder L3 |
| R43 | choix du parcours : somme des termes | exemple | L3:l391-393 | I.E.1 | garder L3 |
| R44 | choix du parcours : espérance d'une variable aléatoire | exemple | L3:l395,l414-420 | I.E.1 | garder L3 |
| R45 | choix du parcours : liste triée | exemple | L3:l397 | I.E.1 | garder L3 |
| R46 | créer une liste de terme général connu | méthode | L3:l399-408 | I.E.2 | garder L3 |
| R47 | liste des carrés par compréhension | exemple | L3:l410-412 | I.E.2 | garder L3 |
| R48 | choisir entre while et for | méthode | L3:l427-428 | I.E.3 | garder L3 |
| R49 | return au milieu d'un for, majorant connu | remarque | L3:l430-432 | I.E.3 | garder L3 |
| R50 | diviseurs d'un entier : for | exemple | L3:l434-436 | I.E.3 | garder L3 |
| R51 | suite récurrente dépassant un seuil : while | exemple | L3:l438 | I.E.3 | garder L3 |
| R52 | présence d'un élément : for et return | exemple | L3:l440 | I.E.3 | garder L3 |
| R53 | calculer une somme | méthode | L3:l446-454 | I.E.4 | garder L3 |
| R54 | ma_somme, moyenne des inverses des carrés | exemple + programme | L3:l456-466 | I.E.4 | à compléter : précondition n entier, n >= 1 |
| R55 | écrire une boucle while | méthode | L3:l472-479 | I.E.5 | garder L3 |
| R56 | plus petit indice de somme partielle atteignant N | exemple + programme | L3:l481-497 | I.E.5 | à compléter : précondition L non vide |

# Extraits des sources

## L2 p. 1, lignes 1-57
<!-- p. 1 -->
## Cours

Après avoir écrit des programmes et réfléchi au rôle de parties de code, il est important d'étudier le contenu avec précision. Un programme est composé d'instructions et de commentaires.

### Instructions

### Expression et affectation

- Une expression est utilisée pour calculer une valeur ou pour appeler une procédure (une fonction qui renvoie la valeur None).

Une expression est composée de noms (ou identifiants), de nombres, de chaînes de caractères, d'éléments séparés par des signes de ponctuation, entourés de parenthèses, de crochets, d'accolades et d'opérateurs. Une expression a une valeur.

- Une $affectation$ est utilisée pour lier un nom à une valeur ou pour modifier un élément d'un objet mutable comme une liste. L'instruction $affecter$ est représentée par le signe =.

La syntaxe est : nom = expression ou nom[i] = expression.

On peut aussi écrire : n1, n2, ..., nk = seq si seq est une séquence à k éléments.

En Python, une expression et une affectation sont deux instructions particulières.

### Instructions

Une instruction est un morceau de code minimal qui produit un effet. Une instruction est exécutée par une machine.

Une instruction simple peut s'écrire sur une seule ligne. On peut en écrire plusieurs séparées par des points-virgules.

Outre l'expression et l'affectation, quelques instructions simples sont :

- affirmer avec assert, qui est suivi d'une expression, (les assertions sont précisées plus loin dans ce chapitre);

- renvoyer avec return, qui est suivi d'une expression et s'emploie uniquement dans une fonction, (une expression peut être un n-uplet écrit sans parenthèse);

- arrêter avec break, mot isolé qui permet d'arrêter une boucle;

- importer avec import, suivi d'un nom de module, (ou de fonction, de constante, appartenant à un module qui est précisé).

Une instruction composée est une instruction sur une ligne terminée par deux-points suivie d'une ou plusieurs instructions indentées : on dispose par exemple de if (qui peut être suivi de elif, de else) pour exécuter des instructions selon une condition, de for et de while pour exécuter des instructions de manière répétée, de def pour définir une fonction.

Excepté les expressions, une instruction n'a pas de valeur. Certaines instructions nécessitent une expression, comme avec le signe =, les mots assert, if, elif, while, qui sont suivis d'une expression, donc d'une valeur. Ces choix de conception du langage Python ont des conséquences à connaître.

En premier lieu, ces choix permettent d'éviter quelques erreurs de programmation qui pourraient passer inaperçues en première lecture. Si par exemple on écrit assert x = 1, ou while x = 0, ou if (assert x > 0), ou return x = 0, cela provoque une erreur de syntaxe et le programme s'arrête. Ce sont des erreurs habituelles chez les novices et qui arrivent aussi simplement lorsqu'on veut écrire trop vite un programme.

<!-- p. 2 -->
Si par contre une instruction comme x = 1 avait une valeur, et si on écrivait while x = 1 par erreur à la place de while x == 1, on pourrait obtenir une boucle infinie (dans ce cas, on finirait par s'en rendre compte). Mais si on écrivait if (x = 1) au lieu de if (x == 1), l'exécution du programme pourrait se poursuivre « normalement ». Et un bug peut-être difficile à déceler surviendrait plus tard.

En deuxième lieu, ces choix donnent de la liberté dans l'écriture et permettent des raccourcis. Les mots if, elif, while, assert doivent être suivis d'une expression. Cette expression n'a pas forcément une valeur booléenne, mais quelle que soit sa valeur, celle-ci est interprétée comme une valeur booléenne. Un exemple complètement artificiel comme assert not print("!!!!") ne provoque pas d'erreur. En effet, print("!!!!") est une expression de valeur None et l'expression not None a pour valeur True. Toute nombre nul et tout conteneur vide est interprété comme une valeur False. C'est donc le cas pour 0, 0.0, "", [], (), {}, et aussi pour None. Toute autre valeur est interprétée comme une valeur True.

Cela permet d'écrire par exemple if x % 2 plutôt que if x % 2 == 1 pour tester si un nombre x est impair, ou while x plutôt que while x != 0 pour poursuivre une boucle tant que x n'est pas nul. Mais attention, cela peut conduire à d'autres types de difficultés et donc de bugs potentiels.

### Effet de bord

On dit qu'une fonction a un effet de bord si son exécution modifie quelques chose en dehors de ce qui est défini dans le corps de la fonction, par exemple un de ses paramètres ou une variable globale définie dans le programme.

Un effet de bord, en anglais side effect, est un effet secondaire qui peut être désiré ou pas. Une fonction a un objectif principal. Et la suite des instructions écrites pour atteindre cet objectif peut avoir des effets sur les objets manipulés. C'est en particulier le cas avec les fonctions qui manipulent des objets mutables comme les listes. C'est un effet durable qui apparaît avec une fonction autrement que par la valeur renvoyée.

Dans le code qui suit, la première fonction a un effet de bord, pas la seconde.

## L3 p. 1, lignes 2-166
### L'essentiel du cours

Dans cet ouvrage nous utilisons le langage Python.

### 0 Expressions

### Définition

Une expression est une formule qui renvoie un résultat.

Les opérations usuelles (plus, moins, fois, divisé, puissance, notées +, -, \*, / et \*\*) ainsi que des fonctions (par exemple abs) peuvent être utilisées dans les expressions. Exemples :

```txt
>>> (5 * 9) / 5 + 3**2
18.0
>>> abs(abs(-10)**3 + (-3)**7)
1187
```

### Division euclidienne généralisée

Étant donné un réel $b > 0$, pour tout réel $a$, il existe deux nombres $q \in \mathbb{Z}$ et $r \in [0, b[$ tels que $a = bq + r$. En Python, le quotient $q$ est calculé avec l'opération // et le reste $r$ avec %.

### 1 Types de base

Les types de base manipulés en Python sont :

- int : les entiers relatifs ;

- float : les nombres à virgule aussi appelés nombres flottants;

- complex : les complexes, représentés par une paire de float;

- bool : les booléens True et False;

- NoneType : le type de None.

Le calcul est exact sauf pour les types float et complex. Pour ces deux types, les calculs peuvent mener à des erreurs d'arrondis.

Les opérations de comparaison ==, !=, <, <=, >, >= renvoient un booléen. Les opérations usuelles sur les booléens (and, or et not) sont disponibles en Python.

Astuce : 2 < 7 < 5 est une abréviation de 2 < 7 and 7 < 5.

<!-- p. 2 -->
La valeur None est renvoyée par les fonctions n'ayant aucun résultat. Par défaut, il n'est pas affiché dans la console. Par exemple, l'expression print(2) affiche 2 puis renvoie None.

### 2 Instructions

### Définition

Une instruction est un ordre donné à l'ordinateur, une instruction ne donne pas de valeur.

L'affectation ou assignation est une instruction qui associe une valeur à une variable. Les variables affectées peuvent ensuite être utilisées dans des expressions. Exemple :

```txt
>>> x = 3
>>> (x + 1) / 2
2.0
```

Ce qui est à gauche et ce qui est à droite du = n'ont pas le même rôle. De plus, = et == ne doivent pas être confondus.

Le branchement conditionnel. Exemple :

```python
if x > 0:
    print(1)
```

Ce code affiche 1 si x est strictement positif, et ne fait rien sinon.
Le corps du if (ici print(1)) est indenté, il n'est exécuté que si la condition du if (ici x>0) est évaluée à True. Il est aussi possible d'ajouter un else. Le corps du else ne sera exécuté que si la condition du if est évaluée à False. Le corps du if ou du else peut contenir plusieurs lignes. Exemple :

```python
if x > 0:
    print(1)
else:
    x = 0
    print(2)
```

### Définition

Les boucles permettent de répéter une suite d'instructions. Il en existe deux types : les boucles while et les boucles for.

La boucle while répète une suite d'instructions tant qu'une condition est vraie.

```txt
y = 123
n = 0
while y != 0:
    print(y)
    y = y // 10
```

Dans ce code, on affiche y puis on le quotient par 10 tant qu'on n'a pas obtenu zéro. Le code va afficher 123 puis 12 puis 1.

<!-- p. 3 -->
La boucle for permet de répéter une suite d'instructions un nombre prédéterminé de fois.

```python
for k in range(5):
    print(k)
```

Le code précédent affiche tous les entiers de 0 inclus à 5 exclu.

### 3 Séquence

Une séquence est une suite finie de valeurs. Il existe plusieurs types de séquences en Python, dont voici quelques exemples :

- les chaînes de caractères : "azerty" ou 'azerty' ou '''azerty''' ou """azerty""";

- les tuples : (1, 7, 58) ;

- les listes : [1, 7, 58].

Une chaîne de caractères ne contient que des caractères. Un tuple ou une liste peut contenir des données de n'importe quel type (voire des données de types différents). Les opérations suivantes sont communes à toutes les séquences s et t :

- lecture de l'élément numéro $k$, $s[k]$ (le premier élément porte le numéro 0);

- extraction de la sous-séquence de l'élément numéro i inclus à l'élément numéro j exclu, s[i:j];

- concaténation de deux séquences, s + t;

- concatenation de n copies d'une même séquence, s \* n ou n \* s.

Lors de la lecture d'un élément, il est possible d'utiliser des numéros négatifs, -1 pour le dernier élément, -2 pour l'avant-dernier...

Lors de l'extraction d'une sous-séquence, il est possible d'ajouter un pas k, s[i:j:k]. Omettre i signifie commencer la sous-séquence au début, omettre j signifie finir la sous-séquence à la fin.

Au contraire des chaînes de caractères et des tuples, les listes sont modifiables, et disposent d'opérations supplémentaires :

- modification de l'élément numéro $k$ de la liste : $s[k] = x$ ;

- ajout d'un élément x en fin de liste : s.append(x) ;

- suppression d'un élément ou de toute une sous-séquence : del s[k] ou del s[i:j:k];

- suppression du dernier élément (ou du numéro k) en renvoyant sa valeur : s.pop() ou s.pop(k).

Les opérations s[i:j:k] = t et s.extend(t) peuvent être utiles à connaître.

L'expression s + t ne modifie pas s mais crée une nouvelle liste. L'instruction s += t modifie s et lui ajoute t à la fin.

<!-- p. 4 -->
### 4 Bibliothèques (modules) python

### Définition

Les modules (ou bibliothèques ou encore librairies) regroupent des fonctions et constantes utilisables dès lors que le module a été importé dans le code à exécuter, ainsi que des types de données particuliers.

## L3 p. 7, lignes 373-505
<!-- p. 8 -->
### Les méthodes à maîtriser

### Méthode 1.0 : Parcourir une liste

Lorsqu'on veut parcourir une liste (ou une chaîne de caractères, ou un tuple) on se demande : « Est-il utile d'accéder aux indices de cette liste ? »

- Si oui, on choisit d'itérer la liste par indices : for i in range(len(L)):

- Si non, on choisit d'itérer la liste par éléments : for $x$ in $L$ :

Lorsqu'on souhaite utiliser simultanément deux éléments successifs d'une liste, le parcours par indices est préférable. On doit faire attention à ne pas accéder à des éléments de la liste qui n'existeraient pas, en s'arrêtant avant le dernier indice le cas échéant.

### Exemples d'application

- Calculer la somme des termes d'une liste L : l'accès aux indices est inutile, on choisit le parcours for x in L:

- Calculer l'espérance $^{1}$ d'une variable aléatoire $X$ à valeurs dans $[0, n - 1]$ si la liste $L$ contient les probabilités des évènements $X = i$ ( $L[i]$ contient $\mathbb{P}(X = i)$ ): l'accès aux indices est indispensable, on choisit le parcours for $i$ in range(len(L)):

- Tester si une liste L est triée dans l'ordre croissant : on a besoin d'accéder simultanément à un élément et à son successeur lors de notre parcours. On choisit un parcours par indices et on s'arrête à l'avant-dernier élément : for i in range(len(L)-1):

```txt
Méthode 1.1 : Créer une liste dont on connaît une expression du terme général
Une première solution est d’utiliser un simple for.
L = []
for k in range(n):
    L.append(f(k))
Une solution alternative consiste à utiliser une liste par compréhension.
L = [f(k) for k in range(n)]
Les deux codes font la même chose.
```

Exemple d'application

[k\*\*2 for k in range(5)] renvoie [0, 1, 4, 9, 16].

$\mathbb{P}(X = i)$

$\mathbb{E}(X)$

[0, n - 1]

1. L'espérance $\mathbb{E}(X)$ d'une variable aléatoire $X$ à valeurs dans $[0, n-1]$ est définie par $\mathbb{E}(X) = \sum_{i=0}^{i=n-1} i \mathbb{P}(X = x_i)$ où $\mathbb{P}(X = i)$ désigne la probabilité que $X$ vaille $i$.

<!-- p. 9 -->
### Méthode 1.2 : Choisir entre une boucle while et une boucle for

Lorsque le nombre d'itérations est connu à l'avance ou lorsqu'on connaît la suite des valeurs à parcourir, on préfère une boucle for.
Lorsque le nombre d'itérations est inconnu, on choisit (par dépit!) une boucle while.

Avec return, il est possible d'interrompre une fonction au milieu d'un for. Le for est donc aussi adapté au cas où on connaît un majorant du nombre d'itérations.

### Exemples d'application

- Pour trouver l'ensemble des diviseurs d'un entier, on utilisera une boucle for : la borne supérieure à tester est connue (n, ou, en rusant un peu, $\sqrt{n}$ ).

- Pour connaître le plus petit entier n tel que la suite récurrente $u_{n+1} = u_n^2 + 1$ dépasse $10^7$ pour un $u_0 > 0$ donné on utilisera une boucle while

- Pour tester si un élément est présent dans une liste, une boucle while devrait a priori être envisagée, étant donné qu'on interrompt le parcours de cette liste dès lors qu'on trouve l'élément ou lorsqu'on a épuisé tous les éléments. Néanmoins, une boucle for peut aussi être utilisée dans le cadre d'une fonction, le return ayant comme effet bénéfique d'interrompre le parcours de la liste en cas de succès.

### Méthode 1.3 : Calculer une somme

Pour calculer une somme, on :

- définit une variable s que l'on initialise à zéro ; cette variable jouera le rôle d'accumulateur ;

- choisit un parcours par élément ou par indice;

- écrit le corps de boucle, l'instruction $s = s + \ldots$ étant répétée;

- effectue un éventuel traitement de s en sortie de boucle.

### Exemple d'application

Calculer $\frac{1}{n}\sum_{i = 1}^{n}\frac{1}{i^2}$

```python
def ma_somme(n):
    s = 0
    for i in range(1, n + 1):
    s = s + 1 / (i**2)
    return s / n
```

### Méthode 1.4 : Écrire une boucle while

Pour écrire une boucle while, on prend gare à :

- bien définir la condition de poursuite de la boucle while. Il arrive que la condition d'arrêt soit plus simple à formuler, il est alors aisé de formuler la condition de poursuite de la boucle en écrivant not(condition arrêt);

- faire en sorte que la boucle finisse, en n'oubliant pas de modifier la variable sur laquelle porte la condition d'arrêt ;

<!-- p. 10 -->
- réfléchir si les variables en sortie de la boucle sont bien celles qu'on souhaitait avoir, et éventuellement les modifier, ou changer le moment où on modifie la variable sur laquelle porte la condition d'arrêt.

### Exemple d'application

Étant donnée une liste $L = [p_0, \ldots, p_{n-1}]$ d'entiers naturels non nuls et un entier naturel $N$, calculer le plus petit indice $k$ (s'il existe) tel que $N \leqslant \sum_{i=0}^{k} p_i$.

Par convention, $k$ sera égal à $-1$ si $N > \sum_{i=0}^{n-1} p_i$.

```python
def calcul indice(L, N):
    n = len(L)
    S, k = L[0], 0 # S = L[0] et k=0
    while (S < N and k + 1 < n): # la seconde condition assure l'existence de L[k] à la ligne 7
    k += 1
    S += L[k] # on veut que S = L[0]+...+L[k]
    if S < N: # on est arrivé au bout de la liste sans dépasser N
    return -1
    else: return k # La somme a dépassé N à l'instant k
```

### Méthode 1.5 : Tester ses fonctions ; debugger

Lorsqu'on écrit un programme (ou qu'on passe un oral de concours!) il est essentiel de tester – dans la mesure du possible – ses fonctions au fur et à mesure.

Pour ce faire, on appelle depuis la console les fonctions à tester avec des arguments simples et des retours que l'on peut facilement prévoir à la main.
