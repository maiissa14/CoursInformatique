COQUILLE | R139 | corps/IV.tex | L1 p.2 | nom_d_attribute | nom_d_attribut
COQUILLE | R144 | codes/R144.py | L1 p.3 | indentation perdue | indentation rétablie
COQUILLE | R158 | codes/R158.py | L1 p.7 | indentation perdue | indentation rétablie
COQUILLE | R158 | codes/R158.py | L1 p.7 | np.array([[0,1],[1-p,p]]) | np.array([[0,1],[1-p,p]])) , parenthèse fermante donnée par la même page
ERREUR | R161 | corps/IV.tex | L1 p.8 | un attribut est recherché au niveau de la sous-classe puis au niveau de la classe | les attributs définis par self dans les constructeurs sont tous rangés dans l'objet : un attribut de même nom créé par la classe fille remplace la valeur donnée par la classe mère | après VariableAleatoire.__init__, une affectation self.n = 10 écrase le nombre de valeurs
ERREUR | R162 | corps/IV.tex | L1 p.8 | les méthodes spéciales sont définies dans la classe object | certaines seulement le sont (__init__, __repr__, __str__) ; __add__ ne l'est pas | hasattr(object, '__add__') vaut False
ERREUR | R163 | corps/IV.tex | L1 p.8 | 11.__add__(12) | (11).__add__(12) | 11.__add__(12) provoque une erreur de syntaxe, (11).__add__(12) renvoie 23
QUESTION | R160 | exemples/IV.tex | L1 p.7 | avec numpy 2, print(X.valeurs) affiche [np.float64(0.0), np.float64(1.0)] et print(X.proba) de même : garder l'affichage de la source ?
