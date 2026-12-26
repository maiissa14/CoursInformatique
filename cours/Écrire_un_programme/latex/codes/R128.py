def test(s):
    for i in range(len(s)):
        if i == 'e' or i == 'E':
            return False
        else:
            return True
