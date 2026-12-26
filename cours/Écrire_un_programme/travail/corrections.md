# Corrections

| n° | notion | fichier | source | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R44 Espérance | exemples/I.tex | L3 p.8 | i P(X = x_i) | i P(X = i) | la note définit P(X = i) ; x_i n'est pas défini |
| 2 | R56 Somme partielle | codes/R56.py | L3 p.10 | L[k] à la ligne 7 | L[k] à la ligne 6 | S += L[k] est la sixième ligne |
| 3 | R79 Importer un module | codes/R79.py | L3 p.4 | monmodule_3.constante_3_1 | constante_3_1 | après from ... import *, le nom du module n'est pas défini |
| 4 | R83 Tirage au hasard | corps/II.tex | L3 p.7 | [0,1] | [0,1[ | documentation de Python : 0.0 <= x < 1.0 |
| 5 | R86 Hasard cryptographique | corps/II.tex | L3 p.7 | secret | secrets | nom du module (import secret échoue) |
| 6 | R91 Changement de répertoire | codes/R91.txt | L3 p.6 | 'C:\\//OrdiFixe/Doc/Python' | 'C:/Users/OrdiFixe/Doc/Python' | contredit le répertoire affiché juste avant |
| 7 | R95 Création d'un fichier | corps/II.tex | L3 p.6 | physiquement créé à la fermeture | créé dès open avec "w" ; texte enregistré à coup sûr à la fermeture | comportement de open |
| 8 | R97 Écrire dans un fichier | codes/R97.txt | L3 p.6 | write(Un vieil | write("Un vieil | guillemet ouvrant absent |
| 9 | R97 Écrire dans un fichier | codes/R97.txt | L3 p.6 | 45 # nombre de caractères écrits | 46 # nombre de caractères écrits | la chaîne a 46 caractères |
| 10 | R97 Lire un fichier | codes/R97.txt | L3 p.7 | 'Le bruit de l'eau.\n' | "Le bruit de l'eau.\n" | l'apostrophe fermait la chaîne |
| 11 | R98 Itérer sur les lignes | codes/R98.txt | L3 p.7 | affichage sans lignes vides | une ligne vide après chaque ligne | print ajoute un retour à la ligne à celui de L |
| 12 | R107 Signature d'une fonction | corps/III.tex | L2 p.5 | la description et le nom constituent la signature | nom, paramètres (et types) et type du résultat | la description relève de la spécification |
| 13 | R114 Spécification et commentaires | corps/III.tex | L2 p.5 | la spécification n'est pas lue par l'interpréteur | sans effet sur le résultat, mais conservée | help l'affiche |
| 14 | R122 Appels de inverse | codes/R122.txt | L2 p.7 | -0.33333333333333333 | -0.3333333333333333 | affichage réel de Python |
| 15 | R128 Lettre e, programme erroné | codes/R128.py | L3 p.10 | return False dans le if, return True dans le else | return True dans le if, return False dans le else | le texte annonce False tout le temps |
| 16 | R129 Lettre e, programme corrigé | codes/R129.py | L3 p.11 | return False dans la boucle, return True à la fin | return True dans la boucle, return False à la fin | contraire de l'énoncé |
| 17 | R161 Attributs hérités | corps/IV.tex | L1 p.8 | attribut recherché dans la sous-classe puis dans la classe | attributs rangés dans l'objet : un même nom remplace la valeur | les attributs définis par self appartiennent à l'objet |
| 18 | R162 Méthodes spéciales | corps/IV.tex | L1 p.8 | définies dans la classe object | certaines seulement (pas __add__) | hasattr(object, '__add__') vaut False |
| 19 | R163 Méthode __add__ | corps/IV.tex | L1 p.8 | 11.__add__(12) | (11).__add__(12) | erreur de syntaxe sinon |

## Signalées non corrigées

| n° | notion | fichier | source | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
