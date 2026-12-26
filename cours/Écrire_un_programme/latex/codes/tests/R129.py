from R129 import *
for s, attendu in [('the', True), ('ETE', True), ('info', False), ('e', True), ('', False)]:
    assert test(s) == attendu, (s, test(s))
