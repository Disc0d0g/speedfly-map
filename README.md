# Speedfly map

Carte perso des spots de speedflying et de parapente, installable sur Android.

Adresse de l'appli : https://disc0d0g.github.io/speedfly-carte/

## Installer sur Android
Ouvre l'adresse dans Chrome, puis menu ⋮ et « Installer l'application ».

## Contenu
- Spots, lignes et dangers : communauté speedflyingmap.ch, chargés en direct.
- Terrains parapente : FFVL, Licence Ouverte Etalab (data.gouv.fr).
- Speed riding : 150 descentes de la carte Google My Maps « Spots de Speedriding » (instantané du 1er décembre 2026).
- Speed riding Chamonix : secteurs décrits par speed-chamonix.com (tracés indicatifs du déco au posé).
- Orientations des runs : uniquement celles données par l'auteur sur speedflyingmap ou par un déco FFVL à moins de 300 m. Sinon, rien.
- Un déco FFVL et un départ de run au même endroit forment un seul point ; les terrains FFVL « pratique interdite » sont retirés.
- Les fiches FFVL « speed riding » d'une station entière sont affichées comme des secteurs, avec les décos tracés autour.
- Soaring : pratique à part (mini voile ou parapente selon le vent). Vient du marquage soaring de speedflyingmap, et des terrains FFVL bas (dune, falaise, bord de mer) décrits comme tels.
- Lignes tracées en boucle (retour au déco) : seule la descente jusqu'au point bas est gardée.
- ZSM grands rapaces : à importer depuis le fichier KML officiel du STAC (onglet Couches).
- Relief (pente des lignes, outil Marche et vol) : tuiles Terrarium, AWS Open Data. Pentes de plus de 30° : IGN et swisstopo.
- Zones sensibles : Biodiv'Sports ; aires protégées : PatriNat / IGN, OFEV / swisstopo.
- Météo : Open-Meteo ; lien et module Windy.
- Hiver : carte nationale hiver swisstopo (fond), pistes et remontées OpenSnowMap (© OpenStreetMap, CC-BY-SA), itinéraires de ski de rando swisstopo.

Le carnet (spots volés, notes, vols, spots perso, corrections des fiches et des tracés, décos et atterros perso). Les décos et les atterros s'ajoutent avec l'épingle de la carte, en un point ou en zone dessinée ; si un déco ou un atterro existe déjà au même endroit, la carte le propose au lieu d'en créer un double. Un atterro rattaché à une fiche peut être rendu indépendant pour servir à d'autres runs, et chaque ligne indique l'atterro où elle arrive. Ajouter une pratique à une fiche (ex. speed riding sur un déco parapente) ouvre un guide pour tracer sa ligne ou ajouter son déco ailleurs. Les zones et dangers se modifient comme les lignes ; un spot peut être masqué ou fusionné dans un voisin (ses lignes, zones et notes y sont copiées). Toute action du carnet peut être annulée.
- Corrections partagées : `data/communaute.json`, publié depuis l'appli (Carnet, « Partager avec tout le monde ») avec un jeton GitHub limité à ce dépôt (Contents en écriture). Chaque utilisateur voit ces corrections sous les siennes. Jamais de notes, vols, favoris ni spots privés.
- « Modifier ce spot » : gros boutons (infos et description, retracer une ligne, ajouter un déco ou un atterro, tracer une ligne, danger, spot disparu). Chacun peut envoyer ses changements avec un commentaire sous forme de lien (#prop=…) ; la personne qui publie les relit dans Carnet, « Propositions reçues », puis les accepte ou les refuse.
- Atterros perso sans spot : Carnet, « + Ajouter un atterro » reste dans le navigateur de chaque appareil : rien n'est stocké ici. Il peut se synchroniser entre appareils via un gist privé GitHub (onglet Carnet).
Infos communautaires sans garantie : tu restes seul juge des conditions et de la sécurité sur place.

## Mettre à jour
Remplacer les fichiers de la branche `gh-pages`. L'appli se met à jour à la prochaine ouverture avec du réseau.
