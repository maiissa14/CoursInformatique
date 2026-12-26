from R76 import *

liste1 = [1, 2, 3]
liste2 = multiplie(liste1, 3)
assert liste2 == [3, 6, 9]
assert liste1 == [1, 2, 3]
assert multiplie([], 3) == []
assert multiplie([2], 0) == [0]
