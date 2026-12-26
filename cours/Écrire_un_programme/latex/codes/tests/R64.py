from R64 import *

assert H(0) == 0
assert H(1) == 1
assert H(2) == 1.5
n = 100000
assert H(n) == 12.090146129863408
assert n == 100000
