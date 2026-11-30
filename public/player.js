/* Reader-paced player for the CEA v3 presentation.

   There is no clock. The reader advances one passage at a time, and each passage
   is one animation beat in the deck: the player calls deck.__seek(i) when the
   scene changes and deck.__para(k) when the passage changes, and the deck plays
   that beat once. Hooks the deck exposes (same-origin iframe):
     __seek(i)  show state i from its first beat
     __state()  the state on screen        __beat()  the beat on screen
     __para(k)  play beat k of the current state

   Everything is scoped to a [data-sp="root"] element, and keyboard shortcuts
   apply only while focus is inside the player, so it can sit inside another
   site's page. The position is kept in the URL hash (#scene.passage). */
(function () {
  'use strict';

  var T = window.READER.states;
  var root = document.querySelector('[data-sp="root"]');
  var $ = function (name) { return root.querySelector('[data-sp="' + name + '"]'); };
  var frame = $('deck'), box = $('stage');
  var now = $('now'), pos = $('pos'), title = $('title'), track = $('track'), jump = $('jump'), prose = $('prose');
  var prevBtn = $('prev'), nextBtn = $('next');

  var deck = null, cur = 0, on = 0;
  var flat = [];                       // every passage in order: [state, passage]
  T.forEach(function (s, i) { s.paragraphs.forEach(function (_, k) { flat.push([i, k]); }); });
  var indexOf = function (i, k) { for (var n = 0; n < flat.length; n++) if (flat[n][0] === i && flat[n][1] === k) return n; return 0; };

  /* ---- scale the 1920x1080 deck viewport to the stage box --------------- */
  function fitDeck() { box.style.setProperty('--sp-s', box.clientWidth / 1920); }
  if (window.ResizeObserver) new ResizeObserver(fitDeck).observe(box);
  else addEventListener('resize', fitDeck);
  fitDeck();

  /* ---- static UI -------------------------------------------------------- */
  T.forEach(function (s, i) {
    var seg = document.createElement('i');
    seg.style.flex = s.paragraphs.length;
    seg.title = (i + 1) + '. ' + s.label;
    s.paragraphs.forEach(function (_, k) {
      var b = document.createElement('b');
      b.addEventListener('click', function (e) { e.stopPropagation(); go(i, k); });
      seg.appendChild(b);
    });
    track.appendChild(seg);

    var o = document.createElement('option');
    o.value = i; o.textContent = (i + 1) + '. ' + s.label;
    jump.appendChild(o);

    var h = document.createElement('h3');
    h.textContent = (i + 1) + '. ' + s.label;
    prose.appendChild(h);
    s.paragraphs.forEach(function (p, k) {
      var el = document.createElement('p');
      el.textContent = p;
      el.dataset.i = i; el.dataset.k = k;
      el.addEventListener('click', function () {
        if (String(window.getSelection && getSelection())) return;   // selecting text should not navigate
        go(i, k); root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      prose.appendChild(el);
    });
  });

  /* ---- navigation ------------------------------------------------------- */
  function go(i, k) {
    i = Math.max(0, Math.min(T.length - 1, i));
    k = Math.max(0, Math.min(T[i].paragraphs.length - 1, k || 0));
    var changed = i !== cur;
    cur = i; on = k;
    if (deck) {
      if (changed || deck.__state() !== i) deck.__seek(i);
      deck.__para(k);
    }
    render();
  }
  function step(d) {
    var n = indexOf(cur, on) + d;
    if (n < 0 || n >= flat.length) return;
    go(flat[n][0], flat[n][1]);
  }

  prevBtn.addEventListener('click', function () { step(-1); });
  nextBtn.addEventListener('click', function () { step(1); });
  $('restart').addEventListener('click', function () { go(0, 0); });
  jump.addEventListener('change', function (e) { go(+e.target.value, 0); });

  root.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest('select, summary')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === '.') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === ',') { e.preventDefault(); step(-1); }
  });

  /* ---- rendering -------------------------------------------------------- */
  function render() {
    var s = T[cur], n = indexOf(cur, on);
    jump.value = cur;
    title.textContent = s.label;
    pos.textContent = 'Scene ' + (cur + 1) + ' of ' + T.length +
      (s.paragraphs.length > 1 ? ' · passage ' + (on + 1) + ' of ' + s.paragraphs.length : '');
    now.innerHTML = '';
    var p = document.createElement('p');
    p.textContent = s.paragraphs[on];
    now.appendChild(p);
    $('count').textContent = 'Scene ' + (cur + 1) + ', passage ' + (on + 1);
    prevBtn.disabled = n === 0;
    nextBtn.disabled = n === flat.length - 1;
    var bs = track.querySelectorAll('b');
    for (var j = 0; j < bs.length; j++) bs[j].className = j < n ? 'sp-done' : j === n ? 'sp-cur' : '';
    var ps = prose.querySelectorAll('p');
    for (var q = 0; q < ps.length; q++) ps[q].classList.toggle('sp-on', +ps[q].dataset.i === cur && +ps[q].dataset.k === on);
    if (history.replaceState) history.replaceState(null, '', '#' + (cur + 1) + '.' + (on + 1));
  }

  /* a visitor clicked or keyed inside the deck: follow it */
  setInterval(function () {
    if (!deck) return;
    var si = deck.__state(), b = deck.__beat();
    if (si !== cur || b !== on) { cur = si; on = Math.max(0, Math.min(b, T[si].paragraphs.length - 1)); render(); }
  }, 250);

  function fromHash() {
    var m = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash);
    return m ? [+m[1] - 1, m[2] ? +m[2] - 1 : 0] : [0, 0];
  }

  addEventListener('hashchange', function () { var h = fromHash(); if (deck) go(h[0], h[1]); });

  /* ---- boot ------------------------------------------------------------- */
  function attach() {
    var w;
    try { w = frame.contentWindow; if (!w.__seek) throw 0; }
    catch (err) {
      now.innerHTML = '<p class="sp-empty">The player cannot reach the deck. Open this page through a web server (see README), not by double-clicking the file.</p>';
      return;
    }
    if (!w.__deckReady) { setTimeout(attach, 150); return; }
    setTimeout(function () { deck = w; var h = fromHash(); cur = -1; go(h[0], h[1]); }, 600);
  }
  if (frame.contentDocument && frame.contentDocument.readyState === 'complete' && frame.contentWindow.__deckReady) attach();
  else frame.addEventListener('load', attach);

  var h0 = fromHash(); cur = Math.max(0, Math.min(T.length - 1, h0[0])); on = 0; render();
})();
