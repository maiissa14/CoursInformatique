from R56 import *
assert calcul_indice([1, 2, 3], 3) == 1
assert calcul_indice([1, 2, 3], 6) == 2
assert calcul_indice([1, 2, 3], 7) == -1
assert calcul_indice([5], 5) == 0
assert calcul_indice([5], 6) == -1
assert calcul_indice([5], 0) == 0
