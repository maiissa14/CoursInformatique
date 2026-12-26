// ---- Partie II ----
const c57=R`
def double(x):
    y = 2 * x
    return y

a = double(4)
print(a)`;
const c58=R`
def ma_fonction(arg1, arg2):
    s = arg1 + arg2
    p = arg1 * arg2
    return p % s

print(ma_fonction(2, 3))`;
const c59=R`
def premier_negatif(L):
    for x in L:
        if x < 0:
            return x
    return 0

print(premier_negatif([5, -2, -7]))`;
const c60=R`
def salue():
    print("salut")

r = salue()
print(r)`;
const c62=R`
x = 10
def f():
    x = 3
    return x + 1

print(f())
print(x)`;
const c63=R`
def f(n):
    n = n + 1
    return n

n = 5
print(f(n))
print(n)`;
const c64=R`
def H(n):
    s = 0
    while n != 0:
        s += 1 / n
        n = n - 1
    return(s)

print(H(3))`;
const c66=R`
taux = 2
def prix(n):
    return n * taux

print(prix(5))`;
const c68=R`
compteur = 0
def ajoute_un():
    global compteur
    compteur = compteur + 1

ajoute_un()
ajoute_un()
print(compteur)`;
const c69=R`
def total(L):
    s = 0
    def ajoute(x):
        nonlocal s
        s = s + x
    for x in L:
        ajoute(x)
    return s

print(total([2, 5]))`;
const c71=R`
def ajoute(liste, x):
    liste.append(x)

L = [1, 2]
r = ajoute(L, 3)
print(r, L)`;
const c72=R`
def ajoute(liste, x):
    liste = liste + [x]
    return liste

L = [1, 2]
M = ajoute(L, 3)
print(L, M)`;
const c75=R`
def multiplie(liste, x):
    res = liste
    for i in range(len(res)):
        res[i] = x * res[i]
    return res

L = [1, 2]
M = multiplie(L, 10)
print(L, M)`;
const c76=R`
def multiplie(liste, x):
    res = liste
    return [x * res[i] for i in range(len(res))]

L = [1, 2]
M = multiplie(L, 10)
print(L, M)`;
const c70=R`
def vide(L):
    L.pop()
    return len(L)

M = [4, 5, 6]
print(vide(M))
print(M)`;
const c83=R`
import random
random.seed(1)
a = random.random()
L = [10, 20, 30, 40]
c = random.choice(L)
random.shuffle(L)
print(a)
print(c, L)`;
const c93=R`
f = open("notes.txt", "w")
f.write("un\ndeux\ntrois\nquatre\n")
f.close()
f = open("notes.txt", "r")
a = f.readline()
b = f.read(2)
c = f.readlines()
f.close()
print(c)`;
const c94=R`
f = open("note.txt", "w")
f.write("bonjour")
f.close()
print(f.closed)`;
const c92=R`
f = open("essai.txt", "w")
f.write("abc")
f.close()
f = open("essai.txt", "a")
f.write("def")
f.close()
f = open("essai.txt", "r")
t = f.read()
f.close()
print(t)`;

COURS({
R57:{h:R`Un nom, des arguments, des instructions, un retour.`, t:R`\py{def} fabrique une fonction qu'on appellera plus tard.`, v:[
 [prog(c57,[1],{}),R`\py{def} donne un nom et liste les arguments. Rien ne s'exécute encore.`],
 [prog(c57,[5,1],{}),R`L'appel \py{double(4)} : \py{x} reçoit 4.`],
 [prog(c57,[2],{x:"4",y:"8"}),R`Les instructions indentées s'exécutent.`],
 [prog(c57,[3],{x:"4",y:"8"}),R`\py{return} renvoie la valeur au point d'appel.`],
 [prog(c57,[6],{a:"8"},"8"),R`L'appel vaut 8. Le piège : \py{print} dans la fonction ne renvoie rien, seul \py{return} le fait.`]]},
R58:{h:R`Calcule la somme, le produit, puis un reste.`, t:R`Elle renvoie le reste de la division du produit par la somme.`, v:[
 [prog(c58,[1,6],{arg1:"2",arg2:"3"}),R`Appel avec 2 et 3.`],
 [prog(c58,[2],{arg1:"2",arg2:"3",s:"5"}),R`La somme.`],
 [prog(c58,[3],{s:"5",p:"6"}),R`Le produit.`],
 [prog(c58,[4,6],{s:"5",p:"6"},"1"),R`\py{6 \% 5} vaut 1. Le piège : si la somme vaut 0 (par exemple 2 et $-2$), on divise par zéro.`]]},
R59:{h:R`Que se passe-t-il pour les tours qui restent ?`, t:R`Dès qu'un \py{return} s'exécute, la fonction est finie.`, v:[
 [prog(c59,[2,3],{x:"5"}),R`Premier tour : 5 n'est pas négatif.`],
 [prog(c59,[3],{x:"-2"}),R`Deuxième tour : $-2<0$.`],
 [prog(c59,[4],{x:"-2"}),R`\py{return x} : on sort de la boucle **et** de la fonction.`],
 [prog(c59,[7],{},"-2"),R`$-7$ n'a jamais été regardé. Le piège : un \py{return} placé trop tôt dans une boucle arrête tout au premier tour.`]]},
R60:{h:R`Une fonction renvoie toujours quelque chose.`, t:R`Sans \py{return}, la fonction renvoie \py{None}.`, v:[
 [prog(c60,[4,1],{}),R`On appelle une fonction sans \py{return}.`],
 [prog(c60,[2],{},"salut"),R`Elle affiche, puis arrive à la fin.`],
 [prog(c60,[5],{r:"None"},"salut\nNone"),R`Sa valeur est \py{None}, comme avec \py{return None}.`],
 [[["Écriture","Valeur renvoyée"],[R`rien`,R`\py{None}`],[R`\py{return}`,R`\py{None}`],[R`\py{return None}`,[R`\py{None}`,"on"]]],R`Les trois écritures sont équivalentes.`]]},
R61:{h:R`Une petite fonction écrite en une expression.`, t:R`\py{lambda} crée une fonction sans lui donner de nom.`, v:[
 [prog(R`
f = lambda x: x + 2
print(f(3))`,[1],{}),R`Avant les deux-points : l'argument. Après : la valeur renvoyée, sans \py{return}.`],
 [prog(R`
f = lambda x: x + 2
print(f(3))`,[2],{},"5"),R`On l'appelle comme une autre fonction.`],
 [prog(R`
L = [(2, "b"), (1, "c")]
L.sort(key=lambda p: p[0])
print(L)`,[2],{},"[(1, 'c'), (2, 'b')]"),R`Utile quand une fonction est demandée en argument : ici on trie selon le premier élément.`]]},
R62:{h:R`La variable créée dans la fonction n'existe que pendant l'appel.`, t:R`Ce qu'on affecte dans une fonction reste dans la fonction.`, v:[
 [prog(c62,[1],{x:"10"}),R`Une variable \py{x} existe à l'extérieur.`],
 [prog(c62,[3,6],{x:"3"}),R`Dans \py{f}, \py{x = 3} crée un **autre** \py{x}, local.`],
 [prog(c62,[4],{x:"3"}),R`\py{f} utilise son propre \py{x}.`],
 [prog(c62,[7],{x:"10"},"4\n10"),R`Après l'appel, le \py{x} local disparaît. Celui de l'extérieur n'a pas bougé.`]]},
R63:{h:R`L'argument est lui aussi une variable de la fonction.`, t:R`Réaffecter un argument dans la fonction ne change pas la variable de l'appelant.`, v:[
 [prog(c63,[5],{n:"5"}),R`Dehors, \py{n} vaut 5.`],
 [prog(c63,[1,6],{n:"5"}),R`L'argument \py{n} de \py{f} est local, au départ égal à 5.`],
 [prog(c63,[2],{n:"6"}),R`On modifie le \py{n} local.`],
 [prog(c63,[7],{n:"5"},"6\n5"),R`Le \py{n} de dehors vaut toujours 5.`]]},
R64:{h:R`On part de $n$ et on descend jusqu'à 0.`, t:R`On additionne les $\frac1k$, de $k=n$ à $k=1$.`, v:[
 [prog(c64,[2],{n:"3",s:"0"}),R`Appel avec $n=3$.`],
 [prog(c64,[4,5],{n:"2",s:"0.3333333333333333"}),R`On ajoute $\frac13$, puis \py{n} diminue.`],
 [prog(c64,[4,5],{n:"1",s:"0.8333333333333333"}),R`On ajoute $\frac12$.`],
 [prog(c64,[4,5],{n:"0",s:"1.8333333333333333"}),R`On ajoute $1$. \py{n} vaut 0.`],
 [prog(c64,[3,6],{n:"0",s:"1.8333333333333333"},"1.8333333333333333"),R`La boucle s'arrête. Le piège : avec $n$ négatif, \py{n} ne vaudrait jamais 0.`]]},
R66:{h:R`Utilisée dans la fonction mais jamais affectée dedans.`, t:R`Une fonction peut lire une variable définie dehors.`, v:[
 [prog(c66,[1],{taux:"2"}),R`\py{taux} est définie hors de la fonction.`],
 [prog(c66,[3,5],{taux:"2",n:"5"}),R`Dans \py{prix}, on lit \py{taux} sans l'affecter : c'est la variable globale.`],
 [prog(c66,[5],{},"10"),R`$5\times2$.`],
 [[["Dans la fonction","La variable est"],[R`lue seulement`,["globale","on"]],[R`affectée quelque part (\py{nom = …})`,"locale"]],R`Le piège : une affectation plus bas suffit à la rendre locale, et la lire avant provoque une erreur.`]]},
R68:{h:R`Sans précision, affecter crée une variable locale.`, t:R`\py{global nom} autorise la fonction à modifier la variable de l'extérieur.`, v:[
 [prog(c68,[1],{compteur:"0"}),R`Le compteur est à l'extérieur.`],
 [prog(c68,[3],{compteur:"0"}),R`\py{global} dit : \py{compteur} désigne la variable de dehors.`],
 [prog(c68,[4,6],{compteur:"1"}),R`Le premier appel la modifie vraiment.`],
 [prog(c68,[4,7],{compteur:"2"}),R`Le second appel aussi.`],
 [prog(c68,[8],{compteur:"2"},"2"),R`Sans \py{global}, la ligne 4 provoquerait une erreur : on lirait un \py{compteur} local pas encore défini.`]]},
R69:{h:R`Comme \py{global}, mais pour la fonction qui entoure.`, t:R`\py{nonlocal} permet à une sous-fonction de modifier une variable de la fonction qui la contient.`, v:[
 [prog(c69,[2],{s:"0"}),R`\py{s} est locale à \py{total}.`],
 [prog(c69,[3,4],{s:"0"}),R`Dans \py{ajoute}, \py{nonlocal s} : c'est le \py{s} de \py{total}.`],
 [prog(c69,[5],{x:"2",s:"2"}),R`Premier appel : \py{s} de \py{total} change.`],
 [prog(c69,[5],{x:"5",s:"7"}),R`Deuxième appel.`],
 [prog(c69,[8,10],{s:"7"},"7"),R`\py{global} viserait une variable hors de toutes les fonctions : ici c'est \py{nonlocal} qu'il faut.`]]},
R70:{h:R`La fonction change quelque chose hors d'elle-même.`, t:R`Un effet de bord est une modification qui reste après l'appel.`, v:[
 [prog(c70,[5],{M:"[4, 5, 6]"}),R`Une liste à l'extérieur.`],
 [prog(c70,[2],{L:"[4, 5]"}),R`Dans la fonction, \py{L} désigne la **même** liste que \py{M} : on la modifie.`],
 [prog(c70,[7],{M:"[4, 5]"},"2\n[4, 5]"),R`La fonction renvoie 2, mais \py{M} a aussi changé : c'est l'effet de bord.`],
 [[["Dans la fonction","Effet de bord ?"],[R`modifier une liste passée en argument`,["oui","on"]],[R`modifier une variable globale`,["oui","on"]],[R`renvoyer un résultat`,"non"]],R`Il peut être voulu ou non : il faut le savoir.`]]},
R71:{h:R`Une méthode modifie la liste en place.`, t:R`Ici on agrandit la liste donnée, sans rien renvoyer.`, v:[
 [prog(c71,[4],{L:"[1, 2]"}),R`La liste de départ.`],
 [prog(c71,[2,5],{x:"3",liste:"[1, 2, 3]"}),R`\py{append} ajoute à la liste elle-même, que \py{liste} et \py{L} désignent.`],
 [prog(c71,[6],{L:"[1, 2, 3]",r:"None"},"None [1, 2, 3]"),R`La fonction renvoie \py{None}, et \py{L} a changé.`],
 [[["Appel","À retenir"],[R`\py{ajoute(L, 3)}`,["utile","on"]],[R`\py{L = ajoute(L, 3)}`,[R`\py{L} devient \py{None}`,"no"]]],R`Le piège : réaffecter le résultat.`]]},
R72:{h:R`Fabrique une nouvelle liste au lieu de modifier.`, t:R`Ici on renvoie une nouvelle liste, l'ancienne reste intacte.`, v:[
 [prog(c72,[5],{L:"[1, 2]"}),R`La liste de départ.`],
 [prog(c72,[2,6],{liste:"[1, 2, 3]",x:"3"}),R`\py{liste + [x]} crée une **nouvelle** liste, rangée dans la variable locale \py{liste}.`],
 [prog(c72,[3],{liste:"[1, 2, 3]"}),R`On la renvoie.`],
 [prog(c72,[7],{L:"[1, 2]",M:"[1, 2, 3]"},"[1, 2] [1, 2, 3]"),R`Deux listes différentes : \py{L} n'a pas bougé.`]]},
R75:{h:R`\py{res = liste} ne copie rien.`, t:R`Cette fonction modifie la liste donnée et la renvoie.`, v:[
 [prog(c75,[7],{L:"[1, 2]"}),R`La liste de départ.`],
 [prog(c75,[2],{res:"[1, 2]",liste:"[1, 2]"}),R`\py{res} et \py{liste} sont **deux noms de la même liste**.`],
 [prog(c75,[4],{i:"0",res:"[10, 2]",liste:"[10, 2]"}),R`Modifier \py{res[0]} modifie donc aussi \py{liste}.`],
 [prog(c75,[4],{i:"1",res:"[10, 20]",liste:"[10, 20]"}),R`Deuxième case.`],
 [prog(c75,[9],{L:"[10, 20]",M:"[10, 20]"},"[10, 20] [10, 20]"),R`\py{L} a été modifiée : effet de bord. Pour copier, écrire \py{res = liste[:]}.`]]},
R76:{h:R`La compréhension crée une liste neuve.`, t:R`La liste donnée reste intacte, on en renvoie une nouvelle.`, v:[
 [prog(c76,[5],{L:"[1, 2]"}),R`La liste de départ.`],
 [prog(c76,[2],{res:"[1, 2]"}),R`\py{res} désigne toujours la même liste…`],
 [prog(c76,[3],{res:"[1, 2]"}),R`…mais on ne fait que la **lire** : la compréhension construit une autre liste.`],
 [prog(c76,[7],{L:"[1, 2]",M:"[10, 20]"},"[1, 2] [10, 20]"),R`Aucun effet de bord. La ligne \py{res = liste} n'est même pas nécessaire.`]]},
R67e:{t:R`Une constante d'un problème (la gravité, un taux…) se définit une fois au début du programme. Les fonctions la lisent ensuite sans qu'on la passe en argument.`},
R73e:{t:R`Les deux fonctions \py{ajoute} sont correctes, mais elles ne se comportent pas pareil. Avec la première, tu appelles \py{ajoute(L, 3)}. Avec la seconde, tu écris \py{L = ajoute(L, 3)}. Les confondre crée un bug.`},
R74e:{t:R`Sans effet de bord, on teste une fonction en regardant seulement ce qu'elle renvoie. Il n'y a rien à vérifier ailleurs.`},
R77e:{t:R`On peut vouloir modifier une liste ou un dictionnaire : par exemple pour garder en mémoire des résultats déjà calculés et ne pas les recalculer.`},
R78:{h:R`Une boîte à outils qu'il faut charger.`, t:R`Un module regroupe des fonctions, des constantes et des types prêts à l'emploi.`, v:[
 [prog(R`
import math
print(math.pi)`,[1],{},""),R`On importe le module avant de s'en servir.`],
 [prog(R`
import math
print(math.pi)`,[2],{},"3.141592653589793"),R`Une **constante** du module.`],
 [prog(R`
import math
print(math.sqrt(16))`,[2],{},"4.0"),R`Une **fonction** du module : on écrit \py{module.nom}.`],
 [[["Module","Pour"],[R`\py{math}`,"calculs"],[R`\py{random}`,"hasard"],[R`\py{os}`,"fichiers et système"]],R`Sans \py{import}, ces noms sont inconnus.`]]},
R79:{h:R`Quatre façons : tout, avec un alias, avec l'étoile, quelques noms.`, t:R`La forme d'\py{import} décide comment on appellera les fonctions.`, v:[
 [prog(R`
import math
print(math.floor(2.7))`,[1],{},""),R`\py{import math} : il faut écrire \py{math.floor}.`],
 [prog(R`
import math as m
print(m.floor(2.7))`,[1,2],{},"2"),R`Avec un alias : \py{m.floor}.`],
 [prog(R`
from math import floor, ceil
print(floor(2.7), ceil(2.2))`,[1,2],{},"2 3"),R`On choisit les noms : plus de préfixe.`],
 [prog(R`
from math import *
print(floor(2.7))`,[1,2],{},"2"),R`L'étoile importe tout, sans préfixe. Piège : on ne sait plus d'où vient chaque fonction, et un nom peut en remplacer un autre.`]]},
R80e:{t:R`\py{math.sin} et \py{numpy.sin} sont deux fonctions différentes : la seconde accepte aussi un tableau entier. En écrivant le préfixe (\py{math.sin}, \py{np.sin}), tu sais toujours laquelle tu appelles.`},
R81e:{t:R`Autre solution contre les noms en double : tout importer d'un seul module avec \py{from numpy import *}, et ne prendre dans l'autre que les fonctions précises dont tu as besoin.`},
R82e:{t:R`\py{random} et \py{numpy.random} tirent des nombres selon diverses lois. Ce sont des générateurs pseudo-aléatoires (Mersenne Twister) : bons pour simuler, pas pour protéger des secrets.`},
R83:{h:R`Un nombre, un élément, un mélange.`, t:R`Trois fonctions de tirage présentes dans \py{random} et \py{numpy.random}.`, v:[
 [prog(c83,[3],{a:"0.13436424411240122"}),R`\py{random()} : un flottant dans $[0,1[$. La ligne 2 fixe le hasard pour que l'exemple se répète.`],
 [prog(c83,[5],{c:"10"}),R`\py{choice(L)} : un élément de la liste.`],
 [prog(c83,[6],{L:"[40, 20, 10, 30]"}),R`\py{shuffle(L)} mélange \py{L} **sur place** et renvoie \py{None}.`],
 [prog(c83,[7,8],{},"0.13436424411240122\n10 [40, 20, 10, 30]"),R`Le piège : écrire \py{L = random.shuffle(L)} fait perdre la liste.`]]},
R84e:{t:R`\py{random.randint(1, 6)} peut donner 6 : c'est un dé. \py{numpy.random.randint(1, 6)} s'arrête à 5 : pour un dé, il faut \py{randint(1, 7)}. Vérifie toujours quel module tu utilises.`},
R86e:{t:R`Pour la cryptographie (mots de passe, clés), on prend \py{secrets} ou les fonctions \py{getrandom} et \py{urandom} de \py{os} : leur hasard est de meilleure qualité.`},
R87e:{t:R`Mélanger une longue liste consomme beaucoup de hasard : les générateurs pseudo-aléatoires n'atteignent pas tous les ordres possibles. Les vrais générateurs matériels (TRNG) n'ont pas ce problème. Voir Knuth, section 3.4.2.`},
R88:{h:R`Depuis où on commence à compter ?`, t:R`Un chemin part soit du dossier courant, soit de la racine.`, v:[
 [[["Chemin","Sorte"],[R`\py{"/Users/OrdiFixe/Doc/a.txt"}`,["absolu","on"]]],R`Il part de la racine : il désigne le même fichier, où que l'on soit.`],
 [[["Chemin","Sorte"],[R`\py{"/Users/OrdiFixe/Doc/a.txt"}`,"absolu"],[R`\py{"Doc/a.txt"}`,["relatif","on"]]],R`Il part du dossier courant, ici \py{/Users/OrdiFixe}.`],
 [[["Dossier courant",R`\py{"Doc/a.txt"} désigne`],[R`\py{/Users/OrdiFixe}`,R`\py{/Users/OrdiFixe/Doc/a.txt}`],[R`\py{/Users/Autre}`,[R`\py{/Users/Autre/Doc/a.txt}`,"on"]]],R`Le piège : un chemin relatif change de sens avec le dossier courant.`]]},
R89:{h:R`Un pour savoir où l'on est, un pour se déplacer.`, t:R`\py{os.getcwd} donne le dossier courant, \py{os.chdir} le change.`, v:[
 [prog(R`
import os
avant = os.getcwd()
os.mkdir("Doc")
os.chdir("Doc")
apres = os.getcwd()
print(apres == os.path.join(avant, "Doc"))`,[2],{}),R`\py{getcwd()} renvoie le chemin **absolu** d'où l'on est.`],
 [prog(R`
import os
avant = os.getcwd()
os.mkdir("Doc2")
os.chdir("Doc2")
apres = os.getcwd()
print(apres == os.path.join(avant, "Doc2"))`,[4],{}),R`\py{chdir} se déplace, ici dans un sous-dossier (chemin relatif).`],
 [prog(R`
import os
avant = os.getcwd()
os.mkdir("Doc3")
os.chdir("Doc3")
apres = os.getcwd()
print(apres == os.path.join(avant, "Doc3"))`,[5,6],{},"True"),R`Le nouveau dossier courant est l'ancien, suivi de \py{Doc3}.`]]},
R92:{h:R`Trois options : écrire, lire, ajouter.`, t:R`\py{open} relie un fichier à une variable, avec une option qui dit ce qu'on veut faire.`, v:[
 [prog(c92,[1,2,3],{}),R`\py{"w"} : écrire. Le fichier est créé, ou vidé s'il existait.`],
 [prog(c92,[4,5,6],{}),R`\py{"a"} : ajouter à la suite, sans rien effacer.`],
 [prog(c92,[7,8],{t:"'abcdef'"}),R`\py{"r"} : lire. Le fichier doit exister.`],
 [prog(c92,[10],{t:"'abcdef'"},"abcdef"),R`Les deux écritures sont là, à la suite.`],
 [[["Option","Si le fichier existe","S'il n'existe pas"],[R`\py{"r"}`,"on le lit","erreur"],[R`\py{"w"}`,["on l'efface","no"],"on le crée"],[R`\py{"a"}`,"on complète","on le crée"]],R`Le piège principal : \py{"w"} efface sans prévenir.`]]},
R93:{h:R`Écrire d'un côté ; lire une ligne, tout, ou quelques caractères de l'autre.`, t:R`La lecture avance dans le fichier : ce qui est lu n'est pas relu.`, v:[
 [prog(c93,[2,3],{}),R`\py{write} écrit à la suite. Les \py{\textbackslash n} séparent les lignes.`],
 [prog(c93,[5],{a:"'un\\n'"}),R`\py{readline} lit la ligne suivante, avec son retour à la ligne.`],
 [prog(c93,[6],{b:"'de'"}),R`\py{read(2)} lit les 2 caractères suivants.`],
 [prog(c93,[7],{c:R`['ux\n', 'trois\n', 'quatre\n']`}),R`\py{readlines} donne la liste des lignes restantes, en commençant par la fin de la ligne entamée.`],
 [[["Appel","Renvoie"],[R`\py{f.read()}`,"tout le reste, en un texte"],[R`\py{f.readline()}`,"une ligne"],[R`\py{f.readlines()}`,"la liste des lignes"]],R`Après la fin du fichier, \py{read} et \py{readline} renvoient \py{""}.`]]},
R94:{h:R`Toujours la dernière étape.`, t:R`\py{close} termine le travail sur le fichier.`, v:[
 [prog(c94,[1,2],{}),R`Tant que le fichier est ouvert, le texte peut ne pas être encore sur le disque.`],
 [prog(c94,[3],{}),R`\py{close} enregistre et libère le fichier.`],
 [prog(c94,[4],{},"True"),R`Le flux est fermé : on ne peut plus lire ni écrire dedans.`],
 [prog(R`
with open("note.txt", "w") as f:
    f.write("bonjour")
print(f.closed)`,[1,3],{},"True"),R`Autre écriture : \py{with} ferme tout seul à la fin du bloc.`]]},
R95e:{t:R`Ouvrir avec \py{"w"} crée le fichier immédiatement, et écrase sans avertir un fichier de même nom. Le texte n'est sûrement enregistré qu'après \py{close}.`},
R96e:{t:R`Un fichier est une suite d'octets : l'encodage dit comment lire les lettres. Avec \py{encoding='utf-8'} à l'écriture **et** à la lecture, les accents sont conservés.`}
});

EXEMPLES({
R65:{q:R`On appelle \py{H(n)} avec \py{n = 100000}. Que vaut \py{n} ensuite ?`, h:R`L'argument est une variable locale.`, v:[
 [prog(R`
def H(n):
    s = 0
    while n != 0:
        s += 1 / n
        n = n - 1
    return(s)

n = 100000
print(H(n))`,[8,9],{n:"100000"},"12.090146129863408"),R`\py{H} calcule $H_{100000}$. Dans la fonction, le \py{n} local descend jusqu'à 0.`],
 [prog(R`
def H(n):
    s = 0
    while n != 0:
        s += 1 / n
        n = n - 1
    return(s)

n = 100000
print(H(n))
print(n)`,[10],{n:"100000"},"12.090146129863408\n100000"),R`Dehors, \py{n} vaut toujours 100000.`]]},
R85:{q:R`Comment simuler avec \py{numpy.random} une loi binomiale, une normale et une de Poisson ?`, h:R`Une fonction par loi, avec ses paramètres.`, g:[
 [R`\py{import numpy.random as rd}`,R`On importe avec l'alias \py{rd}.`],
 [R`\py{rd.binomial(10, 0.2)}`,R`Loi binomiale : nombre de succès en 10 essais de probabilité $0{,}2$.`],
 [R`\py{rd.normal(5, 1)}`,R`Loi normale : moyenne 5, **écart type** 1 (pas la variance).`],
 [R`\py{rd.poisson(7)}`,R`Loi de Poisson de paramètre 7.`]]},
R90:{q:R`Depuis \py{/Users/OrdiFixe}, que renvoie \py{os.getcwd()} après \py{os.chdir("Doc/Python")} ?`, h:R`Le chemin donné est relatif.`, t:R`\py{"Doc/Python"} est relatif au dossier courant : on obtient \py{'/Users/OrdiFixe/Doc/Python'}.`},
R91:{q:R`Sur l'autre système, depuis \py{C:/Users/OrdiFixe}, que donne \py{os.chdir("Doc/Python")} puis \py{os.getcwd()} ?`, h:R`Seul le début du chemin change d'un système à l'autre.`, t:R`On obtient \py{'C:/Users/OrdiFixe/Doc/Python'}. Le même chemin relatif fonctionne sur les deux systèmes : c'est son intérêt.`},
R97:{q:R`Après avoir créé \py{Haïku.txt}, que renvoient \py{read(5)}, puis \py{readline()}, puis \py{readlines()} ?`, h:R`Chaque lecture reprend là où la précédente s'est arrêtée.`, v:[
 [prog(R`
f = open("Haïku.txt", "w", encoding='utf-8')
a = f.write("Un vieil étang et\nUne grenouille qui plonge, \n")
f.close()
f = open("Haïku.txt", "a", encoding='utf-8')
b = f.write("Le bruit de l'eau.\n")
f.close()
print(a, b)`,[2,5,7],{a:"46",b:"19"},"46 19"),R`\py{write} renvoie le nombre de caractères écrits. Le mode \py{"a"} ajoute sans effacer.`],
 [[["Appel","Résultat"],[R`\py{f.read(5)}`,[R`\py{'Un vi'}`,"on"]]],R`Ouvert en lecture : les 5 premiers caractères.`],
 [[["Appel","Résultat"],[R`\py{f.read(5)}`,R`\py{'Un vi'}`],[R`\py{f.readline()}`,[R`\py{'eil étang et\textbackslash n'}`,"on"]]],R`La **fin** de la première ligne seulement.`],
 [[["Appel","Résultat"],[R`\py{f.readline()}`,R`\py{'eil étang et\textbackslash n'}`],[R`\py{f.readlines()}`,[R`les deux lignes restantes`,"on"]]],R`On obtient une liste : \py{'Une grenouille qui plonge, \textbackslash n'} et \py{"Le bruit de l'eau.\textbackslash n"}.`]]},
R98:{q:R`Qu'affiche \py{for L in open("Haïku.txt"): print(L)} ?`, h:R`Chaque ligne lue garde son retour à la ligne.`, v:[
 [prog(R`
f = open("vers.txt", "w")
f.write("un\ndeux\n")
f.close()
for L in open("vers.txt", "r"):
    print(L)`,[4],{L:R`'un\n'`}),R`On peut boucler directement sur un fichier : une ligne par tour.`],
 [prog(R`
f = open("vers.txt", "w")
f.write("un\ndeux\n")
f.close()
for L in open("vers.txt", "r"):
    print(L)`,[5],{L:R`'deux\n'`},"un\n\ndeux"),R`\py{print} ajoute son propre retour à la ligne : d'où les lignes vides. Pour les éviter, \py{print(L, end="")}.`]]}
});
