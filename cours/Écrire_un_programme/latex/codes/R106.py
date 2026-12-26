def permute(liste):
    """ liste est de type list
    la fonction permute le premier et le dernier élément
    et renvoie une nouvelle liste
    permute([1, 2, 3, 4]) renvoie [4, 2, 3, 1] """
    n = len(liste)
    copie = liste[:]  # une copie superficielle de la liste
    copie[0], copie[n-1] = copie[n-1], copie[0]  # permutation des valeurs
    return copie
