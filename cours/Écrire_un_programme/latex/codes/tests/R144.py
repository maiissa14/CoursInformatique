from R144 import *
X = VariableAleatoire(np.array([[0,1],[0.5,0.5]]))
assert X.n == 2 and X.valeurs == [0, 1] and X.proba == [0.5, 0.5]
Y = VariableAleatoire(np.array([[3],[1]]))
assert Y.n == 1 and Y.valeurs == [3] and Y.proba == [1]
