// ---- Partie IV ----
const c130=R`
def aire(c):
    return c * c

def volume(c):
    return aire(c) * c

print(volume(3))`;
const c131=R`
class Compteur(object):
    def __init__(self):
        self.n = 0

    def avance(self):
        self.n = self.n + 1

a = Compteur()
b = Compteur()
a.avance()
print(a.n, b.n)`;
const c136=R`
class Chien(object):
    pattes = 4

    def __init__(self, nom):
        self.nom = nom

a = Chien("Rex")
b = Chien("Zoé")
print(a.nom, b.nom)
print(a.pattes, b.pattes)`;
const c140=R`
class VariableAleatoire(object):
    """Déclaration d'une classe qui fabrique
    le type VariableAleatoire"""

X = VariableAleatoire()
print(type(X).__name__)`;
const c144=R`
import numpy as np

class VariableAleatoire(object):
    def __init__(self, T):
        self.loi = T
        self.n = np.shape(T)[1]
        self.valeurs = [T[0,i] for i in range(self.n)]
        self.proba = [T[1,i] for i in range(self.n)]

X = VariableAleatoire(np.array([[1, 2, 3], [0.2, 0.5, 0.3]]))
print(X.n)`;
const c147=R`
import numpy as np

class VariableAleatoire(object):
    def __init__(self, T=np.array([[0,1],[0.5,0.5]])):
        self.loi = T

X = VariableAleatoire()
print(X.loi)`;
const c148=R`
import numpy as np

class VariableAleatoire(object):
    def __init__(self, T=np.array([[0,1],[0.5,0.5]])):
        self.loi = T

    def __str__(self):
        return "Table de loi :\n{}".format(str(self.loi))

X = VariableAleatoire()
print(X)`;
const c150=R`
class Point(object):
    def __init__(self, x):
        self.x = x

    def __repr__(self):
        return "Point({})".format(self.x)

P = Point(3)
print(repr(P))
print(P)
print([P, P])`;
const c153=R`
class Compte(object):
    def __init__(self, s):
        self.solde = s

    def depot(self, x):
        self.solde = self.solde + x

c = Compte(10)
c.depot(5)
print(c.solde)`;
const c154=R`
class Animal(object):
    def __init__(self, nom):
        self.nom = nom

    def parle(self):
        return "..."

class Chat(Animal):
    pass

c = Chat("Félix")
print(c.nom, c.parle())`;
const c156=R`
class Animal(object):
    def parle(self):
        return "..."

class Chat(Animal):
    def parle(self):
        return "miaou"

for a in [Animal(), Chat()]:
    print(a.parle())`;
const c157=R`
class A(object):
    def f(self):
        return "f de A"
    def g(self):
        return "g de A"

class B(A):
    def g(self):
        return "g de B"

x = B()
print(x.g())
print(x.f())`;
const c158=R`
import numpy as np

class VariableAleatoire(object):
    def __init__(self, T):
        self.loi = T
        self.n = np.shape(T)[1]

    def __repr__(self):
        return "Table de loi :\n {}".format(str(self.loi))

class Bernoulli(VariableAleatoire):
    def __init__(self, p):
        VariableAleatoire.__init__(self, np.array([[0,1],[1-p,p]]))
        self.p = p

    def __repr__(self):
        return "B({})".format(self.p)

    def esperance(self):
        return self.p

X = Bernoulli(0.75)
print(X)
print(X.esperance())`;
const c162=R`
class A(object):
    pass

a = A()
print(hasattr(a, "__repr__"))
print(hasattr(a, "__add__"))`;
const c163=R`
print(11 + 12)
print((11).__add__(12))
print([1] + [2])
print([1].__add__([2]))`;

COURS({
R130:{h:R`Découper en fonctions.`, t:R`En programmation procédurale, on construit le programme à partir de fonctions simples.`, v:[
 [prog(c130,[1,2],{}),R`Une première tâche : calculer une aire.`],
 [prog(c130,[4,5],{}),R`Une deuxième tâche, qui réutilise la première.`],
 [prog(c130,[7],{},"27"),R`Le programme assemble les fonctions : $3^3=27$.`],
 [[["Données","Traitements"],["des nombres, des listes…",["des fonctions","on"]]],R`Les données d'un côté, les fonctions de l'autre.`]]},
R131:{h:R`Un nouveau type, avec ses caractéristiques et ses actions.`, t:R`Une classe décrit un nouveau type de données : ce que ses objets contiennent et ce qu'ils savent faire.`, v:[
 [prog(c131,[1,2,3],{}),R`La classe \py{Compteur} : la caractéristique \py{n}.`],
 [prog(c131,[5,6],{}),R`Une action possible : avancer.`],
 [prog(c131,[8,9],{"a.n":"0","b.n":"0"}),R`On fabrique deux objets de ce type.`],
 [prog(c131,[10,11],{"a.n":"1","b.n":"0"},"1 0"),R`Seul \py{a} avance : chaque objet a son propre \py{n}.`]]},
R133:{h:R`C'est le plan.`, t:R`La classe est le type lui-même, avec ses données et ses actions.`, v:[
 [[["Classe","Contient"],[[R`\py{Compteur}`,"on"],R`l'attribut \py{n}`]],R`Des caractéristiques…`],
 [[["Classe","Contient"],[R`\py{Compteur}`,R`l'attribut \py{n}`],[R`\py{Compteur}`,[R`l'action \py{avance}`,"on"]]],R`…et des actions.`],
 [prog(c131,[1],{}),R`Comme \py{int} ou \py{list}, \py{Compteur} est un type. Ce n'est pas encore un objet.`]]},
R134:{h:R`Un objet fabriqué à partir du plan.`, t:R`Une instance est un objet dont le type est la classe.`, v:[
 [prog(c131,[8],{"a.n":"0"}),R`\py{a} est une instance de \py{Compteur}.`],
 [prog(c131,[9],{"a.n":"0","b.n":"0"}),R`\py{b} en est une autre, indépendante.`],
 [[["Classe","Instances"],[R`\py{Compteur}`,[R`\py{a}, \py{b}`,"on"]],[R`\py{list}`,R`\py{[1]}, \py{[]}`]],R`Une seule classe, autant d'instances qu'on veut.`]]},
R135:{h:R`Le nom du geste qui crée un objet.`, t:R`Instancier, c'est fabriquer un objet de la classe.`, v:[
 [prog(c131,[8],{}),R`Le nom de la classe suivi de parenthèses : \py{Compteur()}.`],
 [prog(c131,[2,3],{}),R`Python appelle alors \py{\_\_init\_\_}, qui prépare l'objet.`],
 [prog(c131,[8],{"a.n":"0"}),R`L'objet prêt est rangé dans \py{a}. Le piège : sans les parenthèses, \py{a = Compteur} désigne la classe et ne crée rien.`]]},
R136:{h:R`Attributs communs à la classe, ou propres à chaque objet.`, t:R`Les attributs sont les variables d'une classe.`, v:[
 [prog(c136,[2],{}),R`\py{pattes} est défini au niveau de la classe : tous les chiens en ont 4.`],
 [prog(c136,[4,5],{}),R`\py{self.nom} est un attribut d'objet : propre à chaque instance.`],
 [prog(c136,[9],{"a.nom":"'Rex'","b.nom":"'Zoé'"},"Rex Zoé"),R`Chacun son nom.`],
 [prog(c136,[10],{"a.pattes":"4","b.pattes":"4"},"Rex Zoé\n4 4"),R`Et la même valeur de \py{pattes}. On lit un attribut avec un point, sans parenthèses.`]]},
R137:{h:R`Des fonctions qui appartiennent à la classe.`, t:R`Une méthode est une action qu'un objet sait faire.`, v:[
 [prog(c131,[5,6],{}),R`Une méthode s'écrit dans la classe, avec \py{self} en premier paramètre.`],
 [prog(c131,[10],{"a.n":"1"}),R`\py{a.avance()} : on l'applique à \py{a}. \py{self} désigne \py{a}.`],
 [[["Appel","Signifie"],[R`\py{a.avance()}`,["agit sur \\py{a}","on"]],[R`\py{b.avance()}`,R`agit sur \py{b}`]],R`Le piège : oublier les parenthèses n'exécute rien.`]]},
R138:{h:R`Tout est rangé au même endroit.`, t:R`Les données et les actions d'un type sont réunies dans sa classe.`, v:[
 [[["Dans la classe \\py{Compteur}","Sorte"],[R`\py{n}`,["attribut","on"]]],R`La donnée.`],
 [[["Dans la classe \\py{Compteur}","Sorte"],[R`\py{n}`,"attribut"],[R`\py{\_\_init\_\_}, \py{avance}`,["méthodes","on"]]],R`Les actions qui la manipulent.`],
 [prog(c131,[1,2,3,5,6],{}),R`Elles sont **encapsulées** dans la classe : celui qui l'utilise appelle les méthodes sans avoir à connaître l'intérieur.`]]},
R132e:{t:R`Une **méthode** s'applique à un objet : \py{liste.sort()}. Une fonction s'appelle avec l'objet en argument : \py{max(liste)}. Avec la syntaxe \py{nom.mot()}, \py{nom} est soit un objet (méthode), soit un module (fonction du module).`},
R139e:{t:R`Convention : un nom de classe prend des majuscules, \py{VariableAleatoire}. Les attributs et les méthodes s'écrivent en minuscules avec des tirets bas : \py{nom\_de\_methode}.`},
R140:{h:R`Le mot \py{class}, le nom, la classe mère.`, t:R`La déclaration ouvre la classe, avec sa description.`, v:[
 [prog(c140,[1],{}),R`\py{class}, le nom, puis \py{(object)} et les deux-points.`],
 [prog(c140,[2,3],{}),R`La docstring, indentée : elle décrit le type créé.`],
 [prog(c140,[5,6],{},"VariableAleatoire"),R`Le nouveau type existe : on peut déjà créer un objet, même vide.`]]},
R141e:{t:R`Écris une courte description sous la ligne \py{class}. Un autre programmeur la lira avec \py{help(VariableAleatoire)}.`},
R143:{h:R`Un nom spécial, avec des tirets bas, et \py{self}.`, t:R`Le constructeur prépare chaque nouvel objet.`, v:[
 [prog(c131,[2],{}),R`\py{\_\_init\_\_} : **deux** tirets bas de chaque côté, et \py{self} en premier.`],
 [prog(c131,[3],{}),R`Il définit les attributs, ici \py{self.n}. Il est indenté dans la classe.`],
 [prog(c131,[8],{"a.n":"0"}),R`Il est appelé tout seul à la création. Le piège : un seul tiret bas, et Python ne le reconnaît pas.`]]},
R144:{h:R`Le tableau donne les valeurs et leurs probabilités.`, t:R`Le constructeur range le tableau puis en tire la taille, les valeurs et les probabilités.`, v:[
 [prog(c144,[10],{}),R`Trois valeurs : 1, 2, 3, avec les probabilités 0,2, 0,5, 0,3.`],
 [prog(c144,[5],{}),R`On garde le tableau entier dans \py{self.loi}.`],
 [prog(c144,[6],{"self.n":"3"}),R`\py{np.shape(T)} donne (lignes, colonnes) : la colonne compte les valeurs.`],
 [prog(c144,[7,8],{"self.n":"3"}),R`Ligne 0 : les valeurs. Ligne 1 : les probabilités.`],
 [prog(c144,[11],{"X.n":"3"},"3"),R`L'objet \py{X} garde ces quatre attributs.`]]},
R145e:{t:R`\py{self} désigne l'objet en train d'être manipulé. Le nom n'est qu'une convention, mais respecte-la. \py{loi}, \py{n}, \py{valeurs} et \py{proba} sont des attributs de l'objet, calculés à partir de \py{T}.`},
R147:{h:R`Une valeur à utiliser quand on ne donne rien.`, t:R`Un paramètre par défaut permet de créer l'objet sans argument.`, v:[
 [prog(c147,[4],{}),R`Après \py{=}, la valeur prise si on ne donne pas \py{T}.`],
 [prog(c147,[7],{}),R`\py{VariableAleatoire()} : pas d'argument.`],
 [prog(c147,[8],{},"[[0.  1. ]\n [0.5 0.5]]"),R`On obtient 0 et 1 avec la probabilité $\frac12$ chacun.`],
 [[["Appel",R`\py{T} utilisé`],[R`\py{VariableAleatoire()}`,["la valeur par défaut","on"]],[R`\py{VariableAleatoire(U)}`,R`\py{U}`]],R`Le piège : il faut importer \py{numpy} **avant** de définir la classe.`]]},
R148:{h:R`Une méthode spéciale qui renvoie un texte.`, t:R`\py{\_\_str\_\_} décide de ce que \py{print} affiche pour l'objet.`, v:[
 [prog(c148,[7],{}),R`Le seul paramètre est \py{self}.`],
 [prog(c148,[8],{}),R`Elle **renvoie** une chaîne : \py{str} convertit le tableau, \py{format} l'insère à la place de \py{\{\}}.`],
 [prog(c148,[11],{},"Table de loi :\n[[0.  1. ]\n [0.5 0.5]]"),R`\py{print(X)} appelle cette méthode. Le piège : y mettre un \py{print} au lieu d'un \py{return}.`]]},
R150:{h:R`La représentation de l'objet, utilisée aussi par la console.`, t:R`\py{\_\_repr\_\_} donne le texte qui représente l'objet.`, v:[
 [prog(c150,[5,6],{}),R`Elle renvoie une chaîne.`],
 [prog(c150,[9],{},"Point(3)"),R`\py{repr(P)} l'appelle : c'est ce que montre la console quand on tape \py{P}.`],
 [prog(c150,[10],{},"Point(3)\nPoint(3)"),R`Sans \py{\_\_str\_\_}, \py{print} se sert aussi de \py{\_\_repr\_\_}.`],
 [prog(c150,[11],{},"Point(3)\nPoint(3)\n[Point(3), Point(3)]"),R`Dans une liste aussi. L'inverse est faux : \py{\_\_str\_\_} seul ne change pas la console.`]]},
R152e:{t:R`Dans un fichier que tu exécutes, taper \py{X} seul n'affiche rien, avec \py{\_\_str\_\_} comme avec \py{\_\_repr\_\_}. Il faut écrire \py{print(X)}.`},
R153:{h:R`Comme une fonction, mais dans la classe.`, t:R`Une méthode ordinaire s'écrit avec \py{def}, indentée dans la classe, sans tirets bas.`, v:[
 [prog(c153,[5],{}),R`\py{def depot(self, x)} : \py{self} d'abord, puis les arguments.`],
 [prog(c153,[8],{"c.solde":"10"}),R`On crée un compte de 10.`],
 [prog(c153,[9,6],{x:"5","self.solde":"15"}),R`\py{c.depot(5)} : \py{self} est \py{c} et \py{x} vaut 5.`],
 [prog(c153,[10],{"c.solde":"15"},"15"),R`Un seul argument à l'appel pour deux paramètres : \py{self} est fourni tout seul.`]]},
R154:{h:R`La fille reçoit tout de la mère.`, t:R`Une classe fille hérite des attributs et des méthodes de sa classe mère.`, v:[
 [prog(c154,[1,2,3,5,6],{}),R`La classe mère \py{Animal} : un nom et une méthode.`],
 [prog(c154,[8,9],{}),R`La fille \py{Chat} dérive d'\py{Animal}. Elle n'ajoute rien (\py{pass}).`],
 [prog(c154,[11],{"c.nom":"'Félix'"}),R`Elle utilise pourtant le constructeur hérité.`],
 [prog(c154,[12],{},"Félix ..."),R`Et la méthode \py{parle} aussi.`]]},
R155e:{t:R`Pour dériver une classe, on met le nom de la mère entre parenthèses : \py{class Chat(Animal)}. Écrire \py{(object)} veut dire qu'on part de la classe de base de tous les objets Python.`},
R156:{h:R`Même nom de méthode, autre code.`, t:R`Une classe fille peut redéfinir une méthode de sa mère.`, v:[
 [prog(c156,[2,3],{}),R`La mère a une méthode \py{parle}.`],
 [prog(c156,[6,7],{}),R`La fille la **redéfinit** sous le même nom.`],
 [prog(c156,[10],{},"..."),R`Pour un \py{Animal}, on obtient la version de la mère.`],
 [prog(c156,[10],{},"...\nmiaou"),R`Même ligne de code, résultat différent selon l'objet : c'est le **polymorphisme**.`]]},
R157:{h:R`On cherche d'abord au plus près de l'objet.`, t:R`Python cherche la méthode dans la classe fille, puis dans la mère.`, v:[
 [prog(c157,[2,3,4,5,7,8,9],{}),R`\py{B} dérive de \py{A} et redéfinit seulement \py{g}.`],
 [prog(c157,[12],{},"g de B"),R`\py{x.g()} : \py{g} est dans \py{B}, on s'arrête là.`],
 [prog(c157,[13],{},"g de B\nf de A"),R`\py{x.f()} : absente de \py{B}, on remonte dans \py{A}.`],
 [[["Recherche","Où"],["1",["la classe de l'objet","on"]],["2","la classe mère"]],R`Si on ne la trouve nulle part, Python signale une erreur.`]]},
R158:{h:R`La fille appelle le constructeur de la mère, puis ajoute \py{p}.`, t:R`\py{Bernoulli} est une variable aléatoire particulière, à deux valeurs 0 et 1.`, v:[
 [prog(c158,[11],{}),R`Elle hérite de \py{VariableAleatoire}.`],
 [prog(c158,[13],{p:"0.75"}),R`Le constructeur de la mère remplit \py{loi} : 0 avec $1-p$, 1 avec $p$.`],
 [prog(c158,[14],{"self.p":"0.75","self.n":"2"}),R`Puis on ajoute l'attribut \py{p}.`],
 [prog(c158,[23,17],{"X.p":"0.75"},"B(0.75)"),R`\py{print(X)} utilise le \py{\_\_repr\_\_} de la fille, plus court.`],
 [prog(c158,[24,20],{"X.p":"0.75"},"B(0.75)\n0.75"),R`L'espérance d'une Bernoulli est $p$.`]]},
R159e:{t:R`La fille redéfinit \py{\_\_init\_\_}, mais appelle d'abord celui de la mère avec \py{VariableAleatoire.\_\_init\_\_(self, …)} : la loi est définie et les attributs de la mère existent. Elle redéfinit aussi \py{\_\_repr\_\_} pour un affichage plus court.`},
R161e:{t:R`Mère et fille rangent leurs attributs dans le même objet. Un attribut de même nom écrase celui de la mère : dans une classe \py{Binomiale}, n'appelle pas \py{n} le paramètre de la loi, car \py{n} compte déjà les valeurs prises.`},
R162:{h:R`Des tirets bas des deux côtés du nom.`, t:R`Les méthodes spéciales sont appelées par Python lui-même.`, v:[
 [[["Méthode","Appelée par"],[R`\py{\_\_init\_\_}`,["la création d'un objet","on"]],[R`\py{\_\_repr\_\_}, \py{\_\_str\_\_}`,"l'affichage"],[R`\py{\_\_add\_\_}`,R`l'opérateur \py{+}`]],R`Tu ne les appelles pas toi-même en général.`],
 [prog(c162,[5],{},"True"),R`Une classe vide a déjà \py{\_\_repr\_\_} : il vient de \py{object}.`],
 [prog(c162,[6],{},"True\nFalse"),R`Mais pas \py{\_\_add\_\_} : on ne peut pas additionner deux de ces objets.`],
 [[["Recherche","Version utilisée"],["classe de l'objet",["si elle la redéfinit","on"]],["sinon","la mère"],["en dernier",R`\py{object}`]],R`C'est la définition la plus « jeune » qui gagne.`]]},
R163:{h:R`Que se cache derrière le signe plus ?`, t:R`Écrire \py{a + b} revient à appeler \py{a.\_\_add\_\_(b)}.`, v:[
 [prog(c163,[1,2],{},"23\n23"),R`Sur des entiers, les deux écritures donnent 23.`],
 [prog(c163,[3,4],{},"23\n23\n[1, 2]\n[1, 2]"),R`Sur des listes, c'est la concaténation.`],
 [prog(R`
class V(object):
    def __init__(self, x):
        self.x = x
    def __add__(self, autre):
        return V(self.x + autre.x)

c = V(2) + V(5)
print(c.x)`,[5,7,8],{"c.x":"7"},"7"),R`En définissant \py{\_\_add\_\_}, tu donnes un sens à \py{+} pour ta classe. Les parenthèses de \py{(11).\_\_add\_\_} évitent que le point soit lu comme une virgule.`]]}
});

EXEMPLES({
R142:{q:R`Quels attributs donner à une variable aléatoire finie ?`, h:R`Qu'est-ce qui décrit entièrement sa loi ?`, v:[
 [[["$x_1$","$x_2$","…","$x_n$"],["$P(X=x_1)$","$P(X=x_2)$","…","$P(X=x_n)$"]],R`Le tableau de la loi : une ligne de valeurs, une ligne de probabilités.`],
 [[["Attribut","Contenu"],[R`\py{loi}`,["le tableau","on"]],[R`\py{n}`,R`le nombre de valeurs`],[R`\py{valeurs}`,R`$[x_1,\ldots,x_n]$`],[R`\py{proba}`,R`$[P(X=x_1),\ldots,P(X=x_n)]$`]],R`Tout ce qui décrit $X$ devient un attribut.`]]},
R146:{q:R`Comment instancier \py{X} à partir d'un tableau \py{T}, et pourquoi un seul argument ?`, h:R`Qui remplit \py{self} ?`, g:[
 [R`\py{X = VariableAleatoire(T)}`,R`C'est l'instanciation : le constructeur est appelé.`],
 [R`\py{\_\_init\_\_(self, T)}`,R`Deux paramètres, mais Python fournit \py{self} tout seul : c'est le nouvel objet.`],
 [R`\py{T = np.array(…)}`,R`L'argument doit être un tableau numpy.`]]},
R149:{q:R`Qu'affiche \py{print(X)} après \py{X = VariableAleatoire()} avec le paramètre par défaut et \py{\_\_str\_\_} ?`, h:R`\py{print} appelle une méthode spéciale.`, v:[
 [prog(c148,[10],{}),R`\py{X} prend le tableau par défaut.`],
 [prog(c148,[11,8],{},"Table de loi :\n[[0.  1. ]\n [0.5 0.5]]"),R`\py{print(X)} appelle \py{\_\_str\_\_}, qui affiche le titre puis le tableau.`]]},
R151:{q:R`Dans la console, que montre \py{X} seul avec \py{\_\_repr\_\_}, et avec seulement \py{\_\_str\_\_} ?`, h:R`La console utilise \py{\_\_repr\_\_}.`, g:[
 [R`\py{\_\_repr\_\_}`,R`La console affiche le texte renvoyé : la table de loi.`],
 [R`\py{\_\_str\_\_}`,R`La console ne s'en sert pas : elle affiche \py{<\_\_main\_\_.VariableAleatoire object at …>}, avec une adresse mémoire.`]]},
R160:{q:R`Avec \py{X = Bernoulli(0.75)}, que donnent \py{print(X)}, \py{X.valeurs}, \py{X.proba} et \py{X.esperance()} ?`, h:R`La loi de Bernoulli prend les valeurs 0 et 1.`, g:[
 [R`\py{print(X)}`,R`Affiche \py{B(0.75)} : c'est le \py{\_\_repr\_\_} de la fille.`],
 [R`\py{X.valeurs}`,R`Les valeurs 0 et 1, héritées du constructeur de la mère.`],
 [R`\py{X.proba}`,R`$1-0{,}75=0{,}25$ puis $0{,}75$. Avec un numpy récent, l'affichage est \py{[np.float64(0.25), np.float64(0.75)]} : ce sont les mêmes nombres.`],
 [R`\py{X.esperance()}`,R`Renvoie $p=$ \py{0.75}.`]]}
});
