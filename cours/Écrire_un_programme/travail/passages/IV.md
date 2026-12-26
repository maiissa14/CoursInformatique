# Dossier de la partie IV

## Plan

I. Expressions, instructions et structures de contrôle
II. Fonctions, modules et fichiers
III. Spécifier, annoter, contrôler et tester
IV. Programmation orientée objet
  A. Une nouvelle façon de programmer
    1. Programmation procédurale, programmation orientée objet
    2. Vocabulaire
    3. Conventions
  B. Création d'une classe
    1. Déclaration
    2. Méthode constructeur
    3. Méthode de représentation
    4. Autres méthodes
  C. Héritage et polymorphisme
    1. Classes filles
    2. Surcharge
    3. Méthodes spéciales

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| IV | variable aléatoire (objet et notion mathématique) | `X`, $X$ | - |
| IV | tableau donnant la loi | `T` | - |
| IV | paramètre de la loi de Bernoulli | $p$, `p` | - |
| global | noms propres à un programme | ceux de la source | - |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | IV | R132 | L1 dit que toute écriture nom.mot() applique une méthode ; L3 (math.sin(x)) montre que nom peut être un module, et qu'on appelle alors une fonction. Retenir : c'est une méthode lorsque nom désigne un objet, une fonction du module lorsque nom désigne un module |
| D5 | IV | R148, R150, R158, R160 | Pour le test de Bernoulli, la classe mère contient __repr__ mais pas __str__ : sinon print(X) appelle le __str__ hérité et n'affiche pas B(0.75) |
| D6 | IV | R160 | esperance n'est définie dans la classe mère que par un exercice écarté : dire que la méthode esperance est définie dans Bernoulli, et qu'elle surcharge celle de la classe mère si celle-ci en a une |
| D7 | IV | R158 | La parenthèse qui manque ligne 202 est donnée par la ligne 215 : VariableAleatoire.__init__(self, np.array([[0, 1], [1-p, p]])) |
| D8 | toutes | toutes | Ne pas recopier les renvois au livre d'origine (exercice 8.10, chapitre 12, section III.3, page 562, chapitre 0) |
| D9 | toutes | toutes | Indices à partir de 0, borne de droite exclue dans range et dans les tranches |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l54-265 | X est une variable aléatoire finie ; T est un tableau numpy à deux lignes (valeurs, puis probabilités) ; numpy est importé avec l'alias np |
| L1:l120-159 | les méthodes de représentation s'écrivent dans la classe VariableAleatoire, après son constructeur |
| L1:l196-247 | la classe mère VariableAleatoire a la méthode __repr__ et n'a pas la méthode __str__ |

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
R100 place de la docstring dans une fonction

## Erreurs des sources déjà repérées

ERREUR | R163 | - | L1 p.8 | 11.__add__(12) | (11).__add__(12) | 11.__add__(12) provoque une erreur de syntaxe, (11).__add__(12) renvoie 23

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R130 | programmation procédurale, ses limites à plusieurs programmeurs, modules | définition | L1:l10 | IV.A.1 | garder L1 |
| R131 | programmation orientée objet, types de données et classe | définition | L1:l12 | IV.A.1 | garder L1 |
| R132 | appel d'une méthode (liste.sort()) et appel d'une fonction (max(liste)) | remarque | L1:l14 | IV.A.1 | contradiction C1 |
| R133 | classe | définition | L1:l19 | IV.A.2 | garder L1 |
| R134 | instance d'une classe | définition | L1:l21 | IV.A.2 | garder L1 |
| R135 | instanciation | définition | L1:l23,l94 | IV.A.2 | garder L1 |
| R136 | attributs de classe et attributs d'objet | définition | L1:l25 | IV.A.2 | garder L1 |
| R137 | méthodes d'une classe | définition | L1:l27 | IV.A.2 | garder L1 |
| R138 | encapsulation, souplesse de Python | définition | L1:l29 | IV.A.2 | garder L1 |
| R139 | conventions de nom : classes, attributs, méthodes | remarque | L1:l33-35 | IV.A.3 | garder L1 |
| R140 | déclaration d'une classe | syntaxe | L1:l41-49 | IV.B.1 | garder L1 |
| R141 | docstring d'une classe et help | remarque | L1:l51 | IV.B.1 | garder L1 |
| R142 | attributs d'une variable aléatoire finie : loi, valeurs, probabilités | exemple | L1:l54-58 | IV.B.1 | garder L1 |
| R143 | méthode constructeur __init__ | syntaxe | L1:l62-70 | IV.B.2 | garder L1 |
| R144 | classe VariableAleatoire avec son constructeur | programme | L1:l70-83 | IV.B.2 | garder L1 |
| R145 | rôle de self et attributs définis à partir de T | remarque | L1:l85 | IV.B.2 | garder L1 |
| R146 | instanciation de X, un seul argument malgré deux paramètres | exemple | L1:l88-96 | IV.B.2 | garder L1 |
| R147 | paramètre par défaut du constructeur (loi de Bernoulli 1/2) | syntaxe | L1:l98-104 | IV.B.2 | garder L1 |
| R148 | méthode de représentation __str__ | programme | L1:l120-128 | IV.B.3 | garder L1 |
| R149 | définir X et l'afficher avec print | exemple | L1:l131-136 | IV.B.3 | garder L1 |
| R150 | méthode de représentation __repr__ | programme | L1:l138-143 | IV.B.3 | autre version de R148 |
| R151 | affichage de X dans la console avec __repr__, avec __str__ | exemple | L1:l145-157 | IV.B.3 | garder L1 |
| R152 | print indispensable depuis l'éditeur | mise en garde | L1:l159 | IV.B.3 | garder L1 |
| R153 | définition d'une méthode ordinaire | syntaxe | L1:l165-171 | IV.B.4 | garder L1 |
| R154 | classe mère, classe fille, héritage | définition | L1:l186 | IV.C.1 | garder L1 |
| R155 | dériver d'une classe : object ou classe mère | remarque | L1:l196 | IV.C.1 | garder L1 |
| R156 | surcharge, spécialisation, polymorphisme | définition | L1:l190,l194 | IV.C.2 | garder L1 |
| R157 | ordre de recherche d'une méthode : sous-classe puis classe | propriété | L1:l192 | IV.C.2 | garder L1 |
| R158 | classe fille Bernoulli | programme | L1:l70-83,l138-143,l196-210 | IV.C.2 | garder L1, avec R144 et R150 comme classe mère |
| R159 | appel du constructeur de la classe mère, surcharge de __repr__ | remarque | L1:l212-218 | IV.C.2 | garder L1 |
| R160 | test de la classe Bernoulli et esperance surchargée | exemple | L1:l218-238 | IV.C.2 | garder L1 |
| R161 | ne pas réutiliser un nom d'attribut de la classe mère | mise en garde | L1:l247 | IV.C.2 | garder L1 |
| R162 | méthodes spéciales : tirets bas, classe object | définition | L1:l161,L1:l251 | IV.C.3 | mixte |
| R163 | méthode spéciale __add__ et opérateur + | propriété | L1:l253 | IV.C.3 | garder L1 |

# Extraits des sources

## L1 p. 1, lignes 2-261
## Chapitre 23

## Programmation orientée objet

### I Une nouvelle façon de programmer

### I.1 Programmation procédurale, programmation orientée objet

Jusqu'ici, les programmes ont été réalisés en programmation procédurale, c'est-à-dire que chaque programme a été décomposé en fonctions réalisant des tâches simples. C'est une programmation efficace tant qu'une seule personne travaille sur le programme et que celui-ci n'est pas trop gros. Mais lorsque plusieurs programmeurs travaillent simultanément sur un projet, il est nécessaire de programmer autrement afin qu'il n'y ait pas de conflit entre les fonctions construites par chaque personne. Chaque programmeur conçoit une partie du programme, un module, avec des « fonctions » documentées et un programmeur s'occupe d'assembler les modules en connaissant les spécifications des « fonctions » de chaque module, mais sans en connaître le code.

En programmation orientée objet, on fabrique de nouveaux types de données correspondant aux besoins du programme. Lorsqu'on fabrique un type de données, on réfléchit aux caractéristiques des objets qui seront de ce type et aux actions possibles à partir de ces objets. Ces caractéristiques et ces actions sont regroupées dans un code spécifique associé au type de données, appelé classe.

Pour le type de données list, une action possible sur les objets de type liste est le tri de celle-ci. Cela a déjà été rencontré et s'exécute avec l'instruction liste.sort(). On a déjà vu qu'on par-lait alors de méthode, en fait chaque fois que l'on rencontre la syntaxe nom+point+mot-clé(), on applique une méthode. La syntaxe d'appel de ces méthodes diffère de celle des fonctions, puisque par exemple pour appeler la fonction qui renvoie le maximum d'une liste, on écrit max(liste) et non pas liste.max(). Les deux notions de fonctions et de méthodes sont donc distinctes et peuvent cohabiter. Mais pour modifier un objet d'une classe, il est recommandé de lui appliquer une méthode.

<!-- p. 2 -->
### I.2 Le vocabulaire à connaître

- Le type de données avec ses caractéristiques et ses actions possibles s'appelle la classe.

- Un objet du type de la classe s'appelle une instance de la classe.

- Lorsqu'on définit un objet de la classe, on parle d'instanciation.

- Les caractéristiques (ou variables) de la classe s'appellent les attributs. Il peut y avoir des attributs de la classe et des attributs de l'objet. Les attributs de la classe sont définis au niveau de la classe et concernent tous les objets de la classe, les attributs d'objets sont définis au niveau de l'objet et sont propres à l'instance. Nous travaillerons principalement avec des attributs d'objets.

- Les actions possibles à partir des objets s'appellent les méthodes.

- On dit que les attributs et les méthodes sont encapsulés dans la classe. Dans la plupart des langages orientés objet, cela signifie que les attributs et les méthodes ne sont pas accessibles en dehors de la classe. Python offre plus de souplesse : un attribut peut éventuellement être modifié à l'extérieur de la classe, mais cela n'est pas recommandé.

### I.3 Conventions

- Un nom de classe s'écrit toujours avec des majuscules. Dans ce chapitre, on créera par exemple une classe VariableAleatoire.

- On nomme le reste en minuscules avec des underscores nom\_d\_attribute, nom\_de\_methode.

### II Création d'une classe pas à pas

### II.1 Déclaration de classe et réflexion associée

Nous allons créer une classe simple, la classe VariableAleatoire.

La première étape est la déclaration de la classe, ce qui se fait par

```python
class VariableAleatoire(object) :
    """Déclaration d'une classe qui fabrique un nouveau type de données,
    le type VariableAleatoire"""
```

Il est toujours important de décrire brièvement sous la ligne de code le type d'objet créé. Cela permet à un utilisateur extérieur d'avoir des informations en appelant l'aide par help (VariableAleatoire). Nous reviendrons dans le paragraphe III.2, page 562, sur ce que désigne object.

<!-- p. 3 -->
Réfléchissons maintenant aux attributs d'une variable aléatoire; une variable aléatoire finie $X$ possède une loi qui elle-même est la donnée de $X(\Omega) = \{x_1, \ldots, x_n\}$ et de l'application $X(\Omega) \to [0; 1]$, $x \mapsto P(X = x)$. Cette loi peut donc être représentée par le tableau :

<table><tr><td> $x_{1}$ </td><td> $x_{2}$ </td><td>...</td><td> $x_{n}$ </td></tr><tr><td> $P(X = x_{1})$ </td><td> $P(X = x_{2})$ </td><td>...</td><td> $P(X = x_{n})$ </td></tr></table>

Ce tableau est un attribut, de même que la liste $[x_{1}, x_{2}, \ldots, x_{n}]$ correspondant à $X(\Omega)$, l'entier $\text{Card}(X(\Omega))$, la liste des probabilités $[P(X = x_{1}), P(X = x_{2}), \ldots, P(X = x_{n})]$. Toutes ces variables sont des attributs de notre variable aléatoire. Nous allons apprendre comment initialiser un objet de type VariableAleatoire et comment définir ses attributs.

### II.2 La méthode constructeur

Très important : comme toutes les méthodes, elle est indentée par rapport à la ligne d'en-tête déclarant la classe.

Une méthode constructeur commence toujours par

```python
def __init__(self,...):
```

Les ... sont des paramètres qui permettent notamment de définir les attributs. Comme pour la variable aléatoire, la donnée du tableau précédemment décrit permet de définir les attributs que nous avons choisis, le seul paramètre qui nous intéresse ici est ce tableau T. Nous écrirons donc

```python
class VariableAleatoire(object) :
    """Variable aléatoire représentée par la donnée du tableau
    [[x_1,...,x_n],[p_1,...,p_n]]"""
    def __init__(self,T) :
    """Construit la variable aléatoire définie par le tableau
    T = [[x_1,...,x_n],[p_1,...,p_n]]"""
    self.loi = T
    self.n = np.shape(T)[1]
    self.valeurs = [T[0,i] for i in range(self.n)]
    self.proba = [T[1,i] for i in range(self.n)]
```

Noter la présence de self en premier argument de la méthode. Il s'agit de l'objet lui-même. On pourrait l'appeler par n'importe quel autre nom, mais une convention très forte consiste à le nommer self. Dans l'exemple proposé, loi, n, valeurs et proba sont des attributs de l'objet définis à partir du paramètre T.

<!-- p. 4 -->
À partir de là, nous pouvons initialiser une variable aléatoire X par

```txt
X = VariableAleatoire(T)
```

L'opération précédente est appelée instanciation d'un objet de la classe VariableAleatoire.

Évidemment T doit être un tableau, mais bien que la méthode ait deux paramètres, on ne l'appelle qu'avec un seul argument puisqu'on ne donne pas d'argument correspondant à self.

On peut choisir de travailler par défaut sur une variable aléatoire suivant une loi de Bernoulli de paramètre 1/2, on remplacera alors la première ligne du code constructeur par

```python
def __init__(self,T = np.array([[0,1],[0.5,0.5]])) :
```

Bien sûr, on aura pris soin d'importer auparavant numpy avec l'alias np. L'appel X = VariableAleatoire() définira alors la variable aléatoire uniforme sur $\{0,1\}$.

### Exercice 23.1 Classe Son

Un son pur est caractérisé par sa hauteur (si le signal est $t \mapsto \sin(\omega t)$, la hauteur est la fréquence $\omega/(2\pi)$, par exemple la hauteur du la du diapason est 440Hz) et on peut associer à un son une durée. Construire une classe Son et sa méthode constructeur définissant les attributs haut pour la hauteur et durée pour la durée. La méthode constructeur commencera donc par def \_\_init\_\_(self,f,t) :

Pour écouter un son pur de hauteur et de durée déterminées, Python dispose du module winsound. Vérifier que le programme suivant associé à la classe Son fonctionne :

```julia
import winsound
la = Son(440,250)
winsound.Beep(la.haut,la.duree)
```

### II.3 La méthode de représentation

On aimerait que print(X) affiche la loi de X sous forme de tableau. On va donc maintenant définir une méthode d'affichage. Cette méthode commence par def \_\_str\_\_(self):

On a défini l'attribut loi, c'est donc lui qu'on affiche et pour cela on le convertit en chaîne de caractères, ce qui donnera

```python
def __str__(self) :
    return "Table de loi de la variable aléatoire :\
    \n {}".format(str(self.loi))
```

<!-- p. 5 -->
On peut maintenant définir une variable X et l'afficher.

```txt
X = VariableAleatoire()
print(X)
```

Il y a une autre possibilité pour la méthode d'affichage : on peut écrire une méthode \_\_repr\_\_. Ainsi, on peut afficher directement ce qu'on veut faire afficher lorsqu'on appelle une instance de l'objet, sans utiliser print().

```python
def __repr__(self):
    return "Table de loi de la variable aléatoire :\n {}".format(str(self.loi))
```

En définissant X comme précédemment, si on tape juste X dans la console, on obtient l'affichage :

```txt
Table de loi de la variable aléatoire :
[[ 0. 1. ]
[ 0.5 0.5]]
```

Alors qu'avec la méthode str, si on tape juste X dans la console, on obtient l'affichage :

```txt
<__main__.VariableAleatoire object at 0x036A4D90>
```

Attention, si on travaille dans l'éditeur, il faut impérativement utiliser print dans les deux cas pour déclencher un affichage dans la console.

Remarque. Les méthodes \_\_init\_\_, \_\_repr\_\_, \_\_str\_\_ sont des méthodes spéciales. Ces méthodes sont présentées dans la section III.3. On les repère par la présence des tirets bas avant et après le nom de la méthode.

### II.4 D'autres méthodes

On peut maintenant définir des méthodes propres à la classe comme on définirait des fonctions dans un programme procédural. Elles sont indentées dans la classe et commencent par

```txt
def nom_de_la_methode(...):
```

Il n'y a pas de tirets bas avant et après le nom de la méthode pour une méthode ordinaire.

<!-- p. 6 -->
### Exercice 23.2

Écrire une méthode esperance qui retourne l'espérance d'une variable aléatoire.

Exercice 23.3

Écrire une méthode qui remplace la variable aléatoire X correspondant au tableau $\left[\left[x_{1},x_{2},x_{3},\ldots,x_{n}\right],\left[p_{1},p_{2},p_{3},\ldots,p_{n}\right]\right]$ par la variable aléatoire correspondant au tableau $\left[\left[p_{1}x_{1}+p_{2}x_{2},x_{3},\ldots,x_{n}\right],\left[p_{1}+p_{2},p_{3},\ldots,p_{n}\right]\right]$. Ici, il faut modifier les attributs de X.

### III Héritage et polymorphisme

### III.1 Classes filles

Lorsqu'une classe est définie, on peut définir des sous-classes. La classe initiale est appelée classe mère, on dit que les sous-classes dérivent de la classe mère et les sous-classes s'appellent aussi classes filles. Les attributs définis pour les éléments de la classe mère existeront aussi pour les objets de chaque classe fille, de même la classe fille héritera de toutes les méthodes de la classe mère.

### III.2 Surcharge, polymorphisme

On peut également modifier une méthode spécifiquement pour la sous-classe, tout en conservant le nom de la méthode de la classe mère.

Lorsqu'on appelle nom.methode() pour nom dans une sous-classe, en premier lieu méthode est recherchée au niveau de la sous-classe, et si elle n'est pas trouvée au niveau de la sous-classe, elle est recherchée au niveau de la classe.

On parle de polymorphisme pour désigner la possibilité de redéfinir une méthode dans des classes héritant d'une classe de base, on parle aussi de spécialisation ou encore de surcharge de la méthode. Il est alors possible d'appeler la méthode d'un objet sans se soucier de la génération de sa classe.

Créons une classe fille Bernoulli héritant de la classe mère VariableAleatoire. Il suffit pour cela de remplacer object par le nom de la classe mère. En fait, dans la syntaxe vue précédemment, nous précisions que notre classe dérivait de la classe object dont dérivent tous les objets Python.

<!-- p. 7 -->
```python
class Bernoulli(VariableAleatoire):
    def __init__(self,p):
    VariableAleatoire.__init__(self,np.array([[0,1],[1-p,p]])
    self.p = p

    def __repr__(self):
    return "B({})".format(self.p)

    def esperance(self):
    return self.p
```

On a surchargé la méthode constructeur initiale. Grâce à la ligne de code

```txt
VariableAleatoire.__init__(self, np.array([[0, 1], [1-p, p]]))
```

d'une part on a défini la loi de la variable aléatoire Bernoulli, mais d'autre part on récupère ainsi les attributs de la classe VariableAleatoire. On a également surchargé la méthode \_\_repr\_\_ pour avoir un affichage plus adapté. Testons cela :

```lua
X = Bernoulli(0.75)
print(X)
print(X.valeurs)
print(X.proba)
print(X.esperance())
```

On obtient :

```txt
>>>
B(0.75)
[0.0, 1.0]
[0.25, 0.75]
0.75
```

On a également surchargé la méthode espérance puisqu'on sait que pour une variable aléatoire suivant la loi de Bernoulli de paramètre $p$ l'espérance est égale à $p$.

### Exercice 23.4

1. Écrire une fonction comb qui prend pour paramètres deux entiers $n$ et $p$ et renvoie le coefficient binomial $\binom{n}{p}$. On pourra remarquer que $\binom{n}{p} = \prod_{k=0}^{p-1} \frac{n-k}{p-k}$.

<!-- p. 8 -->
2. Écrire alors une classe Binomiale qui est une classe fille de la classe VariableAleatoire, surcharger la méthode constructeur, définir les attributs correspondant à n et p. Surcharger la méthode de représentation et la méthode esperance.

Attention! Comme pour les méthodes, lorsqu'on appelle nom. attribut pour nom dans une sous-classe, en premier lieu attribut est recherché au niveau de la sous-classe, et s'il n'est pas trouvé au niveau de la sous-classe, il est recherché au niveau de la classe. En conséquence, il faut éviter d'introduire dans la classe fille un nouvel attribut portant le nom d'un attribut défini au niveau de la classe mère, pour éviter les confusions. Par exemple, pour la classe Binomiale, il ne faut pas appeler n le premier paramètre de la loi car n désigne le nombre de valeurs prises par la variable aléatoire dans la classe mère VariableAleatoire.

### III.3 Surcharge des méthodes spéciales

Les méthodes spéciales sont celles qui se présentent sous la forme \_\_nom\_de\_la\_methode\_\_. Elles sont définies dans la classe object dont dérivent toutes les classes. La classe object est en quelque sorte l'ancêtre de toutes les classes. Si une méthode de ce type est appelée, Python cherche la définition du meilleur niveau de classe, c'est-à-dire la plus jeune dans laquelle cette méthode a été surchargée.

On a déjà vu quelques méthodes spéciales, les méthodes \_\_init\_\_, \_\_repr\_\_ et \_\_str\_\_. On va s'intéresser à une autre méthode spéciale : la méthode \_\_add\_\_. C'est cette méthode qui est appelée chaque fois qu'on exécute + entre deux objets. En fait, il est équivalent d'écrire 11+12 ou 11.\_\_add\_\_(12) aussi bien entre entiers qu'entre listes. Entre deux listes, le symbole + exécute la concatenation des deux listes, alors qu'entre deux entiers il exécute la somme des entiers.

### Exercice 23.5 Classe Durée

1. Définir une classe Duree et sa méthode constructeur prenant en argument un tuple contenant le nombre de minutes et le nombre de secondes ; les attributs seront le nombre de minutes et le nombre de secondes.

2. Surcharger la méthode spéciale \_\_repr\_\_ pour obtenir un affichage satisfaisant d'une durée.

3. Surcharger la méthode spéciale \_\_add\_\_ pour obtenir l'opération d'ajout de deux objets de la classe Duree.
