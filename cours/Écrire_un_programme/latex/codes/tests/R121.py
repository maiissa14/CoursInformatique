from R121 import *
assert inverse(2) == 0.5
assert inverse(-3) == -1 / 3
try:
    inverse(0)
except AssertionError:
    pass
else:
    raise AssertionError("inverse(0) accepté")
