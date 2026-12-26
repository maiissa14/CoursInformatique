def test(s):
    for i in range(len(s)):
        if s[i] == 'e' or s[i] == 'E':
            return False
    return True
