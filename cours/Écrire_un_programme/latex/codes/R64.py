def H(n):
    s = 0
    while n != 0:
        s += 1 / n
        n = n - 1
    return(s)
