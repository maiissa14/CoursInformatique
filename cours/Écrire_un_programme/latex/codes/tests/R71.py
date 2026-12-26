from R71 import *

L = [1, 2]
assert ajoute(L, 3) is None
assert L == [1, 2, 3]
L = []
ajoute(L, 0)
assert L == [0]
