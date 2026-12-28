// Boutons « Le TD » et « Le jeu ». Le cadre masqué reste chargé : on retrouve le TD là où on l'a laissé.
(function () {
  var boutons = document.querySelectorAll('[data-cadre]');
  var seul = document.getElementById('seul');
  function montrer(id) {
    boutons.forEach(function (b) {
      var choisi = b.dataset.cadre === id, cadre = document.getElementById(b.dataset.cadre);
      b.setAttribute('aria-pressed', choisi);
      cadre.hidden = !choisi;
      if (choisi) seul.href = cadre.src;
    });
  }
  boutons.forEach(function (b) {
    b.addEventListener('click', function () { montrer(b.dataset.cadre); });
  });
  // L'adresse interactif/td1/#jeu ouvre directement le jeu
  if (location.hash === '#jeu' && document.getElementById('jeu')) montrer('jeu');
})();
