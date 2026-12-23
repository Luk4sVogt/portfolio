// Verbindet den eingebetteten Prototyp mit der Case Study.
// Die Seite schickt { cookey: 'aufgabe', n }, der Prototyp stellt den Startzustand her
// und meldet { cookey: 'geschafft', n }, sobald die Aufgabe erfüllt ist.
{
  const P = window.PROTO;
  const leer = () => { P.S = DATEN.start(); };
  const tagVon = k => k.split('|')[0];
  const oben = () => P.U.stack[P.U.stack.length - 1];

  // Die sechs Aufgaben aus dem Usability-Test: Startzustand und Prüfung
  const AUFGABEN = [
    { start() { P.A.spring('intro'); },
      fertig: () => P.S.an },
    { start() { P.A.spring('plan'); },
      fertig: () => new Set(Object.keys(P.S.plan).map(tagVon)).size >= 3 },
    { start() { P.S.tage = [0, 3]; P.S.plan = { '0|mittag': { r: 'linsen', n: 1 } }; P.S.sl = { 0: 'mittag' }; P.A.spring('woche'); },
      fertig: () => Object.entries(P.S.plan).some(([k, g]) => tagVon(k) === '3' && g.r === 'linsen') },
    { start() { P.A.spring('listen'); },
      fertig: vorher => P.S.listen.length > vorher.listen },
    { start() { P.A.spring('kochbuch'); },
      fertig: () => oben().r === 'kochen' && oben().id === 'bolognese' },
    { start() { P.A.spring('entdecken'); },
      fertig: vorher => P.S.buch.length > vorher.buch || Object.keys(P.S.plan).length > vorher.plan },
  ];

  let aktiv = -1, vorher = null;
  const melden = d => parent.postMessage(d, '*');

  function starten(n) {
    aktiv = -1;
    leer();
    AUFGABEN[n].start();
    P.malen();
    vorher = { listen: P.S.listen.length, buch: P.S.buch.length, plan: Object.keys(P.S.plan).length };
    aktiv = n;
  }

  // Jede Aktion zeichnet #app neu. Danach wird geprüft.
  new MutationObserver(() => {
    if (aktiv < 0 || !AUFGABEN[aktiv].fertig(vorher)) return;
    melden({ cookey: 'geschafft', n: aktiv });
    aktiv = -1;
  }).observe(document.getElementById('app'), { childList: true, subtree: true });

  addEventListener('message', e => {
    if (e.source !== parent || !e.data || e.data.cookey !== 'aufgabe') return;
    if (AUFGABEN[e.data.n]) starten(e.data.n);
  });
  melden({ cookey: 'bereit' });
}
