<!-- p. 9 -->
3     Programme du troisième semestre
3.1     Bases de données
On se limite volontairement à une description applicative des bases de données en langage SQL. Il s’agit de
permettre d’interroger une base présentant des données à travers plusieurs relations. On ne présente pas
l’algèbre relationnelle ni le calcul relationnel.

 Notions                                              Commentaires
 Vocabulaire des bases de données :                   On présente ces concepts à travers de nombreux exemples. On
 tables ou relations, attributs ou co-                s’en tient à une notion sommaire de domaine : entier, flottant,
 lonnes, domaine, schéma de tables, en-               chaîne ; aucune considération quant aux types des moteurs SQL
 registrements ou lignes, types de don-               n’est au programme. Aucune notion relative à la représentation
 nées.                                                des dates n’est au programme ; en tant que de besoin on s’appuie
                                                      sur des types numériques ou chaîne pour lesquels la relation
                                                      d’ordre coïncide avec l’écoulement du temps. Toute notion re-
                                                      lative aux collations est hors programme ; on se place dans l’hy-
                                                      pothèse que la relation d’ordre correspond à l’ordre lexicogra-
                                                      phique usuel. NULL est hors programme.
 Clé primaire.                                        Une clé primaire n’est pas forcément associée à un unique attri-
                                                      but même si c’est le cas le plus fréquent. La notion d’index est
                                                      hors programme.
 Entités et associations, clé étrangère.              On s’intéresse au modèle entité–association au travers de cas
                                                      concrets d’associations 1 − 1, 1 − ∗, ∗ − ∗. Séparation d’une as-
                                                      sociation ∗ − ∗ en deux associations 1 − ∗. L’utilisation de clés
                                                      primaires et de clés étrangères permet de traduire en SQL les as-
                                                      sociations 1 − 1 et 1 − ∗.
 Requêtes SELECT avec simple clause                   Les opérateurs au programme sont +, -, *, / (on passe outre les
 WHERE (sélection), projection, renom-                subtilités liées à la division entière ou flottante), =, <>, <, <=, >,
 mage AS.                                             >=, AND, OR, NOT.
 Utilisation des mots-clés DISTINCT,
 LIMIT, OFFSET, ORDER BY.
 Opérateurs     ensemblistes     UNION,
 INTERSECT et EXCEPT, produit carté-
 sien.
 Jointures internes 𝑇1 JOIN 𝑇2 …                      On présente les jointures en lien avec la notion de relations entre
 JOIN 𝑇𝑛 ON 𝜙. Autojointure.                          tables. On se limite aux équi-jointures : 𝜙 est une conjonction
                                                      d’égalités.
 Agrégation avec les fonctions MIN, MAX,              Pour la mise en œuvre des agrégats, on s’en tient à la norme
 SUM, AVG et COUNT, y compris avec                    SQL99. On présente quelques exemples de requêtes imbriquées.
 GROUP BY.
 Filtrage des agrégats avec HAVING.                   On marque la différence entre WHERE et HAVING sur des
                                                      exemples.
 Mise en œuvre
 La création de tables et la suppression de tables au travers du langage SQL sont hors programme.
 La mise en œuvre effective se fait au travers d’un logiciel permettant d’interroger une base de données à
 l’aide de requêtes SQL. Récupérer le résultat d’une requête à partir d’un programme n’est pas un objectif.
 Même si aucun formalisme graphique précis n’est au programme, on peut décrire les entités et les as-
 sociations qui les lient au travers de diagrammes sagittaux informels.
 Sont hors programme : la notion de modèle logique vs physique, les bases de données non relation-
 nelles, les méthodes de modélisation de base, les fragments DDL, TCL et ACL du langage SQL, les tran-
 sactions, l’optimisation de requêtes par l’algèbre relationnelle.




© Ministère de l’enseignement supérieur, de la recherche et de l’innovation, 2021         Informatique — Filières MP, PC, PSI, PT
https://www.enseignementsup-recherche.gouv.fr                                                                               8/10

<!-- p. 10 -->
3.2     Dictionnaires et programmation dynamique
Les dictionnaires sont utilisés en boîte noire dès la première année ; les principes de leur fonctionnement sont
présentés en deuxième année. Ils peuvent être utilisés afin de mettre en mémoire des résultats intermédiaires
quand on implémente une stratégie d’optimisation par programmation dynamique.

 Notions                                              Commentaires
 Dictionnaires, clés et valeurs.                      On présente les principes du hachage, et les limitations qui en
                                                      découlent sur le domaine des clés utilisables.
 Usage des dictionnaires en program-                  Syntaxe pour l’écriture des dictionnaires. Parcours d’un diction-
 mation Python.                                       naire.
 Programmation dynamique. Propriété                   La mémoïsation peut être implémentée à l’aide d’un diction-
 de sous-structure optimale. Chevau-                  naire. On souligne les enjeux de complexité en mémoire.
 chement de sous-problèmes.                           Exemples : partition équilibrée d’un tableau d’entiers positifs,
 Calcul de bas en haut ou par mémoïsa-                ordonnancement de tâches pondérées, plus longue sous-suite
 tion. Reconstruction d’une solution op-              commune, distance d’édition (Levenshtein), distances dans un
 timale à partir de l’information calcu-              graphe (Floyd-Warshall).
 lée.
 Mise en œuvre
 Les exemples proposés ne forment une liste ni limitative ni impérative. Les cas les plus complexes de
 situations où la programmation dynamique peut être utilisée sont guidés. On met en rapport le statut
 de la propriété de sous-structure optimale en programmation dynamique avec sa situation en stratégie
 gloutonne vue en première année.


3.3     Algorithmique pour l’intelligence artificielle et l’étude des jeux
Cette partie permet notamment de revisiter les notions de programmation et de représentation de données
par un graphe, qui sont vues en première année, en les appliquant à des enjeux contemporains.

 Notions                                              Commentaires
 Algorithme des 𝑘 plus proches voisins                Matrice de confusion. Lien avec l’apprentissage supervisé.
 avec distance euclidienne.
 Algorithme des 𝑘-moyennes.                           Lien avec l’apprentissage non-supervisé.
                                                      La démonstration de la convergence n’est pas au programme.
                                                      On observe des convergences vers des minima locaux.
 Jeux d’accessibilité à deux joueurs                  On considère des jeux à deux joueurs (𝐽1 et 𝐽2 ) modélisés par des
 sur un graphe. Stratégie. Stratégie                  graphes bipartis (l’ensemble des états contrôlés par 𝐽1 et l’en-
 gagnante. Position gagnante.                         semble des états contrôlés par 𝐽2 ). Il y a trois types d’états finals :
 Détermination des positions gagnantes                les états gagnants pour 𝐽1 , les états gagnants pour 𝐽2 et les états
 par le calcul des attracteurs. Construc-             de match nul.
 tion de stratégies gagnantes.                        On ne considère que les stratégies sans mémoire.
 Notion d’heuristique. Algorithme min-                L’élagage alpha-beta n’est pas au programme.
 max avec une heuristique.
 Mise en œuvre
 La connaissance dans le détail des algorithmes de cette section n’est pas un attendu du programme.
 Les étudiants acquièrent une familiarité avec les idées sous-jacentes qu’ils peuvent réinvestir dans des
 situations où les modélisations et les recommandations d’implémentation sont guidées, notamment
 dans leurs aspects arborescents.




© Ministère de l’enseignement supérieur, de la recherche et de l’innovation, 2021          Informatique — Filières MP, PC, PSI, PT
https://www.enseignementsup-recherche.gouv.fr                                                                                9/10
