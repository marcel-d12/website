// Termine: freie Zeiten holen, Tag und Uhrzeit wählen, buchen oder anfragen. Eingebunden auf /termin/ und /en/meeting/.
(function () {
  'use strict';

  // Adresse des Google-Skripts (werkzeug/termine.gs). Solange hier nichts steht, geht die Terminseite nicht online (build.py).
  var SKRIPT = 'https://script.google.com/macros/s/AKfycbyzj53kg-Zz31w-9vhNCG6qNjfTxlZd7IA-k_X6pWoJjDEyGJw0-IQ_H59OrSIcZMMvBQ/exec';

  var ADRESSE = ['marcel.horstmann98', 'gmail.com'].join('@');
  var EN = document.documentElement.lang === 'en', CODE = new URLSearchParams(location.search).get('k') || '';
  var T = EN ? {
    buchenTitel: 'Pick a time', buchenText: 'You have a personal link: choose a time and it goes straight into my calendar.',
    laedt: 'Checking my calendar …', leer: 'Nothing free in the next three weeks. Write to me and we will find something.',
    berlin: 'Times in Berlin time.', zone: 'Times in your time zone: ', minuten: ' minutes', waehlen: 'Pick a time first, please.',
    frei: function (n) { return n === 1 ? '1 time free' : n + ' times free'; },
    senden: { buchen: 'Book this time', anfragen: 'Request this time' }, laeuft: 'One moment …',
    hinweis: { buchen: 'You will get a confirmation from my email address and a calendar invitation.', anfragen: 'It is only a request for now. As soon as I confirm, you will get an email from me and a calendar invitation.' },
    stempel: { buchen: 'booked', anfragen: 'requested' }, fertig: { buchen: 'See you then!', anfragen: 'Got your request!' },
    fertigText: { buchen: 'The time is in my calendar. Confirmation and invitation are on their way to ', anfragen: 'It counts once I confirm it. You will then hear from me at ' },
    umrechnung: function (hier, berlin) { return hier + ' in your time zone is ' + berlin + ' in Berlin. My email uses Berlin time, the invitation shows yours.'; },
    spam: 'Nothing there after a few minutes? Then have a look in your spam folder.',
    fehler: { titel: 'That did not work.', '': 'Your details are still in the form. Please try again later or send me an email.',
      weg: 'Someone was faster, that time has just been taken. Your details are still there, please pick another one.', voll: 'A lot of requests are coming in right now. Please try again in an hour or send me an email.',
      angaben: 'Something is missing or your email address has a typo.', telefon: 'Please give me a phone number I can call you on.' },
    zu: { titel: 'This link no longer works.', link: 'It has expired or is incomplete. You can request a time without a link, or write to me.', benutzt: 'A time has already been booked with it. To move it, just reply to the confirmation.' },
    kaputt: { titel: 'My calendar is not answering.', text: 'Please try again in a moment, or send me two or three times that suit you.' },
    ohneLink: 'Request a time', nochmal: 'Try again', perMail: 'Send by email', betreff: 'Finding a time', mail: 'Hi Marcel,\n\nI would like to talk to you about:\n\nThese times would suit me:\n\nBest regards\n'
  } : {
    buchenTitel: 'Such dir eine Zeit aus', buchenText: 'Du hast einen persönlichen Link: Zeit wählen, und sie steht direkt in meinem Kalender.',
    laedt: 'Ich schaue in meinen Kalender …', leer: 'In den nächsten drei Wochen ist nichts frei. Schreib mir, dann finden wir etwas.',
    berlin: 'Uhrzeiten in Berliner Zeit.', zone: 'Uhrzeiten in deiner Zeitzone: ', minuten: ' Minuten', waehlen: 'Bitte erst eine Uhrzeit wählen.',
    frei: function (n) { return n === 1 ? '1 Zeit frei' : n + ' Zeiten frei'; },
    senden: { buchen: 'Termin buchen', anfragen: 'Termin anfragen' }, laeuft: 'Einen Moment …',
    hinweis: { buchen: 'Du bekommst eine Bestätigung von meiner Mailadresse und eine Kalendereinladung.', anfragen: 'Das ist erst eine Anfrage. Sobald ich bestätige, bekommst du eine Mail von mir und eine Kalendereinladung.' },
    stempel: { buchen: 'eingetragen', anfragen: 'angefragt' }, fertig: { buchen: 'Bis dann!', anfragen: 'Anfrage ist da!' },
    fertigText: { buchen: 'Der Termin steht in meinem Kalender. Bestätigung und Einladung gehen gerade an ', anfragen: 'Der Termin gilt, sobald ich ihn bestätige. Dann melde ich mich an ' },
    umrechnung: function (hier, berlin) { return hier + ' Uhr bei dir ist ' + berlin + ' Uhr in Berlin. Meine Mail nennt die Berliner Zeit, die Einladung deine.'; },
    spam: 'Nach ein paar Minuten nichts da? Dann schau bitte in den Spam-Ordner.',
    fehler: { titel: 'Das hat leider nicht geklappt.', '': 'Deine Angaben stehen noch im Formular. Versuch es später noch einmal oder schreib mir eine Mail.',
      weg: 'Da war jemand schneller, die Zeit ist gerade weg. Deine Angaben stehen noch da, such dir bitte eine andere aus.', voll: 'Gerade kommen sehr viele Anfragen. Versuch es in einer Stunde noch einmal oder schreib mir eine Mail.',
      angaben: 'Es fehlt etwas, oder in deiner Mailadresse ist ein Tippfehler.', telefon: 'Bitte gib mir eine Nummer, unter der ich dich anrufen kann.' },
    zu: { titel: 'Dieser Link geht nicht mehr.', link: 'Er ist abgelaufen oder unvollständig. Du kannst einen Termin auch ohne Link anfragen oder mir schreiben.', benutzt: 'Damit wurde schon ein Termin gebucht. Zum Verschieben antworte einfach auf die Bestätigung.' },
    kaputt: { titel: 'Mein Kalender antwortet gerade nicht.', text: 'Versuch es gleich noch einmal, oder schick mir zwei, drei Zeiten, die dir passen.' },
    ohneLink: 'Termin anfragen', nochmal: 'Noch einmal versuchen', perMail: 'Per Mail schreiben', betreff: 'Terminvorschlag', mail: 'Hallo Marcel,\n\nich würde gern mit dir sprechen über:\n\nDiese Zeiten passen mir:\n\nViele Grüße\n'
  };
  var SPRACHE = EN ? 'en-GB' : 'de-DE';
  function el(id) { return document.getElementById(id); }
  function form(d, o) { return new Intl.DateTimeFormat(SPRACHE, o).format(d); }
  function neu(tag, klasse, text) { var e = document.createElement(tag); if (klasse) e.className = klasse; if (text) e.textContent = text; return e; }
  function mailto() { return 'mailto:' + ADRESSE + '?subject=' + encodeURIComponent(T.betreff) + '&body=' + encodeURIComponent(T.mail.replace(/\n/g, '\r\n')); }

  var karte = el('wand'), blatt = el('monat'), uhr = el('uhrzeiten'), stand = el('stand'), f = el('formular'), feld = f.elements, knopf = f.querySelector('[type=submit]'), meldung = el('meldung');
  var art = 'anfragen', dauer = 30, tage = {}, gewaehlt = '', start = Date.now(), abruf = 0;
  karte.hidden = false;

  if (CODE) {
    art = 'buchen';
    el('termin').textContent = T.buchenTitel;
    el('einleitung').textContent = T.buchenText;
    el('dauer').hidden = true;
  }
  knopf.textContent = T.senden[art];
  el('hinweis').textContent = T.hinweis[art];

  // ---- Zeiten holen und als Monatsblatt zeigen ----
  function schluessel(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }

  function hole() {
    var nummer = ++abruf, frage = new URLSearchParams({ zeiten: '1' }), stopp = new AbortController(), wecker = setTimeout(function () { stopp.abort(); }, 25000);
    if (CODE) frage.set('k', CODE); else frage.set('dauer', dauer);
    stand.textContent = T.laedt; stand.hidden = false;
    karte.classList.add('laedt');
    return fetch(SKRIPT + '?' + frage, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: stopp.signal })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (nummer !== abruf) return; // inzwischen eine andere Dauer gewählt
        if (!r.ok) { zu(T.zu.titel, T.zu[r.grund] || T.zu.link, r.grund === 'benutzt' ? '' : 'link'); return; }
        dauer = r.dauer;
        el('laenge').textContent = (r.titel ? r.titel + ', ' : '') + r.dauer + T.minuten;
        tage = {};
        r.zeiten.forEach(function (iso) {
          var d = new Date(iso), k = schluessel(d);
          // Übergang, bis das Google-Skript neu bereitgestellt ist: werktags nichts vor 17 Uhr in Berlin
          var berlin = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', hourCycle: 'h23' }).format(d);
          if (!/^Sat/.test(berlin) && Number(berlin.slice(-2)) < 17) return;
          (tage[k] = tage[k] || []).push(d);
        });
        zeichne();
      })
      .catch(function () { if (nummer === abruf) zu(T.kaputt.titel, T.kaputt.text, 'nochmal'); })
      .then(function () { clearTimeout(wecker); if (nummer === abruf) karte.classList.remove('laedt'); });
  }

  function zeichne() {
    var alle = Object.keys(tage).sort();
    blatt.textContent = ''; uhr.textContent = '';
    f.hidden = !alle.length;
    if (!alle.length) { stand.textContent = T.leer; gewaehlt = ''; return; }
    stand.hidden = true;
    if (!tage[gewaehlt]) gewaehlt = alle[0];

    var erster = new Date(alle[0] + 'T12:00:00'), letzter = new Date(alle[alle.length - 1] + 'T12:00:00'), monate = [erster, letzter].map(function (d) { return form(d, { month: 'long' }); });
    el('monatsname').textContent = (monate[0] === monate[1] ? monate[0] : monate[0] + ' / ' + monate[1]) + ' ' + letzter.getFullYear();
    var d = new Date(erster); d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    for (var i = 0; i < 7; i++) { var kopf = neu('span', 'wt', form(new Date(2024, 0, 1 + i), { weekday: 'short' }).slice(0, EN ? 3 : 2)); kopf.setAttribute('aria-hidden', 'true'); blatt.append(kopf); }
    do {
      for (i = 0; i < 7; i++, d.setDate(d.getDate() + 1)) {
        var k = schluessel(d);
        if (!tage[k]) { var leer = neu('span', 'tag', String(d.getDate())); leer.setAttribute('aria-hidden', 'true'); blatt.append(leer); continue; }
        var l = neu('label', 'tag tag-frei'), r = neu('input'), zahl = neu('span', 'tag-zahl', String(d.getDate()));
        r.type = 'radio'; r.name = 'tag'; r.value = k; r.checked = k === gewaehlt;
        r.setAttribute('aria-label', form(d, { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + T.frei(tage[k].length));
        r.addEventListener('change', function (e) { gewaehlt = e.target.value; stunden(); });
        l.append(r, zahl); blatt.append(l);
      }
    } while (d <= letzter);
    stunden();
  }

  function stunden() {
    var liste = tage[gewaehlt] || [];
    el('tagname').textContent = form(liste[0], { weekday: 'long', day: 'numeric', month: 'long' });
    uhr.textContent = '';
    liste.forEach(function (d) {
      var l = neu('label'), r = neu('input');
      r.type = 'radio'; r.name = 'start'; r.value = d.toISOString(); r.required = true;
      l.append(r, neu('span', '', form(d, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }))); uhr.append(l);
    });
    var zone = Intl.DateTimeFormat().resolvedOptions().timeZone, wie = { hour: '2-digit', minute: '2-digit', day: '2-digit' };
    var gleich = form(liste[0], wie) === form(liste[0], Object.assign({ timeZone: 'Europe/Berlin' }, wie));
    el('zone').textContent = gleich ? T.berlin : T.zone + zone.replace(/_/g, ' ') + '.';
  }

  el('dauer').addEventListener('change', function (e) { dauer = Number(e.target.value); hole(); });
  f.addEventListener('change', function (e) {
    if (e.target.name !== 'ort') return;
    var tel = e.target.value === 'telefon';
    el('nummer').hidden = !tel; feld.telefon.required = tel;
    if (tel) feld.telefon.focus();
  });

  // ---- Meldungen ----
  function sag(titel, text, wege) {
    meldung.className = 'meldung'; meldung.textContent = '';
    meldung.append(neu('h2', '', titel)); if (text) meldung.append(neu('p', '', text));
    if (wege && wege.length) { var w = neu('p', 'meldung-wege'); w.append.apply(w, wege); meldung.append(w); }
    meldung.hidden = false; meldung.focus();
    karte.scrollIntoView({ block: 'start' });
  }
  function mailLink(klasse) { var a = neu('a', klasse, T.perMail); a.href = mailto(); return a; }

  /** Hier geht es nicht weiter: Kalender und Formular weg, dafür ein anderer Weg. */
  function zu(titel, text, wohin) {
    var wege = [], a;
    if (wohin === 'link') { a = neu('a', 'button', T.ohneLink); a.href = location.pathname; wege.push(a, mailLink('knopf-leise')); }
    else if (wohin === 'nochmal') { a = neu('button', 'button', T.nochmal); a.type = 'button'; a.addEventListener('click', function () { meldung.hidden = true; el('auswahl').hidden = false; hole(); }); wege.push(a, mailLink('knopf-leise')); }
    el('auswahl').hidden = true; f.hidden = true;
    sag(titel, text, wege);
  }

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var iso = feld.start && (feld.start.value || '');
    if (!iso) { sag(T.waehlen); return; }
    var daten = new URLSearchParams({
      start: iso, name: feld.name.value.trim(), mail: feld.mail.value.trim(), ort: feld.ort.value, telefon: feld.telefon.value.trim(), thema: feld.thema.value.trim(),
      webseite: feld.webseite.value, dauer_s: Math.round((Date.now() - start) / 1000), sprache: EN ? 'en' : 'de'
    });
    if (CODE) daten.set('k', CODE); else daten.set('dauer', dauer);
    var stopp = new AbortController(), wecker = setTimeout(function () { stopp.abort(); }, 40000);
    knopf.disabled = true; knopf.textContent = T.laeuft; meldung.hidden = true;
    fetch(SKRIPT, { method: 'POST', body: daten, credentials: 'omit', referrerPolicy: 'no-referrer', signal: stopp.signal })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (r.ok) { fertig(new Date(iso), feld.mail.value.trim()); return; }
        if (r.grund === 'link' || r.grund === 'benutzt') { zu(T.zu.titel, T.zu[r.grund], r.grund === 'link' ? 'link' : ''); return; }
        sag(T.fehler.titel, T.fehler[r.grund] || T.fehler[''], r.grund === 'weg' || r.grund === 'angaben' || r.grund === 'telefon' ? [] : [mailLink('button')]);
        if (r.grund === 'weg') hole();
      })
      .catch(function () { sag(T.fehler.titel, T.fehler[''], [mailLink('button')]); })
      .then(function () { clearTimeout(wecker); knopf.disabled = false; knopf.textContent = T.senden[art]; });
  });

  /** Das gewählte Kalenderblatt, abgerissen und gestempelt. */
  function fertig(d, mail) {
    var zeit = { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }, hier = form(d, zeit), berlin = form(d, Object.assign({ timeZone: 'Europe/Berlin' }, zeit));
    el('auswahl').hidden = true; f.hidden = true; el('einleitung').hidden = true;
    el('termin').textContent = T.fertig[art];
    var zettel = neu('div', 'zettel'), text = neu('div', 'zettel-text'), p = neu('p', '', T.fertigText[art]);
    zettel.append(neu('span', 'zettel-wt', form(d, { weekday: 'long' })), neu('span', 'zettel-tag', String(d.getDate())), neu('span', 'zettel-monat', form(d, { month: 'long' })),
      neu('span', 'zettel-zeit', hier + (EN ? '' : ' Uhr')), neu('span', 'poststempel', T.stempel[art]));
    p.append(neu('strong', '', mail), '.');
    text.append(p);
    if (hier !== berlin) text.append(neu('p', 'karte-klein', T.umrechnung(hier, berlin)));
    if (art === 'buchen') text.append(neu('p', 'karte-klein', T.spam));
    meldung.className = 'meldung meldung-fertig'; meldung.textContent = '';
    meldung.append(zettel, text);
    meldung.hidden = false; meldung.focus({ preventScroll: true });
    karte.scrollIntoView({ block: 'start' });
  }

  hole();
})();
