# Signalements : Écrire_un_programme

## I

COMPLETE | R54 | corps/I.tex | L3 p.9 | précondition sur n (division par n) | n entier tel que n ≥ 1
COMPLETE | R56 | corps/I.tex | L3 p.9 | précondition sur la liste (lecture de L[0]) | L non vide
COQUILLE | R54 | codes/R54.py | L3 p.9 | corps de la boucle for non indenté | s = s + 1 / (i**2) indenté sous le for, return s / n après la boucle
COQUILLE | R56 | codes/R56.py | L3 p.10 | def calcul indice(L, N) | def calcul_indice(L, N)
COQUILLE | R56 | codes/R56.py | L3 p.10 | indentation perdue | corps du while (k += 1 et S += L[k]) puis if et else après la boucle
ERREUR | R44 | exemples/I.tex | L3 p.8 | E(X) = somme pour i de 0 à n-1 de i P(X = x_i) | i P(X = i) | la même note définit P(X = i) comme la probabilité que X vaille i ; x_i n'est pas défini
ERREUR | R56 | codes/R56.py | L3 p.10 | commentaire « L[k] à la ligne 7 » | ligne 6 | S += L[k] est la sixième ligne du programme

## II

COMPLETE | R64 | corps/II.tex | L3 p.5 | précondition sur n (la boucle ne termine pas si n n'est pas un entier naturel) | n est un entier naturel
COQUILLE | R64 | codes/R64.py | L3 p.5 | corps du while non indenté | s += 1 / n et n = n - 1 dans la boucle, return(s) après
COQUILLE | R75 | codes/R75.py | L2 p.3 | corps du for non indenté | res[i] = x * res[i] dans la boucle, return res après
ERREUR | R79 | codes/R79.py | L3 p.4 | monmodule_3.constante_3_1 après from monmodule_3 import * | constante_3_1 | from math import * puis math.pi : NameError, le nom du module n'est pas défini
ERREUR | R83 | corps/II.tex | L3 p.7 | random() tire un flottant dans [0,1] | dans [0,1[ | documentation de Python : 0.0 <= x < 1.0
ERREUR | R86 | corps/II.tex | L3 p.7 | bibliothèque secret | secrets | import secret : No module named 'secret'
ERREUR | R91 | codes/R91.txt | L3 p.6 | 'C:\\//OrdiFixe/Doc/Python' | 'C:/Users/OrdiFixe/Doc/Python' | le répertoire affiché juste avant est 'C:/Users/OrdiFixe'
ERREUR | R95 | corps/II.tex | L3 p.6 | le fichier ouvert en écriture est créé, ou écrasé, au moment de close | il est créé, ou écrasé, dès open avec l'option "w" ; close garantit que le texte est bien enregistré | après open("h.txt", "w") sur un fichier non vide, sa taille est déjà 0 avant close ; l'option "a" n'écrase rien
ERREUR | R97 | codes/R97.txt | L3 p.6 | 45 caractères écrits | 46 | la chaîne imprimée, espace après la virgule comprise, a 46 caractères
ERREUR | R97 | codes/R97.txt | L3 p.6 | monfichier.write(Un vieil étang et\nUne grenouille qui plonge, \n") | monfichier.write("Un vieil étang et\nUne grenouille qui plonge, \n") | guillemet ouvrant absent : SyntaxError
ERREUR | R97 | codes/R97.txt | L3 p.7 | 'Le bruit de l'eau.\n' | "Le bruit de l'eau.\n" | l'apostrophe ferme la chaîne ; Python l'affiche entre guillemets doubles
ERREUR | R98 | codes/R98.txt | L3 p.7 | affichage sans lignes vides | une ligne vide après chaque ligne | L finit par \n et print ajoute un second retour à la ligne (exécuté)

## III

COMPLETE | R102 | exemples/III.tex | L2 p.3 | condition pour que x//y et x%y soient le quotient et le reste euclidiens | lorsque y > 0 (renvoi à R5)
COMPLETE | R106 | corps/III.tex | L2 p.4 | précondition liste non vide | précondition « liste est de type list et elle est non vide »
COQUILLE | R106 | codes/R106.py | L2 p.4 | docstring fermée par "" | docstring fermée par """
ERREUR | R107 | corps/III.tex | L2 p.5 | la description entre triples guillemets constitue, avec le nom de la fonction, sa signature | la signature est le nom de la fonction avec ses paramètres (et leurs types) et le type du résultat | la description du traitement relève de la spécification, pas de la signature
ERREUR | R114 | corps/III.tex | L2 p.5 | la spécification n'est pas lue par l'interpréteur | elle n'a pas d'effet sur le résultat de la fonction, mais l'interpréteur la conserve | help(permute) l'affiche, même page
COQUILLE | R116 | codes/R116.txt | L2 p.6 | indentation perdue | indentation rétablie
COQUILLE | R117 | codes/R117.txt | L2 p.6 | docstring ouverte par "" | docstring ouverte par """
ERREUR | R122 | codes/R122.txt | L2 p.7 | -0.33333333333333333 | -0.3333333333333333 | Python affiche 16 chiffres 3 pour inverse(-3)
COQUILLE | R125 | codes/R125.py | L2 p.8 | points de suspension non indentés | points de suspension indentés dans le corps de la fonction
COQUILLE | R128 | codes/R128.py | L3 p.10 | indentation perdue | indentation rétablie
ERREUR | R128 | codes/R128.py | L3 p.10 | return False si la lettre est trouvée, return True sinon | return True si la lettre est trouvée, return False sinon | test('info'), test('ETE') et test('the') renvoient True alors que le texte annonce « False tout le temps »
COQUILLE | R129 | codes/R129.py | L3 p.11 | indentation perdue | indentation rétablie
ERREUR | R129 | codes/R129.py | L3 p.11 | return False dans la boucle, return True à la fin | return True dans la boucle, return False à la fin | test('the') renvoie False et test('info') renvoie True, contraire de l'énoncé

## IV

COQUILLE | R139 | corps/IV.tex | L1 p.2 | nom_d_attribute | nom_d_attribut
COQUILLE | R144 | codes/R144.py | L1 p.3 | indentation perdue | indentation rétablie
COQUILLE | R158 | codes/R158.py | L1 p.7 | indentation perdue | indentation rétablie
COQUILLE | R158 | codes/R158.py | L1 p.7 | np.array([[0,1],[1-p,p]]) | np.array([[0,1],[1-p,p]])) , parenthèse fermante donnée par la même page
ERREUR | R161 | corps/IV.tex | L1 p.8 | un attribut est recherché au niveau de la sous-classe puis au niveau de la classe | les attributs définis par self dans les constructeurs sont tous rangés dans l'objet : un attribut de même nom créé par la classe fille remplace la valeur donnée par la classe mère | après VariableAleatoire.__init__, une affectation self.n = 10 écrase le nombre de valeurs
ERREUR | R162 | corps/IV.tex | L1 p.8 | les méthodes spéciales sont définies dans la classe object | certaines seulement le sont (__init__, __repr__, __str__) ; __add__ ne l'est pas | hasattr(object, '__add__') vaut False
ERREUR | R163 | corps/IV.tex | L1 p.8 | 11.__add__(12) | (11).__add__(12) | 11.__add__(12) provoque une erreur de syntaxe, (11).__add__(12) renvoie 23
QUESTION | R160 | exemples/IV.tex | L1 p.7 | avec numpy 2, print(X.valeurs) affiche [np.float64(0.0), np.float64(1.0)] et print(X.proba) de même : garder l'affichage de la source ?

## lecteur

CONTRADICTION | R132 | - | L1 p.1, L3 p.4 | nom.mot() applique toujours une méthode ; math.sin(x) appelle une fonction d'un module | méthode si nom est un objet, fonction si nom est un module
ERREUR | R79 | - | L3 p.4 | monmodule_3.constante_3_1 après from monmodule_3 import * | constante_3_1 | from math import * puis math.pi : NameError, le nom du module n'est pas défini
ERREUR | R91 | - | L3 p.6 | 'C:\\//OrdiFixe/Doc/Python' | 'C:/Users/OrdiFixe/Doc/Python' | le répertoire affiché juste avant est 'C:/Users/OrdiFixe'
ERREUR | R95 | - | L3 p.6 | le fichier ouvert en écriture est créé, ou écrasé, au moment de close | il est créé, ou écrasé, dès open avec l'option "w" ; close garantit que le texte est bien enregistré | après open("h.txt", "w") sur un fichier non vide, sa taille est déjà 0 avant close ; l'option "a" n'écrase rien
ERREUR | R97 | - | L3 p.6 | 45 caractères écrits | 46 | la chaîne imprimée, espace après la virgule comprise, a 46 caractères
ERREUR | R98 | - | L3 p.7 | affichage sans lignes vides | une ligne vide après chaque ligne | L finit par \n et print ajoute un second retour à la ligne (exécuté)
ERREUR | R83 | - | L3 p.7 | random() tire un flottant dans [0,1] | dans [0,1[ | documentation de Python : 0.0 <= x < 1.0
ERREUR | R86 | - | L3 p.7 | bibliothèque secret | secrets | import secret : No module named 'secret'
ERREUR | R56 | - | L3 p.10 | commentaire « L[k] à la ligne 7 » | ligne 6 | S += L[k] est la sixième ligne du programme
ERREUR | R128 | - | L3 p.10 | return False si la lettre est trouvée, return True sinon | return True si la lettre est trouvée, return False sinon | tel quel, le programme renvoie toujours True alors que le texte annonce « False tout le temps » ; en échangeant les deux valeurs, tout le texte devient juste
ERREUR | R129 | - | L3 p.11 | return False dans la boucle, return True à la fin | return True dans la boucle, return False à la fin | tel quel, test('the') renvoie False et test('info') renvoie True, contraire de l'énoncé
ERREUR | R114 | - | L2 p.5 | la spécification n'est pas lue par l'interpréteur | elle n'a pas d'effet sur le résultat de la fonction, mais l'interpréteur la conserve | help(permute) l'affiche, même page
ERREUR | R163 | - | L1 p.8 | 11.__add__(12) | (11).__add__(12) | 11.__add__(12) provoque une erreur de syntaxe, (11).__add__(12) renvoie 23
ECARTE | L1.19,L1.27,L1.28,L1.36,L1.40,L1.41 | exercices sans corrigé
ECARTE | L3.84,L3.85,L3.86,L3.87,L3.88,L3.89 | questions du QCM sans corrigé
QUESTION | L1 | La programmation orientée objet (L1) est absente du programme, sans y être exclue par écrit : elle est gardée comme partie IV. Faut-il la laisser dans ce chapitre ?
