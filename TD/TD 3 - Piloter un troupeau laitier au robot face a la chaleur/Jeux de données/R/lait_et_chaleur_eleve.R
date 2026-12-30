# Lait et chaleur : premiers pas en R
# Ce fichier doit être dans le même dossier que les trois fichiers csv.
# Menu Session > Set Working Directory > To Source File Location
# Placez le curseur sur une ligne, puis Ctrl + Entrée pour l'exécuter.

# Étape 1 : une vache, un jour
lait <- 19.9
traites <- 3
lait / traites

# Étape 2 : lire l'export du robot
traite <- read.csv2("traite_robot.csv")
nrow(traite)
str(traite)

# Étape 3 : nettoyer
summary(traite$lait_kg)
traite <- traite[!duplicated(traite[, c("id_vache", "date")]), ]
nrow(traite)
# À vous : remplacez les points par vos deux limites, puis retirez le # du début
# traite <- subset(traite, lait_kg > ... & lait_kg < ...)
nrow(traite)

# Étape 4 : ajouter la météo
meteo <- read.csv2("meteo.csv")
tout <- merge(traite, meteo, by = "date")
nrow(tout)

# Étape 5 : l'indice de chaleur (THI)
tout$thi <- (1.8 * tout$temp_14h_c + 32) -
            (0.55 - 0.0055 * tout$hr_14h_pct) * (1.8 * tout$temp_14h_c - 26)
# À vous : créez la colonne chaud, vraie quand le THI atteint 75


# Étape 6 : comparer
# À vous : recopiez les deux lignes de la fiche

