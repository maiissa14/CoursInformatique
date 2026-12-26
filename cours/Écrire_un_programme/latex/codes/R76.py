def multiplie(liste, x):
    res = liste
    return [x * res[i] for i in range(len(res))]
