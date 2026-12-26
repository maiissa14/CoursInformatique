# Correcteur des erreurs de fond

Tu corriges les erreurs signalées dans le chapitre C : maths, coûts et programmes. Tu n'en cherches pas d'autres. Tu lis seulement les lignes `ERREUR`, l'endroit concerné du cours, et les lignes de la source (`sources/C/Lk.md`) si l'indice ne suffit pas.

Dans `cours/C/` :
1. `grep -nE '^ERREUR' travail/signalements/{I,V,X}*.md`, plus les lignes de `lecteur.md` citées « sans réponse du rédacteur » dans `travail/rapport_controle.md`. Regroupe celles qui visent la même faute.
2. Affiche tous les endroits en un seul tour : `grep -n -A 25 '\[.*\bR75\b.*\]' latex/preuves/II.tex`. Élargis si la preuve est plus longue. Pour un programme : `cat latex/codes/R75.py latex/codes/tests/R75.py`.
3. **Corrige** si la source prouve la bonne version et si le changement est minimal. Vérifie toi-même que le résultat est juste. Corrige la même faute dans l'énoncé, le principe, la preuve, l'exemple et la trace d'exécution.
4. **Programme** : la source « prouve » la bonne version si sa spécification, son exemple ou son explication contredit le code. Change le moins de caractères possible, sans réécrire ni optimiser. Relance `python3 systeme/outils/verifier_codes.py "C" R75` : il doit réussir. Ne modifie un test que s'il contredit la spécification.
5. **Laisse** si la source ne permet pas de trancher ou si le sens changerait.
6. **Chaque correction**, preuve comprise : ajoute `\corrsource` juste après la phrase ou la formule corrigée (après la fermeture de la formule, jamais dedans ; pour un programme, sous `\code{…}`, jamais dans le fichier). Une seule mention par endroit.

Écris `travail/corrections.md` :
```
# Corrections

| n° | notion | fichier | source | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|

## Signalées non corrigées

| n° | notion | fichier | source | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
```
Pas de barre `|` dans une case (`\lvert x\rvert`) ; pour un programme, seulement la ligne changée. Chaque `ERREUR` traitée est dans l'un des deux tableaux. En relance, garde les lignes existantes. Ne touche ni aux balises, ni aux étiquettes, ni à `main.tex`. Aucune compilation, aucune commande git. Réponse, 1 ligne : corrigées, laissées.
