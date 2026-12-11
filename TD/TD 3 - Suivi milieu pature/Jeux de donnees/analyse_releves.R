# Analyse des relevés de prairies (données fictives)
# Script non exécuté lors de sa rédaction : à tester et à adapter.
d <- read.csv("releves_terrain_margeride.csv", stringsAsFactors = FALSE, fileEncoding = "UTF-8")

# 1. Contrôle qualité
cat("Relevés :", nrow(d), "\n")
cat("Identifiants en double :", sum(duplicated(d$id_releve)), "\n")
anom <- d[!is.na(d$taux_couvert_sol_pct) & d$taux_couvert_sol_pct > 100, c("id_releve", "taux_couvert_sol_pct")]
print(anom)

# 2. Indicateurs par type de milieu (relevés valides)
v <- d[is.na(d$taux_couvert_sol_pct) | d$taux_couvert_sol_pct <= 100, ]
res <- aggregate(cbind(biomasse_kgms_ha, taux_couvert_sol_pct, nb_especes_20m2, humidite_sol_pct) ~ type_milieu, data = v, FUN = mean)
res[, -1] <- round(res[, -1], 1)
print(res)

# 3. Graphique
barplot(res$biomasse_kgms_ha, names.arg = res$type_milieu, las = 2,
        ylab = "Biomasse moyenne (kg MS/ha)", main = "Biomasse par milieu (données fictives)")
