from R128 import *
# le texte annonce : « La fonction renvoie False tout le temps »
for s in ['info', 'ETE', 'the']:
    assert test(s) == False, (s, test(s))
