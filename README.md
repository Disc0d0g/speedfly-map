# Speedfly map

**La carte des spots de speed flying, speed riding, parapente et soaring, partagée par les pilotes.** Gratuite, sans compte, sans publicité, installable sur téléphone.

➡️ **[speedflymap.fr](https://speedflymap.fr)** · [Notice illustrée](https://speedflymap.fr/notice/) · *[English summary below](#in-english)*

Décos, runs, atterros, vent prévu, zones sensibles pour la faune et carnet de vol, au même endroit.

> Les infos viennent de la communauté et sont sans garantie. Tu restes seul juge des conditions et de la sécurité sur place.

## Installer l'appli

- **Android** : ouvre [speedflymap.fr](https://speedflymap.fr) dans Chrome, menu du navigateur, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».
- **iPhone** : ouvre l'adresse dans Safari, bouton Partager, puis « Sur l'écran d'accueil ».
- **Ordinateur** : rien à installer, la carte marche dans le navigateur.

L'appli se met à jour toute seule à l'ouverture, avec du réseau.

## Lire la carte

| Sur la carte | Signification |
| --- | --- |
| Bleu, rose, turquoise, bronze | Parapente, speed flying, speed riding, soaring |
| Pétales autour d'un point | Orientations du déco |
| Bulle avec un nombre | Plusieurs spots regroupés, toucher pour zoomer |
| Ligne verte, bleue, rouge, noire, grise | Run facile, moyen, difficile, très difficile, non renseigné |
| Point vert | Atterro |
| Point signalé en orange | Terrain fermé ou soumis à autorisation |

La légende est derrière le bouton « ? ». Une palette adaptée au daltonisme existe dans Couches, Affichage.

## Ce qu'on peut faire

- **Trouver un spot** : recherche par spot, run ou lieu, et filtres par pratique, difficulté, orientation, accès, dénivelé ou finesse. Le filtre « Volable » garde les spots bons demain ou ce week-end d'après le vent prévu.
- **Voir le vent** : chaque spot prend la couleur du vent prévu à son déco, avec des seuils réglables. Bon : au moins 2 h de vent de face ou faible.
- **Lire une fiche** : orientations, altitudes, dénivelé, finesse, niveau, vent sur 3 jours, runs, accès, règles, faune, dangers, atterros proches, photos en lien avec aperçu.
- **Étudier un run** : profil et pente lus sur le relief, atterro d'arrivée, export GPX ou KML pour une montre ou un vario, lien de partage. Dans l'autre sens, « Importer une trace GPX » transforme un vol enregistré (GPX, IGC ou KML) en run.
- **Voir où l'on peut aller** : zone atteignable à pied puis en vol depuis un point, et à l'inverse, d'où l'on peut rejoindre un atterro de parapente. Un terrain réservé au speed n'est relié qu'aux runs qui y arrivent.
- **Ajouter des couches** : pentes de plus de 30°, pistes et remontées, ski de rando, réserves, zones de tranquillité, ZSM grands rapaces.
- **Partir sans réseau** : « Garder cette zone hors ligne » enregistre le fond de carte, le relief et les prévisions du moment, avec un rappel quand elles ont plus de 2 jours.
- **Tenir son carnet** : spots volés, à faire, favoris, notes et vols. Il reste sur l'appareil.

## Corriger ou compléter la carte

Tout le monde peut le faire, sans compte. Le changement s'applique tout de suite chez toi, puis tu peux le proposer aux autres.

1. **Modifier** : dans la fiche du spot, bouton « Modifier » (infos, tracé d'un run, nouvelle ligne, danger, spot disparu). Pour un nouveau déco ou atterro, utilise l'épingle en bas à droite de la carte.
2. **Confirmer** : si la fiche est juste, « J'y suis allé : c'est juste » ajoute la date de vérification.
3. **Proposer** : une fois ton changement fait, touche « Proposer », en bas de la fiche. Écris un petit commentaire et touche « Envoyer la proposition ». Sans réseau, elle partira toute seule plus tard. Si l'envoi ne marche pas, écris à [contact@speedflymap.fr](mailto:contact@speedflymap.fr).

Chaque proposition est relue avant d'être publiée. Pour revenir en arrière : Carnet, puis « Historique et retour à l'origine ».

**Un problème dans l'appli ?** Touche « Signaler un problème », dans la légende « ? », en bas du Carnet ou dans « Modifier ».

## Vie privée

- Le carnet (notes, vols, favoris, spots privés) reste sur ton appareil. Si tu le demandes, il se synchronise entre tes appareils par un gist secret de ton propre compte GitHub.
- Ne sont publiés que les corrections et les spots que tu proposes et qui ont été acceptés.
- En attendant d'être relue, une proposition est gardée chez Cloudflare, avec ton prénom et ton commentaire si tu les as écrits. Elle y est effacée dès qu'elle est acceptée ou refusée. Un problème signalé y passe aussi, avec la version de l'appli, le type d'appareil et la fiche ouverte, sauf si tu choisis de ne pas les joindre. Le code de ce service est dans [boite-reception](https://github.com/Disc0d0g/speedfly-map/tree/main/boite-reception).
- Les visites sont comptées avec [GoatCounter](https://www.goatcounter.com/privacy), sans cookie. Ni le carnet, ni la position, ni les spots ouverts ne sont transmis. Le comptage se coupe dans Couches, Confidentialité.

## D'où viennent les données

| Donnée | Source |
| --- | --- |
| Spots, lignes et dangers | Communauté [speedflyingmap.ch](https://speedflyingmap.ch), avec l'accord de son créateur |
| Terrains de parapente | FFVL, Licence Ouverte Etalab (data.gouv.fr) |
| Descentes de speed riding | Carte Google My Maps « Spots de Speedriding » (instantané du 01/12/2026) et speed-chamonix.com |
| Vent | [Open-Meteo](https://open-meteo.com), prévisions à 10 m, indicatives |
| Relief | Tuiles Terrarium (AWS Open Data), précision d'environ 30 m |
| Faune | Biodiv'Sports, et ZSM du STAC à importer |
| Aires protégées | PatriNat, IGN, OFEV, swisstopo |
| Fonds de carte | OpenTopoMap, IGN, swisstopo, Esri |
| Pistes et remontées | OpenSnowMap, © OpenStreetMap, CC-BY-SA |

Comment elles sont assemblées :

- Un déco décrit par plusieurs sources ne forme qu'un seul point.
- Les terrains FFVL « pratique interdite » sont retirés.
- Les orientations d'un run viennent de son auteur ou d'un déco FFVL tout proche. Sinon, rien n'est affiché.
- Un run tracé en boucle est coupé à son point le plus bas, pour ne garder que la descente.

## Côté technique

- Une seule page web (HTML, CSS, JavaScript et [Leaflet](https://leafletjs.com)), hébergée sur GitHub Pages.
- Branche `gh-pages` : le site en ligne. Branche `main` : cette notice, `boite-reception/`, le service qui reçoit les propositions, et `outils/`.
- `index.html` : l'appli. `en/index.html` : la même en anglais, fabriquée par `outils/page_en.py` après chaque changement. `notice/` : la notice en ligne. `sw.js` : mise en cache et mode hors ligne. `data/communaute.json` : corrections publiées pour tout le monde. `brand/` : logo, QR code et visuels.
- La publication se fait depuis l'appli, avec un jeton GitHub limité à ce dépôt, gardé sur l'appareil de la personne qui gère la carte.

### Services utilisés

| Service | À quoi il sert |
| --- | --- |
| GitHub | Code, hébergement du site (Pages) et synchronisation facultative du carnet (gist) |
| OVHcloud | Nom de domaine speedflymap.fr et redirection de l'adresse de contact |
| Cloudflare (Workers et D1) | Boîte de réception des propositions et des problèmes signalés |
| [GoatCounter](https://www.goatcounter.com) | Fréquentation du site, sans cookie, refusable dans Couches, Confidentialité |
| Google Search Console | Présence dans les résultats de recherche |
| Open-Meteo | Vent prévu et recherche de lieux |
| unpkg et Google Fonts | Bibliothèque Leaflet et polices |

Les sources des spots, du relief, de la faune et des fonds de carte sont dans « D'où viennent les données ». Aucun jeton ni clé n'est gardé dans ce dépôt.

## In English

**Speedfly map** is a free map of speed flying, speed riding, paragliding and soaring spots, shared by pilots: launches, runs, landings, wind forecast, wildlife areas and a private logbook. No account and no ads. It works offline once you have saved an area.

- **Open or install it**: [speedflymap.fr/en](https://speedflymap.fr/en/). The app is available in French and English.
- **Read the guide**: [speedflymap.fr/notice/en](https://speedflymap.fr/notice/en/).
- **Fix or add something**: "Edit" on a spot page, then suggest it to everyone. If sending does not work, write to [contact@speedflymap.fr](mailto:contact@speedflymap.fr). Each suggestion is reviewed before it goes live.
- **Report a problem in the app**: "Report a problem", in the "?" legend, at the bottom of the Logbook or in "Edit".
- **Safety**: community information comes without any guarantee. You alone judge the conditions on site.
