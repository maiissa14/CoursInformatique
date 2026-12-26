// ---- Partie III ----
const c99=R`
def aire(l, h):
    """l et h sont des nombres positifs.
    Renvoie l'aire du rectangle l x h."""
    return l * h

print(aire(3, 4))
print(aire.__doc__.split("\n")[0])`;
const c106=R`
def permute(liste):
    """permute le premier et le dernier élément
    et renvoie une nouvelle liste"""
    n = len(liste)
    copie = liste[:]
    copie[0], copie[n-1] = copie[n-1], copie[0]
    return copie

L = [1, 2, 3, 4]
M = permute(L)
print(L, M)`;
const c110=R`
def calcul(x, y):
    return 2 * (x + y)

print(calcul(1, 3))
print(calcul('1', '3'))`;
const c111=R`
def calcul(x, y):
    """x et y sont du type int ou float"""
    return 2 * (x + y)

print(calcul(1.5, 2))
print(calcul('1', '3'))`;
const c119=R`
x = 5
assert x > 0
print("on continue")
assert x > 10
print("jamais affiché")`;
const c121=R`
def inverse(x):
    """x est un nombre non nul de type int ou float
    renvoie l'inverse de x
    """
    assert x != 0
    return 1 / x

print(inverse(-3))
print(inverse(0))`;

COURS({
R99:{h:R`Un texte entre triples guillemets, au début de la fonction.`, t:R`La spécification dit à l'utilisateur ce que fait la fonction et comment s'en servir.`, v:[
 [prog(c99,[1],{}),R`Une fonction : son nom dit déjà ce qu'elle calcule.`],
 [prog(c99,[2,3],{}),R`La **docstring** : les contraintes sur les paramètres, puis le résultat attendu.`],
 [prog(c99,[6],{},"12"),R`Elle ne change rien au calcul.`],
 [prog(c99,[7],{},"12\nl et h sont des nombres positifs."),R`Mais Python la garde : \py{help(aire)} l'affiche.`]]},
R100:{h:R`Juste après la ligne \py{def}.`, t:R`La docstring est la première chose du corps de la fonction.`, v:[
 [prog(R`
def carre(x):
    """renvoie le carré de x"""
    return x * x
print(carre(3))`,[1],{}),R`D'abord l'en-tête, qui finit par deux-points.`],
 [prog(R`
def carre(x):
    """renvoie le carré de x"""
    return x * x
print(carre(3))`,[2],{}),R`La docstring, indentée, entre trois guillemets.`],
 [prog(R`
def carre(x):
    """renvoie le carré de x"""
    return x * x
print(carre(3))`,[3,4],{},"9"),R`Puis le corps. La docstring n'est pas obligatoire, mais conseillée. Placée plus bas, \py{help} ne la verrait pas.`]]},
R101e:{t:R`La spécification s'adresse à la personne qui utilise la fonction. Python ne vérifie rien de ce qu'elle annonce : écrire « x est positif » n'empêche pas de passer un nombre négatif.`},
R105e:{t:R`Comme un commentaire, la spécification est écrite pour les humains. De bons noms de variables et de fonctions aident autant : \py{aire\_rectangle} vaut mieux que \py{f}.`},
R106:{h:R`Copie d'abord, échange ensuite.`, t:R`On échange le premier et le dernier élément dans une copie.`, v:[
 [prog(c106,[9,10],{L:"[1, 2, 3, 4]"}),R`La liste de départ.`],
 [prog(c106,[4,5],{n:"4",copie:"[1, 2, 3, 4]"}),R`\py{liste[:]} fabrique une copie de la liste.`],
 [prog(c106,[6],{copie:"[4, 2, 3, 1]"}),R`On échange les valeurs d'un seul coup, sans variable intermédiaire.`],
 [prog(c106,[11],{L:"[1, 2, 3, 4]",M:"[4, 2, 3, 1]"},"[1, 2, 3, 4] [4, 2, 3, 1]"),R`L'original n'a pas changé. Le piège : avec une liste vide, \py{copie[0]} n'existe pas.`]]},
R107:{h:R`Le nom, les paramètres avec leurs types, le type renvoyé.`, t:R`La signature résume comment on appelle la fonction.`, v:[
 [[["Élément","Pour \\py{permute}"],["Nom",[R`\py{permute}`,"on"]]],R`Le nom.`],
 [[["Élément","Pour \\py{permute}"],["Nom",R`\py{permute}`],["Paramètre",[R`\py{liste} : \py{list}`,"on"]]],R`Les paramètres et leurs types.`],
 [[["Élément","Pour \\py{permute}"],["Nom",R`\py{permute}`],["Paramètre",R`\py{liste} : \py{list}`],["Résultat",[R`\py{list}`,"on"]]],R`Le type du résultat.`],
 [prog(R`
def permute(liste: list) -> list:
    return liste[::-1]
print(permute([1, 2]))`,[1],{},"[2, 1]"),R`Python permet de noter les types dans la signature. Ce ne sont que des indications : rien n'est vérifié.`]]},
R109e:{t:R`Appelée avec un nombre ou une chaîne, \py{permute} s'arrête avec une erreur : on le remarque tout de suite. Le danger vient d'une fonction qui s'exécute sans erreur avec de mauvais paramètres : le problème apparaît plus loin, et il est plus difficile à trouver.`},
R110:{h:R`Une addition, puis un double… avec n'importe quel type.`, t:R`La fonction calcule deux fois la somme, sans rien dire sur ses paramètres.`, v:[
 [prog(c110,[2,4],{x:"1",y:"3"},"8"),R`Avec des entiers, tout va bien.`],
 [prog(c110,[2,5],{x:"'1'",y:"'3'"},"8\n1313"),R`Avec des textes, \py{+} les colle en \py{'13'}, puis \py{2 *} répète.`],
 [[["Appel","Résultat","Type"],[R`\py{calcul(1, 3)}`,R`\py{8}`,R`\py{int}`],[R`\py{calcul('1', '3')}`,R`\py{'1313'}`,[R`\py{str}`,"no"]]],R`Aucune erreur, mais le résultat n'est pas celui qu'on attendait.`]]},
R111:{h:R`Le même code, avec une phrase en plus.`, t:R`La docstring annonce les types autorisés, sans les imposer.`, v:[
 [prog(c111,[2],{}),R`La spécification prévient : \py{int} ou \py{float}.`],
 [prog(c111,[3,5],{x:"1.5",y:"2"},"7.0"),R`Utilisation correcte : le résultat est garanti.`],
 [prog(c111,[6],{},"7.0\n1313"),R`Utilisation interdite : Python exécute quand même. La docstring informe, elle ne protège pas.`]]},
R112e:{t:R`C'est un contrat : « si tu respectes les conditions sur les paramètres, je garantis le résultat ». Si tu ne les respectes pas, l'auteur ne promet rien.`},
R113:{h:R`Le signe dièse.`, t:R`Un commentaire explique le code à ceux qui le lisent.`, v:[
 [prog(R`
# prix avec une remise de 10 %
p = 50
p = p - p // 10
print(p)`,[1],{},""),R`Une ligne qui commence par \py{\#} est ignorée par Python.`],
 [prog(R`
p = 50  # prix de départ
p = p - p // 10  # remise de 10 %
print(p)`,[1,2],{p:"45"},"45"),R`On peut aussi commenter la fin d'une ligne.`],
 [[["Commentaire","Intérêt"],[R`\py{\# on ajoute 1 à i}`,["inutile","no"]],[R`\py{\# on passe à l'élément suivant}`,["dit pourquoi","on"]]],R`Un bon commentaire explique le rôle, pas la syntaxe.`]]},
R114e:{t:R`Un commentaire \py{\#} disparaît pour Python. La docstring, elle, est conservée en mémoire (c'est ce que \py{help} affiche), mais elle ne change pas le résultat.`},
R115e:{t:R`On peut commenter ses choix : pourquoi un dictionnaire plutôt qu'une liste, pourquoi une fonction récursive plutôt qu'une boucle. C'est ce qu'on a du mal à retrouver en relisant.`},
R118e:{t:R`La spécification décrit les entrées acceptées. Pour faire respecter ces conditions, on ajoute des instructions qui arrêtent le programme quand elles ne sont pas remplies.`},
R119:{h:R`\py{assert} suivi d'une condition.`, t:R`Une assertion vérifie qu'une propriété est vraie, et arrête le programme sinon.`, v:[
 [prog(c119,[2],{x:"5"}),R`La condition \py{5 > 0} est vraie : il ne se passe rien.`],
 [prog(c119,[3],{x:"5"},"on continue"),R`Le programme continue.`],
 [prog(c119,[4],{x:"5"},"on continue"),R`\py{5 > 10} est faux : \py{AssertionError}, et le programme s'arrête ici.`],
 [[["Condition","Effet"],["vraie",["rien","on"]],["fausse",[R`\py{AssertionError}`,"no"]]],R`La condition est lue comme un booléen (théorème~\ref{e:R23}).`]]},
R120e:{t:R`On met une assertion là où l'on veut contrôler une valeur : au début d'une fonction, sur un paramètre, avant de continuer le calcul.`},
R121:{h:R`Contrôle avant de diviser.`, t:R`L'assertion refuse 0 avant que la division ne se fasse.`, v:[
 [prog(c121,[2,3],{}),R`La docstring annonce la condition : \py{x} non nul.`],
 [prog(c121,[5,8],{x:"-3"}),R`Avec $-3$, l'assertion passe.`],
 [prog(c121,[6,8],{x:"-3"},"-0.3333333333333333"),R`On renvoie l'inverse.`],
 [prog(c121,[5,9],{x:"0"},"-0.3333333333333333"),R`Avec 0, \py{AssertionError} : la division n'est jamais tentée.`]]}
});

EXEMPLES({
R102:{q:R`Comment obtenir le mode d'emploi de \py{divmod}, et que nous apprend-il ?`, h:R`Il y a une fonction pour lire les docstrings.`, g:[
 [R`\py{help(divmod)}`,R`Affiche la docstring de la fonction.`],
 [R`\py{(x//y, x\%y)}`,R`La fonction renvoie un couple : quotient et reste.`],
 [R`\py{div*y + mod == x}`,R`La docstring annonce cette égalité, qui est celle de la division euclidienne (théorème~\ref{e:R5}).`]]},
R103:{q:R`Que donne \py{divmod(7.2, 3)} ?`, h:R`Les flottants sont approchés.`, v:[
 [prog(R`
x = 7.2
y = 3
div, mod = divmod(x, y)
print(div)`,[3,4],{div:"2.0"},"2.0"),R`Le quotient est un flottant : \py{2.0}.`],
 [prog(R`
x = 7.2
y = 3
div, mod = divmod(x, y)
print(div)
print(mod)`,[5],{mod:"1.2000000000000002"},"2.0\n1.2000000000000002"),R`On attendait 1.2 : l'écart est une erreur d'arrondi.`],
 [prog(R`
x = 7.2
y = 3
div, mod = divmod(x, y)
print(div*y + mod == x)`,[4],{},"True"),R`Ici l'égalité est quand même vraie.`]]},
R104:{q:R`Que fait \py{math.hypot(x, y)} d'après sa docstring ?`, h:R`Pense au théorème de Pythagore.`, v:[
 [prog(R`
import math
print(math.hypot(3, 4))`,[2],{},"5.0"),R`Elle renvoie $\sqrt{x^2+y^2}$, la distance à l'origine : $\sqrt{9+16}=5$.`]]},
R108:{q:R`Que montre \py{help(permute)} ?`, h:R`Ce texte vient de la fonction elle-même.`, t:R`Le nom de la fonction avec son paramètre, puis la docstring telle qu'elle est écrite. Dans un éditeur, ce texte apparaît aussi en bulle dès qu'on tape \py{permute(}.`},
R110:{q:R`Que renvoient \py{calcul(1, 3)} et \py{calcul('1', '3')} ?`, h:R`Que fait \py{+} sur deux textes ? Et \py{2 *} sur un texte ?`, g:[
 [R`\py{2 * (1 + 3)}`,R`Addition puis double : \py{8}.`],
 [R`\py{'1' + '3'}`,R`Sur des textes, \py{+} colle : \py{'13'}.`],
 [R`\py{2 * '13'}`,R`Répétition : \py{'1313'}. Aucune erreur, mais un résultat d'un autre type.`]]},
R116:{q:R`Comment commenter un code qui range des données dans un dictionnaire ?`, h:R`Dis à quoi sert chaque bloc.`, v:[
 [prog(R`
dico = {}  # pour stocker les données
cle, val = "a", 1
# la clé est-elle déjà là ?
if cle in dico:
    print("présente")
# sinon on la crée
else:
    dico[cle] = val
print(dico)`,[1,3,6],{},""),R`Un commentaire par étape, qui dit le **but**.`],
 [prog(R`
dico = {}  # pour stocker les données
cle, val = "a", 1
# la clé est-elle déjà là ?
if cle in dico:
    print("présente")
# sinon on la crée
else:
    dico[cle] = val
print(dico)`,[8,9],{dico:"{'a': 1}"},"{'a': 1}"),R`La clé manquait : on l'a créée.`]]},
R122:{q:R`Que donnent \py{inverse(-3)} puis \py{inverse(0)} ?`, h:R`Regarde l'assertion.`, g:[
 [R`\py{inverse(-3)}`,R`$-3\neq0$ : on obtient \py{-0.3333333333333333}.`],
 [R`\py{inverse(0)}`,R`\py{0 != 0} est faux : \py{AssertionError}.`],
 [R`\py{assert x != 0}`,R`Le message d'erreur montre la ligne de l'assertion : on sait tout de suite quelle condition a échoué.`]]},
R123:{q:R`Quelle précondition contrôler avant de chercher le maximum d'une liste ?`, h:R`Que vaut le maximum d'une liste vide ?`, t:R`Une liste vide n'a pas de maximum. On écrit donc \py{assert liste != []} au début de la fonction.`},
R124:{q:R`Quelle précondition mettre dans une recherche par dichotomie de $f(x)=0$ sur $[a,b]$ ?`, h:R`Que doivent faire les signes de $f(a)$ et $f(b)$ ?`, g:[
 [R`f(a)\times f(b)\leqslant0`,R`Signes opposés (ou l'un nul) : pour $f$ continue, il y a une solution entre $a$ et $b$.`],
 [R`\py{assert f(a) * f(b) <= 0}`,R`On arrête le programme si ce n'est pas le cas.`]]},
R125:{q:R`Comment vérifier que \py{k} est bien une clé du dictionnaire passé à une fonction ?`, h:R`Le mot-clé \py{in}.`, v:[
 [prog(R`
def fonction(dico, k):
    assert k in dico
    return dico[k]

print(fonction({"a": 1}, "a"))`,[2,5],{k:"'a'"},"1"),R`La clé existe : l'assertion passe.`],
 [prog(R`
def fonction(dico, k):
    assert k in dico
    return dico[k]

print(fonction({"a": 1}, "z"))`,[2,5],{k:"'z'"},""),R`Clé absente : \py{AssertionError}.`]]},
R128:{q:R`Ce programme doit dire si \py{s} contient \py{'e'} ou \py{'E'} : il parcourt \py{for i in range(len(s))}, teste \py{i == 'e' or i == 'E'} et renvoie \py{True}, sinon \py{False} dans un \py{else}. Pourquoi renvoie-t-il toujours \py{False} ?`, h:R`Affiche \py{i} avant le test.`, v:[
 [prog(R`
def test(s):
    for i in range(len(s)):
        if i == 'e' or i == 'E':
            return True
        else:
            return False

print(test('ETE'))`,[2,3],{i:"0"},""),R`\py{i} est un **indice**, donc un entier : \py{0 == 'E'} est toujours faux.`],
 [prog(R`
def test(s):
    for i in range(len(s)):
        if i == 'e' or i == 'E':
            return True
        else:
            return False

print(test('ETE'))`,[6],{i:"0"},"False"),R`Et le \py{else} renvoie \py{False} dès le premier tour. Il y a donc deux erreurs : il faut lire \py{s[i]}.`]]},
R129:{q:R`Après avoir remplacé \py{i} par \py{s[i]}, quelle erreur reste-t-il ?`, h:R`Que fait la fonction quand la première lettre n'est pas un « e » ?`, v:[
 [prog(R`
def test(s):
    for i in range(len(s)):
        if s[i] == 'e' or s[i] == 'E':
            return True
        else:
            return False

print(test('the'))`,[6],{i:"0"},"False"),R`La première lettre est \py{'t'} : le \py{else} répond \py{False} tout de suite, sans lire la suite.`],
 [prog(R`
def test(s):
    for i in range(len(s)):
        if s[i] == 'e' or s[i] == 'E':
            return True
    return False

print(test('the'))`,[3,4],{i:"2"},"True"),R`Le \py{return False} passe **après** la boucle : on lit toutes les lettres avant de dire non.`]]}
});

METHODES({
R117:{ex:["R116"], h:R`Du général vers le détail : description, imports, fonctions, tests.`, t:R`Commence le fichier par une description, puis les imports, les constantes, les fonctions annexes, la fonction principale et les tests. Une fonction doit être définie avant d'être appelée.`},
R126:{ex:["R123","R128"], h:R`Des valeurs faciles, puis les cas limites.`, t:R`Teste dès que la fonction est écrite, avec des réponses que tu peux trouver à la main. Pense à la liste vide, à 0, à la lettre placée en dernier. Un seul test réussi ne prouve rien.`},
R127:{ex:["R128","R129"], h:R`Regarde ce que valent vraiment les variables.`, t:R`Réfléchis d'abord, puis ajoute des \py{print} sur les variables importantes, ou utilise le débogueur. Compare ce que tu vois avec ce que tu attendais : la première différence montre l'erreur.`}
});
