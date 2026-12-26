# non exécuté : modules fictifs
import monmodule_1
import monmodule_2 as modu
from monmodule_3 import *
from monmodule_4 import fonction_4_1, fonction_4_2

# On pourra ainsi à partir de ces différents chargements de bibliothèques
# utiliser les fonctions et variables suivantes :

monmodule_1.fonction_1_1(variable_1)
modu.fonction_2_1(variable_1, variable_2)
monmodule_3.constante_3_1
fonction_4_1(variable_1)
