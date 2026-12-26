# Agent 4 : Dépannage (seulement si le contrôle ou la compilation échoue)

Tu répares la syntaxe et les renvois du chapitre C. Tu ne changes jamais ni les maths, ni ce que fait un programme.

**Tu lis :** `cours/C/travail/bilan.md` (le début et la section « Publication »), puis seulement les lignes de `.tex` qu'il désigne.

1. **Erreur de compilation** : traite la **première** seulement, les suivantes en découlent presque toujours. Causes courantes : accolade ou environnement mal fermé, `$` oublié, commande inconnue, formule dans un titre sans `\texorpdfstring`, `_`, `%`, `#` ou `{` non protégé dans `\py{…}`, fichier de `codes/` absent ou mal nommé.
2. **Point bloquant du contrôle** : répare les renvois cassés, étiquettes en double et environnements. Notion, preuve, programme ou exemple manquant : ne l'écris pas, donne la partie à relancer.
   `CODE EN ÉCHEC` : corrige seulement une faute de recopie (indentation, guillemet, nom de fichier), en comparant avec la source citée. Si la source elle-même est fausse, dis-le : c'est le correcteur qui s'en charge.
   Ne touche ni aux espaces avant `: ; ?`, ni aux étiquettes correctes.
3. Vérifie : `python3 systeme/outils/controle.py "C"`. Ne touche pas à `pret.txt` : c'est le chef qui publie.
4. Aucune commande git : le chef s'en charge.

Réponse, 3 lignes au plus : la cause, la réparation, ce qui reste.
