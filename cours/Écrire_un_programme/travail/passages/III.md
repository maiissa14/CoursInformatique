# Dossier de la partie III

## Plan

I. Expressions, instructions et structures de contrôle
II. Fonctions, modules et fichiers
III. Spécifier, annoter, contrôler et tester
  A. Spécification
    1. Spécification et docstring
    2. Spécifier ses fonctions
  B. Annotations
    1. Commentaires
    2. Organisation d'un programme
  C. Assertions
    1. Principe
    2. Contrôler les paramètres
  D. Tests
    1. Tester et débugger
IV. Programmation orientée objet

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | noms propres à un programme | ceux de la source | - |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D3 | III | R116, R123, R124, R125 | Seuls le commentaire ou l'assertion sont le sujet : garder les points de suspension de la source, ne pas compléter le corps, aucune mention d'étape ajoutée |
| D4 | III | R124 | L'assertion exige f(a) * f(b) <= 0, condition plus forte que « f s'annule entre a et b » ; garder le programme et énoncer la précondition écrite dans l'assertion |
| D8 | toutes | toutes | Ne pas recopier les renvois au livre d'origine (exercice 8.10, chapitre 12, section III.3, page 562, chapitre 0) |
| D9 | toutes | toutes | Indices à partir de 0, borne de droite exclue dans range et dans les tranches |

## Énoncés des autres parties (pour les renvois)

R3 opérations usuelles et fonctions dans une expression
R5 division euclidienne généralisée
R6 quotient et reste en Python
R9 comparaisons et opérations booléennes
R11 valeur None, fonctions sans résultat
R14 instructions simples : assert, return, break, import
R20 une instruction n'a pas de valeur, excepté les expressions
R23 valeur booléenne de toute expression : valeurs fausses, vale
R26 branchement conditionnel if, else
R30 boucle while
R32 boucle for
R35 opérations communes aux séquences
R37 extraction avec un pas, bornes omises
R38 opérations propres aux listes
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
R140 déclaration d'une classe
R143 méthode constructeur __init__
R147 paramètre par défaut du constructeur (loi de Bernoulli 1/2)
R153 définition d'une méthode ordinaire
R157 ordre de recherche d'une méthode : sous-classe puis classe
R163 méthode spéciale __add__ et opérateur +

## Erreurs des sources déjà repérées

ERREUR | R128 | - | L3 p.10 | return False si la lettre est trouvée, return True sinon | return True si la lettre est trouvée, return False sinon | tel quel, le programme renvoie toujours True alors que le texte annonce « False tout le temps » ; en échangeant les deux valeurs, tout le texte devient juste
ERREUR | R129 | - | L3 p.11 | return False dans la boucle, return True à la fin | return True dans la boucle, return False à la fin | tel quel, test('the') renvoie False et test('info') renvoie True, contraire de l'énoncé
ERREUR | R114 | - | L2 p.5 | la spécification n'est pas lue par l'interpréteur | elle n'a pas d'effet sur le résultat de la fonction, mais l'interpréteur la conserve | help(permute) l'affiche, même page

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R99 | spécification d'une fonction, docstring | définition | L2:l97 | III.A.1 | garder L2 |
| R100 | place de la docstring dans une fonction | syntaxe | L2:l99-103 | III.A.1 | garder L2 |
| R101 | spécification destinée à l'utilisateur | remarque | L2:l105 | III.A.1 | garder L2 |
| R102 | help(divmod) et lecture de sa docstring | exemple | L2:l107-116 | III.A.1 | à compléter : quotient et reste de la division euclidienne seulement si y > 0 (voir R5) |
| R103 | divmod avec un flottant, calcul approché | exemple | L2:l119-133 | III.A.1 | garder L2 |
| R104 | help(math.hypot), fonction d'un module | exemple | L2:l135-143 | III.A.1 | garder L2 |
| R105 | rôle de la spécification et choix des noms | remarque | L2:l145 | III.A.1 | garder L2 |
| R106 | permute avec spécification et annotations | programme | L2:l147-159 | III.A.2 | à compléter : précondition liste non vide |
| R107 | signature d'une fonction | définition | L2:l166 | III.A.2 | garder L2 |
| R108 | appel de permute, help(permute), bulle d'aide | exemple | L2:l170-183 | III.A.2 | garder L2 |
| R109 | paramètre inattendu : arrêt, ou erreur plus loin | mise en garde | L2:l185 | III.A.2 | garder L2 |
| R110 | calcul sans spécification, appel avec des chaînes | programme | L2:l187-207 | III.A.2 | garder L2 |
| R111 | calcul avec spécification du type | programme | L2:l209-215 | III.A.2 | autre version de R110 |
| R112 | la spécification comme contrat | remarque | L2:l217 | III.A.2 | garder L2 |
| R113 | annotation, commentaire | définition | L2:l221-223 | III.B.1 | garder L2 |
| R114 | commentaires sans effet sur l'exécution | remarque | L2:l168 | III.B.1 | garder L2 |
| R115 | expliquer un choix de structure ou de méthode | remarque | L2:l225 | III.B.1 | garder L2 |
| R116 | commentaires dans une fonction utilisant un dictionnaire | exemple | L2:l227-239 | III.B.1 | garder L2, laisser les points de suspension |
| R117 | découper un programme en parties annoncées | méthode | L2:l241-259 | III.B.2 | garder L2 |
| R118 | arrêter le programme en cas de mauvaise utilisation | remarque | L2:l263 | III.C.1 | garder L2 |
| R119 | assertion | définition | L2:l265 | III.C.1 | garder L2 |
| R120 | usage général de assert | remarque | L2:l326 | III.C.1 | garder L2 |
| R121 | inverse avec assertion | programme | L2:l267-276 | III.C.2 | garder L2 |
| R122 | appels de inverse, AssertionError | exemple | L2:l278-290 | III.C.2 | garder L2 |
| R123 | assertion liste non vide (cherche_max) | exemple | L2:l293-302 | III.C.2 | garder L2, laisser les points de suspension |
| R124 | assertion pour une recherche dichotomique (cherche_dicho) | exemple | L2:l304-312 | III.C.2 | garder L2, laisser les points de suspension |
| R125 | assertion clé dans un dictionnaire | exemple | L2:l314-324 | III.C.2 | garder L2, laisser les points de suspension |
| R126 | tester ses fonctions, cas limites | méthode | L3:l503-507 | III.D.1 | garder L3 |
| R127 | débugger une fonction | méthode | L3:l509 | III.D.1 | garder L3 |
| R128 | test de la lettre e, programme erroné et tests | exemple + programme | L3:l511-524 | III.D.1 | garder L3 |
| R129 | test de la lettre e, programme corrigé | exemple + programme | L3:l511-513,l526-535 | III.D.1 | autre version de R128 |

# Extraits des sources

## L2 p. 3, lignes 89-326
On définit une liste liste1 et on écrit liste2 = multiplie(liste1, 3). On obtient le même résultat pour liste2 avec les deux fonctions mais liste1 est modifiée avec la première fonction.

Remarque : un effet de bord peut être désiré, par exemple quand on utilise une liste ou un dictionnaire pour mémoriser des données.

### Spécification, annotation

### Spécification d'une fonction

Une spécification permet d'informer les utilisateurs de la tâche effectuée par la fonction, de préciser les contraintes imposées pour les paramètres et ce qui peut être attendu des résultats. Elle peut aussi préciser les messages d'erreurs affichés en cas de mauvaise utilisation. Elle est résumée dans la docstring, inscrite au début du corps de la fonction entre des triples guillemets.

```python
def nom_de_la_fonction(arguments):
    """ informations sur la fonction, non obligatoires mais recommandées"""
    corps de la fonction
```

La spécification est destinée à l'utilisateur. Elle n'est pas utilisée par l'interpréteur Python.

Par exemple, si nous souhaitons obtenir des informations sur la fonction nommée divmod, nous utilisons la fonction help dans l'interpréteur :

```txt
>>> help(divmod)
Help on built-in function divmod in module builtins:
divmod(x, y,/)
    Return the tuple (x//y, x%y). Invariant: div*y + mod == x.
```

La fonction help affiche la docstring inscrite dans le code de la fonction divmod. Les opérateurs utilisés sont classiques, ils sont en général utilisés avec des nombres entiers mais peuvent l'être aussi avec des flottants. Ceci nous permet de savoir le type des variables passées en paramètres. Nous apprenons donc que la fonction renvoie un couple. Les deux éléments de ce couple sont x//y et x%y. Si nous les notons div et mod, il est précisé que la propriété div\*y + mod == x est invariante. Les deux valeurs renvoyées sont donc sans aucun doute le quotient et le reste de la division euclidienne des deux nombres x et y. Cette fonction est aussi utilisable avec des flottants.

<!-- p. 4 -->
On peut effectuer un test avec un nombre décimal :

```txt
>>> x = 7.2
>>> y = 3
>>> div, mod = divmod(x, y)
>>> div
2.0
>>> mod
1.2000000000000002
>>> div*y + mod == x
True
```

Il ne faut pas être surpris de la valeur obtenue pour mod. Les calculs avec des flottants sont des calculs approchés. Ceci est précisé au chapitre 12 sur la représentation des nombres en machine.

On peut obtenir des informations sur une fonction d'un module, par exemple le module math.

```txt
>>> import math
>>> help(math.hypot)
Help on built-in function hypot in module math:
hypot(x, y,/)
Return the Euclidean distance, sqrt(x*x + y*y).
```

La spécification d'une fonction est écrite, comme l'est un commentaire dans un programme, à l'attention des utilisateurs qui ont besoin de savoir comment l'utiliser. L'objectif est de les éclairer, de les aider à saisir rapidement le rôle d'une ou plusieurs instructions. Un choix pertinent dans les noms de variables et de fonctions participent aussi à la compréhension d'un code.

Voici comment définir une fonction avec sa spécification et quelques annotations :

```python
def permute(liste):
    """ liste est de type list
    la fonction permute le premier et le dernier élément
    et renvoie une nouvelle liste
    permute([1, 2, 3, 4]) renvoie [4, 2, 3, 1] ""
    n = len(liste)
    copie = liste[:]  # une copie superficielle de la liste
    copie[0], copie[n-1] = copie[n-1], copie[0]  # permutation des valeurs
    return copie
```

CHARPTRE9

<!-- p. 5 -->
Le texte entre les triples guillemets fournit ici une description de l'entrée, du traitement et du résultat. Ceci constitue, avec le nom de la fonction, sa signature. La fonction est enregistrée dans un fichier et si elle a été chargée dans l'interpréteur Python, le texte s'affiche lorsqu'on écrit help(permute).

Les commentaires précédés par le signe # n'ont aucune importance sur l'exécution de la fonction. Avec la spécification, ils ne sont pas lus par l'interpréteur Python.

```txt
>>> permute([1, 2, 3, 4])
[4, 2, 3, 1]
>>> help(permute)
Help on function permute in module __main__:

permute(liste)
    liste est de type list
    la fonction permute le premier et le dernier élément
    et renvoie une nouvelle liste
    permute([1, 2, 3, 4]) renvoie [4, 2, 3, 1]
```

Le message d'information écrit dans le corps de la fonction est bien affiché à l'appel de la fonction help. Ce message s'affiche aussi à l'intérieur d'une bulle dans l'éditeur ou l'interpréteur si nous écrivons un appel de la fonction permute. Cette bulle apparaît dès que nous ouvrons la parenthèse au moment de l'écriture permute(.

Avec cette fonction permute, une erreur sur le paramètre provoque l'arrêt de l'exécution de la fonction. Cela se produit si la fonction est appelée avec un nombre ou une chaîne de caractères en paramètre. Mais une fonction peut s'exécuter sans problème même si les paramètres ne sont pas ceux attendus. Les problèmes peuvent survenir plus loin dans le programme et la correction de l'erreur est alors plus difficile.

Prenons un exemple très simple :

```python
def calcul(x, y):
    return 2 * (x + y)
```

Cette fonction est programmée pour effectuer un calcul avec deux nombres.

```txt
>>> calcul(1, 3)
8
```

Si ce résultat doit être utilisé ensuite dans le programme pour un autre calcul, il est capital que ce soit bien un nombre. Mais ici, si les deux paramètres sont de type str, la fonction s'exécute sans aucun souci et produit un résultat qui n'est pas du tout du type attendu.

<!-- p. 6 -->
```python
>>> calcul('1', '3')
'1313'
```

Il est donc important que les conditions restrictives sur les paramètres soient bien précisées dans la docstring pour que la fonction soit utilisée correctement.

```python
def calcul(x, y):
    """x et y sont du type int ou float"""
    return 2 * (x + y)
```

Les exemples sont simples mais il faut bien comprendre qu'une spécification est une sorte de contrat entre l'auteur d'un code et l'utilisateur. L'auteur garantit un résultat sous réserve d'une utilisation correcte qui est précisée.

### Annotations, commentaires

Un programme doit pouvoir être lu et relu facilement par l'auteur mais aussi par quelqu'un qui découvre le programme. Il est important pour cela d'annoter certaines lignes de code ou des blocs d'instructions afin de préciser leur rôle.

On utilise pour cela un commentaire qui est une ligne de texte précédée du signe #. Comme c'est le cas pour une spécification, un commentaire n'est pas utilisé par l'interpréteur Python.

Un choix de structure ou de méthode par exemple peut aussi être précisé et expliqué à l'aide de commentaires. Pourquoi choisir un dictionnaire plutôt qu'une liste, pourquoi une fonction récursive plutôt qu'itérative, etc.

```python
def mafonction(...):
    ...
    # utilisation d'un dictionnaire pour stocker les données
    dico = {}
    # on teste si la clé appartient au dictionnaire
    if cle in dico:
    ...
    # si la clé n'appartient pas au dictionnaire, on la crée
    else:
    dico[cle] = val
    ...
```

On peut découper un programme en plusieurs parties en précisant l'utilité de chaque partie.

```python
""description du contenu, objectifs du programme, choix de conception"""
```

<!-- p. 7 -->
```python
importation de modules et de fonctions
...
# définitions de constantes, de variables
...
# définitions de fonctions annexes
...
# définition de la fonction principale
...
# exemples d'utilisation et tests
...
```

### Assertion

Une spécification permet d'éclairer sur les données en entrées, le type des valeurs autorisées, la plage de valeurs acceptées. On peut ajouter des instructions qui vont arrêter le programme en cas de mauvaises utilisation.

Une assertion est l'affirmation qu'une propriété est vraie. Elle est composée du mot assert suivi d'une expression dont la valeur est interprétée comme une valeur booléenne. Si l'expression a la valeur True il ne se passe rien. Sinon le programme est interrompu et un message d'erreur s'affiche AssertionError.

Voici un exemple simple :

```python
def inverse(x):
    """x est un nombre non nul de type int ou float
    renvoie l'inverse de x
    """
    assert x != 0
    return 1 / x
```

Utilisation de la fonction :

```txt
>>> inverse(-3)
-0.33333333333333333
>>> inverse(0)
Traceback (most recent call last):
  File "<pyshell#5>", line 1, in <module>
    inverse(0)
  File "C:/Documents/progs/test.py", line 5, in inverse
    assert x != 0
AssertionError
```

<!-- p. 8 -->
Dans le deuxième exemple ci-dessous, avec la recherche d'un maximum dans une liste de nombres, la liste doit être non vide.

```python
def cherche_max(liste):
    """liste est une liste de nombres non vide
    renvoie le maximum de la liste
    """
    assert liste != []
    ...
```

Un autre exemple avec une recherche dichotomique pour résoudre une équation $f(x) = 0$ sur un intervalle $[a; b]$ :

```python
def cherche_dicho(f, a, b, n):
    """f est une fonction continue qui s'annule entre a et b renvoie la solution à 10^(-n) près
    """
    assert f(a) * f(b) <= 0
    ...
```

Un dernier exemple avec une fonction qui prend en paramètres un dictionnaire et une clé :

```python
def fonction(dico, k):
    """dico est un dictionnaire, k est une clé de ce dictionnaire
    """
    assert k in dico
...
```

On contrôle si la valeur passée en paramètre pour exécuter le fonction est bien une clé du dictionnaire. Si ce n'est pas le cas, le programme s'interrompt.

De manière générale, on utilise assert pour contrôler une valeur.

## L3 p. 10, lignes 495-543
    return -1
    else: return k # La somme a dépassé N à l'instant k
```

### Méthode 1.5 : Tester ses fonctions ; debugger

Lorsqu'on écrit un programme (ou qu'on passe un oral de concours!) il est essentiel de tester – dans la mesure du possible – ses fonctions au fur et à mesure.

Pour ce faire, on appelle depuis la console les fonctions à tester avec des arguments simples et des retours que l'on peut facilement prévoir à la main.

Il ne faut pas hésiter à lancer plusieurs tests, en n'ommettant pas de tester des cas limites (comme une liste vide passée en argument).

Dans le cas où la fonction n'a pas le comportement attendu, si le premier temps – indispensable – de réflexion ne permet pas de trouver l'erreur, on peut soit faire appel aux fonctions de débuggage de l'éditeur employé, soit débutger la fonction à la main en traçant les valeurs des variables critiques, en ajoutant des affichages à l'écran à l'aide de la fonction print.

### Exemple d'application

Tester si une chaîne de caractères contient la lettre 'e' ou la lettre 'E'. Un élève produit le code suivant :

```python
def test(s):
    for i in range(len(s)):
    if i == 'e' or i == 'E':
    return False
    else:
    return True
```

Une bonne première batterie de tests consiste à vérifier cette fonction avec quelques chaînes simples, e.g., 'info', 'ETE', 'the'. La fonction renvoie False tout le temps. En plaçant un print(i) juste avant le test, on se rend compte qu'on itère sur des entiers et non des caractères. Ceci permet de corriger le premier problème.

La même batterie de tests, sur la fonction corrigée, révèle que certaines chaînes ne sont pas correctement traitées. On peut alors conclure quant à la seconde erreur commise ici (le else) et rectifier son programme :

<!-- p. 11 -->
```python
def test(s):
    for i in range(len(s)):
    if s[i] == 'e' or s[i] == 'E':
    return False
    return True
```

### QCM sur le cours

(a) Parmi les commandes suivantes, lesquelles sont des expressions?
☐ 3 ☐ x = 3 ☐ x == 3 ☐ return 3 ☐ for k in range(3):

(b) Parmi les fonctions suivantes, lesquelles permettent de trouver si le caractère "e" est présent dans la chaîne de caractères s ?
