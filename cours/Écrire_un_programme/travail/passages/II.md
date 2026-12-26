# Dossier de la partie II

## Plan

I. Expressions, instructions et structures de contrôle
II. Fonctions, modules et fichiers
  A. Fonctions
    1. Définir une fonction
    2. Variables locales, variables globales
    3. Effet de bord
  B. Modules
    1. Importer un module
    2. Hasard
  C. Fichiers
    1. Chemin d'un fichier
    2. Ouvrir, lire, écrire, fermer
III. Spécifier, annoter, contrôler et tester
IV. Programmation orientée objet

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| I, II | liste quelconque dans une explication | `L` | - |
| global | noms propres à un programme | ceux de la source | - |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D2 | II | R71, R72, R75, R76 | Les deux versions portent le même nom dans la source : garder ce nom, un fichier par version |
| D8 | toutes | toutes | Ne pas recopier les renvois au livre d'origine (exercice 8.10, chapitre 12, section III.3, page 562, chapitre 0) |
| D9 | toutes | toutes | Indices à partir de 0, borne de droite exclue dans range et dans les tranches |
| D10 | II | R90, R91, R97, R98, R85 | Programmes liés à un fichier, à un répertoire ou au hasard : non exécutés |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L2:l89-89 | liste1 est une liste de nombres |
| L3:l283-305 | monfichier est le flux créé par open |
| L3:l313-345 | le fichier Haïku.txt est celui créé au début de l'exemple, dans le répertoire courant |
| L3:l357-364 | numpy.random est importé avec l'alias rd |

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
R100 place de la docstring dans une fonction
R140 déclaration d'une classe
R143 méthode constructeur __init__
R147 paramètre par défaut du constructeur (loi de Bernoulli 1/2)
R153 définition d'une méthode ordinaire
R157 ordre de recherche d'une méthode : sous-classe puis classe
R163 méthode spéciale __add__ et opérateur +

## Erreurs des sources déjà repérées

ERREUR | R79 | - | L3 p.4 | monmodule_3.constante_3_1 après from monmodule_3 import * | constante_3_1 | from math import * puis math.pi : NameError, le nom du module n'est pas défini
ERREUR | R91 | - | L3 p.6 | 'C:\\//OrdiFixe/Doc/Python' | 'C:/Users/OrdiFixe/Doc/Python' | le répertoire affiché juste avant est 'C:/Users/OrdiFixe'
ERREUR | R95 | - | L3 p.6 | le fichier ouvert en écriture est créé, ou écrasé, au moment de close | il est créé, ou écrasé, dès open avec l'option "w" ; close garantit que le texte est bien enregistré | après open("h.txt", "w") sur un fichier non vide, sa taille est déjà 0 avant close ; l'option "a" n'écrase rien
ERREUR | R97 | - | L3 p.6 | 45 caractères écrits | 46 | la chaîne imprimée, espace après la virgule comprise, a 46 caractères
ERREUR | R98 | - | L3 p.7 | affichage sans lignes vides | une ligne vide après chaque ligne | L finit par \n et print ajoute un second retour à la ligne (exécuté)
ERREUR | R83 | - | L3 p.7 | random() tire un flottant dans [0,1] | dans [0,1[ | documentation de Python : 0.0 <= x < 1.0
ERREUR | R86 | - | L3 p.7 | bibliothèque secret | secrets | import secret : No module named 'secret'

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R57 | définir une fonction avec def | syntaxe | L3:l199,l208-214 | II.A.1 | garder L3 |
| R58 | ma_fonction | programme | L3:l199-206 | II.A.1 | garder L3 |
| R59 | return arrête l'exécution de la fonction | propriété | L3:l217-219 | II.A.1 | garder L3 |
| R60 | absence de return, return seul | propriété | L3:l221-223 | II.A.1 | garder L3 |
| R61 | expression lambda | syntaxe | L3:l225-227 | II.A.1 | garder L3 |
| R62 | variable locale | définition | L3:l231 | II.A.2 | garder L3 |
| R63 | un argument est une variable locale | propriété | L3:l233 | II.A.2 | garder L3 |
| R64 | nombre harmonique H(n) | programme | L3:l233-244 | II.A.2 | à compléter : précondition n entier naturel |
| R65 | appel de H(n), n inchangé | exemple | L3:l246-252 | II.A.2 | garder L3 |
| R66 | variable globale | définition | L3:l254 | II.A.2 | garder L3 |
| R67 | constantes d'un problème en variables globales | remarque | L3:l254 | II.A.2 | garder L3 |
| R68 | modifier une variable globale : global | syntaxe | L3:l254 | II.A.2 | garder L3 |
| R69 | sous-fonction : nonlocal | syntaxe | L3:l256-258 | II.A.2 | garder L3 |
| R70 | effet de bord | définition | L2:l53-55 | II.A.3 | garder L2 |
| R71 | ajoute, version avec effet de bord (append) | programme | L2:l57-61,l68 | II.A.3 | garder L2 |
| R72 | ajoute, version sans effet de bord (nouvelle liste) | programme | L2:l57,l63-68 | II.A.3 | autre version de R71 |
| R73 | choisir l'une ou l'autre version en connaissance de cause | remarque | L2:l70 | II.A.3 | garder L2 |
| R74 | fonction sans effet de bord plus simple à tester | remarque | L2:l72 | II.A.3 | garder L2 |
| R75 | multiplie, version qui modifie la liste | programme | L2:l74-82,l89 | II.A.3 | garder L2 |
| R76 | multiplie, version par compréhension | programme | L2:l74,l84-89 | II.A.3 | autre version de R75 |
| R77 | effet de bord désiré | remarque | L2:l91 | II.A.3 | garder L2 |
| R78 | module, bibliothèque | définition | L3:l165 | II.B.1 | garder L3 |
| R79 | formes de import et utilisation | syntaxe | L3:l167-182 | II.B.1 | garder L3 |
| R80 | fonctions de même nom dans plusieurs modules (sin) | mise en garde | L3:l184-193 | II.B.1 | garder L3 |
| R81 | importer un module en entier et l'autre partiellement | remarque | L3:l195 | II.B.1 | garder L3 |
| R82 | bibliothèques random et numpy.random | remarque | L3:l349 | II.B.2 | garder L3 |
| R83 | random, choice, shuffle | syntaxe | L3:l349 | II.B.2 | garder L3 |
| R84 | randint : bornes selon la bibliothèque | mise en garde | L3:l351-353 | II.B.2 | garder L3 |
| R85 | simulation de lois usuelles avec numpy.random | exemple | L3:l355-364 | II.B.2 | garder L3 |
| R86 | hasard de qualité cryptographique | remarque | L3:l366-368 | II.B.2 | garder L3 |
| R87 | le mélange épuise les générateurs pseudo-aléatoires | remarque | L3:l372 | II.B.2 | garder L3 |
| R88 | répertoire courant, chemin relatif, chemin absolu | définition | L3:l262 | II.C.1 | garder L3 |
| R89 | os.getcwd et os.chdir | syntaxe | L3:l262 | II.C.1 | garder L3 |
| R90 | changement de répertoire, premier système | exemple | L3:l262-272 | II.C.1 | garder L3 |
| R91 | changement de répertoire, second système | exemple | L3:l262,l274-281 | II.C.1 | garder L3 |
| R92 | ouvrir un fichier : open et ses options | syntaxe | L3:l283-289 | II.C.2 | garder L3 |
| R93 | écrire et lire : write, readline, read, readlines | syntaxe | L3:l291-299 | II.C.2 | garder L3 |
| R94 | fermer un fichier : close | syntaxe | L3:l301-305 | II.C.2 | garder L3 |
| R95 | fichier de même nom écrasé sans avertissement | mise en garde | L3:l307 | II.C.2 | garder L3 |
| R96 | encodage d'un fichier | remarque | L3:l309-311 | II.C.2 | HP |
| R97 | création, ajout et lecture du fichier Haïku.txt | exemple | L3:l313-336 | II.C.2 | garder L3 |
| R98 | itérer sur les lignes d'un fichier | exemple | L3:l338-345 | II.C.2 | garder L3 |

# Extraits des sources

## L2 p. 2, lignes 45-99
Si par contre une instruction comme x = 1 avait une valeur, et si on écrivait while x = 1 par erreur à la place de while x == 1, on pourrait obtenir une boucle infinie (dans ce cas, on finirait par s'en rendre compte). Mais si on écrivait if (x = 1) au lieu de if (x == 1), l'exécution du programme pourrait se poursuivre « normalement ». Et un bug peut-être difficile à déceler surviendrait plus tard.

En deuxième lieu, ces choix donnent de la liberté dans l'écriture et permettent des raccourcis. Les mots if, elif, while, assert doivent être suivis d'une expression. Cette expression n'a pas forcément une valeur booléenne, mais quelle que soit sa valeur, celle-ci est interprétée comme une valeur booléenne. Un exemple complètement artificiel comme assert not print("!!!!") ne provoque pas d'erreur. En effet, print("!!!!") est une expression de valeur None et l'expression not None a pour valeur True. Toute nombre nul et tout conteneur vide est interprété comme une valeur False. C'est donc le cas pour 0, 0.0, "", [], (), {}, et aussi pour None. Toute autre valeur est interprétée comme une valeur True.

Cela permet d'écrire par exemple if x % 2 plutôt que if x % 2 == 1 pour tester si un nombre x est impair, ou while x plutôt que while x != 0 pour poursuivre une boucle tant que x n'est pas nul. Mais attention, cela peut conduire à d'autres types de difficultés et donc de bugs potentiels.

### Effet de bord

On dit qu'une fonction a un effet de bord si son exécution modifie quelques chose en dehors de ce qui est défini dans le corps de la fonction, par exemple un de ses paramètres ou une variable globale définie dans le programme.

Un effet de bord, en anglais side effect, est un effet secondaire qui peut être désiré ou pas. Une fonction a un objectif principal. Et la suite des instructions écrites pour atteindre cet objectif peut avoir des effets sur les objets manipulés. C'est en particulier le cas avec les fonctions qui manipulent des objets mutables comme les listes. C'est un effet durable qui apparaît avec une fonction autrement que par la valeur renvoyée.

Dans le code qui suit, la première fonction a un effet de bord, pas la seconde.

```python
def ajoute(liste, x):
    liste.append(x)

def ajoute(liste, x):
    liste = liste + [x]
    return liste
```

Avec la première fonction, la liste passée en paramètre est modifiée par la méthode append. Avec la seconde fonction, l'affectation crée une nouvelle liste (qui est une variable locale).

On peut utiliser l'une ou l'autre de ces fonctions mais en connaissance de cause pour éviter un éventuel bug.

Remarque : une fonction sans effet de bord peut être plus simple à tester.

Dans l'exemple qui suit, on définit deux fonctions multiplie qui prennent en paramètres une liste et un nombre.

<!-- p. 3 -->
```python
def multiplie(liste, x):
    res = liste
    for i in range(len(res)):
    res[i] = x * res[i]
    return res

def multiplie(liste, x):
    res = liste
    return [x * res[i] for i in range(len(res))]
```

On définit une liste liste1 et on écrit liste2 = multiplie(liste1, 3). On obtient le même résultat pour liste2 avec les deux fonctions mais liste1 est modifiée avec la première fonction.

Remarque : un effet de bord peut être désiré, par exemple quand on utilise une liste ou un dictionnaire pour mémoriser des données.

### Spécification, annotation

### Spécification d'une fonction

Une spécification permet d'informer les utilisateurs de la tâche effectuée par la fonction, de préciser les contraintes imposées pour les paramètres et ce qui peut être attendu des résultats. Elle peut aussi préciser les messages d'erreurs affichés en cas de mauvaise utilisation. Elle est résumée dans la docstring, inscrite au début du corps de la fonction entre des triples guillemets.

```python

## L3 p. 3, lignes 157-380
L'expression s + t ne modifie pas s mais crée une nouvelle liste. L'instruction s += t modifie s et lui ajoute t à la fin.

<!-- p. 4 -->
### 4 Bibliothèques (modules) python

### Définition

Les modules (ou bibliothèques ou encore librairies) regroupent des fonctions et constantes utilisables dès lors que le module a été importé dans le code à exécuter, ainsi que des types de données particuliers.

L'importation se fait avec l'instruction import qui peut être utilisée de différentes façons :

```python
import monmodule_1
import monmodule_2 as modu
from monmodule_3 import *
from monmodule_4 import fonction_4_1, fonction_4_2

# On pourra ainsi à partir de ces différents chargements de bibliothèques
# utiliser les fonctions et variables suivantes :

monmodule_1.fonction_1_1(variable_1)
modu.fonction_2_1(variable_1, variable_2)
monmodule_3.constante_3_1
fonction_4_1(variable_1)
```

Certaines fonctions sont définies dans plusieurs modules. Pour maîtriser l'origine de l'utilisation d'une fonction, il est préférable de l'appeler en spécifiant sa bibliothèque. Par exemple la fonction sinus est définie dans les modules numpy et math. On l'appellera donc de la manière suivante :

```python
import math
import numpy as np # alias très classiquement utilisé
math.sin(x) # utilisation de la fonction sinus du module math
np.sin(x) # utilisation de la fonction sinus du module numpy plus complet : sin(np.array([...])) possible
```

Si on veut éviter ce genre de problèmes on peut importer le module numpy en entier par exemple (from numpy import \*) et uniquement les fonctions utiles de l'autre bibliothèque.

### 5 Définir sa propre fonction

L'instruction def permet de définir une fonction. Exemple :

```python
def ma_fonction(arg1, arg2):
    s = arg1 + arg2
    p = arg1 * arg2
    return p % s
```

Une fonction doit avoir :

- zéro, un ou plusieurs arguments (ici arg1 et arg2),

- des instructions à exécuter,

- une valeur de retour : la valeur de l'expression après le return.

<!-- p. 5 -->

L'instruction return arrête l'exécution de la fonction, même si elle est exécutée au milieu d'une boucle.

L'absence de return sous-entend un return None à la fin de la fonction.

L'instruction return None peut être abrégée en return.

L'expression lambda x : x+2 renvoie la fonction qui à x associe x+2.

### 6 Variables locales, variables globales

Chaque instruction de la forme nom = ... ou for nom in ..., présente dans le code d'une fonction, crée, lors de l'appel de la fonction, une variable locale nommée nom. Une telle variable n'est définie que pendant l'exécution de la fonction et peut tout à fait posséder le même nom qu'une variable qui existait avant l'appel, sans qu'il y ait de confusion entre ces deux variables.

On observe également ce comportement si nom est le nom d'un des arguments de la fonction; ainsi, Python accepte le code ci dessous, qui calcule le n-ième nombre harmonique $H_{n} = \sum_{k=1}^{n} \frac{1}{k}$ :

```python
def H(n):
    s = 0
    while n != 0:
    s += 1 / n
    n = n - 1
    return(s)
```

```txt
>>> n = 100000
>>> H(n)
12.090146129863408
>>> n
100000
```

Si un nom de variable apparaît ailleurs dans le code de la fonction, le compilateur reconnaît une variable globale, qui est donc une variable utilisée dans le corps d'une fonction mais non définie dans ce code. Ainsi, les différentes constantes utilisées dans la modélisation d'un problème sont en général des variables initialisées en début de programme, puis utilisées comme variables globales des différentes fonctions. Cependant, on peut parfois souhaiter qu'une fonction modifie une variable globale nom. Comme une instruction nom = ... crée automatiquement une variable locale nom, il faut préciser dans la définition de la fonction que la variable nom est globale, ce qui se fait en ajoutant la ligne global nom au début du code de la fonction. On trouvera des exemples d'utilisations de variables globales dans l'exercice 8.10

La distinction entre variables locales et globales s'applique également aux variables d'une sous-fonction : une variable locale d'une fonction peut être déclarée comme variable « globale » d'une de ses sous-fonctions. On utilisera alors le mot clef nonlocal au lieu de global.

### 7 Fichiers

Le chemin d'un fichier peut être défini à partir du répertoire courant (chemin relatif), ou à partir de la racine de l'ordinateur (chemin absolu). La fonction getcwd du module os renvoie le chemin absolu du répertoire courant. Il est également possible de modifier le répertoire courant, en utilisant la fonction chdir du module os (les exemples qui suivent correspondent à deux systèmes d'exploitation différents) :

<!-- p. 6 -->
```txt
>>> import os
>>> os.getcwd()
'/Users/OrdiFixe'
>>> os.chdir("Doc/Python")
>>> os.getcwd()
'/Users/OrdiFixe/Doc/Python'
```

```txt
>>> import os
>>> os.getcwd()
'C:/Users/OrdiFixe'
>>> os.chdir("Doc/Python")
>>> os.getcwd()
'C:\\//OrdiFixe/Doc/Python'
```

Pour ouvrir un fichier, on utilise la fonction open en lui indiquant le chemin (relatif ou absolu) du fichier. Nous utiliserons ici les trois options "w", "r" et "a", selon que l'on veut écrire dans le fichier, lire le fichier ou ajouter du texte au fichier. L'instruction

```txt
monfichier = open("exemple.txt", option)
```

crée un flux nommé monfichier qui va permettre, selon l'option choisie, d'écrire ou de lire dans le fichier exemple.txt du répertoire courant.

L'écriture et la lecture se font ensuite en utilisant les instructions :

```python
monfichier.write("chaine de caractère") # pour écrire à la suite du fichier
ligne = monfichier.readline() # pour lire la ligne suivante du fichier
texte = monfichier.read() # pour lire la totalité (restante) du fichier
lignes = monfichier.readlines() # pour obtenir la liste des lignes restantes dans le fichier
morceau = monfichier.read(n) # pour lire les n caractères qui suivent dans le fichier
```

Une fois le travail à effectuer terminé, il ne faut pas oublier de fermer le fichier, à l'aide de la méthode close :

```txt
monfichier.close()
```

C'est à ce moment qu'un fichier ouvert en écriture est physiquement créé. Si un fichier portant le même nom est déjà présent à l'endroit choisi, ce dernier sera écrasé sans avertissement.

L'encodage du fichier (ASCII, UTF8 ou encodage plus exotique) peut être précisé en argument optionnel de la fonction open pour que les caractères accentués (ou cyrilliques ou arabes) soient correctement traités.

Le fonctionnement de ces fonctions est explicité dans l'exemple suivant : on crée un fichier contenant quelques lignes de texte (tout d'abord en mode "w" puis en mode "a", puis on ouvre ce fichier pour vérifier son contenu. On rappelle que le caractère « passage à la ligne » est \n.

```python
>>> monfichier = open("Haïku.txt", "w", encoding='utf-8')
>>> monfichier.write(Un vieil étang et\nUne grenouille qui plonge, \n")
45 # nombre de caractères écrits
>>> monfichier.close()
>>> monfichier = open("Haïku.txt", "a")
>>> monfichier.write("Le bruit de l'eau.\n")
19 # nombre de caractères écrits
>>> monfichier.close()
>>> monfichier = open("Haïku.txt", "r", encoding='utf-8')
>>> monfichier.read(5)
'Un vi'
```

<!-- p. 7 -->
```txt
>>> monfichier.readline()
'eil étang et\n'
>>> monfichier.readlines()
['Une grenouille qui plonge, \n', 'Le bruit de l'eau.\n']
>>> monfichier.close()
```

Il est également possible d'utiliser un fichier ouvert en lecture comme un itérateur, l'itération se faisant alors sur les lignes du fichier :

```txt
>>> for L in open("Haïku.txt", "r", encoding='utf-8'): print(L)
Un vieil étang et
Une grenouille qui plonge,
Le bruit de l'eau.
```

### 8 Hasard

Les bibliothèques random et numpy.random permettent de générer des nombres aléatoires selon diverses lois (uniforme, binomiale, etc.). Elles utilisent toutes les deux Mersenne Twister (un PRNG $^{1}$ ). Ces bibliothèques sont conçues pour le calcul et pas pour le chiffrement. Certaines fonctions sont communes à ces bibliothèques, comme random() (qui tire un flottant au hasard dans [0,1]) ou choice(L) (qui tire au hasard un élément de L) ou shuffle(L) (qui mélange $^{2}$ L).

La fonction randint(a, b) tire un entier aléatoire (selon une loi uniforme) compris entre a inclus et b inclus pour la bibliothèque random. Mais elle tire un entier aléatoire compris entre a inclus et b exclu pour la bibliothèque numpy.random.

La bibliothèque numpy.random permet de simuler toutes les lois usuelles (voir la documentation de numpy).

```python
import numpy.random as rd
# Simule une loi binomiale, somme de n Bernoulli indépendantes de paramètres $p=0.2$.
B = rd.binomial(10, 0.2)
# Simule une loi normale d'espérance (moyenne) 5 et d'écart type 1.
N = rd.normal(5, 1)
P = rd.poisson(7) # Simule une loi de Poisson de paramètre 7.
```

Les bibliothèques secret et os (fonctions getrandom et urandom) génèrent du hasard de meilleure qualité utilisable, par exemple, pour de la cryptographie.

1. cf. chapitre 0 partie 4 page 13.

2. Le mélange « épuise » rapidement les générateurs pseudo-aléatoires (mais pas les TRNG). Pour une discussion sur ce sujet, voir la section 3.4.2 (Random Sampling and Shuffling) de [Knu13].

<!-- p. 8 -->
### Les méthodes à maîtriser

### Méthode 1.0 : Parcourir une liste
