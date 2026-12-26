import numpy as np

class VariableAleatoire(object) :
    """Variable aléatoire représentée par la donnée du tableau
    [[x_1,...,x_n],[p_1,...,p_n]]"""
    def __init__(self,T) :
        """Construit la variable aléatoire définie par le tableau
        T = [[x_1,...,x_n],[p_1,...,p_n]]"""
        self.loi = T
        self.n = np.shape(T)[1]
        self.valeurs = [T[0,i] for i in range(self.n)]
        self.proba = [T[1,i] for i in range(self.n)]
