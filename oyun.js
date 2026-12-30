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
const kucuk = s => String(s).toLocaleLowerCase('tr');
const duzgun = s => kucuk(String(s).replace(/(^|[^\p{L}])([IVX]+)(?!\p{L})/gu, (m, a, b) => a + b.toLowerCase())).replace(/\s+/g, ' ').trim().replace(/[.!]+$/, '').slice(0, 60);
const uzak = (a, b) => { let r = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const y = [i]; for (let k = 1; k <= b.length; k++) y[k] = Math.min(r[k] + 1, y[k - 1] + 1, r[k - 1] + (a[i - 1] !== b[k - 1])); r = y; } return r[b.length]; };
const sayilar = s => (s.match(/\d+/g) || []).join();
// Aynı cevap mı: büyük/küçük harf, Türkçe karakter ve ufak yazım hataları fark sayılmaz; sayılar birebir tutmalı
const benzer = (a, b) => {
  a = sade(a); b = sade(b); if (a === b) return true;
  if (sayilar(a) !== sayilar(b)) return false;
  const n = Math.min(a.length, b.length); return n >= 5 && uzak(a, b) <= (n >= 9 ? 2 : 1);
};
// Ada ek getirir: Can'ın, Ayşe'ye, Umut'u
const taki = (ad, t) => {
  if (!t) return ad;
  const s = kucuk(ad).replace(/[^\p{L}]+$/u, ''), v = (s.match(/[aıoueiöü]/g) || ['e']).pop(), son = /[aıoueiöü]$/.test(s), i = { a: 'ı', 'ı': 'ı', e: 'i', i: 'i', o: 'u', u: 'u', 'ö': 'ü', 'ü': 'ü' }[v];
  return ad + "'" + (t === 'ın' ? (son ? 'n' : '') + i + 'n' : (son ? 'y' : '') + (t === 'a' ? 'aıou'.includes(v) ? 'a' : 'e' : i));
};
const parca = s => s.split(/\s+/).map(sade).filter(Boolean);
// Doğruyu ele veren her yazım: doğru cevabı içinde geçirmek ya da belirgin bir parçasını yazmak da sayılır
const dogruMu = (f, q) => q.a.some(a => {
  if (benzer(f, a)) return true;
  const x = parca(f), y = parca(a), var1 = (t, l) => l.some(u => u === t || t.length >= 5 && !/\d/.test(t) && uzak(t, u) <= 1);
  return y.every(t => var1(t, x)) || sade(f).length >= 5 && x.every(t => var1(t, y));
});
const ayir = (txt, c) => txt.trim().split('\n').map(l => l.split('|').map(x => x.trim())).filter(p => p[0] && p[1]).map(p => { const a = p[1].split('/').map(x => x.trim()).filter(Boolean); return { c, q: p[0], a, d: p.slice(2, 5).filter(Boolean) }; });

// Kendi soruları: [{ q, a }]; eski sürümün satırlı metnini de okur
const ozel = () => { const v = al('ozel', []); return Array.isArray(v) ? v : ayir(String(v), '').map(x => ({ q: x.q, a: x.a[0] })); };
function ozelEkle() {
  const q = $('ozs'), a = $('ozc'); if (!q || !q.value.trim() || !sade(a.value)) return false;
  yaz('ozel', [...ozel(), { q: q.value.trim().slice(0, 200), a: a.value.trim().slice(0, 60) }]); q.value = a.value = ''; return true;
}
const ben = al('ben', null) || { id: Math.random().toString(36).slice(2, 10), ad: '', av: AV[Math.random() * AV.length | 0] };
yaz('ben', ben);
let kod = '', oda = null, G = null, S = null, sonDurum = 0, bitis = 0, saat = null;
let tur = '', sahte = '', den = 0, oy = null, uyari = '', seq = 0, acikOzel = false, acikOzet = false, odaAcik = false, taslak = '', atildi = false;
const an = () => (seq = Math.max(seq + 1, Date.now()));

/* ---------- Kurucu: oyunun tek doğru hâli bu telefonda durur ---------- */
const kurucu = () => !!G;
const canli = p => !!p.bot || p.id === ben.id || Date.now() - p.gor < 14000;
const oyuncular = () => Object.values(G.p);
// "Kim bilir?" modu: herkes oyunun başında kendi sorularını cevaplar, sonra bu sorular tek tek oynanır. Bilgisayar şık eklemez, o yüzden en az 4 kişi gerekir.
const kimMi = () => G.mod === 'kim';
const enAz = () => kimMi() ? 4 : 2;
function kaydet() { yaz('oda-' + kod, G); }
function baslat() {
  acikOzet = false; G.kim = ''; G.tani = {}; G.giz = {};
  if (kimMi()) return hazirlik();
  const oz = ozel().map(x => ({ c: 'Bizim sorular', q: x.q, a: [x.a], d: [] }));
  const hepsi = G.kat.flatMap(c => ayir(SORULAR[c] || '', c));
  const gorulen = new Set(al('gorulen', []));
  let yeni = hepsi.filter(q => !gorulen.has(q.q));
  if (yeni.length < G.n) { yaz('gorulen', [...gorulen].filter(x => !hepsi.some(q => q.q === x))); yeni = kar(yeni).concat(kar(hepsi.filter(q => gorulen.has(q.q)))); }
  else yeni = kar(yeni);
  // Kurucunun soruları bu yarışmada kesin çıkar: ilki 4. sıradan başlar, kalanı arkaya yayılır.
  const n = Math.max(G.n, oz.length), bas = Math.min(3, n - oz.length);
  G.deste = yeni.slice(0, n - oz.length);
  oz.forEach((q, i) => G.deste.splice(bas + Math.floor(i * (n - bas) / oz.length), 0, q));
  ilkTur();
}
// Hazırlık: herkese kendi hakkında 3 soru (6 kişi ve üstünde 2)
const kisiBasi = n => n >= 6 ? 2 : 3;
function hazirlik() {
  const n = kisiBasi(oyuncular().filter(canli).length), hepsi = KISISEL.trim().split('\n'), g = new Set(al('gorulenkim', []));
  G.kb = n; G.kis = {}; G.hz = {}; G.q = null; G.sec = []; G.deste = []; G.sahte = {}; G.oy = {}; G.no = G.top = 0; G.gid = Date.now().toString(36);
  G.yedek = kar(hepsi.filter(x => g.has(x))).concat(kar(hepsi.filter(x => !g.has(x)))); // sondan çekilir: önce görülmemişler
  if (hepsi.length - g.size < 40) yaz('gorulenkim', null);
  for (const p of oyuncular()) { p.puan = p.kandir = p.yut = p.bil = 0; if (canli(p)) kisVer(p); }
  G.f = 'hazir'; G.sure = 50 * n; G.bit = Date.now() + G.sure * 1000; yay();
}
function kisSoru(p) {
  const s = G.yedek.pop(); yaz('gorulenkim', [...new Set([...al('gorulenkim', []), s])]);
  return { s, q: s.replace(/\{(.*?)\}/g, (m, t) => taki(p.ad, t)), a: '', deg: 0 };
}
const kisVer = p => { G.kis[p.id] = Array.from({ length: G.kb }, () => kisSoru(p)); };
function hazirBitti() {
  const l = {}; let once = '';
  for (const [id, k] of Object.entries(G.kis)) { const v = kar(k.filter(x => sade(x.a))).map(x => ({ c: 'Kim bilir?', q: x.q, a: [x.a], d: [], s: x.s, kim: id })); if (v.length) l[id] = v; }
  G.deste = [];
  // Art arda aynı kişi gelmesin diye her adımda sorusu en çok kalan başka birinden alınır
  for (;;) {
    const a = kar(Object.keys(l).filter(id => l[id].length)).sort((x, y) => l[y].length - l[x].length); if (!a.length) break;
    once = a.find(id => id !== once) || a[0]; G.deste.push(l[once].pop());
  }
  G.kis = {}; G.yedek = [];
  if (!G.deste.length) { G.f = 'lobi'; G.bit = 0; return yay(); }
  G.top = G.deste.length; yeniTur();
}
function ilkTur() {
  G.top = G.deste.length; G.no = 0; G.gid = Date.now().toString(36);
  for (const p of oyuncular()) { p.puan = 0; p.kandir = 0; p.yut = 0; p.bil = 0; }
  yeniTur();
}
function yeniTur() {
  if (G.no >= G.top) { G.f = 'son'; G.bit = 0; if (!kimMi()) yaz('ozel', null); return yay(); }
  G.q = G.deste[G.no++]; G.f = 'yaz'; G.sahte = {}; G.oy = {}; G.kotu = {}; G.sec = []; G.kaz = {}; G.yem = kar(G.q.d);
  if (kimMi()) {
    G.kim = G.q.kim;
  } else if (G.q.c !== 'Bizim sorular') yaz('gorulen', [...new Set([...al('gorulen', []), G.q.q])]);
  G.sure = G.sy; G.bit = Date.now() + G.sure * 1000; yay();
}
// Kurucunun yazdığı soruların hazır yanlış cevabı yok: sayıysa yakın sayılar, değilse bankadan benzer uzunlukta cevaplar.
function yedekYem(c) {
  c = duzgun(c);
  if (/\d/.test(c)) return kar([-3, -2, -1, 1, 2, 3, 4, 5]).map(k => c.replace(/\d+/, s => String(Math.abs(+s + k)))).filter(x => x !== c);
  const kel = c.split(' ').length;
  return kar(Object.keys(SORULAR).flatMap(k => ayir(SORULAR[k], k)).map(q => duzgun(q.a[0])).filter(x => !/\d/.test(x)))
    .map(x => [Math.abs(x.length - c.length) + 4 * Math.abs(x.split(' ').length - kel), x]).sort((a, b) => a[0] - b[0]).slice(0, 40).sort(() => Math.random() - .5).map(x => x[1]);
}
function oylama() {
  // Hiç yalan yoksa oylanacak bir şey olmaz
  if (kimMi() && !Object.keys(G.sahte).length) { G.f = 'sonuc'; G.bit = 0; return yay(); }
  const m = new Map();
  m.set(sade(G.q.a[0]), { t: duzgun(G.q.a[0]), by: [], ok: true });
  for (const [id, t] of Object.entries(G.sahte)) { const k = sade(t); if (m.has(k)) m.get(k).by.push(id); else m.set(k, { t: duzgun(t), by: [id] }); }
  // Bilgisayar yalnızca şık sayısını 4'e tamamlar: 2 kişide 1 şık ekler, 3 kişi ve üstünde eklemez.
  const ekle = l => { for (const d of l) if (m.size < 4 && !dogruMu(d, G.q) && ![...m.values()].some(o => benzer(o.t, d))) m.set(sade(d), { t: duzgun(d), by: [] }); };
  if (!kimMi()) ekle(G.yem); if (!kimMi() && m.size < 4) ekle(yedekYem(G.q.a[0]));
  G.sec = kar(m.values()); G.f = 'oy'; G.sure = G.so; G.bit = Date.now() + G.sure * 1000; yay();
}
// "Kim bilir?"in son sorusunda puanlar 2 katıdır
const kat = () => kimMi() && G.no >= G.top ? 2 : 1;
function goster() {
  for (const [id, i] of Object.entries(G.oy)) {
    const o = G.sec[i]; if (!o || !G.p[id]) continue;
    const ver = (k, n) => { n *= kat(); if (G.p[k]) { G.p[k].puan += n; G.kaz[k] = (G.kaz[k] || 0) + n; } };
    if (o.ok) { ver(id, 1); if (kimMi()) { ver(G.kim, 1); const t = G.tani[G.kim] = G.tani[G.kim] || {}; t[id] = (t[id] || 0) + 1; } G.p[id].bil = (G.p[id].bil || 0) + 1; } else G.p[id].yut = (G.p[id].yut || 0) + 1;
    if (kimMi()) { const z = G.giz[G.kim] = G.giz[G.kim] || [0, 0]; z[0] += !!o.ok; z[1]++; }
    if (!o.ok) for (const k of o.by) { ver(k, 2); if (G.p[k]) G.p[k].kandir++; }
  }
  G.f = 'sonuc'; G.bit = 0; yay();
}
const ilerle = () => G.f === 'hazir' ? hazirBitti() : G.f === 'yaz' ? oylama() : goster();
const turAdi = () => G.gid + '-' + G.no;
function isle(m) {
  if (m.k !== 'p' || typeof m.id !== 'string' || G.at[m.id]) return;
  let p = G.p[m.id], degisti = false;
  if (m.git) { if (p && G.f === 'lobi') { delete G.p[m.id]; yay(); } else if (p) { p.gor = 0; yay(); } return; }
  if (!p) { if (oyuncular().length >= 16) return; p = G.p[m.id] = { id: m.id, puan: 0, kandir: 0, s: 0 }; degisti = true; }
  const yeni = G.f === 'hazir' && !G.kis[m.id];
  if (m.s <= p.s) return;
  if (!canli(p)) degisti = true;
  p.s = m.s; p.gor = Date.now();
  const ad = String(m.ad).slice(0, 14), av = AV.includes(m.av) ? m.av : AV[0];
  if (p.ad !== ad || p.av !== av) { p.ad = ad; p.av = av; degisti = true; }
  if (yeni) { kisVer(p); degisti = true; }
  if (m.tur === turAdi()) {
    if (G.f === 'hazir') {
      const k = G.kis[m.id];
      if (!G.hz[m.id]) {
        if (Array.isArray(m.deg)) k.forEach((x, i) => { if (m.deg[i] && !x.deg && G.yedek.length) { k[i] = kisSoru(p); k[i].deg = 1; degisti = true; } });
        if (m.h && typeof m.h === 'object') for (const x of k) if (typeof m.h[x.q] === 'string') x.a = duzgun(m.h[x.q]);
        if (m.ht && k.every(x => sade(x.a))) { G.hz[m.id] = 1; degisti = true; }
      }
    } else if (G.f === 'yaz') {
      // İlk kabul edilen yalan kilitlenir
      const f = typeof m.f === 'string' ? duzgun(m.f) : '';
      if (!(kimMi() && m.id === G.kim) && sade(f) && G.sahte[m.id] == null && G.kotu[m.id] !== m.d) {
        if (dogruMu(f, G.q) || Object.values(G.sahte).some(x => benzer(x, f))) G.kotu[m.id] = m.d; else G.sahte[m.id] = f;
        degisti = true;
      }
    } else if (G.f === 'oy' && !(kimMi() && m.id === G.kim) && Number.isInteger(m.o) && G.sec[m.o] && !G.sec[m.o].by.includes(m.id) && G.oy[m.id] == null) { G.oy[m.id] = m.o; degisti = true; }
  }
  if (degisti) { hepsiMi(); yay(); }
}
const SURELI = ['hazir', 'yaz', 'oy'];
const yapan = () => G.f === 'hazir' ? G.hz : G.f === 'yaz' ? G.sahte : G.oy;
const hazirMi = p => yapan()[p.id] != null || G.f !== 'hazir' && kimMi() && p.id === G.kim;
function hepsiMi() {
  if (!SURELI.includes(G.f)) return;
  const a = oyuncular().filter(canli);
  if (a.length > 1 && a.every(hazirMi) && G.bit - Date.now() > 1200) G.bit = Date.now() + 1200;
}
/* ---------- Deneme botları: kurucunun telefonunda oynar, yalnızca kurucu eklerse vardır ---------- */
const botlar = () => oyuncular().filter(p => p.bot);
function botOyna() {
  if (!SURELI.includes(G.f)) return;
  let degisti = false;
  for (const p of botlar()) {
    if (hazirMi(p) || Math.random() > .15) continue;
    if (G.f === 'hazir') { for (const x of G.kis[p.id]) x.a = duzgun(kar(BOTCEVAP[x.s])[0]); G.hz[p.id] = 1; }
    else if (G.f === 'yaz') {
      const uyar = t => !dogruMu(t, G.q) && !Object.values(G.sahte).some(x => benzer(x, t));
      const f = kar(kimMi() ? BOTCEVAP[G.q.s] : G.q.d).find(uyar) || (kimMi() ? kar(Object.values(BOTCEVAP).flat()) : yedekYem(G.q.a[0])).find(uyar);
      if (!f) continue; G.sahte[p.id] = duzgun(f);
    } else { const l = G.sec.map((x, i) => i).filter(i => !G.sec[i].by.includes(p.id)); if (!l.length) continue; G.oy[p.id] = kar(l)[0]; }
    degisti = true;
  }
  if (degisti) { hepsiMi(); yay(); }
}
/* ---------- Oda emojileri: kalıcı değil, gelen gösterir ---------- */
const EMO = ['😂', '😱', '🤔', '😎', '😡', '👏', '❤️', '🐟'];
const goruldu = new Set(); let sonEmoji = 0;
function emojiYolla(id, e) { const m = { k: 'e', id, e, n: Math.random().toString(36).slice(2) }; emojiGoster(m); oda && oda.gonder(m); }
function emojiGoster(m) {
  if (!EMO.includes(m.e) || goruldu.has(m.n)) return;
  goruldu.add(m.n); if (goruldu.size > 300) goruldu.clear();
  const k = [...document.querySelectorAll('.oda [data-k]')].find(x => x.dataset.k === m.id); if (!k || document.querySelectorAll('.ucan').length > 40) return;
  const r = k.getBoundingClientRect(), u = document.createElement('span');
  u.className = 'ucan'; u.textContent = m.e; u.style.left = r.left + r.width / 2 + (Math.random() * 30 - 15) + 'px'; u.style.top = r.top + 'px';
  document.body.append(u); setTimeout(() => u.remove(), 2200);
}
/* ---------- Sohbet: yalnızca açık telefonların belleğinde durur, hiçbir yere kaydedilmez ---------- */
let sohbet = [], okunmadi = 0, balonT = 0;
function sohbetAl(m) {
  if (atildi || !S || typeof m.t !== 'string' || typeof m.n !== 'string' || sohbet.some(x => x.n === m.n)) return;
  const p = S.p.find(x => x.id === m.id), t = m.t.trim().slice(0, 200); if (!p || !t) return;
  sohbet.push({ n: m.n, id: p.id, ad: p.ad, av: p.av, t }); if (sohbet.length > 100) sohbet.shift();
  if ($('sohbet').open) return sohbetCiz(p.id === ben.id);
  okunmadi++; $('balon').textContent = p.av + ' ' + p.ad + ': ' + t; $('balon').hidden = false;
  clearTimeout(balonT); balonT = setTimeout(() => { $('balon').hidden = true; }, 4000); ciz();
}
function sohbetCiz(alta) {
  const l = $('sl'), dip = alta || l.scrollHeight - l.scrollTop - l.clientHeight < 80;
  set(l, sohbet.length ? sohbet.map(x => `<div class="${x.id === ben.id ? 'ben' : ''}">${yuz(x.av)}<p><b>${esc(x.ad)}</b>${esc(x.t)}</p></div>`).join('') : '<p class="bos">Henüz mesaj yok. Yazılanlar oda kapanınca silinir.</p>');
  if (dip) l.scrollTop = l.scrollHeight;
}
function sohbetYolla() {
  const t = $('sy').value.trim(); if (!t || !oda || !oda.bagli()) return;
  const m = { k: 'c', id: ben.id, t, n: Math.random().toString(36).slice(2) };
  $('sy').value = ''; sohbetAl(m); oda.gonder(m);
}
function sohbetSil() { sohbet = []; okunmadi = 0; clearTimeout(balonT); $('balon').hidden = true; $('sy').value = ''; set($('sl'), ''); if ($('sohbet').open) $('sohbet').close(); }
// Klavye açılınca pencere görünen alana sığsın
function sohbetBoy() { const v = window.visualViewport, s = $('sohbet'); if (!v || !s.open) return; s.style.top = v.offsetTop + 'px'; s.style.height = v.height + 'px'; $('sl').scrollTop = $('sl').scrollHeight; }
if (window.visualViewport) for (const x of ['resize', 'scroll']) visualViewport.addEventListener(x, sohbetBoy);
function gorunum() {
  const acik = G.f === 'sonuc', sureli = SURELI.includes(G.f);
  const s = { k: 's', s: an(), f: G.f, kur: ben.id, tur: G.gid ? turAdi() : '', no: G.no, top: G.top, sure: G.sure, kal: G.bit ? Math.max(0, G.bit - Date.now()) : 0, at: Object.keys(G.at), n: G.n, mod: G.mod || 'bilgi', kim: kimMi() && ['yaz', 'oy', 'sonuc'].includes(G.f) ? G.kim : '', x: G.f === 'lobi' ? 1 : kat(),
    p: oyuncular().map(p => ({ id: p.id, ad: p.ad, av: p.av, puan: p.puan, kan: p.kandir, yut: p.yut || 0, bil: p.bil || 0, var: canli(p), ok: sureli && hazirMi(p), kaz: acik ? G.kaz[p.id] || 0 : 0 })) };
  if (G.q && G.f !== 'lobi' && G.f !== 'son' && G.f !== 'hazir') { s.c = G.q.c; s.q = G.q.q; }
  if (G.f === 'yaz') { s.kotu = G.kotu; if (kimMi()) s.yal = Object.entries(G.sahte); }
  if (G.f === 'hazir') s.kis = Object.fromEntries(Object.entries(G.kis).map(([id, k]) => [id, k.map(x => [x.q, x.deg])]));
  if (G.f === 'son' && kimMi()) { s.tani = G.tani; s.giz = G.giz; }
  if (G.f === 'son') s.ozet = G.deste.filter(q => q.a.length).map(q => ({ q: q.q, a: duzgun(q.a[0]) }));
  if (G.f === 'oy') s.sec = G.sec.map(o => ({ t: o.t }));
  if (acik) s.sec = G.sec.map((o, i) => ({ t: o.t, ok: !!o.ok, by: o.by, sc: Object.keys(G.oy).filter(k => G.oy[k] === i) }));
  return s;
}
function yay() { kaydet(); const s = gorunum(); oda && oda.gonder(s); durum(s); }

/* ---------- Oyuncu ---------- */
// Kendi hakkındaki sorulara yazdıkları; oyun boyunca yalnızca kendi telefonunda durur
let kendi = { gid: '', h: {}, ht: 0, deg: [] };
function yolla() {
  if (atildi || !kod) return;
  const m = { k: 'p', id: ben.id, ad: ben.ad, av: ben.av, s: an(), tur, f: sahte, d: den, o: oy };
  if (S && S.f === 'hazir') { m.h = kendi.h; m.ht = kendi.ht; m.deg = kendi.deg; }
  if (kurucu()) isle(m); else oda && oda.gonder(m);
}
function durum(s) {
  if (S && s.s <= S.s) return;
  S = s; sonDurum = Date.now(); bitis = s.kal ? Date.now() + s.kal : 0;
  if (s.at.includes(ben.id)) atildi = true;
  const gid = s.tur.split('-')[0];
  if (s.mod === 'kim' && gid && kendi.gid !== gid) { kendi = al('kendi', {}); if (kendi.gid !== gid) kendi = { gid, h: {}, ht: 0, deg: [] }; }
  if (s.f === 'son' || s.f === 'lobi') { if (kendi.gid) { kendi = { gid: '', h: {}, ht: 0, deg: [] }; yaz('kendi', null); } }
  if (s.tur !== tur) { tur = s.tur; sahte = ''; oy = null; den = 0; uyari = ''; taslak = ''; const k = al('cevap', {}); if (k.tur === tur) { sahte = k.f; oy = k.o; den = k.d || 0; } scrollTo(0, 0); }
  if (s.kotu && sahte && s.kotu[ben.id] === den) { uyari = 'Başka bir şey yazmayı dene.'; sahte = ''; sakla(); if ($('cevap')) $('cevap').value = ''; }
  ciz();
}
const sakla = () => yaz('cevap', { tur, f: sahte, d: den, o: oy });
async function gir(k) {
  sohbetSil(); kod = k; atildi = odaAcik = false; ilk.clear(); S = null; tur = ''; sahte = ''; oy = null; sonDurum = Date.now();
  G = al('oda-' + kod, null);
  if (G) { G.kat = G.kat.filter(c => SORULAR[c]); if (!G.kat.length) G.kat = Object.keys(SORULAR); }
  history.replaceState(null, '', location.pathname + location.search + '#' + kod);
  if (G) for (const p of oyuncular()) if (p.id !== ben.id) p.gor = Date.now();
  ciz();
  try { oda = await odaAc(kod, m => { if (!m) return kurucu() ? yay() : yolla(); if (m.k === 'e') return emojiGoster(m); if (m.k === 'c') return sohbetAl(m); if (m.k === 'kapat') { if (!kurucu() && S && m.kur === S.kur) cik('Oyunu kuran kişi odayı kapattı.'); return; } if (kurucu()) isle(m); else if (m.k === 's' && m.p && Array.isArray(m.at)) durum(m); }); }
  catch { return set($('net'), 'Bağlantı kurulamadı. Sayfayı https adresinden, güncel bir tarayıcıyla aç.'); }
  yolla(); if (kurucu()) yay();
  let son = Date.now(), n = 0;
  clearInterval(saat);
  saat = setInterval(() => {
    const t = Date.now(), ara = t - son; son = t; n++;
    if (kurucu()) {
      if (ara > 4000) { if (G.bit) G.bit += ara; for (const p of oyuncular()) p.gor += ara; }
      if (G.bit && t >= G.bit && SURELI.includes(G.f)) ilerle();
      botOyna();
      if (n % 5 === 0) { hepsiMi(); yay(); }
    }
    if (n % 8 === 0 || S && S.f === 'hazir' && !kendi.ht && bitis && bitis - t < 2000) yolla();
    sayac();
  }, 500);
  uyanik();
}
let kilit = null;
async function uyanik() { try { if (!document.hidden && kod && (!kilit || kilit.released)) kilit = await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { uyanik(); if (!document.hidden && kod) setTimeout(yolla, 1500); });
function cik(not) {
  if (oda) { const o = oda, son = kurucu() ? { k: 'kapat', kur: ben.id } : { k: 'p', id: ben.id, git: 1 }; oda.gonder(son); setTimeout(() => o.gonder(son), 250); setTimeout(() => o.kapat(), 700); }
  if (kurucu()) { if (G.f !== 'lobi' && !kimMi()) yaz('ozel', null); yaz('oda-' + kod, null); }
  yaz('kendi', null); sohbetSil(); clearInterval(saat); kod = ''; oda = G = S = null; atildi = false; kilit && kilit.release && kilit.release().catch(() => {}); kilit = null;
  history.replaceState(null, '', location.pathname + location.search); ciz(); if (typeof not === 'string') hata(not);
}

/* ---------- Ekranlar ---------- */
const BALIK = `<svg viewBox="58 20 290 250" aria-hidden="true"><path d="M318 0v138" stroke="#fff" stroke-width="4"/><circle cx="318" cy="66" r="15" fill="#fff"/><path d="M303 66a15 15 0 0 1 30 0z" fill="#ff4d6d"/><path d="M318 143v66a27 27 0 0 1-54 0l0-10 17 15" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><circle cx="318" cy="137" r="8" fill="none" stroke="#fff" stroke-width="5"/><path fill="#d17a08" d="M136 214l-66-46q14 44-4 92z"/><path fill="#ffb52e" d="M112 214q46-68 118-52 34 8 50 38l-28 14 22 16q-22 38-70 40-54 0-92-56z"/><path fill="#e88f12" d="M112 214q54 34 162 16-22 38-70 40-54 0-92-56z"/><path fill="#ff5fa8" d="M160 168q28-36 66-7-30 0-66 7zM172 216q-34 4-40 34 32 4 56-24z"/><circle cx="231" cy="190" r="14" fill="#fff"/><circle cx="236" cy="190" r="7" fill="#1b2768"/></svg>`;
const ciz1 = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IK = { soz: ciz1('<path d="M4 5h16v11H11l-5 4v-4H4z"/>').replace('<svg', '<svg width="24" height="24"'), kur: ciz1('<path d="M12 4v16M4 12h16"/>'), katil: ciz1('<circle cx="9" cy="8" r="4"/><path d="M2 20q1-6 7-6t7 6M19 8v6M16 11h6"/>'), x: ciz1('<path d="M6 6l12 12M18 6L6 18"/>').replace('<svg', '<svg width="22" height="22"') };
const KAT = { 'Tuhaf ama gerçek': ['🤯', '#f0592b', '#b8330d'], 'Hayvanlar': ['🦊', '#1a9a63', '#0b6a42'], 'Coğrafya': ['🌍', '#2284d8', '#135a9e'], 'Tarih': ['🏺', '#b06a24', '#7c4410'], 'Yeme içme': ['🍕', '#dd3557', '#a3183a'], 'Bilim': ['🔬', '#7a48e0', '#5226ad'], 'Eski kelimeler': ['📜', '#8a6420', '#5f420d'], 'Film ve ekran': ['🎬', '#c93292', '#8f1b66'], 'Spor': ['⚽', '#0f8f98', '#07626a'], 'Kültür sanat': ['🎨', '#d9480f', '#9a3008'], 'Müzik': ['🎵', '#5b5bd6', '#3a3aa0'], 'Edebiyat': ['📚', '#2f7d4f', '#1c5534'], 'Mitoloji': ['🐉', '#a3472f', '#6f2a19'], 'Teknoloji': ['💡', '#3b6fb5', '#234a80'], 'Atasözleri ve deyimler': ['💬', '#b0467f', '#7a2954'], 'Bizim sorular': ['✏️', '#5a6580', '#3b4460'] };
const yuz = av => `<span class="a">${av}</span>`;
const kisiAv = id => { const p = S.p.find(x => x.id === id); return p ? yuz(p.av) : ''; };
const X = '<button class="x" data-a="cik" aria-label="Çık">' + IK.x + '</button>';
let mod = 'kur';
const SOZ = { biz: ['Biz kimmiyiz', 'bizde birileriyiz'], nasil: ['Nasıl oynanır', 'şuna da tıklama be kardeşim'] };
const adi = id => (S.p.find(x => x.id === id) || { ad: 'ayrılan oyuncu' }).ad;
const ad = id => { const p = S.p.find(x => x.id === id); return p ? esc(p.ad) : 'ayrılan oyuncu'; };
const baglanti = () => location.origin + location.pathname + '#' + kod;
let davetKodu = '';
function giris() {
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)).toUpperCase(); } catch {}
  davetKodu = /^[A-Z]{5}$/.test(h) ? h : '';
  const ad = $('ad') ? $('ad').value : ben.ad, kd = $('kod') ? $('kod').value : '';
  document.body.dataset.f = 'giris';
  set($('top'), ''); set($('strip'), ''); set($('net'), '');
  const devam = davetKodu && al('oda-' + davetKodu, null);
  const m = (v, c, t) => `<button class="${c} ${mod === v ? 'on' : ''}" data-a="mod" data-v="${v}" aria-pressed="${mod === v}">${IK[v]}${t}</button>`;
  const kodKutu = '<input type="text" id="kod" maxlength="5" placeholder="5 harfli oyun kodu" aria-label="Oyun kodu" autocapitalize="characters" autocomplete="off">';
  set($('main'), `<div class="hero">${BALIK}<h1>Zoka</h1><p>Yalanını yaz, arkadaşlarına yuttur, en çok puanı topla!</p></div>
  <input type="text" id="ad" maxlength="14" placeholder="Adın" aria-label="Adın" autocomplete="off">
  <div class="av" role="group" aria-label="Simgen">${AV.map(a => `<button data-a="av" data-v="${a}" class="${a === ben.av ? 'on' : ''}" aria-pressed="${a === ben.av}" aria-label="${a}">${yuz(a)}</button>`).join('')}</div>
  ${davetKodu ? `<div class="rib">Oyun ${davetKodu}</div><button class="b" data-a="katil">${devam ? 'Oyununa geri dön' : 'Oyuna katıl'}</button><button class="link" data-a="kur">Yeni oyun kur</button>`
  : `<div class="rib">Modunu seç</div><div class="mod">${m('katil', 'm1', 'Oyuna katıl')}${m('kur', 'm2', 'Oyun kur')}</div>${mod === 'kur' ? '' : kodKutu}<button class="b" data-a="${mod}">${{ kur: 'Oyun oluştur', katil: 'Katıl' }[mod]}</button>`}
  <p id="hata" class="warn" role="alert" hidden></p>
  <div class="iki">${Object.entries(SOZ).map(([k, [t]]) => `<button class="g" data-a="soz" data-v="${k}">${t}</button>`).join('')}</div>
  <p class="imza">EşrefKek Studios</p>`);
  $('ad').value = ad; if ($('kod')) $('kod').value = kd;
}
function qr() { const q = qrcode(0, 'M'); q.addData(baglanti()); q.make(); return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); }
const secim = (a, dizi, deger, yazi) => `<div class="chips">${dizi.map(v => `<button data-a="${a}" data-v="${v}" class="${v === deger ? 'on' : ''}" aria-pressed="${v === deger}">${yazi(v)}</button>`).join('')}</div>`;
const KIM_NOT = 'Başta herkes kendi hakkındaki 3 soruyu cevaplar (6 kişi ve üstünde 2). Sonra diğerleri onun ağzından yalan uydurur ve gerçeği bulmaya çalışır. En az 4 kişi gerekir.';
function lobi() {
  let h = `<div class="kutu inv"><div class="qr">${qr()}</div><div><p>Oyun kodu</p><p class="code">${kod}</p><button class="g" data-a="davet">Davet linki gönder</button></div></div>`;
  if (!kurucu()) return h + `<div class="wait" style="padding:4px 0 0"><p class="big">İçeridesin</p><p>${S.mod === 'kim' ? KIM_NOT : 'Oyunu kuran kişi başlatınca soru burada açılacak.'}</p></div>${lobiOda()}`;
  const basla = `<button class="b" data-a="basla" id="basla" ${S.p.length < enAz() ? 'disabled' : ''}>${S.p.length < enAz() ? `En az ${enAz()} oyuncu gerekli` : 'Oyunu başlat'}</button>`;
  h += `<div class="chips" role="group" aria-label="Görünüm"><button data-a="gor" data-v="ayar" class="${odaAcik ? '' : 'on'}" aria-pressed="${!odaAcik}">Ayarlar</button><button data-a="gor" data-v="oda" class="${odaAcik ? 'on' : ''}" aria-pressed="${odaAcik}">Odayı gör (${S.p.length})</button></div>`;
  h += `<button class="g" data-a="bot">${botlar().length ? 'Botları çıkar' : 'Denemek için 3 bot ekle'}</button>`;
  if (odaAcik) return h + lobiOda() + basla;
  const ol = ozel(), oz = ol.length;
  const k = kimMi();
  return h + `<h3>Oyun modu</h3>${secim('tip', ['bilgi', 'kim'], k ? 'kim' : 'bilgi', v => v === 'kim' ? 'Kim bilir?' : 'Bilgi oyunu')}${k ? `<p style="text-align:center">${KIM_NOT}</p>` : ''}
  ${k ? '' : `<h3>Soru sayısı</h3>${secim('n', [5, 10, 15, 20], G.n, v => v)}`}
  <h3>${k ? 'Yalan' : 'Cevap'} yazma süresi</h3>${secim('sy', [45, 75, 120], G.sy, v => v + ' sn')}
  ${k ? '' : `<h3>Konular</h3><div class="kat">${Object.keys(SORULAR).map(c => `<button data-a="kat" data-v="${c}" style="--c:${KAT[c][1]};--d:${KAT[c][2]}" class="${G.kat.includes(c) ? 'on' : ''}" aria-pressed="${G.kat.includes(c)}"><span>${KAT[c][0]}</span>${c}</button>`).join('')}</div>
  <details ${acikOzel ? 'open' : ''} id="ozelk"><summary>Kendi sorularını ekle${oz ? ' (' + oz + ')' : ''}</summary><form id="ozf" class="list"><label>Soru<input type="text" id="ozs" maxlength="200" placeholder="Babam böyle pasta yapmayı nerden öğrendi" autocomplete="off"></label><label>Doğru cevap<input type="text" id="ozc" maxlength="60" placeholder="doktor otker" autocomplete="off" autocapitalize="none"></label><button class="g">Soruyu ekle</button><p>Eklediğin sorular ilk yarışmada çıkar, yarışma bitince silinir.</p></form>${oz ? `<ul class="ozl">${ol.map((x, i) => `<li><span>${esc(x.q)}<b>${esc(duzgun(x.a))}</b></span><button data-a="ozsil" data-v="${i}" aria-label="Soruyu sil">✕</button></li>`).join('')}</ul>` : ''}</details>`}
  ${basla}`;
}
const soru = () => `<div class="q"><p>${esc(S.c)}${S.x > 1 ? ' Son soru, puanlar 2 katı!' : ''}</p><h2>${esc(S.q)}</h2></div>`;
const cubuk = '<div class="bar" id="bar"><i></i></div>';
// Herkesin bir karede göründüğü oda; lobide ve cevap beklerken kullanılır
const ilk = new Map();
function odaKutu(durum) {
  const t = Date.now();
  return `<div class="oda"><div class="kisiler">${S.p.map(p => { if (!ilk.has(p.id)) ilk.set(p.id, t); const [c, y] = durum(p); return `<div class="${c}${t - ilk.get(p.id) < 700 ? ' yeni' : ''}" data-k="${esc(p.id)}">${yuz(p.av)}<b>${esc(p.ad)}</b><small>${y}</small></div>`; }).join('')}</div></div>
  <div class="emo" role="group" aria-label="Odaya emoji at">${EMO.map(e => `<button data-a="emoji" data-v="${e}" aria-label="${e} at">${e}</button>`).join('')}</div>`;
}
const lobiOda = () => odaKutu(p => !p.var ? ['yok', 'bağlı değil'] : ['in', p.id === S.kur ? 'kurucu' : 'geldi']);
const yazanlar = () => S.p.filter(p => p.id !== S.kim);
const odam = () => odaKutu(p => p.id === S.kim ? ['in', 'soru onun'] : p.ok ? ['in', 'hazır'] : ['yok', p.var ? 'yazıyor…' : 'bağlı değil']) + `<p style="text-align:center">${yazanlar().filter(p => p.ok).length} / ${yazanlar().length} kişi ${S.f === 'hazir' ? 'cevaplarını' : 'yalanını'} yazdı</p>`;
const odada = () => (S.f === 'yaz' || S.f === 'hazir') && S.p.some(p => p.id === ben.id && p.ok);
function hazir() {
  const k = S.kis[ben.id]; if (!k) return cubuk + '<div class="wait"><p class="big">Sorun hazırlanıyor</p></div>';
  if (odada()) return cubuk + '<div class="wait" style="padding:4px 0 0"><p class="big">Cevapların hazır</p><p>Herkes bitirince sorular tek tek açılacak.</p></div>' + odam();
  return cubuk + `<div class="wait" style="padding:4px 0 0"><p class="big">Bunlar senin soruların</p><p>Gerçek cevapları yaz. Arkadaşların sonra bulmaya çalışacak.</p></div><form id="hf" class="list">${k.map(([q, deg], i) => `<div class="kutu ks"><label for="h${i}">${esc(q)}</label><input type="text" id="h${i}" data-q="${esc(q)}" maxlength="60" placeholder="gerçek cevabın" autocomplete="off" autocapitalize="none">${deg ? '' : `<button type="button" class="link" data-a="degis" data-v="${i}">Soruyu değiştir</button>`}</div>`).join('')}<button class="b">Cevapları gönder</button></form>`;
}
function yalanlar() {
  const c = kendi.h[S.q];
  return soru() + cubuk + `<div class="wait" style="padding:4px 0 0"><p class="big">Bu soru senin hakkında</p><p>${c ? 'Senin cevabın: ' + esc(duzgun(c)) + '. ' : ''}Yazılan yalanları yalnızca sen görüyorsun.</p></div><div class="list">${S.yal.map(([id, t]) => `<div class="o">${esc(t)}<small>Uyduran: ${ad(id)}</small></div>`).join('')}</div>` + odam();
}
function yazma() {
  if (S.kim === ben.id) return yalanlar();
  if (odada()) return soru() + cubuk + odam();
  const g = !!sahte;
  return soru() + cubuk + (S.kim ? `<p style="text-align:center">${esc(taki(adi(S.kim), 'ın'))} ağzından bir yalan uydur.</p>` : '') + (uyari && !g ? `<p class="warn" role="alert">${uyari}</p>` : '') + `<form id="f" class="list"><input type="text" id="cevap" maxlength="60" placeholder="inandırıcı bir yalan yaz" aria-label="Uydurma cevabın" autocomplete="off" autocapitalize="none" enterkeyhint="send" ${g ? 'readonly' : ''}><button class="b" ${g ? 'disabled' : ''}>${g ? 'Gönderiliyor…' : 'Oltayı at'}</button></form>`;
}
function oylamaEk() {
  const b = S.kim === ben.id, benim = sade(b ? kendi.h[S.q] || '' : sahte);
  return soru() + cubuk + `<h3 style="margin:0">${b ? 'Bakalım seni ne kadar tanıyorlar' : oy == null ? S.kim ? `${esc(taki(adi(S.kim), 'ın'))} gerçek cevabı hangisi?` : 'Sence hangisi doğru?' : 'Seçimini yaptın, diğerleri bekleniyor'}</h3><div class="list">${S.sec.map((o, i) => benim && sade(o.t) === benim ? `<button class="o me" disabled>${esc(o.t)}<small>${b ? 'Senin gerçek cevabın' : 'Bu senin yalanın'}</small></button>` : `<button class="o ${oy === i ? 'on' : ''}" data-a="oy" data-v="${i}" aria-pressed="${oy === i}" ${oy == null && !b ? '' : 'disabled'}>${esc(o.t)}</button>`).join('')}</div>`;
}
const tablo = p => `<div class="tab">${[...p].sort((a, b) => b.puan - a.puan).map(x => `<div>${yuz(x.av)}<span>${esc(x.ad)}</span>${x.kaz ? `<i>+${x.kaz}</i>` : ''}<b>${x.puan}</b></div>`).join('')}</div>`;
function bana(i) {
  if (!S.p.some(p => p.id === ben.id)) return '';
  const n = S.sec.filter(o => !o.ok && o.by.includes(ben.id)).reduce((t, o) => t + o.sc.length, 0), d = S.sec.some(o => o.ok && o.sc.includes(ben.id)), y = S.sec.find(o => !o.ok && o.sc.includes(ben.id));
  if (S.kim === ben.id) { const t = S.sec.find(o => o.ok).sc.length; return `<div class="kutu bana" style="--i:${i}">${t ? `<b>${t} kişi seni tanıdı!</b><span class="pill">${t * S.x} puan</span>` : '<b>Kimse seni tanıyamadı!</b>'}</div>`; }
  return `<div class="kutu bana" style="--i:${i}">${n ? `<div class="rib k">Harikasın</div><b>${n} kişiye yutturdun!</b><span class="pill">${n * 2 * S.x} puan</span>` : ''}${d ? '<b>Doğru cevabı bildin</b><span class="pill">${S.x} puan</span>' : ''}${y ? '<b>Zokayı yuttun!</b>' : !n && !d ? '<b>Bu tur puan yok</b>' : ''}</div>`;
}
function sonuc() {
  const ileri = kurucu() ? `<button class="b" data-a="sonraki">${S.no >= S.top ? 'Kazananı göster' : 'Sıradaki soru'}</button>` : '';
  if (!S.sec.length) return soru() + `<div class="wait"><p class="big">Bu soru geçildi</p><p>Kimse yalan yazmadı.</p></div><h3>Puanlar</h3>${tablo(S.p)}${ileri}`;
  const l = S.sec.filter(o => o.ok).concat(S.sec.filter(o => !o.ok && (o.by.length || o.sc.length)).sort((a, b) => b.sc.length - a.sc.length));
  const enCok = Math.max(0, ...l.filter(o => !o.ok && o.by.length).map(o => o.sc.length));
  const kart = (o, i) => {
    const bas = `<div class="o ${o.ok ? 'true' : o.sc.length ? 'bait' : ''}`, st = `" style="--i:${i}">`, kim = o.sc.length ? `<div class="kim">${o.sc.map(kisiAv).join('')}</div>` : '';
    if (o.ok) return bas + st + `<small>${S.kim ? esc(taki(adi(S.kim), 'ın')) + ' gerçek cevabı' : 'Doğru cevap'}</small><span class="dc">${esc(o.t)}</span><small>${o.sc.length ? 'Bilen: ' + o.sc.map(ad).join(', ') : 'Kimse bilemedi!'}</small>${kim}</div>`;
    const yutan = `<small>${o.sc.length ? 'Yutan: ' + o.sc.map(ad).join(', ') : 'Kimse yutmadı'}</small>${kim}</div>`;
    if (o.by.length && enCok && o.sc.length === enCok) return bas + ' enc' + st + `<span class="rib m">En çok yutturan</span><span class="isim">${kisiAv(o.by[0])}${o.by.map(ad).join(', ')}</span>${esc(o.t)}${yutan}`;
    return bas + (o.by.length ? ' yan' : '') + st + `${o.by.length ? kisiAv(o.by[0]) : ''}${esc(o.t)}<small>${o.by.length ? 'Uyduran: ' + o.by.map(ad).join(', ') : 'Oyunun yemi'}</small>${yutan}`;
  };
  return soru() + `<div class="list rev">${l.map(kart).join('')}</div>
  ${bana(l.length)}<h3>Puanlar</h3>${tablo(S.p)}${ileri}`;
}
const TAC = '<svg viewBox="0 0 48 34" aria-hidden="true"><path d="M4 30L2 8l12 9L24 2l10 15 12-9-2 22z" fill="#ffc93c" stroke="#d17a08" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="22" r="4" fill="#ff5fa8"/></svg>';
function son() {
  const sira = [...S.p].sort((a, b) => b.puan - a.puan), yer = x => 1 + S.p.filter(p => p.puan > x.puan).length;
  const w = sira.filter(p => yer(p) === 1), u = sira.slice(0, 3);
  const renk = ['#ffd75e', '#ff5fa8', '#7ed639', '#5fc8ff', '#fff'];
  const en = (alan, baslik, birim) => { const m = Math.max(...S.p.map(p => p[alan])); if (!m) return ''; const k = S.p.filter(p => p[alan] === m); return `<div class="kutu en"><p>${baslik}</p><div>${k.map(p => yuz(p.av)).join('')}</div><b>${k.map(p => esc(p.ad)).join(', ')}</b><p>${m} kez ${birim}</p></div>`; };
  const kutu = (b, l, y) => `<div class="kutu en"><p>${b}</p><div>${l.map(kisiAv).join('')}</div><b>${l.map(ad).join(', ')}</b><p>${y}</p></div>`, var1 = id => S.p.some(p => p.id === id);
  let ozelK = '';
  if (S.tani) {
    const t = Object.entries(S.tani[ben.id] || {}).filter(([id]) => var1(id)), m = Math.max(0, ...t.map(x => x[1]));
    if (m) ozelK += kutu('Seni en iyi tanıyan', t.filter(x => x[1] === m).map(x => x[0]), m + ' kez bildi');
    else if (S.giz[ben.id]) ozelK += '<div class="kutu en"><p>Seni en iyi tanıyan</p><b>Hiç kimse</b></div>';
    const z = Object.entries(S.giz).filter(([id]) => var1(id)).map(([id, [d, n]]) => [id, d / n]), az = Math.min(...z.map(x => x[1]));
    if (z.some(x => x[1] > az)) ozelK += kutu('En gizemli kişi', z.filter(x => x[1] === az).map(x => x[0]), 'en az tanınan');
  }
  return `<details id="ozet" class="ozet" ${acikOzet ? 'open' : ''}><summary class="g">Sorular ve doğru cevaplar</summary><ol>${(S.ozet || []).map(x => `<li>${esc(x.q)}<b>${esc(x.a)}</b></li>`).join('')}</ol></details><div class="konf" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="left:${i * 37 % 100}%;background:${renk[i % 5]};animation-delay:${(i * 13 % 30) / 10}s"></i>`).join('')}</div>
  <div class="rib">Oyun bitti</div><h1 style="font-size:36px;text-align:center">${w.map(p => esc(p.ad)).join(' ve ')} kazandı!</h1>
  <div class="kursu">${[u[1], u[0], u[2]].filter(Boolean).map(p => `<div class="r${yer(p)}">${yer(p) === 1 ? TAC : ''}${yuz(p.av)}<div>${esc(p.ad)}</div><div class="s"><b>${yer(p)}</b>${p.puan} puan</div></div>`).join('')}</div>
  <div class="enler">${ozelK}${en('kan', 'En usta yalancı', 'zokaya düşürdü')}${en('yut', 'En çok oltaya gelen', 'oltaya geldi')}</div>
  <div class="kutu"><table><thead><tr><th scope="col">İsim</th><th scope="col">Zokaya düşürme</th><th scope="col">Oltaya gelme</th><th scope="col">Doğru cevap</th></tr></thead><tbody>${sira.map(p => `<tr><th scope="row">${esc(p.ad)}</th><td>${p.kan}</td><td>${p.yut}</td><td>${p.bil}</td></tr>`).join('')}</tbody></table></div>${sira.length > 3 ? tablo(sira.slice(3)) : ''}${kurucu() ? '<button class="b" data-a="tekrar">Yeni oyuna hazırlan</button>' : '<p style="text-align:center">Yeni oyunu kuran kişi başlatacak.</p>'}`;
}
function ciz() {
  if (!kod) return giris();
  if (atildi) { sohbetSil(); set($('top'), X + '<b>Zoka</b>'); set($('strip'), ''); return set($('main'), '<div class="wait"><p class="big">Oyundan çıkarıldın</p></div>'); }
  const oyunda = S && (S.f === 'hazir' || S.f === 'yaz' || S.f === 'oy' || S.f === 'sonuc');
  document.body.dataset.f = S ? S.f : 'lobi';
  set($('top'), '<div class="sol">' + X + (S ? `<button class="x" data-a="sohbet" aria-label="Sohbet${okunmadi ? ', ' + okunmadi + ' yeni mesaj' : ''}">${IK.soz}${okunmadi ? `<i>${okunmadi > 9 ? '9+' : okunmadi}</i>` : ''}</button>` : '') + '</div>' + (oyunda ? `<span id="sn" class="pill"></span>${S.f === 'hazir' ? '' : `<span class="pill r">${S.no} / ${S.top}</span>`}` : '<b>Zoka</b>'));
  if (!S) { set($('strip'), ''); return set($('main'), `<div class="wait"><p class="big">${kod} aranıyor</p><p>Oyunu kuran telefonda sayfanın açık olması gerekiyor. Kodun doğru olduğuna da bak.</p></div>`); }
  const oc = document.activeElement && document.activeElement.id;
  const c = $('cevap'); if (c) taslak = c.value; else if (uyari) taslak = '';
  const eski = ['ozs', 'ozc'].map(x => $(x) && $(x).value);
  if (set($('main'), { lobi, hazir, yaz: yazma, oy: oylamaEk, sonuc, son }[S.f]())) { const y = $('cevap'); if (y) { y.value = taslak; if (oc === 'cevap') y.focus(); } document.querySelectorAll('[data-q]').forEach(x => { x.value = kendi.h[x.dataset.q] || ''; if (oc === x.id) x.focus(); }); ['ozs', 'ozc'].forEach((x, i) => { if ($(x) && eski[i]) $(x).value = eski[i]; if (oc === x && $(x)) $(x).focus(); }); }
  set($('strip'), S.f === 'sonuc' || S.f === 'son' || odada() || S.f === 'yaz' && S.kim === ben.id || S.f === 'lobi' && (!kurucu() || odaAcik) ? '' : S.p.map(p => `<div class="p ${p.ok ? 'done' : ''} ${p.var ? '' : 'off'}">${yuz(p.av)}${p.ok ? '<span class="tik" aria-label="hazır">✓</span>' : ''}<span class="n">${esc(p.ad)}</span>${S.f === 'lobi' ? '' : `<em>${p.puan}</em>`}${kurucu() && p.id !== ben.id && S.f === 'lobi' ? `<button data-a="at" data-v="${esc(p.id)}" aria-label="${esc(p.ad)} oyuncusunu çıkar"></button>` : ''}</div>`).join(''));
  sayac();
}
function sayac() {
  if (!kod || !oda) return;
  const kop = !kurucu() && S && Date.now() - sonDurum > 9000;
  set($('net'), !oda.bagli() ? 'Bağlanıyor…' : kop && !atildi ? 'Oyunu kuran telefondan ses yok. Ekranı açılınca oyun kaldığı yerden sürer.' : '');
  const k = bitis && !kop ? Math.max(0, bitis - Date.now()) : 0, b = $('bar');
  if ($('sn')) { const n = Math.ceil(k / 1000); $('sn').textContent = bitis ? (n / 60 | 0) + ':' + String(n % 60).padStart(2, '0') : ''; $('sn').classList.toggle('low', !!bitis && k < 10000); }
  if ($('sohbet').open) {
    const is = S && !S.p.some(p => p.id === ben.id && p.ok) && (S.f === 'hazir' ? 'Cevaplarını göndermedin' : S.f === 'yaz' && !sahte ? 'Yalanını yazmadın' : S.f === 'oy' && oy == null ? 'Oy vermedin' : '');
    set($('sd'), !oda.bagli() ? 'Bağlanıyor…' : is ? is + ' ' + $('sn').textContent : '');
  }
  if (b) { b.firstChild.style.transform = `scaleX(${Math.min(1, k / 1000 / S.sure)})`; b.classList.toggle('low', k < 10000); }
}
const hata = t => { const e = $('hata'); e.textContent = t; e.hidden = false; e.scrollIntoView({ block: 'nearest' }); };
const EYLEM = {
  av(v) { ben.av = v; yaz('ben', ben); giris(); },
  soz(v) { $('popyazi').textContent = SOZ[v][1]; $('pop').showModal(); },
  sohbet() { okunmadi = 0; $('balon').hidden = true; ciz(); $('sohbet').showModal(); sohbetBoy(); sohbetCiz(true); sayac(); },
  sohbetkapat() { $('sohbet').close(); },
  popkapat() { $('pop').close(); },
  gor(v) { odaAcik = v === 'oda'; ciz(); },
  mod(v) { mod = v; giris(); if (v !== 'kur') $('kod').focus(); },
  kur() {
    if (!adAl()) return;
    const k = Array.from(crypto.getRandomValues(new Uint32Array(5)), x => HARF[x % HARF.length]).join('');
    yaz('oda-' + k, { f: 'lobi', p: {}, at: {}, n: 10, sy: 75, so: 40, kat: Object.keys(SORULAR), gid: '', no: 0, top: 0, bit: 0, sure: 75 });
    gir(k);
  },
  katil() { const k = kodAl(); if (k && adAl()) gir(k); },
  cik() { if (!kurucu() || confirm('Oyunu sen kurdun. Çıkarsan oyun herkes için biter.')) cik(); },
  async davet() { try { if (navigator.share) await navigator.share({ title: 'Zoka', text: 'Zoka oynuyoruz, katıl:', url: baglanti() }); else { await navigator.clipboard.writeText(baglanti()); document.querySelector('[data-a=davet]').textContent = 'Link kopyalandı'; } } catch (e) { if (e.name !== 'AbortError') prompt('Bu linki gönder:', baglanti()); } },
  tip(v) { G.mod = v; yay(); }, n(v) { G.n = +v; yay(); }, sy(v) { G.sy = +v; yay(); },
  kat(v) { const i = G.kat.indexOf(v); if (i < 0) G.kat.push(v); else if (G.kat.length > 1) G.kat.splice(i, 1); yay(); },
  ozsil(v) { const l = ozel(); l.splice(+v, 1); yaz('ozel', l); yay(); },
  bot() {
    const b = botlar(); if (b.length) for (const p of b) delete G.p[p.id];
    else [['Bot Ada', '🐸'], ['Bot Efe', '🦈'], ['Bot Nil', '🐢']].forEach(([ad, av], i) => { if (oyuncular().length < 16) { const id = 'bot' + i; G.p[id] = { id, bot: 1, ad, av, puan: 0, kandir: 0, s: 0 }; } });
    yay();
  },
  degis(v) { kendi.deg[v] = 1; delete kendi.h[S.kis[ben.id][v][0]]; $('h' + v).value = ''; yaz('kendi', kendi); yolla(); },
  at(v) { if (!G.p[v].bot) G.at[v] = 1; delete G.p[v]; yay(); },
  basla() { if (oyuncular().length < enAz()) return; ozelEkle(); baslat(); }, sonraki() { if (G.f === 'sonuc') yeniTur(); }, tekrar() { G.f = 'lobi'; G.bit = 0; G.deste = []; G.q = null; G.sec = []; G.sahte = {}; G.yem = []; G.tani = {}; G.giz = {}; for (const p of oyuncular()) if (!canli(p)) delete G.p[p.id]; yay(); },
  emoji(v) { if (Date.now() - sonEmoji < 250) return; sonEmoji = Date.now(); emojiYolla(ben.id, v); },
  oy(v) { if (oy != null) return; oy = +v; sakla(); yolla(); ciz(); }
};
const adAl = () => { const a = $('ad').value.trim(); if (!a) { $('ad').focus(); hata('Önce adını yaz.'); return ''; } ben.ad = a; yaz('ben', ben); return a; };
const kodAl = () => { const k = davetKodu || $('kod').value.trim().toLocaleUpperCase('tr').replace(/İ/g, 'I'); if (/^[A-Z]{5}$/.test(k)) return k; hata('Oyun kodu 5 harflidir.'); return ''; };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) EYLEM[b.dataset.a](b.dataset.v); });
$('pop').addEventListener('click', e => { if (e.target === $('pop')) $('pop').close(); });
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'sf') { sohbetYolla(); return $('sy').focus(); }
  if (e.target.id === 'ozf') { const bos = ['ozs', 'ozc'].find(x => !sade($(x).value)); if (bos) return $(bos).focus(); acikOzel = true; ozelEkle(); yay(); return $('ozs').focus(); }
  if (e.target.id === 'hf') { const bos = [...document.querySelectorAll('[data-q]')].find(x => !sade(x.value)); if (bos) return bos.focus(); kendi.ht = 1; yaz('kendi', kendi); return yolla(); }
  const v = duzgun($('cevap').value); if (!sade(v) || sahte) return;
  sahte = v; den++; uyari = ''; sakla(); yolla(); ciz();
});
document.addEventListener('input', e => { const t = e.target; if (t.dataset.q) { kendi.h[t.dataset.q] = kucuk(t.value); yaz('kendi', kendi); } if ((t.id !== 'cevap' && t.id !== 'ozc' && !t.dataset.q) || e.isComposing) return; const k = kucuk(t.value); if (k !== t.value) { const s = t.selectionStart; t.value = k; t.setSelectionRange(s, s); } });
document.addEventListener('toggle', e => { if (e.target.id === 'ozet') acikOzet = e.target.open; if (e.target.id === 'ozelk') acikOzel = e.target.open; }, true);
addEventListener('hashchange', () => { if (!kod) giris(); else if (decodeURIComponent(location.hash.slice(1)).toUpperCase() !== kod) location.reload(); });
ciz();
}
