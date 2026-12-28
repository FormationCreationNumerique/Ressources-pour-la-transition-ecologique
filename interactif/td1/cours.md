<!--
author:   Frédéric Mirman
version:  2.0
date:     28/12/2026
language: fr
narrator: French Female
mode:     Textbook
link:     ../lia.css
comment:  TD 1, BTS GPN : deux plans d'échantillonnage à comparer sous QGIS, avec un quiz à chaque étape et un mini-jeu.
-->

# TD 1 : échantillonner la flore et la faune d'une prairie

*BTS GPN, expertise naturaliste. Une séance de 2 h. Conception : Frédéric Mirman.*

Près de Florac, deux secteurs de prairie et de parcours couvrent un peu moins d'un hectare. Votre équipe doit y décrire la végétation avec des quadrats de 1 m², puis préparer un comptage de criquets et de sauterelles. Avant de partir, il faut savoir où poser ces quadrats, et combien on peut en faire dans le temps disponible.

**Votre mission.** Préparer deux plans d'échantillonnage, en choisir un et justifier ce choix.

![Photo aérienne de la zone, avec les deux secteurs entourés en blanc](images/zone-etude.jpg)

**À rendre :** un GeoPackage, une carte et dix lignes de justification.

**Les fichiers**

- [parcelles_rpg.geojson](https://formationcreationnumerique.github.io/Ressources-pour-la-transition-ecologique/TD/TD%201%20-%20Echantillonner%20la%20flore%20et%20la%20faune%20d%20une%20prairie/Jeux%20de%20donnees/parcelles_rpg.geojson) : les parcelles d'origine
- [parcelles_etude.geojson](https://formationcreationnumerique.github.io/Ressources-pour-la-transition-ecologique/TD/TD%201%20-%20Echantillonner%20la%20flore%20et%20la%20faune%20d%20une%20prairie/Jeux%20de%20donnees/parcelles_etude.geojson) : les secteurs déjà découpés, pour démarrer à l'étape 2
- [Le TD complet en PDF](https://formationcreationnumerique.github.io/Ressources-pour-la-transition-ecologique/TD/TD%201%20-%20Echantillonner%20la%20flore%20et%20la%20faune%20d%20une%20prairie/2%20-%20TD%20QGIS%20-%20Six%20plans%20d%27echantillonnage.pdf), pour aller plus loin : six plans à construire au lieu de deux

Les huit questions servent à vous entraîner. Elles ne sont pas notées.

## Étape 1 : isoler les deux secteurs

*30 minutes*

**1.** Créez un projet. En bas à droite, choisissez le système de coordonnées EPSG:2154 (Lambert 93). Gardez-le pour toutes les couches.

![Figure 1. Filtrer sur EPSG:2154 (1), puis choisir Lambert-93 (2).](images/figure-01.png "*Figure 1. Filtrer sur EPSG:2154 (1), puis choisir Lambert-93 (2).*")

**2.** Ajoutez `parcelles_rpg.geojson` et une photo aérienne. Pour le fond IGN : Couche, Ajouter une couche, WMS/WMTS, Nouveau, avec cette adresse :

```
https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetCapabilities
```

Connectez-vous, puis cherchez `ORTHOIMAGERY.ORTHOPHOTOS`. Gardez la photo sous les parcelles.

![Figure 2. Le nom et l'adresse de la connexion IGN.](images/figure-02.png "*Figure 2. Le nom et l'adresse de la connexion IGN.*")

![Figure 3. Chercher la photo aérienne (1) et la sélectionner (2).](images/figure-03.png "*Figure 3. Chercher la photo aérienne (1) et la sélectionner (2).*")

**3.** Clic droit sur la couche, Exporter, Sauvegarder les entités sous. Enregistrez-la dans un GeoPackage nommé `bdd.gpkg`, sous le nom `parcelles`.

![Figure 4. Clic droit sur la couche (1), Exporter (2), Sauvegarder les entités sous (3).](images/figure-04.jpg "*Figure 4. Clic droit sur la couche (1), Exporter (2), Sauvegarder les entités sous (3).*")

![Figure 5. Le fichier (1), le nom de la couche (2) et le système (3).](images/figure-05.png "*Figure 5. Le fichier (1), le nom de la couche (2) et le système (3).*")

**4.** La grande parcelle dépasse largement la zone d'étude. Passez en mode édition, affichez la barre Numérisation avancée (clic droit sur les barres d'outils) et découpez-la avec Séparer les entités. Commencez et finissez le trait en dehors de la parcelle. Un clic droit termine le tracé.

![Figure 6. Cocher Numérisation avancée (1).](images/figure-06.png "*Figure 6. Cocher Numérisation avancée (1).*")

![Figure 7. L'outil Séparer les entités (1).](images/figure-07.jpg "*Figure 7. L'outil Séparer les entités (1).*")

![Figure 8. Le trait part de l'extérieur (1) et ressort de l'autre côté (2). Clic droit pour finir.](images/figure-08.jpg "*Figure 8. Le trait part de l'extérieur (1) et ressort de l'autre côté (2). Clic droit pour finir.*")

**5.** Supprimez les morceaux inutiles, enregistrez et quittez le mode édition. Comparez votre découpage avec `parcelles_etude.geojson`.

![Figure 9. Le morceau inutile, sélectionné en jaune avant suppression.](images/figure-09.jpg "*Figure 9. Le morceau inutile, sélectionné en jaune avant suppression.*")

---

**Question 1**

Pourquoi travailler en EPSG:2154 pour ce TD ?

- [( )] Parce que la photo aérienne n'existe que dans ce système
- [(X)] Parce que ce système est en mètres et adapté à la France
- [( )] Parce que les fichiers sont plus légers
- [[?]] Pensez à la taille des quadrats.
****

On va dessiner des carrés de 1 m et les espacer de 25 m. Il faut donc un système où un mètre sur la carte vaut bien, à très peu près, un mètre sur le terrain.

****

## Étape 2 : des transects tous les 25 m

*35 minutes*

**1.** Vecteur, Outils de recherche, Créer une grille. Type : rectangle. Emprise : la couche des secteurs. Espacement : 1 m sur 1 m. Vérifiez que le système est bien EPSG:2154.

![Figure 10. Le type (1), l'emprise calculée depuis la couche (2 et 3), l'espacement (4) et le système (5).](images/figure-10.jpg "*Figure 10. Le type (1), l'emprise calculée depuis la couche (2 et 3), l'espacement (4) et le système (5).*")

**2.** Vecteur, Outils de géotraitement, Intersection entre la grille et les secteurs.

![Figure 11. La grille (1) et les secteurs (2).](images/figure-11.png "*Figure 11. La grille (1) et les secteurs (2).*")

**3.** Sélectionnez par expression une colonne sur 25 et un carré sur 4. Expliquez avec vos mots ce que fait le signe `%`.

```
"col_index" % 25 = 0 AND "row_index" % 4 = 0
```

![Figure 12. L'expression de sélection.](images/figure-12.png "*Figure 12. L'expression de sélection.*")

**4.** Certains carrés sont coupés par la limite du secteur. Retirez-les de la sélection avec l'expression ci-dessous et le mode Supprimer de la sélection actuelle. Sur une version ancienne de QGIS, écrivez `area($geometry)`.

```
area(@geometry) < 0.999
```

![Figure 13. L'expression qui repère les carrés coupés.](images/figure-13.png "*Figure 13. L'expression qui repère les carrés coupés.*")

![Figure 14. Ouvrir la petite flèche (1), puis retirer de la sélection (2).](images/figure-14.png "*Figure 14. Ouvrir la petite flèche (1), puis retirer de la sélection (2).*")

![Figure 15. Vue rapprochée : en jaune un carré sur 4, et des carrés coupés par la limite.](images/figure-15.jpg "*Figure 15. Vue rapprochée : en jaune un carré sur 4, et des carrés coupés par la limite.*")

**5.** Exportez la sélection (Sauvegarder les entités sélectionnées sous) dans `bdd.gpkg` sous le nom `transects_25m`. Combien de quadrats obtenez-vous ?

**Blocage fréquent.** Si QGIS refuse d'enregistrer à cause d'un identifiant en double, supprimez le champ `fid` dans la fenêtre d'export : le GeoPackage en crée un nouveau.

![Figure 16. Même fichier, nouveau nom de couche (1), sélection seule (2), champ fid décoché (3).](images/figure-16.png "*Figure 16. Même fichier, nouveau nom de couche (1), sélection seule (2), champ fid décoché (3).*")

---

**Question 2**

Une grille a 50 colonnes, numérotées de 0 à 49. Combien de colonnes garde l'expression `"col_index" % 10 = 0` ?

[[5]]
[[?]] Le signe % donne le reste de la division.
[[?]] La colonne 0 est gardée. Quelle est la suivante ?
****

On garde les colonnes 0, 10, 20, 30 et 40. Ce sont les seules dont le reste de la division par 10 est zéro.

****

## Étape 3 : des carrés tous les 25 m

*25 minutes*

**1.** Vecteur, Outils de recherche, Points réguliers. Limites : la couche des secteurs. Espacement : 25 m.

![Figure 17. L'emprise calculée depuis la couche (1 et 2) et l'espacement (3).](images/figure-17.jpg "*Figure 17. L'emprise calculée depuis la couche (1 et 2) et l'espacement (3).*")

**2.** Transformez chaque point en carré de 1 m² : Tampon, extrémité carrée, distance 0,5 m. Pourquoi 0,5 et pas 1 ?

![Figure 18. La couche de points (1), la distance (2) et le style d'extrémité (3).](images/figure-18.png "*Figure 18. La couche de points (1), la distance (2) et le style d'extrémité (3).*")

**3.** Ouvrez Extraire par localisation. L'outil n'est pas dans le menu Vecteur : tapez son nom dans la recherche en bas à gauche (Ctrl+K). Ne gardez que les carrés situés entièrement à l'intérieur des secteurs. Exportez-les sous le nom `carres_25m`.

![Figure 19. Les carrés (1), la relation « est à l'intérieur » (2) et les secteurs (3).](images/figure-19.png "*Figure 19. Les carrés (1), la relation « est à l'intérieur » (2) et les secteurs (3).*")

---

**Question 3**

Un collègue veut des quadrats de 4 m de côté. Quelle distance met-il dans l'outil Tampon ?

- [( )] 1 m
- [(X)] 2 m
- [( )] 4 m
- [( )] 8 m
- [[?]] Faites un dessin : le point est au centre du carré.
****

Le tampon s'étend de chaque côté du point : 2 m à gauche et 2 m à droite, cela fait 4 m de côté.

****

## Le jeu : 6 quadrats, pas un de plus

Vos deux plans sont réguliers. On peut aussi confier le choix au hasard. Essayez ici, sur une prairie inventée.

<iframe src="jeu-quadrats.html" title="Mini-jeu : placer 6 quadrats" style="width: 100%; height: 950px; border: 0;"></iframe>

[Ouvrir le jeu en plein écran](jeu-quadrats.html)

---

**Question 4**

Quel plan garantit d'avoir au moins un quadrat dans chaque milieu ?

- [( )] L'aléatoire simple
- [(X)] L'aléatoire stratifié
- [( )] Le lancer de cadre par-dessus l'épaule
****

On découpe d'abord la prairie en milieux, les strates, puis on tire au hasard dans chacune. Il faut donc connaître les milieux avant de commencer.

****

---

**Question 5**

Le secteur humide couvre un tiers d'une prairie. Vous avez 12 quadrats à répartir selon la surface. Combien en mettez-vous dans le secteur humide ?

[[4]]
[[?]] Calculez le tiers de 12.
****

12 ÷ 3 = 4 quadrats dans le secteur humide, et 8 dans le secteur sec.

****

## Étape 4 : choisir

*30 minutes*

**1.** Comptez les quadrats de chaque plan. Avec votre enseignant de biologie-écologie, estimez le temps d'un relevé, puis le temps total à deux équipes.

**2.** Repérez sur la photo les lisières, les arbres isolés et les zones de nature différente. Vos quadrats les prennent-ils en compte ?

**3.** Préparez la carte pour le terrain : titre, échelle, légende, source et numéros des quadrats.

**4.** En dix lignes, justifiez votre choix. Dites aussi ce que votre plan risque de manquer.

## Et pour la faune ?

*20 minutes, en prolongement de la séance*

Une plante ne bouge pas, un animal si. Vos deux plans restent utiles pour choisir où aller, mais la façon d'observer change. On prend ici l'exemple des orthoptères : les criquets, les sauterelles et les grillons. Ils sont sensibles à la hauteur et à la densité de l'herbe, donc à la fauche et au pâturage.

- **Transect en bande.** On avance lentement et on compte dans une bande, par exemple 10 m sur 1 m.
- **Cage (biocénomètre).** On la pose sur l'herbe et on compte ce qu'elle contient. La surface est connue, on obtient une densité.
- **Filet fauchoir.** On le passe dans l'herbe pour trouver les espèces. Il ne donne pas de densité.

**1.** Dans QGIS, choisissez trois carrés de `carres_25m` comme points de départ de trois bandes de 10 m sur 1 m. Avec l'outil Mesurer, vérifiez que chaque bande tient dans un seul secteur.

**2.** Notez dans quelles conditions vous compterez : la saison (la plupart des adultes se voient de mi-juillet à mi-septembre), l'heure et la météo (en journée, par temps chaud, sans pluie et avec peu de vent).

**3.** Pour comparer les deux secteurs, que devez-vous garder identique d'un comptage à l'autre ?

On relâche les insectes sur place. Certaines espèces sont protégées : les capturer demande une autorisation.

---

**Question 6**

Sur une bande de 10 m sur 1 m, vous comptez 30 criquets. Combien cela fait-il par m² ?

[[3]]
[[?]] Calculez d'abord la surface de la bande.
****

La bande mesure 10 m². 30 ÷ 10 = 3 criquets par m².

****

---

**Question 7**

Le lendemain, sous la pluie, vous n'en comptez que 4 au même endroit. Que pouvez-vous en conclure ?

- [( )] La population a baissé
- [( )] Les criquets ont quitté la prairie
- [(X)] Rien sur la population : les conditions ne sont plus les mêmes
- [[?]] Un animal non vu n'est pas forcément absent.
****

Sous la pluie, les criquets bougent peu et on les voit moins. Pour comparer, il faut la même saison, la même météo et la même méthode.

****

## Avant d'aller sur le terrain

Créez une couche de points `releves` en EPSG:2154, avec les champs `numero`, `date`, `observateur`, `espece`, `recouvrement` et `remarque`. Le projet peut ensuite être préparé pour QField. Prévoyez une fiche papier.

Demandez l'accord du propriétaire ou de l'exploitant avant d'entrer sur une parcelle.

---

**Question 8**

Vous trouvez une espèce protégée. Que montrez-vous sur une carte partagée ?

- [( )] Le point GPS exact, pour que d'autres la retrouvent
- [( )] Le numéro du quadrat et sa position
- [(X)] Seulement la commune
****

Une position précise peut attirer des curieux : la plante risque d'être cueillie, l'animal d'être dérangé. Donnez la position exacte à votre enseignant, pas au public.

****

---

**Sources et licence**

Contenus sous licence CC BY-SA 4.0. Parcelles : RPG 2024, IGN et ASP. Fond des images : IGN, orthophotographies. Captures faites avec QGIS 3.44 en français. La prairie du jeu est inventée.

TD à relire par un enseignant de biologie-écologie. Vos corrections sont bienvenues.
