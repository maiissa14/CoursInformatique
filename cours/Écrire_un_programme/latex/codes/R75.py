def multiplie(liste, x):
    res = liste
    for i in range(len(res)):
        res[i] = x * res[i]
    return res
