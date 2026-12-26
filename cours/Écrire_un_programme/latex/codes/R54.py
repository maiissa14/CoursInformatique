def ma_somme(n):
    s = 0
    for i in range(1, n + 1):
        s = s + 1 / (i**2)
    return s / n
