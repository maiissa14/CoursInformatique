from R125 import *

def refuse(*args):
    try:
        fonction(*args)
    except AssertionError:
        return True
    return False

assert refuse({}, 'a')
assert not refuse({'a': 1}, 'a')
