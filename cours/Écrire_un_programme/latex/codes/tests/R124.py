from R124 import *

def refuse(*args):
    try:
        cherche_dicho(*args)
    except AssertionError:
        return True
    return False

assert refuse(lambda x: x, 1, 2, 3)
assert not refuse(lambda x: x, -1, 1, 3)
