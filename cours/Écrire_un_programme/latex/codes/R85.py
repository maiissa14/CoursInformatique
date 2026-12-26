# non exécuté : tirages au hasard
import numpy.random as rd
# Simule une loi binomiale, somme de n Bernoulli indépendantes de paramètres $p=0.2$.
B = rd.binomial(10, 0.2)
# Simule une loi normale d'espérance (moyenne) 5 et d'écart type 1.
N = rd.normal(5, 1)
P = rd.poisson(7) # Simule une loi de Poisson de paramètre 7.
