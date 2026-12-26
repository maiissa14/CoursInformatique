#!/usr/bin/env python3
"""Exécute les programmes d'un cours. Usage : python3 verifier_codes.py CHAPITRE [PARTIE ou R12]
cours/C/latex/codes/R12.py  avec ses vérifications codes/tests/R12.py (« from R12 import * », puis des assert) ;
cours/C/latex/codes/R12.sql sur la base créée par codes/tests/R12.sql (SQLite), qui peut contenir la ligne
« -- attendu : [(1, 'a')] » : le résultat attendu de la dernière requête, en Python ;
codes/R12.txt (pseudo-code, autre langage) n'est jamais exécuté, ni un programme qui commence par « # non exécuté : raison ».
Chaque programme tourne seul, dans une copie, sans les variables d'environnement, 10 secondes au plus."""
import ast, glob, os, re, shutil, site, sqlite3, subprocess, sys, tempfile, time

DELAI = 10
NOM = re.compile(r"(R\d+)[a-z]?\.(py|sql|txt)")


def lire(f):
    if not os.path.exists(f): return ""
    with open(f, encoding="utf-8") as x: return x.read()


def python(d, nom):
    module, a_test = nom[:-3], os.path.exists(f"{d}/tests/{nom}")
    with tempfile.TemporaryDirectory() as tmp:
        for f in glob.glob(glob.escape(d) + "/*.py"): shutil.copy(f, tmp)
        lance = nom
        if a_test:
            lance = f"test_{module}.py"
            shutil.copy(f"{d}/tests/{nom}", f"{tmp}/{lance}")
        try:
            r = subprocess.run([sys.executable, lance], cwd=tmp, capture_output=True, text=True, timeout=DELAI, stdin=subprocess.DEVNULL,
                               env={"PATH": os.environ.get("PATH", ""), "HOME": tmp, "PYTHONUSERBASE": site.getuserbase(), "MPLBACKEND": "Agg", "PYTHONIOENCODING": "utf-8"})
        except subprocess.TimeoutExpired:
            return "ÉCHEC", f"ne s'arrête pas en {DELAI} secondes"
    if r.returncode:
        lignes = [l.strip() for l in r.stderr.strip().splitlines() if l.strip()] or ["erreur inconnue"]
        if m := re.match(r"ModuleNotFoundError: No module named '([^']+)'", lignes[-1]):
            if not re.fullmatch(r"R\d+[a-z]?", m.group(1)): return "NON EXÉCUTÉ", f"module {m.group(1)} non installé"
        ou = next((l for l in reversed(lignes) if l.startswith("File ")), "")
        ou = re.sub(r'File "(?:.*/)?([^"/]+)", line (\d+).*', r"\1, ligne \2", ou).replace("test_", "tests/")
        instruction = lignes[-2] if len(lignes) > 1 and lignes[-1].startswith("AssertionError") and not set(lignes[-2]) <= set("^~ ") else \
            lignes[-3] if len(lignes) > 2 and lignes[-1].startswith("AssertionError") else ""
        return "ÉCHEC", " : ".join(x for x in (ou, lignes[-1][:160], instruction[:120]) if x)
    if a_test and not re.search(r"^\s*assert\b", lire(f"{d}/tests/{nom}"), re.M): a_test = False
    return ("OK", "") if a_test else ("SANS TEST", "s'exécute, mais aucun assert dans codes/tests/")


def sql(d, nom):
    base = lire(f"{d}/tests/{nom}")
    if not base.strip(): return "SANS TEST", "base absente de codes/tests/ : requête non exécutée"
    c = sqlite3.connect(":memory:")
    fin = time.monotonic() + DELAI
    c.set_progress_handler(lambda: time.monotonic() > fin, 10000)
    etape = "tests/" + nom
    try:
        c.executescript(base)
        etape, resultat, requete = nom, None, ""
        for l in lire(f"{d}/{nom}").splitlines(True) + [";"]:
            requete += l
            if sqlite3.complete_statement(requete):
                if re.sub(r"--[^\n]*", "", requete).strip(" \n\t;"): resultat = c.execute(requete).fetchall()
                requete = ""
    except (sqlite3.Error, sqlite3.Warning) as e:
        return "ÉCHEC", f"{etape} : {e}"
    finally:
        c.close()
    m = re.search(r"^--\s*attendu\s*:\s*(.+)$", base, re.M)
    if not m: return "SANS TEST", "s'exécute, mais aucune ligne « -- attendu : »"
    try: attendu = ast.literal_eval(m.group(1).strip())
    except (ValueError, SyntaxError): return "ÉCHEC", f"tests/{nom} : ligne « -- attendu : » illisible"
    return ("OK", "") if resultat == attendu else ("ÉCHEC", f"obtenu {str(resultat)[:120]}, attendu {str(attendu)[:120]}")


def verifier(chapitre, garde=None):
    """[(fichier, Rn, état, détail)] ; état : OK, SANS TEST, NON EXÉCUTÉ, ÉCHEC."""
    d, out = f"cours/{chapitre}/latex/codes", []
    for f in sorted(glob.glob(glob.escape(d) + "/*.*"), key=lambda f: [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", f)]):
        nom = os.path.basename(f)
        m = NOM.fullmatch(nom)
        if not m:
            out.append((nom, "", "ÉCHEC", "nom de fichier incorrect (attendu : R12.py, R12b.py, R12.sql ou R12.txt)")); continue
        if garde is not None and m.group(1) not in garde: continue
        premiere = (lire(f).splitlines() or [""])[0]
        if not lire(f).strip(): etat = ("ÉCHEC", "fichier vide")
        elif m.group(2) == "txt": etat = ("NON EXÉCUTÉ", "pseudo-code ou autre langage")
        elif x := re.match(r"\s*(?:#|--)\s*non exécuté\s*:?\s*(.*)", premiere, re.I): etat = ("NON EXÉCUTÉ", x.group(1) or "sans raison")
        else: etat = python(d, nom) if m.group(2) == "py" else sql(d, nom)
        out.append((nom, m.group(1), *etat))
    return out


if __name__ == "__main__":
    from commun import tableau
    C, garde = sys.argv[1], None
    if len(sys.argv) > 2:
        x = sys.argv[2]
        garde = set(re.findall(r"R\d+", x)) or {r[0] for r in tableau(f"cours/{C}/travail") if r[4].split(".")[0] == x}
        if not garde: sys.exit(f"Partie ou notion inconnue : {x}")
    res = verifier(C, garde)
    for nom, _, etat, detail in res:
        if etat != "OK": print(f"{'CODE EN ÉCHEC' if etat == 'ÉCHEC' else etat} : {nom} : {detail}")
    print(f"{len(res)} programmes, {sum(r[2] == 'OK' for r in res)} vérifiés, {sum(r[2] == 'ÉCHEC' for r in res)} en échec")
    sys.exit(any(r[2] == "ÉCHEC" for r in res))
