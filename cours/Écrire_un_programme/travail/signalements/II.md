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
