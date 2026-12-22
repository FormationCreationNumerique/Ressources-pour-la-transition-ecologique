# Des TD pour enseigner les transitions, carte et tableur en main

Que devient une ferme des Causses quand l'été ne donne pas d'herbe ? Quelles communes de Margeride regarder en premier ? Où poser ses quadrats avant de partir sur le terrain ?

Je suis enseignant TIM en lycée agricole, en Lozère. Je conçois ces travaux dirigés pour que les étudiants répondent à ce genre de questions avec QGIS, un tableur et un peu de bon sens, puis défendent leur réponse devant les autres.

**[Voir les TD sur le site](https://formationcreationnumerique.github.io/Ressources-pour-la-transition-ecologique/)** : on y trie par filière et par thème.

## Par où commencer ?

| La question posée aux étudiants | Pour qui | Durée | Avec quoi |
|---|---|---|---|
| **TD 1.** [Quelles communes sont les plus vulnérables, et pourquoi ?](<TD/TD 1 - Diagnostic agroenvironnemental et vulnerabilites sous QGIS>) | BTS GPN, ACS'Agri | 2 × 3 h | QGIS, tableur |
| **TD 2.** [Que perd un troupeau laitier au robot quand il fait trop chaud ?](<TD/TD 2 - Piloter un troupeau laitier au robot face a la chaleur>) | BTS ACS'Agri | 3 × 2 h | Tableur, QGIS, R ou Power BI en option |
| **TD 3.** [Comment suivre une prairie pâturée ?](<TD/TD 3 - Suivi milieu pature>) | BTS GPN | 3 h | Tableur ou R, carte |
| **TD 4.** [Qu'est-ce qui fragilise un élevage, et que peut-on changer ?](<TD/TD 4 - Sensibilite systeme elevage scenarios>) | BTS ACS'Agri | 3 h | Tableur ou Power BI |
| **TD 5.** [Que raconte une prairie sur son territoire ?](<TD/TD 5 - Lire un territoire et une prairie>) | Bac pro | 2 × 2 h | Géoportail, QGIS, sortie sur l'exploitation |
| **TD 6.** [600 brebis, un été sec, du foin qui manque : que fait-on ?](<TD/TD 6 - Une ferme des Causses face a un ete sec>) | BTS ACS'Agri, GPN | 2 × 2 h | QGIS, tableur |
| **TD 7.** [Où poser ses quadrats, et comment le justifier ?](<TD/TD 7 - Preparer un echantillonnage botanique>) | BTS GPN | 2 h | QGIS |

Les TD 3, 4 et 5 sont des fiches de cadrage : la trame est là, à vous de l'adapter à votre classe.

## Les utiliser en classe

Dans le dossier `TD`, chaque sujet a sa consigne en PDF et ses données. Pour tout récupérer d'un coup : bouton vert **Code**, puis **Download ZIP**.

Changez le territoire, coupez une étape, ajoutez vos propres relevés : c'est fait pour ça.

**Et les corrigés ?** Vos étudiants savent aussi chercher sur internet, donc ils ne sont pas ici. Si vous enseignez, cliquez sur « Demander le corrigé » sur la fiche du TD, [sur le site](https://formationcreationnumerique.github.io/Ressources-pour-la-transition-ecologique/#td). Il en existe un pour les TD 1, 2, 6 et 7.

## Vrai ou simulé ?

- **TD 1 à 5 :** les chiffres sont simulés, même quand les communes portent leur vrai nom. N'en tirez aucune conclusion sur Fontans ou Barjac.
- **TD 6 :** la ferme vient d'un cas type publié et la carte, du registre parcellaire 2024. La sécheresse est une hypothèse.
- **TD 7 :** les parcelles sont réelles.

## Vous voyez une erreur ?

Dites-le-moi, surtout si vous êtes zootechnicien, agronome ou botaniste. Mon métier, c'est l'informatique et les données : plusieurs de ces TD n'ont pas encore été relus par un spécialiste. Vous pouvez ouvrir une [*issue*](https://github.com/FormationCreationNumerique/Ressources-pour-la-transition-ecologique/issues) sur cette page.

## Réutiliser

Contenus sous licence [CC BY-SA 4.0](LICENSE) : vous pouvez les reprendre et les modifier en citant l'auteur, et en partageant votre version sous la même licence.

Les données venues d'ailleurs gardent leur propre licence : parcelles du RPG 2024 (IGN et ASP), limites des communes (IGN), cas type ovin (Inosys Réseaux d'élevage). Citez aussi ces sources si vous les reprenez.

Frédéric Mirman, à retrouver sur [LinkedIn](https://www.linkedin.com/in/fr%C3%A9d%C3%A9ric-m-8548a6418/) et sur [GitHub](https://github.com/FormationCreationNumerique)

<details>
<summary>Mémo : ajouter un TD au site</summary>

1. Créer un dossier dans `TD/`.
2. Y mettre la consigne, avec un nom qui commence par `01.` et finit par `.pdf`, et les données dans `Jeux de donnees/`.
3. Copier le `README.md` d'un autre TD et changer l'en-tête : `titre`, `duree`, `filieres` (gpn, acs, bac), `themes` (agro, clim, sig), `epa3`, `description`.
4. S'il existe un corrigé, ajouter la ligne `corrige: oui` : la fiche affiche alors le bouton de demande.

Les fichiers Word et ceux dont le nom contient `corrige` restent sur l'ordinateur, grâce au fichier `.gitignore`.

</details>
