| id | parties | notions | décision |
|---|---|---|---|
| C1 | IV | R132 | L1 dit que toute écriture nom.mot() applique une méthode ; L3 (math.sin(x)) montre que nom peut être un module, et qu'on appelle alors une fonction. Retenir : c'est une méthode lorsque nom désigne un objet, une fonction du module lorsque nom désigne un module |
| D1 | I | R2, R12, R19, R20 | Convention de L2 : une expression est une instruction particulière, la seule qui ait une valeur. La phrase de L3 « une instruction ne donne pas de valeur » s'écrit donc « excepté les expressions » |
| D2 | II | R71, R72, R75, R76 | Les deux versions portent le même nom dans la source : garder ce nom, un fichier par version |
| D3 | III | R116, R123, R124, R125 | Seuls le commentaire ou l'assertion sont le sujet : garder les points de suspension de la source, ne pas compléter le corps, aucune mention d'étape ajoutée |
| D4 | III | R124 | L'assertion exige f(a) * f(b) <= 0, condition plus forte que « f s'annule entre a et b » ; garder le programme et énoncer la précondition écrite dans l'assertion |
| D5 | IV | R148, R150, R158, R160 | Pour le test de Bernoulli, la classe mère contient __repr__ mais pas __str__ : sinon print(X) appelle le __str__ hérité et n'affiche pas B(0.75) |
| D6 | IV | R160 | esperance n'est définie dans la classe mère que par un exercice écarté : dire que la méthode esperance est définie dans Bernoulli, et qu'elle surcharge celle de la classe mère si celle-ci en a une |
| D7 | IV | R158 | La parenthèse qui manque ligne 202 est donnée par la ligne 215 : VariableAleatoire.__init__(self, np.array([[0, 1], [1-p, p]])) |
| D8 | toutes | toutes | Ne pas recopier les renvois au livre d'origine (exercice 8.10, chapitre 12, section III.3, page 562, chapitre 0) |
| D9 | toutes | toutes | Indices à partir de 0, borne de droite exclue dans range et dans les tranches |
| D10 | II | R90, R91, R97, R98, R85 | Programmes liés à un fichier, à un répertoire ou au hasard : non exécutés |
| D11 | I | R44 | Les lignes 414 à 418 sont des débris de la note 1 : seule la définition de la ligne 420 compte |
| D12 | IV | toutes | Choix de l'utilisatrice : la programmation orientée objet reste dans ce chapitre |
| D13 | IV | R160 | Choix de l'utilisatrice : garder l'affichage de la source ([0.0, 1.0]), même si numpy 2 affiche np.float64(0.0) |
