# Signalements : Écrire_un_programme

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
