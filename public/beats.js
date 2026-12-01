/* Beats bridge for the CEA deck inside the Sandia player.

   The Sandia player tells the deck only when the page changes (__seek). In this deck each passage is
   one animation beat, so when the player's current passage changes within a page, this plays the
   matching beat with the deck's own hook, __para(k). It acts only on a change of passage, so a visitor
   clicking inside the deck is not pulled back. */
(function () {
  'use strict';
  var root = document.querySelector('[data-sp="root"]');
  var frame = root.querySelector('[data-sp="deck"]'), jump = root.querySelector('[data-sp="jump"]');
  var prose = root.querySelector('[data-sp="prose"]');
  var lastPage = -1, lastK = -1;
  setInterval(function () {
    var d; try { d = frame.contentWindow; if (!d.__deckReady || !d.__para) return; } catch (e) { return; }
    var page = +jump.value, ps = prose.querySelectorAll('p:not(.sp-empty)'), k = 0;
    for (var i = 0; i < ps.length; i++) if (ps[i].classList.contains('sp-on')) k = i;
    if (page !== lastPage) { lastPage = page; lastK = k; if (k > 0 && d.__state() === page) d.__para(k); return; }
    if (k !== lastK) { lastK = k; if (d.__state() === page) d.__para(k); }
  }, 120);
})();
