# TD 2 - Troupeau laitier au robot de traite face à la chaleur (Margeride / Cévennes)
# Lancer le script depuis le dossier qui contient les fichiers csv :
# Session > Set Working Directory > To Source File Location

lire <- function(f) read.csv2(f, stringsAsFactors = FALSE, encoding = "UTF-8")
traite <- lire("traite_robot.csv")
vaches <- lire("vaches.csv")
meteo  <- lire("meteo.csv")
controle <- lire("controle_lait.csv")

## 1. Mise en conformité ------------------------------------------------
vers_num <- function(x) as.numeric(gsub(",", ".", as.character(x)))

# dates : deux formats présents dans l'export
d1 <- as.Date(traite$date, format = "%Y-%m-%d")
d2 <- as.Date(traite$date, format = "%d/%m/%Y")
traite$date <- as.Date(ifelse(is.na(d1), d2, d1), origin = "1970-01-01")

traite$lait_kg <- vers_num(traite$lait_kg)
cat("Lignes avant nettoyage :", nrow(traite), "\n")
traite <- traite[!duplicated(traite[, c("id_vache", "date")]), ]
cat("Lignes après suppression des doublons :", nrow(traite), "\n")

# seuils à justifier avec le collègue de zootechnie
traite$lait_kg[!is.na(traite$lait_kg) & (traite$lait_kg < 0 | traite$lait_kg > 60)] <- NA
traite$rumination_min[traite$rumination_min == 0] <- NA

## 2. Indice température-humidité (THI) --------------------------------
meteo$date <- as.Date(meteo$date)
meteo$thi <- (1.8 * meteo$temp_14h_c + 32) -
             (0.55 - 0.0055 * meteo$hr_14h_pct) * (1.8 * meteo$temp_14h_c - 26)

## 3. Jointure ----------------------------------------------------------
traite$site <- ifelse(substr(traite$id_vache, 1, 1) == "M", "MAR", "CEV")
tout <- merge(traite, meteo[, c("site", "date", "thi")], by = c("site", "date"))

## 4. Indicateurs -------------------------------------------------------
print(aggregate(lait_kg ~ site, data = tout, FUN = mean))
print(aggregate(rumination_min ~ site, data = tout, FUN = mean))

jour <- aggregate(lait_kg ~ site + date + thi, data = tout, FUN = mean)
png("lait_thi.png", width = 900, height = 450)
par(mfrow = c(1, 2))
for (s in c("MAR", "CEV")) {
  x <- jour[jour$site == s, ]
  mod <- lm(lait_kg ~ thi, data = x)
  cat(s, ": pente =", round(coef(mod)[2], 3),
      " R2 =", round(summary(mod)$r.squared, 2), "\n")
  plot(x$thi, x$lait_kg, pch = 19, main = s,
       xlab = "THI à 14 h", ylab = "Lait robot (kg/vache/jour)")
  abline(mod)
}
dev.off()

## 5. Alertes conductivité ----------------------------------------------
alerte <- tout[!is.na(tout$conductivite_mscm) & tout$conductivite_mscm > 6,
               c("id_vache", "date", "conductivite_mscm", "lait_kg")]
print(alerte[order(alerte$id_vache, alerte$date), ])

## 6. Lait, taux butyreux et stade de lactation --------------------------
vaches$jours_en_lait <- as.numeric(as.Date("2026-07-01") - as.Date(vaches$date_velage))
lait_vache <- aggregate(lait_kg ~ id_vache, data = tout, FUN = mean)
tb_vache <- aggregate(tb_g_kg ~ id_vache, data = controle, FUN = mean)
bilan <- merge(merge(lait_vache, tb_vache), vaches[, c("id_vache", "jours_en_lait")])
print(round(cor(bilan[, -1]), 2))
