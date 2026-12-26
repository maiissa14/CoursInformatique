from R24 import *
assert print("!!!!") is None
assert (not None) is True
for v in (0, 0.0, "", [], (), {}, None):
    assert not v
