#!/usr/bin/env python3
"""Fabrique en/index.html (speedflymap.fr/en/) à partir de index.html.

À relancer après chaque modification de index.html, dans une copie de la branche gh-pages :
    python3 page_en.py /chemin/vers/le/site

La page en anglais est la même appli : seuls changent l'en-tête (titre, description,
adresse de référence, aperçu de lien) et les textes fixes, pris dans le dictionnaire de la page.
"""
import html, json, re, sys
from pathlib import Path

site = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
s = (site / 'index.html').read_text(encoding='utf-8')

TITRE = 'Speedfly map: speed flying, speed riding and paragliding spots'
DESC = ('Free map of speed flying, speed riding, paragliding and soaring spots, shared by pilots: '
        'launches, runs, landings, wind forecast and logbook. No account needed.')
TETE = [
    (r'<html lang="fr">', '<html lang="en">'),
    (r'<title>[^<]*</title>', f'<title>{TITRE}</title>'),
    (r'(<meta name="description" content=")[^"]*', rf'\g<1>{DESC}'),
    (r'(<meta property="og:locale" content=")[^"]*', r'\g<1>en_GB'),
    (r'(<meta property="og:title" content=")[^"]*', rf'\g<1>{TITRE}'),
    (r'(<meta property="og:description" content=")[^"]*', r'\g<1>Launch, run, landing. Free map, shared by pilots.'),
    (r'(<meta property="og:url" content=")[^"]*', r'\g<1>https://speedflymap.fr/en/'),
    (r'(<meta property="og:image" content=")[^"]*', r'\g<1>https://speedflymap.fr/og-image-en.png'),
    (r'(<meta property="og:image:alt" content=")[^"]*', r'\g<1>Speedfly map logo and a wing flying down a snowy slope'),
    (r'(<link rel="canonical" href=")[^"]*', r'\g<1>https://speedflymap.fr/en/'),
]
tete, corps = s.split('</head>', 1)
for motif, neuf in TETE:
    tete, n = re.subn(motif, neuf, tete)
    if n != 1:
        sys.exit(f'en-tête : {n} fois « {motif} », une seule attendue')

# textes fixes du corps, avant les scripts
fixe, reste = corps.split('<script', 1)
dico = json.loads(re.search(r'id="i18nEN"[^>]*>(.*?)</script>', s, re.S).group(1))
manque = set()

def tr(t):
    k = html.unescape(t).strip()
    if not re.search(r'[A-Za-zÀ-ÿ]{2}', k):
        return t
    if k not in dico:
        manque.add(k)
        return t
    return t.replace(t.strip(), html.escape(dico[k], quote=True).replace('&#x27;', "'"))

fixe = re.sub(r'>([^<>]+)<', lambda m: '>' + tr(m[1]) + '<', fixe)
fixe = re.sub(r'((?:aria-label|title|placeholder)=")([^"]*)"', lambda m: m[1] + tr(m[2]) + '"', fixe)
fixe = fixe.replace('href="/notice/"', 'href="/notice/en/"')

(site / 'en').mkdir(exist_ok=True)
(site / 'en' / 'index.html').write_text(tete + '</head>' + fixe + '<script' + reste, encoding='utf-8')
version = re.search(r"const APPV='(\d+)'", s).group(1)
print(f'en/index.html : version {version}. Laissés tels quels : {sorted(manque)}')
