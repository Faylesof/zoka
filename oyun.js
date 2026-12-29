'use strict';
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const kar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// ?p=2 aynı tarayıcıda ikinci oyuncu denemek içindir
const ek = new URLSearchParams(location.search).get('p') || '';
const al = (k, v) => { try { return JSON.parse(localStorage.getItem('zoka' + ek + k)) ?? v; } catch { return v; } };
const yaz = (k, v) => { try { v == null ? localStorage.removeItem('zoka' + ek + k) : localStorage.setItem('zoka' + ek + k, JSON.stringify(v)); } catch {} };
const set = (el, h) => { if (el._h !== h) { el._h = h; el.innerHTML = h; return true; } };

const AV = ['🐙', '🦀', '🐠', '🐡', '🦑', '🐬', '🦈', '🐢', '🐳', '🦞', '🐸', '🦭'];
const HARF = 'ABCDEFGHJKLMNPRSTUVYZ';
const SAYI = { sifir: 0, bir: 1, iki: 2, uc: 3, dort: 4, bes: 5, alti: 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10 };
const sade = s => {
  s = String(s).toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’`].*?(?=\s|$)/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  return s in SAYI ? String(SAYI[s]) : s.replace(/ /g, '');
};
const duzgun = s => { s = s.replace(/\s+/g, ' ').trim().replace(/[.!]+$/, '').slice(0, 60); return s.charAt(0).toLocaleUpperCase('tr') + s.slice(1); };
const ayir = (txt, c) => txt.trim().split('\n').map(l => l.split('|').map(x => x.trim())).filter(p => p[0] && p[1]).map(p => { const a = p[1].split('/').map(x => x.trim()).filter(Boolean); return { c, q: p[0], a, d: p.slice(2, 5).filter(Boolean) }; });

const ben = al('ben', null) || { id: Math.random().toString(36).slice(2, 10), ad: '', av: AV[Math.random() * AV.length | 0] };
yaz('ben', ben);
let kod = '', oda = null, G = null, S = null, sonDurum = 0, tv = false, bitis = 0, saat = null;
let tur = '', sahte = '', oy = null, uyari = '', seq = 0, acikOzel = false, taslak = '', atildi = false;
const an = () => (seq = Math.max(seq + 1, Date.now()));

/* ---------- Kurucu: oyunun tek doğru hâli bu telefonda durur ---------- */
const kurucu = () => !!G;
const canli = p => p.id === ben.id || Date.now() - p.gor < 14000;
const oyuncular = () => Object.values(G.p);
function kaydet() { yaz('oda-' + kod, G); }
function baslat() {
  const oz = ayir(al('ozel', ''), 'Bizim sorular');
  let hepsi = G.kat.flatMap(c => c === 'Bizim sorular' ? oz : ayir(SORULAR[c] || '', c));
  const gorulen = new Set(al('gorulen', []));
  let yeni = hepsi.filter(q => !gorulen.has(q.q));
  if (yeni.length < G.n) { yaz('gorulen', [...gorulen].filter(x => !hepsi.some(q => q.q === x))); yeni = kar(yeni).concat(kar(hepsi.filter(q => gorulen.has(q.q)))); }
  else yeni = kar(yeni);
  G.deste = yeni.slice(0, G.n); G.top = G.deste.length; G.no = 0; G.gid = Date.now().toString(36);
  for (const p of oyuncular()) { p.puan = 0; p.kandir = 0; }
  yeniTur();
}
function yeniTur() {
  if (G.no >= G.top) { G.f = 'son'; G.bit = 0; return yay(); }
  G.q = G.deste[G.no++]; G.f = 'yaz'; G.sahte = {}; G.oy = {}; G.kotu = {}; G.sec = []; G.kaz = {}; G.yem = kar(G.q.d);
  yaz('gorulen', [...new Set([...al('gorulen', []), G.q.q])]);
  G.sure = G.sy; G.bit = Date.now() + G.sure * 1000; yay();
}
function oylama() {
  const m = new Map();
  m.set(sade(G.q.a[0]), { t: duzgun(G.q.a[0]), by: [], ok: true });
  for (const [id, t] of Object.entries(G.sahte)) { const k = sade(t); if (m.has(k)) m.get(k).by.push(id); else m.set(k, { t: duzgun(t), by: [id] }); }
  const hedef = Math.max(4, Math.min(6, oyuncular().length + 1));
  for (const d of G.yem) if (m.size < hedef && !m.has(sade(d))) m.set(sade(d), { t: duzgun(d), by: [] });
  G.sec = kar(m.values()); G.f = 'oy'; G.sure = G.so; G.bit = Date.now() + G.sure * 1000; yay();
}
function goster() {
  for (const [id, i] of Object.entries(G.oy)) {
    const o = G.sec[i]; if (!o || !G.p[id]) continue;
    const ver = (k, n) => { if (G.p[k]) { G.p[k].puan += n; G.kaz[k] = (G.kaz[k] || 0) + n; } };
    if (o.ok) ver(id, 1); else for (const k of o.by) { ver(k, 2); if (G.p[k]) G.p[k].kandir++; }
  }
  G.f = 'sonuc'; G.bit = 0; yay();
}
const ilerle = () => G.f === 'yaz' ? oylama() : G.f === 'oy' ? goster() : G.f === 'sonuc' ? yeniTur() : 0;
const turAdi = () => G.gid + '-' + G.no;
function isle(m) {
  if (m.k !== 'p' || typeof m.id !== 'string' || G.at[m.id]) return;
  let p = G.p[m.id], degisti = false;
  if (m.git) { if (p && G.f === 'lobi') { delete G.p[m.id]; yay(); } else if (p) { p.gor = 0; yay(); } return; }
  if (!p) { if (oyuncular().length >= 16) return; p = G.p[m.id] = { id: m.id, puan: 0, kandir: 0, s: 0 }; degisti = true; }
  if (m.s <= p.s) return;
  if (!canli(p)) degisti = true;
  p.s = m.s; p.gor = Date.now();
  const ad = String(m.ad).slice(0, 14), av = AV.includes(m.av) ? m.av : AV[0];
  if (p.ad !== ad || p.av !== av) { p.ad = ad; p.av = av; degisti = true; }
  if (m.tur === turAdi()) {
    if (G.f === 'yaz') {
      const f = typeof m.f === 'string' ? m.f.slice(0, 60) : '';
      if (!f || !sade(f)) { if (G.sahte[m.id]) { delete G.sahte[m.id]; degisti = true; } }
      else if (G.q.a.some(a => sade(a) === sade(f))) { if (G.kotu[m.id] !== f) { G.kotu[m.id] = f; delete G.sahte[m.id]; degisti = true; } }
      else if (G.sahte[m.id] !== f) { G.sahte[m.id] = f; degisti = true; }
    } else if (G.f === 'oy' && Number.isInteger(m.o) && G.sec[m.o] && !G.sec[m.o].by.includes(m.id) && G.oy[m.id] !== m.o) { G.oy[m.id] = m.o; degisti = true; }
  }
  if (degisti) { hepsiMi(); yay(); }
}
function hepsiMi() {
  if (G.f !== 'yaz' && G.f !== 'oy') return;
  const a = oyuncular().filter(canli), kim = G.f === 'yaz' ? G.sahte : G.oy;
  if (a.length > 1 && a.every(p => kim[p.id] != null) && G.bit - Date.now() > 1200) G.bit = Date.now() + 1200;
}
function gorunum() {
  const acik = G.f === 'sonuc', kim = G.f === 'yaz' ? G.sahte : G.oy;
  const s = { k: 's', s: an(), f: G.f, kur: ben.id, tur: G.gid ? turAdi() : '', no: G.no, top: G.top, sure: G.sure, kal: G.bit ? Math.max(0, G.bit - Date.now()) : 0, at: Object.keys(G.at), n: G.n,
    p: oyuncular().map(p => ({ id: p.id, ad: p.ad, av: p.av, puan: p.puan, kan: p.kandir, var: canli(p), ok: (G.f === 'yaz' || G.f === 'oy') && kim[p.id] != null, kaz: acik ? G.kaz[p.id] || 0 : 0 })) };
  if (G.q && G.f !== 'lobi' && G.f !== 'son') { s.c = G.q.c; s.q = G.q.q; }
  if (G.f === 'yaz') { s.kotu = G.kotu; s.yem = G.yem; }
  if (G.f === 'oy') s.sec = G.sec.map(o => ({ t: o.t }));
  if (acik) s.sec = G.sec.map((o, i) => ({ t: o.t, ok: !!o.ok, by: o.by, sc: Object.keys(G.oy).filter(k => G.oy[k] === i) }));
  return s;
}
function yay() { kaydet(); const s = gorunum(); oda && oda.gonder(s); durum(s); }

/* ---------- Oyuncu ---------- */
function yolla() {
  if (tv || atildi || !kod) return;
  const m = { k: 'p', id: ben.id, ad: ben.ad, av: ben.av, s: an(), tur, f: sahte, o: oy };
  if (kurucu()) isle(m); else oda && oda.gonder(m);
}
function durum(s) {
  if (S && s.s <= S.s) return;
  S = s; sonDurum = Date.now(); bitis = s.kal ? Date.now() + s.kal : 0;
  if (s.at.includes(ben.id)) atildi = true;
  if (s.tur !== tur) { tur = s.tur; sahte = ''; oy = null; uyari = ''; taslak = ''; const k = al('cevap', {}); if (k.tur === tur) { sahte = k.f; oy = k.o; } scrollTo(0, 0); }
  if (s.kotu && sahte && s.kotu[ben.id] === sahte) { uyari = 'Doğru cevabı buldun! Kimseye söyleme; şimdi başkalarını kandıracak yanlış bir cevap yaz.'; sahte = ''; sakla(); if ($('cevap')) $('cevap').value = ''; }
  ciz();
}
const sakla = () => yaz('cevap', { tur, f: sahte, o: oy });
async function gir(k, izle) {
  kod = k; tv = !!izle; atildi = false; S = null; tur = ''; sahte = ''; oy = null; sonDurum = Date.now();
  G = tv ? null : al('oda-' + kod, null);
  history.replaceState(null, '', location.pathname + location.search + '#' + kod);
  document.body.classList.toggle('tv', tv);
  if (G) for (const p of oyuncular()) if (p.id !== ben.id) p.gor = Date.now();
  ciz();
  try { oda = await odaAc(kod, m => { if (!m) return kurucu() ? yay() : yolla(); if (kurucu()) isle(m); else if (m.k === 's' && m.p && Array.isArray(m.at)) durum(m); }); }
  catch { return set($('net'), 'Bağlantı kurulamadı. Sayfayı https adresinden, güncel bir tarayıcıyla aç.'); }
  yolla(); if (kurucu()) yay();
  let son = Date.now(), n = 0;
  clearInterval(saat);
  saat = setInterval(() => {
    const t = Date.now(), ara = t - son; son = t; n++;
    if (kurucu()) {
      if (ara > 4000) { if (G.bit) G.bit += ara; for (const p of oyuncular()) p.gor += ara; }
      if (G.bit && t >= G.bit && (G.f === 'yaz' || G.f === 'oy')) ilerle();
      if (n % 5 === 0) { hepsiMi(); yay(); }
    }
    if (n % 8 === 0) yolla();
    sayac();
  }, 500);
  uyanik();
}
let kilit = null;
async function uyanik() { try { if (!document.hidden && kod && (!kilit || kilit.released)) kilit = await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { uyanik(); if (!document.hidden && kod) setTimeout(yolla, 1500); });
function cik() {
  if (oda) { if (!kurucu() && !tv) oda.gonder({ k: 'p', id: ben.id, git: 1 }); const o = oda; setTimeout(() => o.kapat(), 400); }
  if (kurucu()) yaz('oda-' + kod, null);
  clearInterval(saat); kod = ''; oda = G = S = null; tv = atildi = false; kilit && kilit.release && kilit.release().catch(() => {}); kilit = null;
  document.body.classList.remove('tv'); history.replaceState(null, '', location.pathname + location.search); ciz();
}

/* ---------- Ekranlar ---------- */
const DENIZ = `<div class="sea" aria-hidden="true"><svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#5fd0cb"/><stop offset="1" stop-color="#08606b"/></linearGradient></defs>
<path fill="#ffe39a" d="M0 0h640v80H0z"/><circle cx="505" cy="58" r="34" fill="#ff8a5c"/><path fill="url(#g)" d="M-20 66q40-18 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0V360H-20z"/>
<path fill="#0e7d86" opacity=".55" d="M0 250q90-70 190-20t210-10 240 10v130H0z"/><path fill="#075460" d="M0 318q120-50 250-14t390-22v78H0z"/>
<path d="M318-5v138" stroke="#fff" stroke-width="3"/><circle cx="318" cy="66" r="15" fill="#fff"/><path d="M303 66a15 15 0 0 1 30 0z" fill="#ff5b45"/>
<path d="M318 143v66a27 27 0 0 1-54 0l0-10 17 15" fill="none" stroke="#07303a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><circle cx="318" cy="137" r="8" fill="none" stroke="#07303a" stroke-width="5"/>
<g><path fill="#c9361f" d="M136 214l-66-46q14 44-4 92z"/><path fill="#ff5b45" d="M112 214q46-68 118-52 34 8 50 38l-28 14 22 16q-22 38-70 40-54 0-92-56z"/><path fill="#c9361f" d="M112 214q54 34 162 16-22 38-70 40-54 0-92-56z"/><path fill="#ffd34d" d="M160 168q28-36 66-7-30 0-66 7z"/><path fill="#ffd34d" d="M172 216q-34 4-40 34 32 4 56-24z"/><circle cx="231" cy="190" r="14" fill="#fff"/><circle cx="236" cy="190" r="7" fill="#07303a"/></g>
<g fill="#ffd34d"><path d="M470 196q34-32 74 0-40 32-74 0zM540 196l28-20v40z"/><path d="M520 262q22-20 48 0-26 20-48 0zM566 262l18-13v26z" opacity=".7"/></g><g fill="#07303a"><circle cx="487" cy="192" r="4"/><circle cx="532" cy="259" r="3"/></g>
<path d="M420 330q-18-34 0-62t0-50M446 326q18-28 2-54" fill="none" stroke="#1ea07f" stroke-width="10" stroke-linecap="round"/><g fill="none" stroke="#fff" stroke-width="3" opacity=".7"><circle cx="296" cy="150" r="6"/><circle cx="284" cy="124" r="9"/><circle cx="380" cy="230" r="7"/></g></svg></div>`;
const kisi = id => { const p = S.p.find(x => x.id === id); return p ? esc(p.av + ' ' + p.ad) : 'ayrılan oyuncu'; };
const baglanti = () => location.origin + location.pathname + '#' + kod;
let davetKodu = '';
function giris() {
  const h = decodeURIComponent(location.hash.slice(1)).toUpperCase();
  davetKodu = /^[A-Z]{5}$/.test(h) ? h : '';
  set($('top'), ''); set($('strip'), ''); set($('net'), '');
  const devam = davetKodu && al('oda-' + davetKodu, null);
  set($('main'), DENIZ + `<div><h1 style="font-size:52px">Zoka</h1><p>Zor soruya inandırıcı bir yalan uydur. Zokayı yutan her arkadaşın sana 2 puan, doğruyu bulmak 1 puan.</p></div>
  <input type="text" id="ad" maxlength="14" placeholder="Adın" aria-label="Adın" autocomplete="off" value="${esc(ben.ad)}">
  <div class="av" role="group" aria-label="Simgen">${AV.map(a => `<button data-a="av" data-v="${a}" class="${a === ben.av ? 'on' : ''}" aria-pressed="${a === ben.av}">${a}</button>`).join('')}</div>
  ${davetKodu ? `<button class="b" data-a="katil">${devam ? 'Oyununa geri dön' : davetKodu + ' oyununa katıl'}</button><div class="row"><button class="link" data-a="izle">TV'de göster</button><button class="link" data-a="kur">Yeni oyun kur</button></div>`
  : `<button class="b" data-a="kur">Oyun kur</button><div class="row"><input type="text" id="kod" maxlength="5" placeholder="Oyun kodu" aria-label="Oyun kodu" autocapitalize="characters" autocomplete="off"><button class="b y fit" data-a="katil">Katıl</button></div><button class="link" data-a="izle">Kodu yaz, TV'de sadece göster</button>`}
  <p id="hata" class="warn" role="alert" hidden></p>`);
}
function qr() { const q = qrcode(0, 'M'); q.addData(baglanti()); q.make(); return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); }
const secim = (a, dizi, deger, yazi) => `<div class="chips">${dizi.map(v => `<button data-a="${a}" data-v="${v}" class="${v === deger ? 'on' : ''}" aria-pressed="${v === deger}">${yazi(v)}</button>`).join('')}</div>`;
function lobi() {
  let h = `<div class="inv"><div class="qr">${qr()}</div><div><p>Oyun kodu</p><p class="code">${kod}</p>${tv ? '<p>Telefonunla kareyi okut</p>' : '<button class="g" data-a="davet">Davet linki gönder</button>'}</div></div>`;
  if (!kurucu()) return h + `<div class="wait"><p class="big">${tv ? 'Oyuncular geliyor' : 'İçeridesin'}</p><p>Oyunu kuran kişi başlatınca soru burada açılacak.</p></div>`;
  const oz = ayir(al('ozel', ''), '').length;
  return h + `<h3>Soru sayısı</h3>${secim('n', [5, 10, 15, 20], G.n, v => v)}
  <h3>Cevap yazma süresi</h3>${secim('sy', [45, 75, 120], G.sy, v => v + ' saniye')}
  <h3>Konular</h3><div class="chips">${[...Object.keys(SORULAR), ...(oz ? ['Bizim sorular'] : [])].map(c => `<button data-a="kat" data-v="${c}" class="${G.kat.includes(c) ? 'on' : ''}" aria-pressed="${G.kat.includes(c)}">${c}</button>`).join('')}</div>
  <details ${acikOzel ? 'open' : ''} id="ozelk"><summary>Kendi sorularını ekle${oz ? ' (' + oz + ')' : ''}</summary><p style="margin-bottom:8px">Her satıra bir soru: soru | doğru cevap. İstersen ardından | ile yanlış şıklar ekle.</p><textarea id="ozel" aria-label="Kendi soruların" placeholder="Ayşe'nin ilk telefonu neydi? | Nokia 3310">${esc(al('ozel', ''))}</textarea><button class="g" data-a="ozel">Soruları kaydet</button></details>
  <button class="b" data-a="basla" id="basla" ${S.p.length < 2 ? 'disabled' : ''}>${S.p.length < 2 ? 'En az 2 oyuncu gerekli' : 'Oyunu başlat'}</button>`;
}
const soru = () => `<div class="q"><p>${esc(S.c)}</p><h2>${esc(S.q)}</h2></div>`;
const cubuk = '<div class="bar" id="bar"><i></i></div>';
const atla = yazi => kurucu() ? `<button class="g" data-a="ilerle">${yazi}</button>` : '';
function yazma() {
  const j = al('joker', {}), kalan = 2 - (j.g === tur.split('-')[0] ? j.n : 0);
  let h = soru() + cubuk;
  if (tv) return h + '<div class="wait"><p class="big">Yalanlar yazılıyor</p></div>';
  if (sahte) h += `<div class="wait"><p class="big">Oltayı attın</p><p>Senin yalanın: ${esc(duzgun(sahte))}</p><button class="link" data-a="degis">Değiştir</button></div>`;
  else h += (uyari ? `<p class="warn" role="alert">${uyari}</p>` : '') + `<form id="f" class="list"><input type="text" id="cevap" maxlength="60" placeholder="İnandırıcı bir yalan yaz" aria-label="Uydurma cevabın" autocomplete="off" enterkeyhint="send"><button class="b">Oltayı at</button></form>${kalan > 0 && S.yem.length ? `<button class="g" data-a="joker">Aklıma gelmedi, sen öner (${kalan} hak)</button>` : ''}`;
  return h + atla('Beklemeden oylamaya geç');
}
function oylamaEk() {
  const benim = sade(sahte);
  return soru() + cubuk + `<h3 style="margin:0">${tv ? 'Hangisi doğru?' : oy == null ? 'Sence hangisi doğru?' : 'Seçtin. Süre bitene kadar değiştirebilirsin.'}</h3><div class="list">${S.sec.map((o, i) => tv ? `<div class="o">${esc(o.t)}</div>` : benim && sade(o.t) === benim ? `<button class="o me" disabled>${esc(o.t)}<small>Bu senin yalanın</small></button>` : `<button class="o ${oy === i ? 'on' : ''}" data-a="oy" data-v="${i}" aria-pressed="${oy === i}">${esc(o.t)}</button>`).join('')}</div>` + atla('Beklemeden sonucu göster');
}
const tablo = (kazanan) => { const p = [...S.p].sort((a, b) => b.puan - a.puan); return `<div class="tab">${p.map(x => `<div class="${kazanan && x.puan === p[0].puan ? 'w' : ''}"><span>${x.av}</span><span>${esc(x.ad)}</span>${x.kaz ? `<i>+${x.kaz}</i>` : ''}<b>${x.puan}</b></div>`).join('')}</div>`; };
function sonuc() {
  const l = S.sec.filter(o => !o.ok && (o.by.length || o.sc.length)).sort((a, b) => a.sc.length - b.sc.length).concat(S.sec.filter(o => o.ok));
  return soru() + `<div class="list rev">${l.map((o, i) => `<div class="o ${o.ok ? 'true' : o.sc.length ? 'bait' : ''}" style="--i:${i}">${esc(o.t)}<small>${o.ok ? 'Doğru cevap. ' + (o.sc.length ? 'Bilen: ' + o.sc.map(kisi).join(', ') : 'Kimse bilemedi!') : (o.by.length ? 'Uyduran: ' + o.by.map(kisi).join(', ') : 'Oyunun yemi') + '. ' + (o.sc.length ? 'Zokayı yutan: ' + o.sc.map(kisi).join(', ') : 'Kimse yutmadı.')}</small></div>`).join('')}</div>
  <h3>Puanlar</h3>${tablo()}${kurucu() ? `<button class="b" data-a="ilerle">${S.no >= S.top ? 'Kazananı göster' : 'Sıradaki soru'}</button>` : ''}`;
}
function son() {
  const m = Math.max(...S.p.map(p => p.puan)), w = S.p.filter(p => p.puan === m), k = [...S.p].sort((a, b) => b.kan - a.kan)[0];
  return `<div class="wait"><p style="font-size:84px;line-height:1.1">${w.map(p => p.av).join('')}</p><h1 style="font-size:42px">${w.map(p => esc(p.ad)).join(' ve ')} kazandı</h1>${k && k.kan ? `<p>En usta yalancı: ${esc(k.ad)}, ${k.kan} kez kandırdı.</p>` : ''}</div>${tablo(true)}${kurucu() ? '<button class="b" data-a="tekrar">Yeni oyuna hazırlan</button>' : '<p style="text-align:center">Yeni oyunu kuran kişi başlatacak.</p>'}`;
}
function ciz() {
  if (!kod) return giris();
  if (atildi) { set($('top'), '<b>Zoka</b><div class="r"><button class="g s" data-a="cik">Ana sayfa</button></div>'); set($('strip'), ''); return set($('main'), '<div class="wait"><p class="big">Oyundan çıkarıldın</p></div>'); }
  const oyunda = S && (S.f === 'yaz' || S.f === 'oy' || S.f === 'sonuc');
  set($('top'), `<b>${oyunda ? S.no + ' / ' + S.top : 'Zoka'}</b><span id="sn"></span><div class="r">${oyunda ? '<span>' + kod + '</span>' : ''}<button class="g s" data-a="cik">Çık</button></div>`);
  if (!S) { set($('strip'), ''); return set($('main'), `<div class="wait"><p class="big">${kod} aranıyor</p><p>Oyunu kuran telefonda sayfanın açık olması gerekiyor. Kodun doğru olduğuna da bak.</p></div>`); }
  const oc = document.activeElement && document.activeElement.id;
  const c = $('cevap'); if (c) taslak = c.value; else if (uyari) taslak = '';
  if (set($('main'), { lobi, yaz: yazma, oy: oylamaEk, sonuc, son }[S.f]())) { const y = $('cevap'); if (y) { y.value = taslak; if (oc === 'cevap') y.focus(); } }
  set($('strip'), S.f === 'sonuc' || S.f === 'son' ? '' : S.p.map(p => `<div class="p ${p.ok ? 'done' : ''} ${p.var ? '' : 'off'}"><span>${p.av}</span><span>${esc(p.ad)}</span>${S.f === 'lobi' ? '' : `<em>${p.puan}</em>`}${p.ok ? '<span aria-label="hazır">✓</span>' : ''}${kurucu() && p.id !== ben.id && S.f === 'lobi' ? `<button data-a="at" data-v="${esc(p.id)}" aria-label="${esc(p.ad)} oyuncusunu çıkar">✕</button>` : ''}</div>`).join(''));
  sayac();
}
function sayac() {
  if (!kod || !oda) return;
  const kop = !kurucu() && S && Date.now() - sonDurum > 9000;
  set($('net'), !oda.bagli() ? 'Bağlanıyor…' : kop && !atildi ? 'Oyunu kuran telefondan ses yok. Ekranı açılınca oyun kaldığı yerden sürer.' : '');
  const k = bitis && !kop ? Math.max(0, bitis - Date.now()) : 0, b = $('bar');
  if ($('sn')) $('sn').textContent = bitis ? Math.ceil(k / 1000) + ' sn' : '';
  if (b) { b.firstChild.style.transform = `scaleX(${Math.min(1, k / 1000 / S.sure)})`; b.classList.toggle('low', k < 10000); }
}
const hata = t => { const e = $('hata'); e.textContent = t; e.hidden = false; e.scrollIntoView({ block: 'nearest' }); };
const EYLEM = {
  av(v) { ben.av = v; yaz('ben', ben); const a = $('ad').value, k = $('kod') && $('kod').value; ben.ad = a; giris(); $('ad').value = a; if (k) $('kod').value = k; },
  kur() {
    if (!adAl()) return;
    const k = Array.from(crypto.getRandomValues(new Uint32Array(5)), x => HARF[x % HARF.length]).join('');
    yaz('oda-' + k, { f: 'lobi', p: {}, at: {}, n: 10, sy: 75, so: 40, kat: Object.keys(SORULAR), gid: '', no: 0, top: 0, bit: 0, sure: 75 });
    gir(k);
  },
  katil() { const k = kodAl(); if (k && adAl()) gir(k); },
  izle() { const k = kodAl(); if (k) gir(k, true); },
  cik() { if (!kurucu() || confirm('Oyunu sen kurdun. Çıkarsan oyun herkes için biter.')) cik(); },
  async davet() { try { if (navigator.share) await navigator.share({ title: 'Zoka', text: 'Zoka oynuyoruz, katıl:', url: baglanti() }); else { await navigator.clipboard.writeText(baglanti()); document.querySelector('[data-a=davet]').textContent = 'Link kopyalandı'; } } catch (e) { if (e.name !== 'AbortError') prompt('Bu linki gönder:', baglanti()); } },
  n(v) { G.n = +v; yay(); }, sy(v) { G.sy = +v; yay(); },
  kat(v) { const i = G.kat.indexOf(v); if (i < 0) G.kat.push(v); else if (G.kat.length > 1) G.kat.splice(i, 1); yay(); },
  ozel() { const t = $('ozel').value, n = ayir(t, '').length; yaz('ozel', t); acikOzel = true; G.kat = G.kat.filter(c => c !== 'Bizim sorular'); if (n) G.kat.push('Bizim sorular'); if (!G.kat.length) G.kat = Object.keys(SORULAR); yay(); },
  at(v) { G.at[v] = 1; delete G.p[v]; yay(); },
  basla() { if (oyuncular().length > 1) { const t = $('ozel'); if (t) yaz('ozel', t.value); baslat(); } }, ilerle, tekrar() { G.f = 'lobi'; G.bit = 0; for (const p of oyuncular()) if (!canli(p)) delete G.p[p.id]; yay(); },
  joker() { const g = tur.split('-')[0], j = al('joker', {}), n = j.g === g ? j.n : 0; if (n > 1) return; const i = [...S.p].findIndex(p => p.id === ben.id); yaz('joker', { g, n: n + 1 }); sahte = S.yem[Math.max(0, i) % S.yem.length]; sakla(); yolla(); ciz(); },
  degis() { taslak = sahte; sahte = ''; sakla(); yolla(); ciz(); const c = $('cevap'); c && (c.value = taslak, c.focus()); },
  oy(v) { oy = +v; sakla(); yolla(); ciz(); }
};
const adAl = () => { const a = $('ad').value.trim(); if (!a) { $('ad').focus(); hata('Önce adını yaz.'); return ''; } ben.ad = a; yaz('ben', ben); return a; };
const kodAl = () => { const k = davetKodu || $('kod').value.trim().toLocaleUpperCase('tr').replace(/İ/g, 'I'); if (/^[A-Z]{5}$/.test(k)) return k; hata('Oyun kodu 5 harflidir.'); return ''; };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) EYLEM[b.dataset.a](b.dataset.v); });
document.addEventListener('submit', e => {
  e.preventDefault(); const v = $('cevap').value.trim(); if (!sade(v)) return;
  sahte = v; uyari = ''; taslak = ''; sakla(); yolla(); ciz();
});
document.addEventListener('toggle', e => { if (e.target.id === 'ozelk') acikOzel = e.target.open; }, true);
addEventListener('hashchange', () => { if (!kod) giris(); else if (decodeURIComponent(location.hash.slice(1)).toUpperCase() !== kod) location.reload(); });
ciz();
}
