(function () {
  var box = document.getElementById('catalogue');
  var owner = location.hostname.split('.')[0];
  var repo = location.pathname.split('/')[1];
  var enc = function (p) { return p.split('/').map(encodeURIComponent).join('/'); };
  function el(tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; }
  function fail() {
    box.innerHTML = '';
    box.appendChild(el('p', "Liste indisponible (limite de l'API GitHub ou aperçu local). Réessayez dans quelques minutes.", 'mut'));
  }
  fetch('https://api.github.com/repos/' + owner + '/' + repo + '/git/trees/main?recursive=1')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (t) {
      var tds = {};
      t.tree.forEach(function (n) {
        if (n.type !== 'blob' || n.path.indexOf('TD/') !== 0) return;
        var parts = n.path.split('/');
        if (parts.length < 3 || /\.gitkeep$/.test(n.path)) return;
        (tds[parts[1]] = tds[parts[1]] || []).push(n.path);
      });
      var names = Object.keys(tds).sort(function (a, b) { return a.localeCompare(b, 'fr', { numeric: true }); });
      box.innerHTML = '';
      if (!names.length) { box.appendChild(el('p', 'Aucun TD publié pour le moment.', 'mut')); return; }
      names.forEach(function (name) {
        var pre = 'TD/' + name + '/', files = tds[name];
        var card = el('article', null, 'card');
        card.appendChild(el('h3', name));
        var pdf = files.filter(function (p) { var f = p.slice(pre.length); return f.indexOf('/') < 0 && /^01\..*\.pdf$/i.test(f); })[0];
        if (pdf) { var a = el('a', 'Consigne (PDF)', 'pdf'); a.href = enc(pdf); a.target = '_blank'; card.appendChild(a); }
        else { card.appendChild(el('p', 'Consigne PDF non trouvée (nom attendu : 01.….pdf).', 'mut')); }
        var data = files.filter(function (p) { return /^jeux de donn[eé]es?\//i.test(p.slice(pre.length)); });
        if (data.length) {
          var d = el('details'); d.appendChild(el('summary', 'Jeux de données (' + data.length + ' fichiers)'));
          var ul = el('ul');
          data.forEach(function (p) {
            var li = el('li'), a2 = el('a', p.slice(pre.length).replace(/^[^/]+\//, '')); a2.href = enc(p); li.appendChild(a2); ul.appendChild(li);
          });
          d.appendChild(ul); card.appendChild(d);
        }
        box.appendChild(card);
      });
    })
    .catch(fail);
})();
