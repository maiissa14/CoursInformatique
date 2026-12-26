from R148 import *
import R148
class O: loi = "[[0, 1], [0.5, 0.5]]"
s = R148.__str__(O())
assert s.startswith("Table de loi de la variable aléatoire :")
assert s.endswith("\n [[0, 1], [0.5, 0.5]]")
