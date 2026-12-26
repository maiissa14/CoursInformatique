from R123 import *

def refuse(*args):
    try:
        cherche_max(*args)
    except AssertionError:
        return True
    return False

assert refuse([])
assert not refuse([1])
