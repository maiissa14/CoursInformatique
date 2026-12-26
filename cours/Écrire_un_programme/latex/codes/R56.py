def calcul_indice(L, N):
    n = len(L)
    S, k = L[0], 0 # S = L[0] et k=0
    while (S < N and k + 1 < n): # la seconde condition assure l'existence de L[k] à la ligne 7
        k += 1
        S += L[k] # on veut que S = L[0]+...+L[k]
    if S < N: # on est arrivé au bout de la liste sans dépasser N
        return -1
    else: return k # La somme a dépassé N à l'instant k
