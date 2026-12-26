# non exécuté : écriture et lecture de fichier
monfichier.write("chaine de caractère") # pour écrire à la suite du fichier
ligne = monfichier.readline() # pour lire la ligne suivante du fichier
texte = monfichier.read() # pour lire la totalité (restante) du fichier
lignes = monfichier.readlines() # pour obtenir la liste des lignes restantes dans le fichier
morceau = monfichier.read(n) # pour lire les n caractères qui suivent dans le fichier
