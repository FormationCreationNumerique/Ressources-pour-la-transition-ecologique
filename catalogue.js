(function () {
  var box = document.getElementById('catalogue');
  var owner = location.hostname.split('.')[0];
  var repo = location.pathname.split('/')[1];
  var LABELS = { gpn: 'BTS GPN', acs: "BTS ACS'Agri", bac: 'Bac pro', agro: 'Agropastoralisme', clim: 'Transitions climatiques', sig: 'SIG et numérique' };
  var state = { f: 'all', h: 'all' };
  var enc = function (p) { return p.split('/').map(encodeURIComponent).join('/'); };
  function el(tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; }
  function list(s) { return (s || '').toLowerCase().split(/[,;\s]+/).filter(Boolean); }

  // Lit l'en-tête "---  clé: valeur  ---" d'un README.md
  function parseMeta(txt) {
    var m = txt.replace(/^﻿/, '').match(/^---\s*\r?\n([\s\S]*?)\r?\n---/), meta = {};
    if (!m) return meta;
    m[1].split(/\r?\n/).forEach(function (l) {
      var i = l.indexOf(':'); if (i < 1) return;
      meta[l.slice(0, i).trim().toLowerCase()] = l.slice(i + 1).trim();
    });
    return meta;
  }

  function applyFilters() {
    var n = 0;
    box.querySelectorAll('article').forEach(function (c) {
      var okf = state.f === 'all' || c.dataset.f.split(' ').indexOf(state.f) > -1;
      var okh = state.h === 'all' || c.dataset.h.split(' ').indexOf(state.h) > -1;
      c.hidden = !(okf && okh); if (!c.hidden) n++;
    });
    var none = document.getElementById('aucun');
    if (none) none.hidden = n > 0;
  }
  document.querySelectorAll('.filters').forEach(function (g) {
    g.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        state[g.dataset.k] = b.dataset.v; applyFilters();
      });
    });
  });

  // Version interactive : le fichier interactif/td1/cours.md donne un bouton sur la fiche du TD 1.
  // Le bouton ouvre interactif/td1/index.html si cette page existe, sinon le cours directement dans LiaScript.
  function interactif(name, cours, pages) {
    var n = (name.match(/^TD\s*(\d+)/i) || [])[1];
    if (n && pages[n]) return enc(pages[n]);
    return n && cours[n] ? 'https://liascript.github.io/course/?' + location.origin + '/' + repo + '/' + enc(cours[n]) : '';
  }

  function fail() {
    box.innerHTML = '';
    var p = el('p', "Liste indisponible (limite de l'API GitHub ou aperçu local). Réessayez dans quelques minutes. ", 'mut');
    var a = el('a', 'Voir les TD sur GitHub'); a.href = 'https://github.com/' + owner + '/' + repo + '/tree/main/TD'; p.appendChild(a); box.appendChild(p);
  }

  // Bouton « Demander le corrigé ». L'adresse n'est écrite en clair nulle part :
  // elle est recomposée seulement quand un visiteur clique, pour limiter le spam.
  var A = [121, 118, 122, 101, 126, 122, 57, 116, 126, 101, 114, 115, 114, 101, 113], B = [101, 113, 57, 126, 101, 112, 118, 116, 98, 115, 114];
  function lire(t) { return t.slice().reverse().map(function (n) { return String.fromCharCode(n ^ 23); }).join(''); }
  function corrige(titre) {
    var zone = el('div', null, 'corrige');
    zone.appendChild(el('p', 'Corrigé disponible sur demande pour les enseignants.', 'meta'));
    var bt = el('button', 'Demander le corrigé'); bt.type = 'button';
    var rep = el('p', null, 'meta'); rep.setAttribute('aria-live', 'polite');
    zone.appendChild(bt); zone.appendChild(rep);
    bt.addEventListener('click', function (ev) {
      if (!ev.isTrusted) return;
      var adr = lire(A) + String.fromCharCode(64) + lire(B);
      var corps = ['Bonjour,', '', 'Je souhaite recevoir le corrigé du TD « ' + titre + ' ».', '', 'Nom :', 'Établissement :', 'Matière enseignée :', 'Classe concernée :', '', 'Merci,'].join('\r\n');
      rep.textContent = "Si votre messagerie ne s'ouvre pas, écrivez depuis votre adresse professionnelle à : ";
      rep.appendChild(el('strong', adr));
      location.href = 'mailto:' + adr + '?subject=' + encodeURIComponent('Demande de corrigé : ' + titre) + '&body=' + encodeURIComponent(corps);
    });
    return zone;
  }

  // Les PDF affichés sur les fiches, reconnus au début de leur nom.
  // Ils doivent être à la racine du dossier du TD : un PDF rangé dans un sous-dossier n'est pas affiché.
  var PDFS = [
    { lien: 'Cours (PDF)', debut: /^(00\.|\d+ - cours)/i },
    { lien: 'Consigne (PDF)', debut: /^(01\.|\d+ - td)/i, attendu: '01.….pdf ou 2 - TD ….pdf' },
    { lien: 'Fiche pour les collègues (PDF)', debut: /^04\./ }
  ];

  function buildCard(name, files, meta, lien) {
    var pre = 'TD/' + name + '/';
    var card = el('article', null, 'card');
    card.dataset.f = list(meta.filieres).join(' ');
    card.dataset.h = list(meta.themes).join(' ');
    var chips = el('div', null, 'chips');
    list(meta.filieres).concat(list(meta.themes)).forEach(function (k) { chips.appendChild(el('span', LABELS[k] || k, 'chip')); });
    var num = (name.match(/^TD\s*\d+/i) || [''])[0];
    var haut = [num, meta.statut, meta.duree].filter(Boolean).join(' · ');
    if (haut) card.appendChild(el('span', haut, 'st'));
    card.appendChild(el('h3', meta.titre || name));
    if (chips.childNodes.length) card.appendChild(chips);
    if (meta.description) card.appendChild(el('p', meta.description));
    if (meta.epa3) card.appendChild(el('p', 'EPA3 : ' + meta.epa3, 'meta'));
    if (!meta.duree && !meta.epa3) card.appendChild(el('p', 'Fiche descriptive manquante : ajouter un README.md dans le dossier du TD.', 'meta'));
    var actions = el('p', null, 'actions'); card.appendChild(actions);
    if (lien) { var v = el('a', 'Version interactive', 'bouton'); v.href = lien; if (/^https/.test(lien)) { v.target = '_blank'; v.rel = 'noopener'; } actions.appendChild(v); }
    PDFS.forEach(function (type) {
      var pdf = files.filter(function (p) { var f = p.slice(pre.length); return f.indexOf('/') < 0 && /\.pdf$/i.test(f) && type.debut.test(f); })[0];
      if (pdf) { var a = el('a', type.lien, 'pdf'); a.href = enc(pdf); a.target = '_blank'; a.rel = 'noopener'; actions.appendChild(a); }
      else if (type.attendu) card.appendChild(el('p', 'Consigne PDF non trouvée (nom attendu : ' + type.attendu + ').', 'meta'));
    });
    var docx = files.filter(function (p) { var f = p.slice(pre.length); return f.indexOf('/') < 0 && /^01\..*\.docx$/i.test(f); })[0];
    if (docx) { var w = el('a', 'Consigne (Word)', 'pdf'); w.href = enc(docx); actions.appendChild(w); }
    if (/^oui$/i.test(meta.corrige || '')) card.appendChild(corrige(meta.titre || name));
    var data = files.filter(function (p) { return /^jeux de donn[eé]es?\//i.test(p.slice(pre.length).normalize('NFC')); });
    if (data.length) {
      var d = el('details'); d.appendChild(el('summary', 'Jeux de données (' + data.length + ' fichiers)'));
      var ul = el('ul');
      data.forEach(function (p) {
        var li = el('li'), a2 = el('a', p.slice(pre.length).replace(/^[^/]+\//, '')); a2.href = enc(p); li.appendChild(a2); ul.appendChild(li);
      });
      d.appendChild(ul); card.appendChild(d);
    }
    return card;
  }

  fetch('https://api.github.com/repos/' + owner + '/' + repo + '/git/trees/main?recursive=1')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (t) {
      var tds = {}, cours = {}, pages = {};
      t.tree.forEach(function (n) {
        var c = n.path.match(/^interactif\/td(\d+)\/cours\.md$/i); if (c) cours[c[1]] = n.path;
        var i = n.path.match(/^interactif\/td(\d+)\/index\.html$/i); if (i) pages[i[1]] = n.path;
        if (n.type !== 'blob' || n.path.indexOf('TD/') !== 0) return;
        var parts = n.path.split('/');
        if (parts.length < 3 || /\.gitkeep$/.test(n.path)) return;
        (tds[parts[1]] = tds[parts[1]] || []).push(n.path);
      });
      var names = Object.keys(tds).sort(function (a, b) { return a.localeCompare(b, 'fr', { numeric: true }); });
      box.innerHTML = '';
      if (!names.length) { box.appendChild(el('p', 'Aucun TD publié pour le moment.', 'mut')); return; }
      return Promise.all(names.map(function (name) {
        var files = tds[name], pre = 'TD/' + name + '/';
        var rd = files.filter(function (p) { return p.slice(pre.length).toLowerCase() === 'readme.md'; })[0];
        var metaP = rd ? fetch(enc(rd)).then(function (r) { return r.ok ? r.text() : ''; }).then(parseMeta).catch(function () { return {}; }) : Promise.resolve({});
        return metaP.then(function (meta) { return /^non$/i.test(meta.accueil || '') ? null : buildCard(name, files, meta, interactif(name, cours, pages)); });
      })).then(function (cards) {
        // "accueil: non" dans le README.md d'un TD le retire de cette page, sans toucher à ses fichiers
        cards = cards.filter(Boolean);
        box.classList.toggle('deux', cards.length === 4); // 4 TD : deux lignes de deux
        // Les filtres ne s'affichent qu'à partir de 5 TD
        document.querySelectorAll('.filters').forEach(function (f) { f.hidden = cards.length < 5; });
        cards.forEach(function (c) { box.appendChild(c); });
        var none = el('p', 'Aucun TD ne correspond à ces filtres.', 'mut'); none.id = 'aucun'; none.hidden = true; box.appendChild(none);
        applyFilters();
      });
    })
    .catch(fail);
})();
