COMPLETE | R102 | exemples/III.tex | L2 p.3 | condition pour que x//y et x%y soient le quotient et le reste euclidiens | lorsque y > 0 (renvoi à R5)
COMPLETE | R106 | corps/III.tex | L2 p.4 | précondition liste non vide | précondition « liste est de type list et elle est non vide »
COQUILLE | R106 | codes/R106.py | L2 p.4 | docstring fermée par "" | docstring fermée par """
ERREUR | R107 | corps/III.tex | L2 p.5 | la description entre triples guillemets constitue, avec le nom de la fonction, sa signature | la signature est le nom de la fonction avec ses paramètres (et leurs types) et le type du résultat | la description du traitement relève de la spécification, pas de la signature
ERREUR | R114 | corps/III.tex | L2 p.5 | la spécification n'est pas lue par l'interpréteur | elle n'a pas d'effet sur le résultat de la fonction, mais l'interpréteur la conserve | help(permute) l'affiche, même page
COQUILLE | R116 | codes/R116.txt | L2 p.6 | indentation perdue | indentation rétablie
COQUILLE | R117 | codes/R117.txt | L2 p.6 | docstring ouverte par "" | docstring ouverte par """
ERREUR | R122 | codes/R122.txt | L2 p.7 | -0.33333333333333333 | -0.3333333333333333 | Python affiche 16 chiffres 3 pour inverse(-3)
COQUILLE | R125 | codes/R125.py | L2 p.8 | points de suspension non indentés | points de suspension indentés dans le corps de la fonction
COQUILLE | R128 | codes/R128.py | L3 p.10 | indentation perdue | indentation rétablie
ERREUR | R128 | codes/R128.py | L3 p.10 | return False si la lettre est trouvée, return True sinon | return True si la lettre est trouvée, return False sinon | test('info'), test('ETE') et test('the') renvoient True alors que le texte annonce « False tout le temps »
COQUILLE | R129 | codes/R129.py | L3 p.11 | indentation perdue | indentation rétablie
ERREUR | R129 | codes/R129.py | L3 p.11 | return False dans la boucle, return True à la fin | return True dans la boucle, return False à la fin | test('the') renvoie False et test('info') renvoie True, contraire de l'énoncé
