# Bilan : Écrire_un_programme

163 notions, dont 1 hors programme ; 0 figures.

Programmes : 63 ; vérifiés : 23 ; sans test : 0 ; non exécutés : 40 ; en échec : 0

## Questions pour toi

- R160 — exemples/IV.tex — L1 p.7 — avec numpy 2, print(X.valeurs) affiche [np.float64(0.0), np.float64(1.0)] et print(X.proba) de même : garder l'affichage de la source ?
- L1 — La programmation orientée objet (L1) est absente du programme, sans y être exclue par écrit : elle est gardée comme partie IV. Faut-il la laisser dans ce chapitre ?

Contrôle réussi.

## Erreurs de fond corrigées : 19

- R44 Espérance, L3 p.8 : i P(X = x_i) → i P(X = i) (la note définit P(X = i) ; x_i n'est pas défini)
- R56 Somme partielle, L3 p.10 : L[k] à la ligne 7 → L[k] à la ligne 6 (S += L[k] est la sixième ligne)
- R79 Importer un module, L3 p.4 : monmodule_3.constante_3_1 → constante_3_1 (après from ... import *, le nom du module n'est pas défini)
- R83 Tirage au hasard, L3 p.7 : [0,1] → [0,1[ (documentation de Python : 0.0 <= x < 1.0)
- R86 Hasard cryptographique, L3 p.7 : secret → secrets (nom du module (import secret échoue))
- R91 Changement de répertoire, L3 p.6 : 'C:\\//OrdiFixe/Doc/Python' → 'C:/Users/OrdiFixe/Doc/Python' (contredit le répertoire affiché juste avant)
- R95 Création d'un fichier, L3 p.6 : physiquement créé à la fermeture → créé dès open avec "w" ; texte enregistré à coup sûr à la fermeture (comportement de open)
- R97 Écrire dans un fichier, L3 p.6 : write(Un vieil → write("Un vieil (guillemet ouvrant absent)
- R97 Écrire dans un fichier, L3 p.6 : 45 # nombre de caractères écrits → 46 # nombre de caractères écrits (la chaîne a 46 caractères)
- R97 Lire un fichier, L3 p.7 : 'Le bruit de l'eau.\n' → "Le bruit de l'eau.\n" (l'apostrophe fermait la chaîne)
- R98 Itérer sur les lignes, L3 p.7 : affichage sans lignes vides → une ligne vide après chaque ligne (print ajoute un retour à la ligne à celui de L)
- R107 Signature d'une fonction, L2 p.5 : la description et le nom constituent la signature → nom, paramètres (et types) et type du résultat (la description relève de la spécification)
- R114 Spécification et commentaires, L2 p.5 : la spécification n'est pas lue par l'interpréteur → sans effet sur le résultat, mais conservée (help l'affiche)
- R122 Appels de inverse, L2 p.7 : -0.33333333333333333 → -0.3333333333333333 (affichage réel de Python)
- R128 Lettre e, programme erroné, L3 p.10 : return False dans le if, return True dans le else → return True dans le if, return False dans le else (le texte annonce False tout le temps)
- R129 Lettre e, programme corrigé, L3 p.11 : return False dans la boucle, return True à la fin → return True dans la boucle, return False à la fin (contraire de l'énoncé)
- R161 Attributs hérités, L1 p.8 : attribut recherché dans la sous-classe puis dans la classe → attributs rangés dans l'objet : un même nom remplace la valeur (les attributs définis par self appartiennent à l'objet)
- R162 Méthodes spéciales, L1 p.8 : définies dans la classe object → certaines seulement (pas __add__) (hasattr(object, '__add__') vaut False)
- R163 Méthode __add__, L1 p.8 : 11.__add__(12) → (11).__add__(12) (erreur de syntaxe sinon)

## Erreurs de fond laissées telles quelles : 0

## Erreurs signalées mais non traitées : 0

## Fautes d'écriture corrigées par le rédacteur : 15

- R54 — codes/R54.py — L3 p.9 — corps de la boucle for non indenté — s = s + 1 / (i**2) indenté sous le for, return s / n après la boucle
- R56 — codes/R56.py — L3 p.10 — def calcul indice(L, N) — def calcul_indice(L, N)
- R56 — codes/R56.py — L3 p.10 — indentation perdue — corps du while (k += 1 et S += L[k]) puis if et else après la boucle
- R64 — codes/R64.py — L3 p.5 — corps du while non indenté — s += 1 / n et n = n - 1 dans la boucle, return(s) après
- R75 — codes/R75.py — L2 p.3 — corps du for non indenté — res[i] = x * res[i] dans la boucle, return res après
- R106 — codes/R106.py — L2 p.4 — docstring fermée par "" — docstring fermée par """
- R116 — codes/R116.txt — L2 p.6 — indentation perdue — indentation rétablie
- R117 — codes/R117.txt — L2 p.6 — docstring ouverte par "" — docstring ouverte par """
- R125 — codes/R125.py — L2 p.8 — points de suspension non indentés — points de suspension indentés dans le corps de la fonction
- R128 — codes/R128.py — L3 p.10 — indentation perdue — indentation rétablie
- R129 — codes/R129.py — L3 p.11 — indentation perdue — indentation rétablie
- R139 — corps/IV.tex — L1 p.2 — nom_d_attribute — nom_d_attribut
- R144 — codes/R144.py — L1 p.3 — indentation perdue — indentation rétablie
- R158 — codes/R158.py — L1 p.7 — indentation perdue — indentation rétablie
- R158 — codes/R158.py — L1 p.7 — np.array([[0,1],[1-p,p]]) — np.array([[0,1],[1-p,p]])) , parenthèse fermante donnée par la même page

## Erreurs des sources absentes du cours : 0

## Contradictions entre sources : 1

- R132 — L1 p.1, L3 p.4 — nom.mot() applique toujours une méthode ; math.sin(x) appelle une fonction d'un module — méthode si nom est un objet, fonction si nom est un module

## Étapes et hypothèses ajoutées par le rédacteur (à vérifier en premier) : 5

- R54 — corps/I.tex — L3 p.9 — précondition sur n (division par n) — n entier tel que n ≥ 1
- R56 — corps/I.tex — L3 p.9 — précondition sur la liste (lecture de L[0]) — L non vide
- R64 — corps/II.tex — L3 p.5 — précondition sur n (la boucle ne termine pas si n n'est pas un entier naturel) — n est un entier naturel
- R102 — exemples/III.tex — L2 p.3 — condition pour que x//y et x%y soient le quotient et le reste euclidiens — lorsque y > 0 (renvoi à R5)
- R106 — corps/III.tex — L2 p.4 — précondition liste non vide — précondition « liste est de type list et elle est non vide »

## Passages illisibles ou incomplets : 0

## Exercices sans correction écartés : 2

- L1.19,L1.27,L1.28,L1.36,L1.40,L1.41 — exercices sans corrigé
- L3.84,L3.85,L3.86,L3.87,L3.88,L3.89 — questions du QCM sans corrigé

## Figures sans image : 0

## Changements de notation : 0

## Figures sans image dans les .md (à fournir) : 0

## Images écartées car décoratives (à vérifier) : 16

- programmation-p1-2.jpg : pictogramme de marge : attention
- programmation-p1-3.jpg : pictogramme de marge : ampoule
- programmation-p2-1.jpg : pictogramme de marge : attention
- programmation-p3-1.jpg : pictogramme de marge : ampoule
- programmation-p3-2.jpg : pictogramme de marge : ampoule
- programmation-p3-3.jpg : pictogramme de marge : attention
- programmation-p4-1.jpg : pictogramme de marge : attention
- programmation-p5-1.jpg : pictogramme de marge : ampoule
- programmation-p5-2.jpg : pictogramme de marge : ampoule
- programmation-p5-3.jpg : pictogramme de marge : ampoule
- programmation-p5-4.jpg : pictogramme de marge : ampoule
- programmation-p6-1.jpg : pictogramme de marge : ampoule
- programmation-p7-1.jpg : pictogramme de marge : attention
- programmation-p7-2.jpg : pictogramme de marge : livre
- programmation-p8-2.jpg : pictogramme de marge : ampoule
- programmation-p9-2.jpg : pictogramme de marge : ampoule

## Autres remarques des agents (hors format) : 0

## Programmes non exécutés ou sans vérification : 40

- R4.txt : pseudo-code ou autre langage
- R17.txt : pseudo-code ou autre langage
- R21.txt : pseudo-code ou autre langage
- R27.py : x n'est pas défini dans l'extrait
- R28.py : x n'est pas défini dans l'extrait
- R46.py : f et n ne sont pas définis dans l'extrait
- R46b.py : f et n ne sont pas définis dans l'extrait
- R65.txt : pseudo-code ou autre langage
- R79.py : modules fictifs
- R80.py : x n'est pas défini
- R85.py : tirages au hasard
- R90.txt : pseudo-code ou autre langage
- R91.txt : pseudo-code ou autre langage
- R92.txt : pseudo-code ou autre langage
- R93.py : écriture et lecture de fichier
- R94.txt : pseudo-code ou autre langage
- R97.txt : pseudo-code ou autre langage
- R98.txt : pseudo-code ou autre langage
- R100.txt : pseudo-code ou autre langage
- R102.txt : pseudo-code ou autre langage
- R103.txt : pseudo-code ou autre langage
- R104.txt : pseudo-code ou autre langage
- R108.txt : pseudo-code ou autre langage
- R110b.txt : pseudo-code ou autre langage
- R110c.txt : pseudo-code ou autre langage
- R116.txt : pseudo-code ou autre langage
- R117.txt : pseudo-code ou autre langage
- R122.txt : pseudo-code ou autre langage
- R143.txt : pseudo-code ou autre langage
- R144.py : module numpy non installé
- R146.txt : pseudo-code ou autre langage
- R147.txt : pseudo-code ou autre langage
- R149.txt : pseudo-code ou autre langage
- R151.txt : pseudo-code ou autre langage
- R151b.txt : pseudo-code ou autre langage
- R153.txt : pseudo-code ou autre langage
- R158.py : module numpy non installé
- R159.txt : pseudo-code ou autre langage
- R160.txt : pseudo-code ou autre langage
- R160b.txt : pseudo-code ou autre langage

## Publication

PDF non publié, la compilation a échoué :

```
(rerunfilecheck)                or use package `bookmark'.

 )
Error 256 (driver return code) generating output;
file main.pdf may not be valid.
Transcript written on main.log.
```
