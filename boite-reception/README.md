# Boîte de réception de Speedfly map

Un petit service qui reçoit les propositions des pilotes et les garde jusqu'à ce que la personne qui gère la carte les relise dans l'appli. Il tourne sur l'offre gratuite de Cloudflare.

[![Installer sur Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Disc0d0g/speedfly-map/tree/main/boite-reception)

## Installer

1. Dans l'appli, sur un appareil qui a le jeton de publication : Carnet, Gestion de la carte, « Relier la boîte de réception », puis « Créer la clé ». Elle est copiée.
2. Clique sur le bouton ci-dessus et connecte-toi à Cloudflare et à GitHub.
3. Colle la clé dans `CLE_RECEPTION`. Laisse les autres champs tels quels, puis déploie.
4. Ouvre l'adresse donnée à la fin (`https://speedfly-boite.….workers.dev`). Elle doit répondre `"ok":true` et `"cle":true`.
5. Sur tes autres appareils, colle la même clé dans « Relier la boîte de réception ».

La clé ne doit être donnée à personne : elle permet de lire et d'effacer les propositions en attente. L'adresse du service, elle, est publique.

## Ce que fait le service

- **Il accepte** les propositions envoyées depuis speedflymap.fr, de 64 Ko au plus : 10 par heure et 30 par jour pour une même connexion, 300 par jour en tout, 500 en attente au maximum.
- **Il garde** la proposition (prénom facultatif, commentaire, changements) jusqu'à la décision, puis l'efface.
- **Il ne garde pas** l'adresse IP : seulement une empreinte qui change chaque jour, effacée au bout de 24 h environ, pour limiter les abus.
- **Il ne publie rien** : c'est l'appli qui publie, après relecture.

## Changer la clé

Dans Cloudflare : Workers, `speedfly-boite`, Settings, Variables and Secrets, puis remplace `CLE_RECEPTION`. Colle la nouvelle clé sur chaque appareil.
