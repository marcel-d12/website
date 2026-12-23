// Kontakt: Mailadresse, fertige Texte und das Formular. Eingebunden auf Start, Lebenslauf, Kontakt und Impressum, Deutsch und Englisch.
(function () {
  'use strict';

  // Adresse des Google-Skripts (werkzeug/kontakt.gs), das eine Nachricht in Marcels Postfach schickt.
  // Solange hier nichts steht, öffnet das Formular das Mailprogramm mit dem fertigen Text.
  var SKRIPT = 'https://script.google.com/macros/s/AKfycbxoO22S0idmHFo1zXgb2Y9WH4SjR8D8gc-MIVDLWc2BG05CDSZ9esKYcg-B8WCUXo34FA/exec';

  // Mailadresse erst im Browser zusammensetzen, damit Spam-Crawler sie nicht im Quelltext finden
  var ADRESSE = ['marcel.horstmann98', 'gmail.com'].join('@');

  var EN = document.documentElement.lang === 'en';
  var T = EN ? {
    betreff: { job: 'Job or project', lebenslauf: 'Request: full CV', frage: 'Question', hallo: 'Hello', '': 'Message from your website' },
    // Mail von der Seite „CV“
    mail: 'Hi Marcel,\n\nI came across your website and would like to see your full CV.\n\nWho I am (name, company or context):\n\nWhat it is about (role, project or topic):\n\nBest regards\n',
    // dieselbe Bitte im Formular, dort stehen Name und Adresse schon in eigenen Feldern
    formular: 'Hi Marcel,\n\nI would like to see your full CV.\n\nCompany or context:\nWhat it is about:\n',
    senden: 'Send message', laeuft: 'Sending …', oeffnen: 'Open in my mail app',
    hinweis: 'Your mail app opens with the finished text. You send it from there.',
    danke: 'Got it, thank you!', antwort: 'Your message is in my inbox. I will reply to ',
    offen: 'Your mail app should be open now.', offenText: 'The message is only on its way once you press send there. Nothing happened? Then copy the text and send it to ',
    fehler: 'That did not work.', fehlerText: 'Nothing is lost, your text is still in the form. Please send it by mail instead, or try again later.',
    perMail: 'Send by mail', kopieren: 'Copy text', kopiert: 'Copied'
  } : {
    betreff: { job: 'Job oder Projekt', lebenslauf: 'Anfrage: ausführlicher Lebenslauf', frage: 'Frage', hallo: 'Hallo', '': 'Nachricht über deine Website' },
    mail: 'Hallo Marcel,\n\nich war auf deiner Website und hätte gern deinen ausführlichen Lebenslauf.\n\nWer ich bin (Name, Firma oder Zusammenhang):\n\nWorum es geht (Stelle, Projekt oder Thema):\n\nViele Grüße\n',
    formular: 'Hallo Marcel,\n\nich hätte gern deinen ausführlichen Lebenslauf.\n\nFirma oder Zusammenhang:\nWorum es geht:\n',
    senden: 'Abschicken', laeuft: 'Wird verschickt …', oeffnen: 'Im Mailprogramm öffnen',
    hinweis: 'Dein Mailprogramm öffnet sich mit dem fertigen Text, abschicken musst du ihn dort selbst.',
    danke: 'Danke, ist angekommen!', antwort: 'Deine Nachricht liegt in meinem Postfach. Ich antworte an ',
    offen: 'Dein Mailprogramm sollte jetzt offen sein.', offenText: 'Unterwegs ist die Nachricht erst, wenn du dort auf Senden tippst. Nichts passiert? Dann kopier den Text und schick ihn an ',
    fehler: 'Das hat leider nicht geklappt.', fehlerText: 'Verloren ist nichts, dein Text steht noch im Formular. Schick ihn mir bitte per Mail oder versuch es später noch einmal.',
    perMail: 'Per Mail schicken', kopieren: 'Text kopieren', kopiert: 'Kopiert'
  };

  function mailto(betreff, text) {
    return 'mailto:' + ADRESSE + '?subject=' + encodeURIComponent(betreff) + (text ? '&body=' + encodeURIComponent(text.replace(/\r?\n/g, '\r\n')) : '');
  }

  // Mail-Links: data-mail öffnet eine leere Mail, "adresse" zeigt dazu die Adresse, "lebenslauf" bringt Betreff und Text mit.
  // Ohne JavaScript führen sie ins Impressum, dort steht die Adresse zum Abtippen.
  document.querySelectorAll('[data-mail]').forEach(function (a) {
    a.href = a.dataset.mail === 'lebenslauf' ? mailto(T.betreff.lebenslauf, T.mail) : 'mailto:' + ADRESSE;
    if (a.dataset.mail === 'adresse') a.textContent = ADRESSE;
  });

  // ---- Formular ----
  var form = document.getElementById('formular');
  if (!form) return;
  var feld = form.elements, knopf = form.querySelector('[type=submit]'), meldung = document.getElementById('meldung'), karte = form.closest('.karte'), start = Date.now();
  form.hidden = false;

  if (!SKRIPT) {
    // Die Adresse zum Antworten bringt die Mail selbst mit
    feld.mail.required = false;
    feld.mail.closest('.feld').hidden = true;
    knopf.textContent = T.oeffnen;
    document.getElementById('hinweis').textContent = T.hinweis;
  }

  function anliegen() { var r = form.querySelector('[name=anliegen]:checked'); return r ? r.value : ''; }

  // „Lebenslauf“ füllt den Text aus, aber nur, wenn dort noch nichts Eigenes steht
  function vorlage() {
    var leer = !feld.text.value.trim() || feld.text.value === T.formular;
    if (leer) feld.text.value = anliegen() === 'lebenslauf' ? T.formular : '';
  }
  form.querySelectorAll('[name=anliegen]').forEach(function (r) {
    if (new URLSearchParams(location.search).get('anliegen') === r.value) r.checked = true;
    r.addEventListener('change', vorlage);
  });
  vorlage();

  function zeige(art, titel, text, adresse) {
    meldung.className = 'meldung meldung-' + art;
    meldung.textContent = '';
    var h = document.createElement('h2'), p = document.createElement('p');
    h.textContent = titel;
    p.textContent = text;
    if (adresse) { var b = document.createElement('strong'); b.textContent = adresse; p.append(b, '.'); }
    meldung.append(h, p);
    if (art !== 'da') {
      var w = document.createElement('p'), a = document.createElement('a'), k = document.createElement('button');
      w.className = 'meldung-wege';
      if (art === 'fehler') { a.className = 'button'; a.href = alsMail(); a.textContent = T.perMail; w.append(a); }
      k.type = 'button'; k.className = 'knopf-leise'; k.textContent = T.kopieren;
      k.addEventListener('click', function () { navigator.clipboard.writeText(feld.text.value).then(function () { k.textContent = T.kopiert; }); });
      w.append(k);
      meldung.append(w);
    }
    meldung.hidden = false;
    meldung.focus();
  }
  function alsMail() { return mailto(T.betreff[anliegen()], feld.text.value.trim() + (feld.name.value.trim() ? '\n\n' + feld.name.value.trim() : '')); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!SKRIPT) { location.href = alsMail(); zeige('offen', T.offen, T.offenText, ADRESSE); return; }
    var daten = new URLSearchParams({
      name: feld.name.value.trim(), mail: feld.mail.value.trim(), anliegen: anliegen(), text: feld.text.value.trim(),
      webseite: feld.webseite.value, dauer: Math.round((Date.now() - start) / 1000), sprache: EN ? 'en' : 'de'
    });
    var stopp = new AbortController(), uhr = setTimeout(function () { stopp.abort(); }, 25000);
    knopf.disabled = true; knopf.textContent = T.laeuft; meldung.hidden = true;
    // ohne Google-Anmeldung des Besuchers (credentials) und ohne Herkunftsseite (referrer)
    fetch(SKRIPT, { method: 'POST', body: daten, credentials: 'omit', referrerPolicy: 'no-referrer', signal: stopp.signal })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (!r.ok) throw new Error(r.grund);
        form.hidden = true;
        karte.classList.add('ist-da');
        zeige('da', T.danke, T.antwort, feld.mail.value.trim());
      })
      .catch(function () { zeige('fehler', T.fehler, T.fehlerText); })
      .then(function () { clearTimeout(uhr); knopf.disabled = false; knopf.textContent = T.senden; });
  });
})();
