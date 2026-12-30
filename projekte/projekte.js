// Projekteseite, Deutsch und Englisch: Videos auf Klick, Filter, Karten mit Datum
// Videos: erst der Klick verbindet mit YouTube (schneller, und vorher gehen keine Daten dorthin)
document.querySelectorAll('.video-start').forEach(function (k) {
  k.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + k.dataset.video + '?autoplay=1';
    f.title = k.dataset.titel;
    f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allowFullscreen = true;
    k.replaceWith(f);
    f.focus();
  });
});

// Große Bilder nach dem Laden der Seite gleich mitholen: In der Wischreihe am Handy kämen sie sonst erst beim Hineinwischen
addEventListener('load', function () {
  document.querySelectorAll('.projects img').forEach(function (b) { b.loading = 'eager'; });
});

// Filter: blendet Karten aus, deren data-area nicht passt, und Überschriften ohne Karten. Ohne JavaScript ist alles sichtbar.
// Karten mit data-ab="JJJJ-MM-TT" zeigen sich erst ab diesem Tag (Geschenke, die noch keiner sehen soll).
(function () {
  if (!document.querySelector('.filters')) return; // Artikelseiten nutzen nur die Videos
  var karten = [].filter.call(document.querySelectorAll('[data-area]'), function (k) {
    return !k.dataset.ab || new Date() >= new Date(k.dataset.ab + 'T00:00:00');
  });
  var faecher = document.querySelectorAll('.fach');
  var knoepfe = document.querySelectorAll('.filter');
  function passt(k, was) {
    return was === 'alle' || (was === 'offen' ? 'offen' in k.dataset : k.dataset.area.split(' ').indexOf(was) !== -1);
  }
  function zeige(was) {
    knoepfe.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === was)); });
    karten.forEach(function (k) { k.hidden = !passt(k, was); });
    faecher.forEach(function (f) { f.hidden = !f.querySelector('[data-area]:not([hidden])'); });
    document.querySelector('.projects').scrollLeft = 0;
  }
  knoepfe.forEach(function (b) {
    var zahl = document.createElement('small');
    zahl.textContent = karten.filter(function (k) { return passt(k, b.dataset.filter); }).length;
    b.append(' ', zahl);
    b.addEventListener('click', function () { zeige(b.dataset.filter); });
  });
  document.querySelector('.filters').hidden = false;
  zeige('alle');
})();
