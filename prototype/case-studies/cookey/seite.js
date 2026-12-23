// Interaktionen der Cookey-Case-Study. Inhalte stehen in inhalte.js, Icons und Zeichnungen kommen aus dem Prototyp.
{
  const D = window.INHALT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const weich = x => x * x * (3 - 2 * x);
  const F = { tomate: '#F9CFC0', himmel: '#9CCBEA', kraut: '#D0E5BA', butter: '#FFE08F' };

  // Schwarzer Balken, der zur gewählten Schaltfläche gleitet
  function gleiter(leiste, ziel) {
    let g = $('.gleiter', leiste);
    if (!g) { g = document.createElement('span'); g.className = 'gleiter'; leiste.prepend(g); }
    g.style.opacity = ziel ? 1 : 0;
    if (ziel) { g.style.width = ziel.offsetWidth + 'px'; g.style.transform = `translateX(${ziel.offsetLeft}px)`; }
  }
  // Gruppe von Schaltflächen, von denen genau eine gewählt ist
  function auswahl(box, bei, start = 0) {
    const k = $$('button', box);
    const setze = i => { k.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); if (box.matches('.schalter')) gleiter(box, k[i]); bei(i, k[i]); };
    k.forEach((b, i) => b.addEventListener('click', () => setze(i)));
    if (box.matches('.schalter')) new ResizeObserver(() => gleiter(box, $('[aria-pressed=true]', box))).observe(box);
    setze(start);
    return setze;
  }
  // Ausschnitt aus einem Screen, gemessen im Raster 390 px Breite
  const ausschnitt = ([bild, , y, w = 390, h = 180], ring = '') =>
    `<div class="ausschnitt" style="aspect-ratio:${w}/${h}"><img src="bilder/${bild}.webp" alt="" loading="lazy" style="top:${-y / h * 100}%">${ring}</div>`;

  /* ---------- Kapitel-Navigation ---------- */
  {
    const tabs = $('#tabs'), kapitel = $$('[data-tab]');
    tabs.innerHTML = kapitel.map(k => `<a href="#${k.id}" aria-label="${k.dataset.tab}">${ic(k.dataset.icon)}<span>${k.dataset.tab}</span></a>`).join('');
    const links = $$('a', tabs);
    let jetzt = -2;
    const pruefen = () => {
      const m = innerHeight * .5;
      const n = kapitel.findLastIndex(k => k.getBoundingClientRect().top < m);
      if (n === jetzt) return;
      jetzt = n;
      links.forEach((a, i) => i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      gleiter(tabs, links[n]);
    };
    // Im Einstieg und während der Prototyp läuft, macht die Leiste Platz. Der Zurück-Knopf kommt beim Hochscrollen wieder.
    let y0 = 0;
    const platz = () => {
      const y = scrollY, r = $('#protoHandy').getBoundingClientRect();
      const spielt = $('#protoHandy iframe') && r.top < innerHeight * .6 && r.bottom > innerHeight * .5;
      tabs.classList.toggle('weg', y < innerHeight * .45 || !!spielt);
      if (Math.abs(y - y0) > 6) { $('#zurueck').classList.toggle('weg', y > 120 && y > y0); y0 = y; }
    };
    addEventListener('scroll', () => { pruefen(); platz(); }, { passive: true });
    platz();
    new ResizeObserver(() => gleiter(tabs, links[jetzt])).observe(tabs);
    pruefen();
  }

  /* ---------- Zurück zum Portfolio ---------- */
  {
    const z = $('#zurueck');
    // Eingebettet in den Kartenstapel meldet sich karten.html mit "case:host". Allein geöffnet führt der Link dorthin.
    if (parent === window) z.hidden = false;
    let host = null;
    addEventListener('message', e => { if (e.source === parent && parent !== window && e.data === 'case:host') { host = e.source; z.hidden = false; } });
    z.addEventListener('click', e => { if (host) { e.preventDefault(); host.postMessage('case:close', '*'); } });
  }

  /* ---------- Einstieg: Mahlzeit umschalten, Gemüse ziehen ---------- */
  {
    const held = $('#start'), bilder = $$('#heldHandy img'), beet = $('#gemuese'), handy = $('#heldHandy');
    const SLOTS = [['fruehstueck', 'morgen', 'Frühstück'], ['mittag', 'mittag', 'Mittag'], ['abend', 'abend', 'Abend']];
    const ERNTE = { fruehstueck: ['banane', 'beeren', 'avocado', 'banane', 'beeren'], mittag: ['paprika', 'karotte', 'avocado', 'tomate', 'zwiebel'], abend: ['pilz', 'tomate', 'knoblauch', 'zucchini', 'paprika'] };
    const ORTE = [[2, 6, -14], [80, 2, 12], [-3, 46, 8], [84, 40, -10], [78, 76, 16]];
    beet.innerHTML = ORTE.map(([x, y, r]) => `<button tabindex="-1" style="left:${x}%;top:${y}%;rotate:${r}deg"></button>`).join('');
    const pflanzen = $$('button', beet);

    $('#heldSchalter').innerHTML = SLOTS.map(s => `<button>${ic(s[1])}${s[2]}</button>`).join('');
    const h = new Date().getHours();
    auswahl($('#heldSchalter'), i => {
      const s = SLOTS[i][0];
      held.dataset.slot = s;
      bilder.forEach(b => b.classList.toggle('an', b.dataset.slot === s));
      pflanzen.forEach((p, j) => {
        p.innerHTML = veg(ERNTE[s][j]);
        if (!ruhig) p.animate([{ transform: 'scale(.3) rotate(-30deg)', opacity: 0 }, { transform: 'scale(1.12) rotate(5deg)', opacity: 1, offset: .6 }, { transform: 'none' }], { duration: 620, delay: j * 55, easing: 'ease-out', fill: 'backwards' });
      });
    }, h < 11 && h > 4 ? 0 : h < 17 && h > 4 ? 1 : 2);

    pflanzen.forEach(p => {
      let von = null, lage = [0, 0];
      p.addEventListener('pointerdown', e => { von = [e.clientX - lage[0], e.clientY - lage[1]]; p.setPointerCapture(e.pointerId); p.classList.add('zug'); });
      p.addEventListener('pointermove', e => { if (von) { lage = [e.clientX - von[0], e.clientY - von[1]]; p.style.translate = `${lage[0]}px ${lage[1]}px`; } });
      const los = () => { if (!von) return; von = null; lage = [0, 0]; p.classList.remove('zug'); p.style.translate = ''; };   // federt zurück ins Beet
      p.addEventListener('pointerup', los); p.addEventListener('pointercancel', los);
    });
    if (!ruhig && matchMedia('(hover: hover)').matches) held.addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      handy.style.transform = `perspective(1100px) rotateY(${x * 14}deg) rotateX(${-y * 9}deg)`;
      pflanzen.forEach((p, j) => { if (!p.classList.contains('zug')) p.style.translate = `${x * (j % 2 ? 34 : -26)}px ${y * (j % 3 ? 26 : -20)}px`; });
    });
  }

  /* ---------- Problem: vier Apps fliegen ins Handy ---------- */
  {
    const szene = $('#szene'), texte = $$('.szene-text', szene), teile = $$('.teil', szene), handy = $('#szeneHandy'), buehne = $('.szene-buehne');
    const setze = p => {
      const an = [1 - klemme((p - .22) / .08), klemme((p - .3) / .08) - klemme((p - .56) / .08), klemme((p - .64) / .08)];
      texte.forEach((t, i) => { t.style.opacity = an[i]; t.style.transform = `translateY(${(1 - an[i]) * 24}px)`; });
      const da = weich(klemme((p - .5) / .3)), auf = weich(klemme(p / .3));
      const bx = Math.min(1.15, buehne.clientWidth / 520), by = Math.min(1.25, buehne.clientHeight / 460);
      teile.forEach((t, i) => {
        const x = t.dataset.x * bx * (1.05 + .4 * auf), y = t.dataset.y * by * (1.35 + .35 * auf), s = weich(klemme((p - .5 - i * .035) / .22));
        t.style.transform = `translate(-50%,-50%) translate(${x * (1 - s)}px,${y * (1 - s)}px) rotate(${t.dataset.r * (1 + auf * .8) * (1 - s)}deg) scale(${1 - s * .85})`;
        t.style.opacity = 1 - klemme((s - .75) / .25);
      });
      handy.style.transform = `translateY(${(1 - da) * 36}px) scale(${.72 + .28 * da})`;
      handy.style.opacity = klemme(da * 1.6);
    };
    if (ruhig) { setze(1); }
    else {
      const lauf = () => { const r = szene.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) setze(klemme(-r.top / (r.height - innerHeight))); };
      addEventListener('scroll', lauf, { passive: true }); addEventListener('resize', lauf); setze(0); lauf();
    }
  }

  /* ---------- Umfrage: zehn Figuren sortieren sich neu ---------- */
  {
    const bild = $('#umfrageBild'), box = $('#umfrageWahl');
    const TON = ['#7A2E17', '#C2492B', '#4B3690', '#075056', '#141917'];
    box.innerHTML = D.umfrage.map(u => `<button>${u.frage}</button>`).join('');
    bild.innerHTML = Array.from({ length: 10 }, (_, i) => `<svg class="figur" viewBox="0 0 38 44" aria-hidden="true" style="transition-delay:${i * 28}ms"><path d="M19 1a10 10 0 1 1 0 20 10 10 0 0 1 0-20zM1 43c0-11 7-18 18-18s18 7 18 18z"/></svg>`).join('');
    const figuren = $$('.figur', bild);
    let akt = 0;
    const stelle = () => {
      const g = D.umfrage[akt].gruppen, hoch = bild.clientHeight / 5, b = Math.min(48, bild.clientWidth / 7.2);
      $$('.reihe', bild).forEach(r => r.remove());
      let n = 0;
      g.forEach(([name, zahl], r) => {
        bild.insertAdjacentHTML('beforeend', `<div class="reihe" style="top:${r * hoch}px"><span>${name}</span><b>${zahl}</b></div>`);
        for (let k = 0; k < zahl; k++, n++) { figuren[n].style.transform = `translate(${k * b}px,${r * hoch + 40}px)`; figuren[n].style.setProperty('--f', TON[r]); }
      });
      bild.setAttribute('role', 'img');
      bild.setAttribute('aria-label', g.map(x => `${x[0]}: ${x[1]} von 10`).join(', '));
    };
    auswahl(box, i => { akt = i; $('#umfrageText').textContent = D.umfrage[i].text; stelle(); }, 2);
    new ResizeObserver(stelle).observe(bild);
  }

  /* ---------- Aussagen: Kartenstapel zum Wegwischen ---------- */
  {
    const box = $('#stapel'), N = D.stimmen.length;
    let vorn = 0;
    box.innerHTML = D.stimmen.map(([q, a, i]) => `<div class="zettel"><q>„${q}“</q><p>${ic(i)}<span>${a}</span></p></div>`).join('');
    const z = $$('.zettel', box), zurueck = $('#stimmeZurueck'), weiter = $('#stimmeWeiter');
    zurueck.innerHTML = ic('zurueck'); weiter.innerHTML = ic('pfeil');
    const lege = () => {
      z.forEach((k, i) => {
        const t = i - vorn;
        k.style.zIndex = N - i;
        k.style.transform = t < 0 ? 'translateX(130%) rotate(16deg)' : `translateY(${Math.min(t, 3) * 13}px) scale(${1 - Math.min(t, 3) * .045}) rotate(${t ? (t % 2 ? 1.6 : -1.4) : 0}deg)`;
        k.style.opacity = t < 0 || t > 3 ? 0 : 1;
        k.style.visibility = t < -1 || t > 4 ? 'hidden' : '';
        k.inert = t !== 0;
      });
      zurueck.disabled = vorn === 0; weiter.disabled = vorn === N - 1;
      $('#stimmeStand').textContent = `${vorn + 1} von ${N}`;
    };
    const geh = d => { vorn = klemme(vorn + d, 0, N - 1); lege(); };
    zurueck.addEventListener('click', () => geh(-1)); weiter.addEventListener('click', () => geh(1));
    let x0 = null, dx = 0;
    box.addEventListener('pointerdown', e => { const k = e.target.closest('.zettel'); if (!k) return; x0 = e.clientX; dx = 0; box.setPointerCapture(e.pointerId); z[vorn].classList.add('zug'); });
    box.addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; z[vorn].style.transform = `translateX(${dx}px) rotate(${dx / 24}deg)`; });
    const los = () => {
      if (x0 === null) return;
      x0 = null; const k = z[vorn]; k.classList.remove('zug');
      if (Math.abs(dx) > 80 && vorn < N - 1) { geh(1); if (dx < 0) k.style.transform = 'translateX(-130%) rotate(-16deg)'; } else lege();
    };
    box.addEventListener('pointerup', los); box.addEventListener('pointercancel', los);
    lege();
  }

  /* ---------- Personas und Pain Points ---------- */
  {
    let n = 0;
    $('#personen').innerHTML = D.personen.map(p => `<button class="person" style="--p:${F[p.farbe]}"><img src="bilder/${p.id}.webp" alt="" loading="lazy" width="420" height="420"><span><b>${p.name}</b>${p.rolle}</span></button>`).join('');
    $('#brett').innerHTML = D.brett.map(([titel, punkte]) => `<section><h3><small>${punkte.length}</small>${titel}</h3><ul>${punkte.map(([t, p]) => `<li data-p="${p || ''}" style="--n:${n++};--dreh:${n % 2 ? -2.5 : 2}deg">${t}</li>`).join('')}</ul></section>`).join('');
    const zettel = $$('#brett li');
    auswahl($('#personen'), i => {
      const p = D.personen[i];
      const zahl = zettel.filter(l => l.dataset.p === p.id).length;
      $('#personInfo').innerHTML = `<p><b>${p.wer}.</b> ${p.text}</p><p><strong>${p.ziel}</strong><br>${zahl} Pain Points im Board gehören zu ${p.name}.</p>`;
      zettel.forEach(l => { const an = l.dataset.p === p.id; l.classList.toggle('an', an); l.classList.toggle('aus', !an); l.style.setProperty('--p', F[p.farbe]); });
    });
    $('#ketten').innerHTML = D.ketten.map(([wer, muss, soll, wo, b]) => `<li><div><small>${wer}</small><p>${muss}</p></div><div><small>Das System muss</small><p>${soll}</p></div><div class="${b ? '' : 'leer'}"><small>${wo}</small>${b ? ausschnitt(b) : '<p>Steht als Anforderung fest und bleibt offen.</p>'}</div></li>`).join('');
  }

  /* ---------- User Flow: der Keks läuft mit ---------- */
  {
    const svg = $('#flow'), text = $('#flowText'), rolle = $('#flowRolle'), Y = 170, O = 62, U = 278;
    // Kanten: [Pfad, nächster Halt]. Halt = Entscheidung mit Optionen
    const HALT = {
      A: { x: 178, t: ['Neu oder', 'ändern?'], sag: 'Gibt es schon einen Plan, oder fängst du neu an?' },
      B: { x: 520, t: ['Welche', 'Liste?'], sag: 'Die Tage stehen. Auf welche Einkaufsliste sollen die Zutaten?' },
      C: { x: 770, t: ['Woher das', 'Gericht?'], sag: 'Jetzt der erste Tag. Filter und Portionen lassen sich vorher anpassen. Woher kommt das Gericht?' },
      D: { x: 1010, t: ['Und', 'jetzt?'], sag: 'Das Gericht ist eingeplant, die Einkaufsliste füllt sich mit. Wie geht es weiter?' },
    };
    const OPT = [
      { von: 'A', nach: 'B', x: 300, y: Y, t: 'Plan starten', d: `M178 ${Y}H520` },
      { von: 'A', nach: 'C', x: 400, y: 36, t: 'Plan bearbeiten', d: `M178 ${Y}V66Q178 36 208 36H740Q770 36 770 66V${Y}` },
      { von: 'B', nach: 'C', x: 646, y: 118, t: 'Neue Liste', d: `M520 ${Y}C560 ${Y} 560 118 600 118H692C732 118 732 ${Y} 770 ${Y}` },
      { von: 'B', nach: 'C', x: 646, y: 222, t: 'Bestehende', d: `M520 ${Y}C560 ${Y} 560 222 600 222H692C732 222 732 ${Y} 770 ${Y}` },
      { von: 'C', nach: 'D', x: 890, y: 96, t: 'Vorschlag', d: `M770 ${Y}C812 ${Y} 806 96 846 96H934C974 96 968 ${Y} 1010 ${Y}` },
      { von: 'C', nach: 'D', x: 890, y: Y, t: 'Kochbuch', d: `M770 ${Y}H1010` },
      { von: 'C', nach: 'D', x: 890, y: 244, t: 'Importieren', d: `M770 ${Y}C812 ${Y} 806 244 846 244H934C974 244 968 ${Y} 1010 ${Y}` },
      { von: 'D', nach: 'C', x: 890, y: 312, t: 'Weiterer Tag', d: `M1010 ${Y}V282Q1010 312 980 312H800Q770 312 770 282V${Y}` },
      { von: 'D', nach: 'E', x: 1112, y: 262, t: 'Fertig', d: `M1010 ${Y}C1050 ${Y} 1040 262 1078 262H1140C1176 262 1180 220 1180 ${Y}` },
    ];
    const zeile = (t, x, y) => t.length > 1 ? `<text x="${x}" y="${y - 9}">${t[0]}</text><text x="${x}" y="${y + 9}">${t[1]}</text>` : `<text x="${x}" y="${y}">${t[0]}</text>`;
    svg.innerHTML = `<path class="weg" d="M50 ${Y}H178"/>${OPT.map(o => `<path class="weg" d="${o.d}"/>`).join('')}<g class="spuren"></g>
      <g class="knoten"><circle cx="50" cy="${Y}" r="44"/>${zeile(['Plan', 'erstellen'], 50, Y)}<rect x="378" y="${Y - 30}" width="76" height="60" rx="16"/>${zeile(['Tage', 'wählen'], 416, Y)}<circle cx="1180" cy="${Y}" r="46"/>${zeile(['Plan', 'steht'], 1180, Y)}</g>
      ${Object.values(HALT).map(h => `<g class="raute"><path d="M${h.x} ${Y - 58}L${h.x + 58} ${Y}L${h.x} ${Y + 58}L${h.x - 58} ${Y}Z" stroke="#141917" stroke-width="10" stroke-linejoin="round"/>${zeile(h.t, h.x, Y)}</g>`).join('')}
      ${OPT.map((o, i) => { const b = o.t.length * 8.4 + 34; return `<g class="wahlpunkt" data-i="${i}"><rect x="${o.x - b / 2}" y="${o.y - 22}" width="${b}" height="44" rx="22"/><text x="${o.x}" y="${o.y}">${o.t}</text></g>`; }).join('')}
      <g class="keks"><circle r="17" fill="#C98A4B"/><circle r="17" fill="none" stroke="#1B1712" stroke-width="3"/><g fill="#1B1712"><circle cx="-6" cy="-5" r="2.8"/><circle cx="5" cy="-7" r="2.4"/><circle cx="7" cy="4" r="3"/><circle cx="-3" cy="6" r="2.6"/></g></g>`;
    const keks = $('.keks', svg), spuren = $('.spuren', svg), punkte = $$('.wahlpunkt', svg);
    let lauf = 0, tage = 1;
    const setzKeks = (x, y, r = 0) => keks.setAttribute('transform', `translate(${x} ${y}) rotate(${r})`);
    const zeige = (x, sanft = true) => { const f = svg.clientWidth / 1240; if (rolle.scrollWidth > rolle.clientWidth) rolle.scrollTo({ left: x * f - rolle.clientWidth / 2, behavior: sanft && !ruhig ? 'smooth' : 'auto' }); };
    // An einer Entscheidung hüpft der Keks auf die Spitze der Raute, damit die Frage lesbar bleibt
    const huepf = x => {
      const id = lauf; let t0;
      const s = t => { if (id !== lauf) return; t0 ??= t; const p = ruhig ? 1 : klemme((t - t0) / 320); setzKeks(x, Y - 72 * weich(p) - Math.sin(Math.PI * p) * 22, p * 60); if (p < 1) requestAnimationFrame(s); };
      requestAnimationFrame(s);
    };
    const oeffne = (halt, fokus) => {
      huepf(halt === 'E' ? 1180 : HALT[halt].x);
      punkte.forEach((p, i) => { const an = OPT[i].von === halt; p.classList.toggle('offen', an); if (an) { p.setAttribute('tabindex', 0); p.setAttribute('role', 'button'); } else { p.removeAttribute('tabindex'); p.removeAttribute('role'); } });
      text.textContent = halt === 'E' ? `Fertig. ${tage === 1 ? 'Ein Tag ist' : tage + ' Tage sind'} geplant, und die Einkaufsliste hat sich nebenbei geschrieben.` : halt === 'C' && tage > 1 ? `Tag ${tage}. Die Einkaufsliste kennt den Weg schon, es fehlt nur noch das Gericht.` : HALT[halt].sag;
      if (fokus) $('.offen', svg)?.focus({ preventScroll: true });
      // Auf schmalen Bildschirmen Entscheidung und ihre Optionen zusammen zeigen
      zeige(halt === 'E' ? 1130 : halt === 'A' ? 200 : HALT[halt].x + 60);
    };
    const reise = (d, fertig) => {
      const id = ++lauf;
      spuren.insertAdjacentHTML('beforeend', `<path class="spur" d="${d}"/>`);
      const s = spuren.lastElementChild, L = s.getTotalLength(), T = ruhig ? 1 : 500 + L * 1.5;
      s.style.strokeDasharray = L; let t0;
      const schritt = t => {
        if (id !== lauf) return;
        t0 ??= t; const p = weich(klemme((t - t0) / T)), q = s.getPointAtLength(L * p);
        s.style.strokeDashoffset = L * (1 - p); setzKeks(q.x, q.y, L * p * 2.2);
        p < 1 ? requestAnimationFrame(schritt) : fertig();
      };
      requestAnimationFrame(schritt);
    };
    const nimm = (i, tastatur) => {
      const o = OPT[i]; if (!punkte[i].classList.contains('offen')) return;
      punkte.forEach(p => p.classList.remove('offen')); punkte[i].classList.add('war');
      reise(o.d, () => {
        if (o.von === 'D' && o.nach === 'C') { tage++; spuren.innerHTML = ''; punkte.forEach((p, j) => OPT[j].von === 'C' || OPT[j].von === 'D' ? p.classList.remove('war') : 0); }
        oeffne(o.nach, tastatur);
      });
    };
    punkte.forEach((p, i) => { p.addEventListener('click', () => nimm(i)); p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nimm(i, true); } }); });
    const neu = () => { tage = 1; spuren.innerHTML = ''; punkte.forEach(p => p.classList.remove('war', 'offen')); setzKeks(50, Y - 44); reise(`M50 ${Y}H178`, () => oeffne('A')); };
    $('#flowNeu').addEventListener('click', neu);
    text.textContent = HALT.A.sag; setzKeks(50, Y - 44);
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); neu(); } }, { threshold: .5 }).observe(svg);
  }

  /* ---------- Vier Entwurfsstufen ---------- */
  {
    const handy = $('#stufenHandy'), regler = $('#regler'), namen = $('#reglerNamen');
    const VOR = ['skizze', 'wire', 'high', 'heute'];
    let screen = 0, wert = 1.5, uhr = 0;
    $('#stufenWahl').innerHTML = D.screens.map(s => `<button>${s[1]}</button>`).join('');
    namen.innerHTML = D.stufen.map(s => `<button>${s}</button>`).join('');
    handy.innerHTML = VOR.map(() => '<img alt="" draggable="false">').join('') + '<i class="kante"></i>';
    const bilder = $$('img', handy), kante = $('.kante', handy);
    const male = () => {
      const u = Math.floor(wert), rest = wert - u, nah = Math.round(wert);
      bilder.forEach((b, i) => { b.style.clipPath = i <= u ? 'none' : i === u + 1 ? `inset(0 ${(1 - rest) * 100}% 0 0)` : 'inset(0 100% 0 0)'; });
      kante.style.left = rest * 100 + '%'; kante.style.opacity = rest > .01 && rest < .99 ? 1 : 0;
      $$('button', namen).forEach((b, i) => b.classList.toggle('an', i === nah));
      $('#stufeName').textContent = D.stufen[nah]; $('#stufeText').textContent = D.screens[screen][2][nah];
      regler.value = wert; regler.setAttribute('aria-valuetext', D.stufen[nah]);
    };
    const fahre = ziel => {
      cancelAnimationFrame(uhr);
      if (ruhig) { wert = ziel; return male(); }
      const von = wert, T = 260 + Math.abs(ziel - von) * 420; let t0;
      const s = t => { t0 ??= t; const p = klemme((t - t0) / T); wert = von + (ziel - von) * weich(p); male(); if (p < 1) uhr = requestAnimationFrame(s); };
      uhr = requestAnimationFrame(s);
    };
    regler.addEventListener('input', () => { cancelAnimationFrame(uhr); wert = +regler.value; male(); });
    regler.addEventListener('change', () => fahre(Math.round(wert)));
    regler.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); fahre(klemme(Math.round(wert) + d, 0, 3)); } });
    $$('button', namen).forEach((b, i) => b.addEventListener('click', () => fahre(i)));
    // Auch direkt am Handy ziehen
    let zug = null;
    handy.addEventListener('pointerdown', e => { zug = [e.clientX, wert]; cancelAnimationFrame(uhr); handy.setPointerCapture(e.pointerId); });
    handy.addEventListener('pointermove', e => { if (zug) { wert = klemme(zug[1] + (e.clientX - zug[0]) / handy.clientWidth, 0, 3); male(); } });
    for (const t of ['pointerup', 'pointercancel']) handy.addEventListener(t, () => { if (zug) { zug = null; fahre(Math.round(wert)); } });
    auswahl($('#stufenWahl'), i => { screen = i; bilder.forEach((b, j) => { b.src = `bilder/${VOR[j]}-${j === 3 && D.screens[i][0] === 'entdecken' ? '' : D.screens[i][0]}.webp`.replace('heute-.', 'hero-abend.'); b.alt = `${D.screens[i][1]}, ${D.stufen[j]}`; }); male(); });
  }

  /* ---------- Testen ---------- */
  {
    $('#pfeilspur').innerHTML = D.pfeil.map(([t, p, b, y, [rx, ry]]) => `<li>${ausschnitt([b, 0, y, 390, 290], `<i class="ring" style="left:${rx / 390 * 100}%;top:${ry / 290 * 100}%"></i>`)}<h3>${t}</h3><p>${p}</p></li>`).join('');

    const GERICHTE = [['hafer', 'Haferflocken mit Banane und Nüssen', '400 kcal, 5 min'], ['linsen', 'Linsensuppe mit Brot', '500 kcal, 25 min'], ['wrap', 'Vegetarische Wraps mit Hummus', '450 kcal, 15 min'], ['bolognese', 'Vegane Bolognese', '475 kcal, 45 min']];
    for (const [id, name] of [['#karAlt', 'Getestete Fassung'], ['#karNeu', 'Heutige Fassung']]) {
      const k = $(id);
      k.tabIndex = 0; k.setAttribute('role', 'group'); k.setAttribute('aria-label', `${name}: Gerichte zum Wischen`);
      k.innerHTML = GERICHTE.map(g => `<article><div class="bild"><img src="prototyp/img/gross/${g[0]}.jpg" alt="${g[1]}" loading="lazy"></div><h4>${g[1]}</h4><p>${g[2]}</p></article>`).join('');
      const karten = [...k.children], mitte = i => karten[i].offsetLeft - (k.clientWidth - karten[i].offsetWidth) / 2;
      const nah = () => karten.reduce((a, _, i) => Math.abs(mitte(i) - k.scrollLeft) < Math.abs(mitte(a) - k.scrollLeft) ? i : a, 0);
      k.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); k.scrollTo({ left: mitte(klemme(nah() + d, 0, 3)), behavior: 'smooth' }); } });
      let z = null;
      k.addEventListener('pointerdown', e => { k.classList.remove('wippt'); if (e.pointerType === 'mouse') { z = [e.clientX, k.scrollLeft, nah()]; k.setPointerCapture(e.pointerId); k.classList.add('zug'); } });
      k.addEventListener('pointermove', e => { if (z) k.scrollLeft = z[1] - (e.clientX - z[0]) * (id === '#karAlt' ? 2 : 1); });
      for (const t of ['pointerup', 'pointercancel']) k.addEventListener(t, e => {
        if (!z) return;
        const d = z[0] - e.clientX, i = klemme(z[2] + (Math.abs(d) > 40 ? Math.sign(d) : 0), 0, 3); z = null;
        k.scrollTo({ left: mitte(i), behavior: ruhig ? 'auto' : 'smooth' }); setTimeout(() => k.classList.remove('zug'), 420);
      });
    }
    const neu = $('#karNeu');
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); neu.classList.add('wippt'); } }, { threshold: .7 }).observe(neu);

    const SPALTE = ['Getestet', 'Direkt danach', 'Heute'];
    $('#befunde').innerHTML = D.befunde.map(([t, b]) => `<article class="befund"><h3>${t}</h3><div>${b.map((x, i) => x ? `<figure>${ausschnitt([x[0], x[1], x[2]])}<figcaption><b>${SPALTE[i]}</b>${x[3]}</figcaption></figure>` : i === 2 ? `<figure><div class="fehlt">Im neuen Prototyp noch nicht drin. Steht auf der Liste.</div><figcaption><b>${SPALTE[i]}</b></figcaption></figure>` : '').join('')}</div></article>`).join('');
  }

  /* ---------- Entscheidungen zum Anfassen ---------- */
  {
    // Farbe: von kräftig (Stufe 500 und dunkler) zu pastell (Stufe 200)
    const FARBEN = [['Frühstück', 'morgen', 'hafer', '#C98A12', '#FBE6B4'], ['Mittag', 'mittag', 'wrap', '#D9401C', '#F9CFC0'], ['Abend', 'abend', 'bolognese', '#5B35C4', '#C3B7E9']];
    $('#farbkarten').innerHTML = FARBEN.map(f => `<div><img src="prototyp/img/${f[2]}.jpg" alt=""><span>${ic(f[1])}${f[0]}</span></div>`).join('');
    const karten = $$('#farbkarten div'), fr = $('#farbRegler');
    const farbe = () => karten.forEach((k, i) => { k.style.setProperty('--f', `color-mix(in oklab, ${FARBEN[i][4]} ${fr.value}%, ${FARBEN[i][3]})`); k.style.setProperty('--t', fr.value < 38 ? '#fff' : ''); });
    fr.addEventListener('input', farbe); farbe();
    // Zeigt den Unterschied einmal von selbst, sobald die Karte im Bild ist
    if (!ruhig) new IntersectionObserver((e, o) => {
      if (!e[0].isIntersecting) return; o.disconnect(); let t0, halt = false;
      fr.addEventListener('pointerdown', () => { halt = true; }, { once: true });
      const s = t => { if (halt) return; t0 ??= t; const p = klemme((t - t0) / 2600); fr.value = 100 - 100 * Math.sin(Math.PI * weich(p)); farbe(); if (p < 1) requestAnimationFrame(s); };
      requestAnimationFrame(s);
    }, { threshold: .7 }).observe($('#farbProbe'));

    // Plus: Blatt von unten gegen Fenster am Ort
    const mini = $('#mini'), plus = $('#miniPlus');
    plus.innerHTML = ic('plus');
    const auf = an => { mini.classList.toggle('auf', an); plus.setAttribute('aria-expanded', an); };
    auswahl($('#plusArt'), i => { auf(false); mini.classList.toggle('alt', i === 0); mini.classList.toggle('neu', i === 1); }, 1);
    plus.addEventListener('click', e => { e.stopPropagation(); auf(!mini.classList.contains('auf')); });
    mini.addEventListener('click', () => auf(false));

    // Hinweis als Pille gegen Hinweis als Text
    const probe = $('#tageProbe');
    probe.innerHTML = `<div class="schalter klein" role="group" aria-label="Variante wählen"><button>Vorher</button><button>Heute</button></div><div class="tage">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((t, i) => `<button aria-pressed="${i > 0 && i < 4}">${t}<b>${21 + i}</b></button>`).join('')}</div><div class="gegen"></div>`;
    const gegen = $('.gegen', probe), tage = $$('.tage button', probe);
    let alt = true;
    const hinweis = () => { const n = tage.filter(t => t.getAttribute('aria-pressed') === 'true').length; gegen.innerHTML = alt ? `<button class="pille">${n} ${n === 1 ? 'Tag' : 'Tage'} ausgewählt</button><small></small>` : '<p class="ruhig">Tippe Tage an oder zieh über mehrere.</p>'; };
    gegen.addEventListener('click', e => { const p = e.target.closest('.pille'); if (!p) return; p.classList.remove('nein'); void p.offsetWidth; p.classList.add('nein'); $('small', gegen).textContent = 'Siehst du? Hier passiert nichts.'; });
    tage.forEach(t => t.addEventListener('click', () => { t.setAttribute('aria-pressed', t.getAttribute('aria-pressed') !== 'true'); hinweis(); }));
    auswahl($('.schalter', probe), i => { alt = i === 0; hinweis(); }, 0);

    // Konzentrische Ecken
    const er = $('#eckenRegler');
    const ecken = () => { $('#ecke').style.setProperty('--a', er.value + 'px'); $('#eckenText').textContent = `Außen 48 − Abstand ${er.value} = innen ${48 - er.value}`; };
    er.addEventListener('input', ecken); ecken();

    // Zwei Ebenen des Designsystems
    $('#rollen').innerHTML = D.rollen.map(r => `<button style="--f:${r[3]}">${r[0]}</button>`).join('');
    auswahl($('#rollen'), i => { const r = D.rollen[i]; $('#rollenweg').innerHTML = `<div><small>Grundwert</small><b><i style="background:${r[3]}"></i>${r[2]}</b></div><div><small>Bedeutung</small><b>${r[1]}</b></div><div><small>Zu sehen in</small><b>${r[4]}</b></div>`; }, 1);
  }

  /* ---------- Prototyp mit den Testaufgaben ---------- */
  {
    const liste = $('#aufgaben'), handy = $('#protoHandy'), stand = $('#aufgabenStand'), start = $('#protoStart');
    const fertig = new Set();
    let rahmen = null, bereit = false, offen = 0;
    liste.innerHTML = D.aufgaben.map(a => `<li><button><i>${ic('haken')}</i><span>${a}</span></button></li>`).join('');
    start.innerHTML = ic('spiel') + 'Prototyp starten';
    const knoepfe = $$('button', liste);
    const zeig = () => { stand.textContent = fertig.size === 6 ? 'Alle sechs geschafft. Danke fürs Testen!' : fertig.size ? `${fertig.size} von 6 geschafft.` : ''; };
    const schick = () => rahmen.contentWindow.postMessage({ cookey: 'aufgabe', n: offen }, '*');
    const waehle = n => {
      offen = n;
      knoepfe.forEach((k, i) => i === n ? k.setAttribute('aria-current', 'true') : k.removeAttribute('aria-current'));
      if (!rahmen) {   // erst auf Wunsch laden, damit das Handy vorher nicht das Scrollen schluckt
        rahmen = document.createElement('iframe'); rahmen.src = 'prototyp/einbetten.html'; rahmen.title = 'Klickbarer Cookey-Prototyp';
        handy.append(rahmen); start.remove();
        dispatchEvent(new Event('scroll'));   // Kapitel-Leiste macht dem Handy Platz
      } else if (bereit) schick();
      const r = handy.getBoundingClientRect();
      if (r.top > innerHeight * .6 || r.bottom < innerHeight * .4) handy.scrollIntoView({ block: 'center', behavior: ruhig ? 'auto' : 'smooth' });
    };
    knoepfe.forEach((k, i) => k.addEventListener('click', () => waehle(i)));
    start.addEventListener('click', () => waehle(0));
    addEventListener('message', e => {
      if (!rahmen || e.source !== rahmen.contentWindow || !e.data) return;
      if (e.data.cookey === 'bereit') { bereit = true; schick(); }
      if (e.data.cookey === 'geschafft' && knoepfe[e.data.n]) { fertig.add(e.data.n); knoepfe[e.data.n].classList.add('fertig'); zeig(); feiern(); }
    });
    const feiern = () => {
      if (ruhig) return;
      const box = $('#feier'), s = ['tomate', 'avocado', 'karotte', 'paprika', 'pilz', 'banane', 'beeren', 'zwiebel'];
      box.innerHTML = Array.from({ length: 16 }, (_, i) => veg(s[i % 8])).join('');
      $$('svg', box).forEach((v, i) => {
        const w = i / 16 * Math.PI * 2, r = 230 + (i * 47 % 130);
        v.animate([{ transform: 'scale(.2)', opacity: 1 }, { transform: `translate(${Math.cos(w) * r}px,${Math.sin(w) * r - 70}px) rotate(${i * 50}deg)`, opacity: 1, offset: .55, easing: 'ease-in' }, { transform: `translate(${Math.cos(w) * r * 1.15}px,${Math.sin(w) * r + 330}px) rotate(${i * 95}deg)`, opacity: 0 }], { duration: 1500, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'both' });
      });
      setTimeout(() => { box.innerHTML = ''; }, 1600);
    };
  }
}
