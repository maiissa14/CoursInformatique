// ---- Partie I ----
const c3=R`
a = 7 + 2 * 3
b = (7 + 2) * 3
c = 2 ** 3
d = abs(-4) / 2
print(a, b, c, d)`;
const c6=R`
a = 17
b = 5
q = a // b
r = a % b
print(q, r)
print(b * q + r)`;
const c11=R`
x = print(2)
print(x)`;
const c16=R`
x = 3
x = x + 1
L = [5, 8]
L[0] = x
a, b = (10, 20)`;
const c23=R`
n = 3
while n:
    print(n)
    n = n - 1
print("fini")`;
const c26=R`
x = -2
if x > 0:
    print("positif")
else:
    print("pas positif")
print("fin")`;
const c30=R`
x = 1
while x < 10:
    x = 2 * x
print(x)`;
const c32=R`
p = 1
for k in range(3):
    p = p * 2
print(p)`;
const c35=R`
s = "azerty"
print(s[0])
print(s[1:4])
print(s + "!")
print(s[:2] * 3)`;
const c37=R`
s = [0, 1, 2, 3, 4, 5, 6]
print(s[1:6:2])
print(s[:3])
print(s[4:])
print(s[::-1])`;
const c38=R`
s = [4, 7, 9]
s[0] = 1
s.append(5)
del s[1]
x = s.pop()
print(s, x)`;
const c54=R`
def ma_somme(n):
    s = 0
    for i in range(1, n + 1):
        s = s + 1 / (i**2)
    return s / n

print(ma_somme(2))`;
const c56=R`
def calcul_indice(L, N):
    n = len(L)
    S, k = L[0], 0
    while (S < N and k + 1 < n):
        k += 1
        S += L[k]
    if S < N:
        return -1
    else: return k

print(calcul_indice([3, 1, 4], 5))`;

COURS({
R1e:{t:R`Une **instruction** fait quelque chose : la machine l'exécute. Un **commentaire** commence par \py{\#} : Python l'ignore. Il sert à la personne qui relit le code, pas à la machine.`},
R2:{h:R`Une expression, ça se calcule et ça donne quoi ?`, t:R`Une expression est un morceau de code qui a une **valeur**.`, v:[
 [prog(R`
a = 3
print(2 * a + 1)`,[1],{a:"3"}),R`\py{3} est une expression : sa valeur est le nombre 3.`],
 [prog(R`
a = 3
print(2 * a + 1)`,[2],{a:"3"},"7"),R`\py{2 * a + 1} mélange un nom, des nombres et des opérateurs. Python le calcule : 7.`],
 [[["Expression","Valeur"],[R`\py{(1, 2)}`,R`le couple \py{(1, 2)}`],[R`\py{'ab' + 'c'}`,R`\py{'abc'}`],[R`\py{print(1)}`,[R`\py{None}`,"on"]]],R`Appeler une procédure est aussi une expression : sa valeur est \py{None}.`]]},
R3:{h:R`Quels symboles pour fois, divisé et puissance ?`, t:R`On écrit les calculs avec des opérateurs et des fonctions.`, v:[
 [prog(c3,[1],{a:"13"}),R`La multiplication passe avant l'addition : $7+6$.`],
 [prog(c3,[2],{a:"13",b:"27"}),R`Les parenthèses changent l'ordre : $9\times3$.`],
 [prog(c3,[3],{a:"13",b:"27",c:"8"}),R`La puissance s'écrit \py{**}, jamais avec un accent circonflexe.`],
 [prog(c3,[4,5],{a:"13",b:"27",c:"8",d:"2.0"},"13 27 8 2.0"),R`\py{abs} donne la valeur absolue. Le piège : \py{/} renvoie toujours un nombre à virgule, ici \py{2.0}.`]]},
R5:{h:R`On écrit $a$ comme un multiple de $b$, plus un petit reste.`, t:R`On peut toujours découper $a$ en un nombre entier de fois $b$, plus un reste entre $0$ et $b$ (exclu).`, v:[
 [droite(0,20,{pts:[[17,"17"]],sauts:[[0,5,"5"],[5,10,"5"],[10,15,"5"]]}),R`$a=17$ et $b=5$ : on avance par sauts de 5 tant qu'on ne dépasse pas 17.`],
 [droite(0,20,{pts:[[15,"15"],[17,"17"]],sauts:[[0,5,"5"],[5,10,"5"],[10,15,"5"],[15,17,"2"]]}),R`Trois sauts, puis il reste 2 : $17=5\times3+2$.`],
 [["17=5\\times3+2","-17=5\\times(-4)+3"],R`Si $a$ est négatif, $q$ l'est aussi, mais le reste reste entre 0 et 5.`],
 [R`a=bq+r\quad\text{avec }q\in\mathbb{Z},\ 0\leqslant r<b`,R`Il faut $b>0$. Ici $a$ et $b$ peuvent même avoir des virgules : seul $q$ est entier.`]]},
R6:{h:R`Deux symboles : l'un pour $q$, l'autre pour $r$.`, t:R`\py{//} donne le quotient, \py{\%} donne le reste.`, v:[
 [prog(c6,[3],{a:"17",b:"5",q:"3"}),R`\py{17 // 5} : combien de fois 5 rentre dans 17.`],
 [prog(c6,[4],{a:"17",b:"5",q:"3",r:"2"}),R`\py{17 \% 5} : ce qui reste après ces 3 fois.`],
 [prog(c6,[5,6],{a:"17",b:"5",q:"3",r:"2"},"3 2\n17"),R`On retrouve bien $a=bq+r$.`],
 [[["Calcul","Valeur"],[R`\py{-17 // 5}`,R`\py{-4}`],[R`\py{-17 \% 5}`,R`\py{3}`],[R`\py{7.5 // 2}`,R`\py{3.0}`],[R`\py{7.5 \% 2}`,R`\py{1.5}`]],R`Le piège avec un négatif : le quotient est arrondi **vers le bas**, donc $-4$ et pas $-3$.`]]},
R7:{h:R`Cinq types : entiers, virgule, complexes, vrai ou faux, rien.`, t:R`Toute valeur a un type, qui dit ce qu'on peut en faire.`, v:[
 [[["Valeur","Type"],[R`\py{-3}`,[R`\py{int}`,"on"]]],R`Un entier relatif.`],
 [[["Valeur","Type"],[R`\py{-3}`,R`\py{int}`],[R`\py{2.0}`,[R`\py{float}`,"on"]]],R`Le point suffit : \py{2.0} est un flottant, pas un \py{int}.`],
 [[["Valeur","Type"],[R`\py{2.0}`,R`\py{float}`],[R`\py{1 + 2j}`,[R`\py{complex}`,"on"]]],R`Un complexe : deux flottants. Le $i$ s'écrit \py{j}.`],
 [[["Valeur","Type"],[R`\py{3 > 1}`,[R`\py{bool}`,"on"]],[R`\py{None}`,[R`\py{NoneType}`,"on"]]],R`Les booléens sont \py{True} ou \py{False}. \py{None} a son type à lui.`],
 [[["Calcul","Type du résultat"],[R`\py{6 // 2}`,R`\py{int}`],[R`\py{6 / 2}`,[R`\py{float}`,"on"]]],R`Le piège : \py{/} donne un \py{float}, même quand ça tombe juste.`]]},
R8e:{t:R`Les entiers sont calculés exactement. Les \py{float} et les \py{complex} sont arrondis : \py{0.1 + 0.2} vaut \py{0.30000000000000004}. N'écris donc jamais \py{x == 0.3} avec des flottants : teste plutôt si \py{abs(x - 0.3)} est très petit.`},
R9:{h:R`Une comparaison répond par vrai ou faux.`, t:R`On compare des valeurs, puis on combine les réponses.`, v:[
 [[["Expression","Valeur"],[R`\py{3 < 5}`,[R`\py{True}`,"on"]],[R`\py{3 == 5}`,R`\py{False}`],[R`\py{3 != 5}`,R`\py{True}`]],R`\py{==} teste l'égalité, \py{!=} teste la différence.`],
 [[["Expression","Valeur"],[R`\py{3 < 5 and 5 < 4}`,[R`\py{False}`,"on"]]],R`\py{and} : il faut que les **deux** soient vrais.`],
 [[["Expression","Valeur"],[R`\py{3 < 5 or 5 < 4}`,[R`\py{True}`,"on"]]],R`\py{or} : **au moins un** suffit (les deux, c'est vrai aussi).`],
 [[["Expression","Valeur"],[R`\py{not 3 < 5}`,[R`\py{False}`,"on"]]],R`\py{not} inverse la réponse.`]]},
R10e:{t:R`Python accepte les comparaisons enchaînées, comme \py{0 <= i < n}. Elles sont lues avec un \py{and} entre les deux. Ici \py{2 < 7 < 5} vaut \py{False}, car \py{7 < 5} est faux.`},
R11:{h:R`Que renvoie \py{print} ?`, t:R`\py{None} veut dire « pas de résultat ».`, v:[
 [prog(c11,[1],{x:"None"},"2"),R`\py{print(2)} affiche 2, **puis** renvoie \py{None}, qu'on range dans \py{x}.`],
 [prog(c11,[2],{x:"None"},"2\nNone"),R`Afficher et renvoyer sont deux choses différentes : \py{x} ne contient pas 2.`],
 [[["Dans la console","Ce qu'on voit"],[R`\py{1 + 1}`,R`\py{2}`],[R`\py{None}`,["rien","on"]]],R`La console n'affiche pas la valeur \py{None}, sauf si on la donne à \py{print}.`]]},
R12:{h:R`Une instruction, c'est un ordre.`, t:R`Une instruction produit un effet quand la machine l'exécute.`, v:[
 [prog(R`
x = 2
x = x + 5
print(x)`,[1],{x:"2"}),R`Effet : la mémoire retient que \py{x} vaut 2.`],
 [prog(R`
x = 2
x = x + 5
print(x)`,[2],{x:"7"}),R`Effet : \py{x} change. Les instructions s'exécutent de haut en bas.`],
 [prog(R`
x = 2
x = x + 5
print(x)`,[3],{x:"7"},"7"),R`Effet : quelque chose s'affiche à l'écran.`]]},
R13:{h:R`Elle tient sur une seule ligne.`, t:R`Une instruction simple s'écrit sur une ligne.`, v:[
 [prog(R`
a = 1
b = 2
print(a + b)`,[1,2,3],{a:"1",b:"2"},"3"),R`Trois instructions simples, une par ligne.`],
 [prog(R`
a = 1; b = 2; print(a + b)`,[1],{a:"1",b:"2"},"3"),R`Les mêmes sur une ligne, séparées par \py{;}. Elles s'exécutent de gauche à droite.`],
 [[["Écriture","Conseil"],[R`une instruction par ligne`,["lisible","on"]],[R`plusieurs avec \py{;}`,"permis, mais tassé"]],R`C'est permis, mais une ligne par instruction se relit mieux.`]]},
R14:{h:R`Vérifier, renvoyer, arrêter, importer : quel mot pour chacun ?`, t:R`Quatre mots-clés utiles, à côté de l'expression et de l'affectation.`, v:[
 [prog(R`
import math
def racine(x):
    assert x >= 0
    return math.sqrt(x)
print(racine(9))`,[1],{},""),R`\py{import} charge un module : ici \py{math}.`],
 [prog(R`
import math
def racine(x):
    assert x >= 0
    return math.sqrt(x)
print(racine(9))`,[3],{x:"9"}),R`\py{assert} affirme : si la condition est fausse, le programme s'arrête avec une erreur.`],
 [prog(R`
import math
def racine(x):
    assert x >= 0
    return math.sqrt(x)
print(racine(9))`,[4,5],{x:"9"},"3.0"),R`\py{return} rend la valeur et quitte la fonction. Il n'a pas sa place hors d'une fonction.`],
 [prog(R`
for k in range(10):
    if k == 2:
        break
    print(k)`,[3],{k:"2"},"0\n1"),R`\py{break} arrête la boucle : on ne va pas jusqu'à 9.`]]},
R15:{h:R`Deux-points, puis des lignes décalées.`, t:R`Une instruction composée contient d'autres instructions, repérées par leur décalage (**indentation**).`, v:[
 [prog(R`
for k in range(2):
    print("dedans")
print("dehors")`,[1],{k:"0"}),R`La première ligne finit par deux-points.`],
 [prog(R`
for k in range(2):
    print("dedans")
print("dehors")`,[2],{k:"1"},"dedans\ndedans"),R`La ligne indentée est répétée.`],
 [prog(R`
for k in range(2):
    print("dedans")
print("dehors")`,[3],{k:"1"},"dedans\ndedans\ndehors"),R`La ligne non indentée ne s'exécute qu'après la boucle.`],
 [[["Mot","Sert à"],[R`\py{if}, \py{elif}, \py{else}`,"choisir"],[R`\py{for}, \py{while}`,"répéter"],[R`\py{def}`,"définir une fonction"]],R`Le piège : oublier les deux-points ou décaler de travers.`]]},
R16:{h:R`D'abord on calcule à droite, puis on range à gauche.`, t:R`L'affectation donne un nom à une valeur.`, v:[
 [prog(c16,[1],{x:"3"}),R`\py{x} désigne maintenant 3.`],
 [prog(c16,[2],{x:"4"}),R`On calcule d'abord \py{x + 1} avec l'ancien \py{x}, puis on range le résultat dans \py{x}. Ce n'est pas une équation.`],
 [prog(c16,[3,4],{x:"4",L:"[4, 8]"}),R`\py{nom[i] = expression} change un seul élément d'une liste.`],
 [prog(c16,[5],{x:"4",L:"[4, 8]",a:"10",b:"20"}),R`Plusieurs noms d'un coup : il faut autant de noms que d'éléments dans la séquence.`]]},
R18e:{t:R`À gauche du \py{=}, un **endroit où ranger** (un nom, une case de liste). À droite, une **valeur à calculer**. \py{x = 2} range 2 dans \py{x} ; \py{2 = x} est une erreur. Et \py{x == 2} ne range rien : c'est une question, qui répond vrai ou faux.`},
R19e:{t:R`Une expression comme \py{print(x)} peut être écrite seule sur une ligne : c'est alors une instruction. Une affectation comme \py{x = 1} est aussi une instruction, mais ce n'est pas une expression.`},
R20:{h:R`Peut-on afficher \py{x = 1} ?`, t:R`Seules les expressions ont une valeur.`, v:[
 [prog(R`
y = (2 + 3)
print(y)`,[1],{y:"5"},""),R`\py{2 + 3} est une expression : elle a une valeur, qu'on peut utiliser.`],
 [[["Code","A une valeur ?"],[R`\py{2 + 3}`,["oui : 5","on"]],[R`\py{x = 1}`,"non"],[R`\py{import math}`,"non"],[R`\py{for …}`,"non"]],R`Les autres instructions agissent, mais ne « valent » rien.`],
 [[["Ligne","Résultat"],[R`\py{print(x = 1)}`,["erreur","no"]],[R`\py{y = (x = 1)}`,["erreur","no"]]],R`On ne peut donc pas mettre une affectation là où une valeur est attendue.`]]},
R22e:{t:R`C'est une bonne chose que \py{x = 1} n'ait pas de valeur. Écrire \py{if x = 1:} à la place de \py{if x == 1:} provoque une erreur tout de suite. Sinon le programme continuerait avec un bug caché, difficile à retrouver.`},
R23:{h:R`Zéro et le vide comptent comme faux.`, t:R`Après \py{if}, \py{elif}, \py{while} ou \py{assert}, toute valeur est lue comme vraie ou fausse.`, v:[
 [[["Valeur","Lue comme"],[R`\py{0}, \py{0.0}`,[R`\py{False}`,"on"]],[R`\py{""}, \py{[]}, \py{()}, \py{\{\}}`,[R`\py{False}`,"on"]],[R`\py{None}`,[R`\py{False}`,"on"]]],R`Nombre nul, conteneur vide ou \py{None} : faux.`],
 [[["Valeur","Lue comme"],[R`\py{-3}`,[R`\py{True}`,"on"]],[R`\py{"0"}`,[R`\py{True}`,"on"]],[R`\py{[0]}`,[R`\py{True}`,"on"]]],R`Tout le reste est vrai. Le piège : \py{"0"} et \py{[0]} ne sont pas vides.`],
 [prog(c23,[2,3,4],{n:"1"},"3\n2\n1"),R`\py{while n:} continue tant que \py{n} n'est pas nul.`],
 [prog(c23,[5],{n:"0"},"3\n2\n1\nfini"),R`\py{n} vaut 0, lu comme faux : la boucle s'arrête.`]]},
R25e:{t:R`\py{if x \% 2:} teste si l'entier \py{x} est impair, car le reste vaut alors 1, lu comme vrai. \py{while x:} veut dire « tant que \py{x} n'est pas nul ». Attention : si \py{x} devient négatif ou saute par-dessus 0, la boucle \py{while x:} ne s'arrête pas.`},
R26:{h:R`Deux chemins, un seul est suivi.`, t:R`\py{if} exécute son bloc seulement si la condition est vraie, \py{else} prend l'autre cas.`, v:[
 [prog(c26,[2],{x:"-2"}),R`On évalue la condition : \py{-2 > 0} est faux.`],
 [prog(c26,[5],{x:"-2"},"pas positif"),R`On saute le bloc du \py{if} et on exécute celui du \py{else}.`],
 [prog(c26,[6],{x:"-2"},"pas positif\nfin"),R`La ligne non indentée s'exécute dans les deux cas.`],
 [[["Condition","Bloc exécuté"],["vraie",[R`celui du \py{if}`,"on"]],["fausse",[R`celui du \py{else}`,"on"]]],R`Jamais les deux. Sans \py{else}, une condition fausse ne fait rien.`]]},
R29:{h:R`Elle répète. Deux sortes.`, t:R`Une boucle répète un bloc d'instructions.`, v:[
 [prog(R`
for k in range(3):
    print("hop")`,[2],{k:"2"},"hop\nhop\nhop"),R`Une boucle \py{for} : ici 3 répétitions, décidées à l'avance.`],
 [prog(R`
n = 20
while n > 5:
    n = n // 2
print(n)`,[2,3],{n:"5"}),R`Une boucle \py{while} : on continue tant que la condition est vraie.`],
 [[["Boucle","Nombre de tours"],[R`\py{for}`,["connu à l'avance","on"]],[R`\py{while}`,"dépend de la condition"]],R`Choisis selon ce que tu sais du nombre de tours.`]]},
R30:{h:R`« Tant que » : la condition est testée avant chaque tour.`, t:R`\py{while} répète son bloc tant que la condition est vraie.`, v:[
 [prog(c30,[2],{x:"1"}),R`Test : \py{1 < 10} est vrai, on entre.`],
 [prog(c30,[3],{x:"2"}),R`Premier tour : \py{x} double.`],
 [prog(c30,[3],{x:"8"}),R`On reteste avant chaque tour : avec 2, 4 puis 8.`],
 [prog(c30,[4],{x:"16"},"16"),R`\py{16 < 10} est faux : on sort. Le piège : si le bloc ne change jamais la condition, la boucle est infinie.`]]},
R32:{h:R`Le nombre de tours est fixé avant de commencer.`, t:R`\py{for} donne à la variable chaque valeur d'une suite, une par tour.`, v:[
 [prog(c32,[1],{p:"1"}),R`On part de 1.`],
 [prog(c32,[3],{k:"0",p:"2"}),R`\py{range(3)} donne 0, puis 1, puis 2.`],
 [prog(c32,[3],{k:"1",p:"4"}),R`Deuxième tour.`],
 [prog(c32,[3],{k:"2",p:"8"}),R`Troisième et dernier tour.`],
 [prog(c32,[4],{k:"2",p:"8"},"8"),R`La boucle finit seule. Pas de compteur à augmenter à la main.`]]},
R34:{h:R`Des valeurs rangées dans un ordre. Trois exemples.`, t:R`Une séquence est une suite finie et ordonnée de valeurs.`, v:[
 [[["Type","Exemple"],[[R`\py{str}`,"on"],R`\py{"azerty"}`]],R`Une chaîne : que des caractères. Guillemets simples, doubles ou triples.`],
 [[["Type","Exemple"],[R`\py{str}`,R`\py{"azerty"}`],[[R`\py{tuple}`,"on"],R`\py{(1, 7, 58)}`]],R`Un tuple : entre parenthèses.`],
 [[["Type","Exemple"],[R`\py{str}`,R`\py{"azerty"}`],[R`\py{tuple}`,R`\py{(1, 7, 58)}`],[[R`\py{list}`,"on"],R`\py{[1, 7, 58]}`]],R`Une liste : entre crochets.`],
 [[["Séquence","Contenu"],[R`\py{[1, "a", 2.5]}`,["types mélangés","on"]],[R`\py{(True, [3])}`,"aussi permis"],[R`\py{"123"}`,"trois caractères, pas un nombre"]],R`Tuples et listes acceptent tout type de données, même mélangés.`]]},
R35:{h:R`On compte à partir de 0, et la fin d'une tranche est exclue.`, t:R`Lire, découper, coller, répéter : pareil pour chaînes, tuples et listes.`, v:[
 [prog(c35,[2],{s:"'azerty'"},"a"),R`\py{s[0]} est le **premier** élément.`],
 [prog(c35,[3],{s:"'azerty'"},"a\nzer"),R`\py{s[1:4]} prend les numéros 1, 2, 3. Le 4 est exclu.`],
 [prog(c35,[4],{s:"'azerty'"},"a\nzer\nazerty!"),R`\py{+} colle deux séquences du même type. \py{s} ne change pas.`],
 [prog(c35,[5],{s:"'azerty'"},"a\nzer\nazerty!\nazazaz"),R`\py{*} répète. Le piège : \py{s[6]} n'existe pas, le dernier numéro est 5.`]]},
R36e:{t:R`Les numéros négatifs partent de la fin : avec \py{s = "azerty"}, \py{s[-1]} vaut \py{'y'} et \py{s[-2]} vaut \py{'t'}. Pratique pour lire le dernier élément sans connaître la longueur.`},
R37:{h:R`Le troisième nombre dit de combien on saute.`, t:R`\py{s[i:j:k]} va de \py{i} inclus à \py{j} exclu, de \py{k} en \py{k}.`, v:[
 [prog(c37,[2],{s:"[0, 1, 2, 3, 4, 5, 6]"},"[1, 3, 5]"),R`De 1 à 6 (exclu), de 2 en 2.`],
 [prog(c37,[3],{s:"[0, 1, 2, 3, 4, 5, 6]"},"[1, 3, 5]\n[0, 1, 2]"),R`Pas de \py{i} : on part du début.`],
 [prog(c37,[4],{s:"[0, 1, 2, 3, 4, 5, 6]"},"[1, 3, 5]\n[0, 1, 2]\n[4, 5, 6]"),R`Pas de \py{j} : on va jusqu'au bout.`],
 [prog(c37,[5],{s:"[0, 1, 2, 3, 4, 5, 6]"},"[1, 3, 5]\n[0, 1, 2]\n[4, 5, 6]\n[6, 5, 4, 3, 2, 1, 0]"),R`Un pas de $-1$ parcourt à l'envers. Dans tous les cas, \py{s} n'est pas modifiée.`]]},
R38:{h:R`Seules les listes se modifient : changer, ajouter, retirer.`, t:R`Une liste peut être modifiée sur place, pas une chaîne ni un tuple.`, v:[
 [prog(c38,[2],{s:"[1, 7, 9]"}),R`On remplace l'élément numéro 0.`],
 [prog(c38,[3],{s:"[1, 7, 9, 5]"}),R`\py{append} ajoute à la fin.`],
 [prog(c38,[4],{s:"[1, 9, 5]"}),R`\py{del} supprime l'élément numéro 1 : les suivants se décalent.`],
 [prog(c38,[5,6],{s:"[1, 9]",x:"5"},"[1, 9] 5"),R`\py{pop} retire le dernier **et** donne sa valeur.`],
 [[["Code",R`Avec une chaîne \py{s}`],[R`\py{s[0] = "b"}`,["erreur","no"]],[R`\py{s.append("b")}`,["erreur","no"]]],R`Le piège : ces opérations n'existent pas pour les chaînes et les tuples.`]]},
R39e:{t:R`\py{s.extend(t)} ajoute à la fin de \py{s} tous les éléments de \py{t}. Avec \py{append(t)}, on ajouterait la liste \py{t} entière comme un seul élément. \py{s[i:j:k] = t} remplace d'un coup toute une tranche.`},
R40e:{t:R`\py{s + t} fabrique une **nouvelle** liste et laisse \py{s} comme avant. \py{s += t} modifie la liste \py{s} elle-même. La différence compte quand un autre nom désigne la même liste : après \py{u = s}, \py{s += t} change aussi ce que voit \py{u}.`},
R42e:{t:R`Pour regarder \py{L[i]} et \py{L[i+1]} ensemble, parcours les indices. Le dernier indice de \py{L} est \py{len(L) - 1} : la boucle doit donc s'arrêter avant, avec \py{range(len(L) - 1)}. Sinon \py{L[i+1]} n'existe pas.`},
R49e:{t:R`Un \py{return} quitte la fonction, donc aussi la boucle. On peut ainsi écrire un \py{for} avec le nombre maximal de tours, et sortir plus tôt dès qu'on a la réponse.`},
R54:{h:R`Une variable accumule la somme, puis on divise.`, t:R`On ajoute les $\frac{1}{i^2}$ un par un dans \py{s}, puis on divise par \py{n}.`, v:[
 [prog(c54,[2],{n:"2",s:"0"}),R`Appel avec $n=2$. L'accumulateur part de 0.`],
 [prog(c54,[4],{n:"2",i:"1",s:"1.0"}),R`$i=1$ : on ajoute $1$.`],
 [prog(c54,[4],{n:"2",i:"2",s:"1.25"}),R`$i=2$ : on ajoute $\frac14$.`],
 [prog(c54,[5,7],{n:"2",s:"1.25"},"0.625"),R`Après la boucle, on divise : $1{,}25/2$.`],
 [[["Écriture","$i$ parcourt"],[R`\py{range(1, n + 1)}`,["$1$ à $n$","on"]],[R`\py{range(n)}`,["$0$ à $n-1$ : division par zéro","no"]]],R`Le piège : la borne de \py{range} est exclue, et $i$ doit commencer à 1.`]]},
R56:{h:R`Cumuler tant que la somme est trop petite et qu'il reste des termes.`, t:R`On ajoute les termes un à un et on note l'indice où la somme atteint $N$.`, v:[
 [prog(c56,[3],{N:"5",S:"3",k:"0"}),R`$L=[3,1,4]$ et $N=5$. La somme contient déjà \py{L[0]}.`],
 [prog(c56,[5,6],{N:"5",S:"4",k:"1"}),R`\py{3 < 5} : on ajoute \py{L[1]}.`],
 [prog(c56,[5,6],{N:"5",S:"8",k:"2"}),R`\py{4 < 5} : on ajoute \py{L[2]}.`],
 [prog(c56,[9,11],{N:"5",S:"8",k:"2"},"2"),R`$8\geqslant5$ : on renvoie $k=2$.`],
 [[["$N$","Résultat"],["$3$","$0$"],["$8$","$2$"],["$9$",["$-1$","on"]]],R`Si même la somme de tous les termes est trop petite, on renvoie $-1$.`]]}
});

EXEMPLES({
R4:{q:R`Que valent \py{(5 * 9) / 5 + 3**2} et \py{abs(abs(-10)**3 + (-3)**7)} ?`, h:R`Puissances d'abord. Et \py{/} donne quel type ?`, g:[
 [R`(5\times9)/5=9.0`,R`$45$ divisé par $5$ avec \py{/} : un flottant.`],
 [R`9.0+3^2=\z{18.0}`,R`$3^2=9$. Un flottant plus un entier donne un flottant.`],
 [R`|-10|^3=1000`,R`La valeur absolue de $-10$ est $10$, qu'on met au cube.`],
 [R`(-3)^7=-2187`,R`Puissance impaire d'un négatif : le résultat est négatif.`],
 [R`|1000-2187|=\z{1187}`,R`Que des entiers : le résultat est un entier.`]]},
R17:{q:R`Après \py{x = 3}, que vaut \py{(x + 1) / 2} ?`, h:R`Remplace \py{x}, puis attention au type.`, g:[
 [R`\py{x = 3}`,R`Instruction : rien ne s'affiche.`],
 [R`\py{(x + 1) / 2}`,R`$4/2$ avec \py{/} donne le flottant \py{2.0}, pas \py{2}.`]]},
R21:{q:R`Pourquoi \py{assert x = 1}, \py{while x = 0}, \py{if (assert x > 0)} et \py{return x = 0} sont-elles refusées ?`, h:R`Après chacun de ces mots, il faut une valeur.`, t:R`Ces mots attendent une **expression**. Or \py{x = 1} et \py{assert x > 0} sont des instructions : elles n'ont pas de valeur. On voulait sans doute \py{==} pour comparer, ou deux lignes : \py{x = 0} puis \py{return x}.`},
R24:{q:R`Que fait \py{assert not print("!!!!")} ?`, h:R`Quelle est la valeur renvoyée par \py{print} ?`, v:[
 [prog(R`
assert not print("!!!!")`,[1],{},"!!!!"),R`Python évalue d'abord \py{print("!!!!")} : ça affiche, et ça renvoie \py{None}.`],
 [[["Expression","Valeur"],[R`\py{print("!!!!")}`,R`\py{None}`],[R`\py{not None}`,[R`\py{True}`,"on"]]],R`\py{None} est lu comme faux, donc son contraire est vrai : pas d'erreur.`]]},
R27:{q:R`Que fait \py{if x > 0: print(1)} selon le signe de \py{x} ?`, h:R`Il n'y a pas de \py{else}.`, v:[
 [prog(R`
x = 5
if x > 0:
    print(1)`,[3],{x:"5"},"1"),R`Condition vraie : le bloc s'exécute.`],
 [prog(R`
x = -5
if x > 0:
    print(1)`,[2],{x:"-5"},""),R`Condition fausse : rien ne se passe.`]]},
R28:{q:R`Avec \py{if x > 0: print(1) else: x = 0 ; print(2)}, que se passe-t-il si \py{x} vaut $-4$ ?`, h:R`Regarde quel bloc est suivi.`, v:[
 [prog(R`
x = -4
if x > 0:
    print(1)
else:
    x = 0
    print(2)`,[2],{x:"-4"}),R`\py{-4 > 0} est faux.`],
 [prog(R`
x = -4
if x > 0:
    print(1)
else:
    x = 0
    print(2)`,[5,6],{x:"0"},"2"),R`Les **deux** lignes du \py{else} s'exécutent : \py{x} passe à 0 et on affiche 2.`]]},
R31:{q:R`Qu'affiche ce programme ?<p>\py{y = 123}<p>\py{while y != 0:}<p>puis, dans la boucle : \py{print(y)} et \py{y = y // 10}`, h:R`Diviser par 10 avec \py{//} enlève le dernier chiffre.`, v:[
 [prog(R`
y = 123
n = 0
while y != 0:
    print(y)
    y = y // 10`,[4,5],{y:"12",n:"0"},"123"),R`On affiche 123, puis \py{y} perd son dernier chiffre.`],
 [prog(R`
y = 123
n = 0
while y != 0:
    print(y)
    y = y // 10`,[4,5],{y:"1",n:"0"},"123\n12"),R`Deuxième tour.`],
 [prog(R`
y = 123
n = 0
while y != 0:
    print(y)
    y = y // 10`,[4,5],{y:"0",n:"0"},"123\n12\n1"),R`Troisième tour : \py{y} devient 0, la boucle s'arrête. (\py{n} ne sert pas ici.)`]]},
R33:{q:R`Qu'affiche \py{for k in range(5): print(k)} ?`, h:R`La borne de \py{range} est exclue.`, v:[
 [prog(R`
for k in range(5):
    print(k)`,[2],{k:"0"},"0"),R`On commence à 0.`],
 [prog(R`
for k in range(5):
    print(k)`,[2],{k:"4"},"0\n1\n2\n3\n4"),R`On finit à 4 : cinq nombres, et pas de 5.`]]},
R43:{q:R`Quel parcours pour faire la somme des éléments d'une liste \py{L} ?`, h:R`A-t-on besoin de savoir à quelle place est chaque nombre ?`, v:[
 [prog(R`
L = [4, 1, 6]
s = 0
for x in L:
    s = s + x
print(s)`,[4],{x:"4",s:"4"}),R`Seules les valeurs comptent : \py{for x in L}.`],
 [prog(R`
L = [4, 1, 6]
s = 0
for x in L:
    s = s + x
print(s)`,[5],{x:"6",s:"11"},"11"),R`À la fin, \py{s} contient la somme.`]]},
R44:{q:R`Quel parcours pour calculer $\mathbb{E}(X)=\sum_i i\,\mathbb{P}(X=i)$, avec \py{L[i]} égal à $\mathbb{P}(X=i)$ ?`, h:R`La formule utilise $i$ lui-même.`, v:[
 [prog(R`
L = [0.25, 0.5, 0.25]
e = 0
for i in range(len(L)):
    e = e + i * L[i]
print(e)`,[4],{i:"1",e:"0.5"}),R`Il faut à la fois $i$ et \py{L[i]} : on parcourt les indices.`],
 [prog(R`
L = [0.25, 0.5, 0.25]
e = 0
for i in range(len(L)):
    e = e + i * L[i]
print(e)`,[5],{i:"2",e:"1.0"},"1.0"),R`$0\times0{,}25+1\times0{,}5+2\times0{,}25=1$.`]]},
R45:{q:R`Comment tester qu'une liste \py{L} est dans l'ordre croissant ?`, h:R`Compare chaque élément à son voisin de droite.`, v:[
 [prog(R`
def triee(L):
    for i in range(len(L)-1):
        if L[i] > L[i+1]:
            return False
    return True

print(triee([2, 5, 3]))`,[3],{i:"0"}),R`On compare 2 et 5 : dans l'ordre.`],
 [prog(R`
def triee(L):
    for i in range(len(L)-1):
        if L[i] > L[i+1]:
            return False
    return True

print(triee([2, 5, 3]))`,[4],{i:"1"},"False"),R`\py{5 > 3} : on répond \py{False} tout de suite.`],
 [[["Borne","Au dernier tour"],[R`\py{range(len(L)-1)}`,[R`\py{L[i+1]} existe`,"on"]],[R`\py{range(len(L))}`,["erreur d'indice","no"]]],R`On s'arrête à l'avant-dernier indice.`]]},
R47:{q:R`Que renvoie \py{[k**2 for k in range(5)]} ?`, h:R`$k$ va de 0 à 4.`, g:[
 [R`k\in\{0,1,2,3,4\}`,R`Les valeurs de \py{range(5)}.`],
 [R`\py{[0, 1, 4, 9, 16]}`,R`On met le carré de chacune dans la liste, dans l'ordre.`]]},
R50:{q:R`Quelle boucle pour trouver tous les diviseurs d'un entier $n$ ?`, h:R`Sait-on jusqu'où chercher ?`, t:R`Une boucle \py{for} : on sait qu'il suffit d'essayer les entiers de 1 à $n$. En plus malin, on va jusqu'à $\sqrt n$, car les diviseurs vont par paires : si $d$ divise $n$, alors $n/d$ aussi.`},
R51:{q:R`Quelle boucle pour trouver le premier $n$ tel que $u_n$ dépasse $10^7$, avec $u_{n+1}=u_n^2+1$ et $u_0>0$ ?`, h:R`Sait-on à l'avance combien de tours il faut ?`, v:[
 [prog(R`
u = 1
n = 0
while u <= 10**7:
    u = u**2 + 1
    n = n + 1
print(n)`,[4,5],{u:"26",n:"3"}),R`Avec $u_0=1$ : 2, 5, 26… On ne sait pas d'avance quand s'arrêter : \py{while}.`],
 [prog(R`
u = 1
n = 0
while u <= 10**7:
    u = u**2 + 1
    n = n + 1
print(n)`,[6],{u:"210066388901",n:"6"},"6"),R`Après 677 puis 458330, le seuil est dépassé à $n=6$.`]]},
R52:{q:R`Comment tester si un élément est dans une liste, avec arrêt dès qu'on le trouve ?`, h:R`Que fait \py{return} au milieu d'une boucle ?`, v:[
 [prog(R`
def present(x, L):
    for y in L:
        if y == x:
            return True
    return False

print(present(7, [3, 7, 9]))`,[3],{x:"7",y:"3"}),R`3 n'est pas 7 : on continue.`],
 [prog(R`
def present(x, L):
    for y in L:
        if y == x:
            return True
    return False

print(present(7, [3, 7, 9]))`,[4],{x:"7",y:"7"},"True"),R`Trouvé : \py{return} sort tout de suite, 9 n'est pas regardé.`],
 [prog(R`
def present(x, L):
    for y in L:
        if y == x:
            return True
    return False

print(present(2, [3, 7, 9]))`,[5],{x:"2",y:"9"},"False"),R`Le \py{return False} est **après** la boucle : on a tout regardé.`]]},
R54:{q:R`Écris une fonction qui calcule $\frac1n\sum_{i=1}^{n}\frac{1}{i^2}$.`, h:R`Accumulateur à zéro, boucle de 1 à $n$, puis division.`, g:[
 [R`\py{s = 0}`,R`L'accumulateur.`],
 [R`\py{for i in range(1, n + 1):}`,R`La formule utilise $i$ : parcours par indice, de 1 à $n$ inclus.`],
 [R`\py{s = s + 1 / (i**2)}`,R`Dans la boucle, on ajoute un terme. Les parenthèses sont conseillées.`],
 [R`\py{return s / n}`,R`Le traitement en sortie de boucle : **non indenté** dans le \py{for}.`]]},
R56:{q:R`Trouve le plus petit $k$ tel que $N\leqslant\sum_{i=0}^{k}p_i$, et $-1$ s'il n'existe pas.`, h:R`Une boucle \py{while} avec deux conditions.`, g:[
 [R`\py{S, k = L[0], 0}`,R`La somme commence avec le premier terme : \py{S} est la somme jusqu'à l'indice \py{k}.`],
 [R`\py{while (S < N and k + 1 < n):}`,R`On continue si la somme est trop petite **et** s'il reste un terme.`],
 [R`\py{k += 1}`,R`On avance d'abord l'indice…`],
 [R`\py{S += L[k]}`,R`…puis on ajoute ce terme : \py{S} reste la somme jusqu'à \py{k}.`],
 [R`\py{if S < N: return -1}`,R`Sorti sans atteindre $N$ : il n'y a pas de tel $k$.`],
 [R`\py{else: return k}`,R`Sinon \py{k} est le premier indice qui convient.`]]}
});

METHODES({
R41:{ex:["R43","R44","R45"], h:R`Une seule question à te poser : ai-je besoin du numéro ?`, t:R`Si seule la valeur compte, \py{for x in L:}. Si la place compte (formule avec $i$, voisins, modification de \py{L[i]}), \py{for i in range(len(L)):}. Le piège : écrire \py{L[x]} quand \py{x} est déjà un élément.`},
R46:{ex:["R47"], h:R`Une boucle avec \py{append}, ou une seule ligne.`, t:R`La compréhension \py{[f(k) for k in range(n)]} est courte et lisible quand le terme se calcule à partir de \py{k} seul. Avec \py{f(k) = k**2} et \py{n = 3}, on obtient \py{[0, 1, 4]}.`},
R48:{ex:["R50","R51","R52"], h:R`Connais-tu le nombre de tours ?`, t:R`Nombre de tours ou valeurs connus : \py{for}. Sinon : \py{while}. Dans une fonction, un \py{for} avec \py{return} marche aussi quand on peut s'arrêter plus tôt.`},
R53:{ex:["R54","R43","R44"], h:R`Zéro, parcours, ajout, traitement final.`, t:R`Le piège : écrire \py{s = 0} **dans** la boucle, ce qui efface la somme à chaque tour. Autre piège : indenter la division finale, qui serait alors faite à chaque tour.`},
R55:{ex:["R56","R31"], h:R`Condition, fin garantie, valeurs à la sortie.`, t:R`Si tu sais quand t'arrêter, écris \py{while not (arrêt):}. Vérifie que quelque chose change à chaque tour. Puis teste un petit cas : à la sortie, la variable vaut souvent « un de plus » que ce qu'on croit.`}
});
