(function () {
  function all(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function norm(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function cell(row, text, cls) { var td = document.createElement('td'); td.textContent = text; if (cls) td.className = cls; row.appendChild(td); }

  /* Links and addresses from config.js */
  var urls = { client: CONFIG.archiveUrl, register: CONFIG.registerUrl, discord: CONFIG.discordUrl };
  all('[data-link]', function (a) {
    var u = urls[a.getAttribute('data-link')];
    if (u) a.href = u; else { a.removeAttribute('href'); a.textContent += ' (coming soon)'; }
  });
  all('[data-version]', function (e) { e.textContent = CONFIG.clientVersion; });
  all('[data-config]', function (e) { e.textContent = 'hostname=' + CONFIG.host + '\nversionURL=' + CONFIG.assetBase + '\nassetURL=' + CONFIG.assetBase; });
  all('[data-source]', function (e) {
    if (!CONFIG.gitUrl) return;
    var a = document.createElement('a'); a.href = CONFIG.gitUrl; a.textContent = 'Browse the source'; e.textContent = ''; e.appendChild(a);
  });

  var script = document.getElementById('linux-script');
  var lines = [
    '#!/usr/bin/env bash',
    'set -euo pipefail',
    'PREFIX="$HOME/.local/share/ptcgo-revival/wine"',
    'URL="' + CONFIG.archiveUrl + '"',
    'HOST="' + CONFIG.host + '"',
    'ASSETS="' + CONFIG.assetBase + '"',
    'command -v wine >/dev/null || { echo "Install Wine first."; exit 1; }',
    'mkdir -p "$PREFIX" && cd "$PREFIX"',
    'export WINEPREFIX="$PREFIX"',
    '[ -f PokemonInstaller.msi ] || curl -L -o PokemonInstaller.msi "$URL"',
    'wine msiexec /i PokemonInstaller.msi',
    'CFG=$(find "$PREFIX/drive_c" -name cake.cfg 2>/dev/null | head -1)',
    '[ -n "$CFG" ] || { echo "cake.cfg not found. Finish the installer, then run this again."; exit 1; }',
    'cp -n "$CFG" "$CFG.bak"',
    'sed -i -e "s|^hostname=[^\\r]*|hostname=$HOST|" -e "s|^versionURL=[^\\r]*|versionURL=$ASSETS|" -e "s|^assetURL=[^\\r]*|assetURL=$ASSETS|" "$CFG"',
    'echo "Done. Edited $CFG (backup: $CFG.bak)"'
  ];
  if (script) script.textContent = lines.join('\n');

  all('[data-copy]', function (btn) {
    btn.addEventListener('click', function () {
      function done(t) { btn.textContent = t; setTimeout(function () { btn.textContent = 'Copy'; }, 1600); }
      try { navigator.clipboard.writeText(document.getElementById(btn.getAttribute('data-copy')).textContent).then(function () { done('Copied'); }, function () { done('Select it'); }); }
      catch (e) { done('Select it'); }
    });
  });

  /* Card search */
  if (window.CARD_DATA) (function () {
    var D = CARD_DATA, q = document.getElementById('cs-q'), sel = document.getElementById('cs-set'),
        meta = document.getElementById('cs-meta'), table = document.getElementById('cs-table'), body = table.tBodies[0];
    D.sets.forEach(function (s, i) { var o = document.createElement('option'); o.value = i; o.textContent = s[1]; sel.appendChild(o); });
    var idx = D.cards.map(function (c) { return norm(c[0]); });
    function run() {
      var term = norm(q.value.trim()), want = sel.value, hits = [];
      body.textContent = ''; table.hidden = true;
      if (term.length < 2) { meta.textContent = 'Type at least 2 letters.'; return; }
      D.cards.forEach(function (c, i) { if (idx[i].indexOf(term) >= 0 && (want === '' || String(c[1]) === want)) hits.push(c); });
      if (!hits.length) { meta.textContent = 'No cards match.'; return; }
      meta.textContent = hits.length.toLocaleString('en-US') + (hits.length === 1 ? ' card found.' : ' cards found.') + (hits.length > 40 ? ' Showing the first 40. Pick a set to narrow it down.' : '');
      hits.slice(0, 40).forEach(function (c) {
        var tr = document.createElement('tr');
        cell(tr, c[0]); cell(tr, D.sets[c[1]][1]); cell(tr, c[2]);
        cell(tr, c[3] ? 'Partly. Missing: ' + c[3].split('; ').join(', ') : 'Yes');
        body.appendChild(tr);
      });
      table.hidden = false;
    }
    q.addEventListener('input', run); sel.addEventListener('change', run); run();
  })();

  /* Set list */
  if (window.SETS) (function () {
    var q = document.getElementById('set-q'), sel = document.getElementById('set-series'),
        count = document.getElementById('set-count'), body = document.getElementById('set-table').tBodies[0], seen = {};
    SETS.forEach(function (s) { if (seen[s[2]]) return; seen[s[2]] = 1; var o = document.createElement('option'); o.textContent = s[2]; sel.appendChild(o); });
    function run() {
      var term = norm(q.value.trim()), n = 0, cards = 0;
      body.textContent = '';
      SETS.forEach(function (s) {
        if (sel.value && s[2] !== sel.value) return;
        if (term && norm(s[1] + ' ' + s[0]).indexOf(term) < 0) return;
        n++; cards += s[4];
        var tr = document.createElement('tr');
        cell(tr, s[1]); cell(tr, s[0], 'wide-only'); cell(tr, s[2], 'wide-only'); cell(tr, s[3]); cell(tr, s[4]); cell(tr, s[5] == null ? 'n/a' : s[5] + '%');
        body.appendChild(tr);
      });
      count.textContent = n + (n === 1 ? ' set, ' : ' sets, ') + cards.toLocaleString('en-US') + ' cards';
    }
    q.addEventListener('input', run); sel.addEventListener('change', run); run();
  })();
})();
