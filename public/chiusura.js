// Avviso chiusura feste 2026/27. Compare solo nei giorni di chiusura (ora italiana), una volta per visita, poi si spegne da solo.
// Dal 7 gennaio 2027 il file e il suo <script> si possono togliere.
(function () {
  var PERIODI = [
    { dal: '2026-12-24', al: '2026-12-27', testo: ['Siamo chiusi dal 24 al 27 dicembre. <b>Riapriamo lunedì 28 dicembre alle 9.</b>', 'Saremo chiusi anche dal 31 dicembre al 6 gennaio, con riapertura giovedì 7 gennaio.'] },
    { dal: '2026-12-31', al: '2027-01-06', testo: ['Siamo chiusi dal 31 dicembre al 6 gennaio. <b>Riapriamo giovedì 7 gennaio alle 9.</b>'] }
  ];
  var oggi = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });
  var p = PERIODI.filter(function (x) { return x.dal <= oggi && oggi <= x.al; })[0];
  if (!p) return;
  var K = 'chiusura-feste-' + p.dal;
  try { if (sessionStorage.getItem(K)) return; } catch (e) {}
  var me = document.currentScript, col = (me && me.dataset.colore) || '#e30613', txt = (me && me.dataset.testo) || '#fff';
  function apri() {
    var prima = document.activeElement, d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(13,13,15,.6);display:grid;place-items:center;padding:16px;font-family:inherit';
    d.innerHTML = '<div role="dialog" aria-modal="true" aria-labelledby="chf-t" style="position:relative;box-sizing:border-box;width:100%;max-width:420px;background:#fff;color:#18181b;border-radius:18px;padding:28px 24px 22px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.35);border-top:5px solid ' + col + '">' +
      '<button type="button" data-x aria-label="Chiudi avviso" style="position:absolute;top:4px;right:6px;width:44px;height:44px;background:none;border:0;font-size:26px;line-height:1;color:#52525b;cursor:pointer">×</button>' +
      '<div aria-hidden="true" style="font-size:38px;line-height:1">🎄</div>' +
      '<p id="chf-t" style="margin:12px 0 10px;font-size:21px;font-weight:700;line-height:1.3;color:#18181b">Chiusi per le feste</p>' +
      p.testo.concat('Puoi scriverci lo stesso su WhatsApp: ti rispondiamo alla riapertura. Buone feste!').map(function (t) { return '<p style="margin:0 0 10px;font-size:16px;line-height:1.5;color:#3f3f46">' + t + '</p>'; }).join('') +
      '<button type="button" data-ok style="margin-top:8px;width:100%;min-height:48px;border:0;border-radius:12px;font:inherit;font-size:16px;font-weight:700;cursor:pointer;background:' + col + ';color:' + txt + '">Ho capito</button></div>';
    function chiudi() {
      d.remove(); document.removeEventListener('keydown', tasto);
      try { sessionStorage.setItem(K, '1'); } catch (e) {}
      if (prima && prima.focus) prima.focus({ preventScroll: true });
    }
    function tasto(e) { if (e.key === 'Escape') chiudi(); }
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-x],[data-ok]')) chiudi(); });
    document.addEventListener('keydown', tasto);
    document.body.appendChild(d);
    d.querySelector('[data-ok]').focus({ preventScroll: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apri); else apri();
})();
