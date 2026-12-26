from R158 import *
X = Bernoulli(0.75)
assert str(X) == "B(0.75)" and repr(X) == "B(0.75)"
assert X.valeurs == [0.0, 1.0]
assert X.proba == [0.25, 0.75]
assert X.esperance() == 0.75
assert Bernoulli(0).proba == [1, 0]
assert Bernoulli(1).proba == [0, 1]
