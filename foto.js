'use strict';
// Oda fotoğrafları. Yalnızca bu sayfanın belleğinde durur: localStorage'a, diske ya da aktarıcıya kayıt yapılmaz.
// Her katılımda yeni bir ECDH anahtar çifti üretilir; fotoğraf her alıcıya ayrı anahtarla şifrelenir.
// Oda kapanınca anahtarlar da silindiği için yoldaki şifreli kopyalar sonradan açılamaz.
const Foto = (() => {
  const b64 = u => { let s = ''; for (const x of new Uint8Array(u)) s += String.fromCharCode(x); return btoa(s); };
  const ham = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const E = { name: 'ECDH', namedCurve: 'P-256' };
  let cift = null, pk = '', benim = null, digerleri = new Map(), giden = new Map();
  const birak = f => f && URL.revokeObjectURL(f.url);
  const anahtar = async (karsi, gizli) => crypto.subtle.deriveKey({ name: 'ECDH', public: await crypto.subtle.importKey('raw', ham(karsi), E, false, []) }, gizli, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  return {
    pk: () => pk, v: () => benim ? benim.v : '', benimUrl: () => benim && benim.url,
    async hazirla() { cift = await crypto.subtle.generateKey(E, false, ['deriveKey']); pk = b64(await crypto.subtle.exportKey('raw', cift.publicKey)); },
    koy(blob) { birak(benim); benim = { blob, url: URL.createObjectURL(blob), v: Math.random().toString(36).slice(2, 10) }; giden.clear(); },
    kaldir() { birak(benim); benim = null; giden.clear(); },
    // p: odadaki oyuncu kaydı; sürüm tutmuyorsa simge gösterilir
    url(p, benId) { if (p.id === benId) return benim && benim.url; const f = digerleri.get(p.id); return f && f.v === p.fv ? f.url : null; },
    ayikla(oyuncular) { for (const [id, f] of digerleri) if (!oyuncular.some(p => p.id === id && p.fv === f.v)) { birak(f); digerleri.delete(id); } },
    sil() { birak(benim); benim = null; for (const f of digerleri.values()) birak(f); digerleri.clear(); giden.clear(); cift = null; pk = ''; },
    async dagit(oyuncular, benId, gonder) {
      if (!benim || !cift) return;
      const f = benim, c = cift, kimlik = pk;
      for (const p of oyuncular) {
        if (p.id === benId || !p.pk || !p.var) continue;
        const k = p.id + p.pk + f.v, g = giden.get(k) || { t: 0, tamam: false };
        if (g.tamam || Date.now() - g.t < 4000) continue;
        g.t = Date.now(); giden.set(k, g);
        try {
          const iv = crypto.getRandomValues(new Uint8Array(12)), ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await anahtar(p.pk, c.privateKey), await f.blob.arrayBuffer());
          if (benim !== f || cift !== c) return;
          gonder({ k: 'f', kimden: benId, kime: p.id, pk: kimlik, hedef: p.pk, v: f.v, iv: b64(iv), ct: b64(ct) });
        } catch {}
      }
    },
    // true dönerse ekran yenilenmeli
    async al(m, oyuncular, gonder) {
      const p = oyuncular.find(x => x.id === m.kimden), c = cift;
      if (!p || !c || p.pk !== m.pk || p.fv !== m.v || m.hedef !== pk || typeof m.ct !== 'string' || m.ct.length > 60000) return false;
      const tamam = () => gonder({ k: 'fa', kimden: m.kimden, kime: m.kime, hedef: m.hedef, v: m.v });
      const eski = digerleri.get(p.id); if (eski && eski.v === m.v) { tamam(); return false; }
      try {
        const d = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: ham(m.iv) }, await anahtar(m.pk, c.privateKey), ham(m.ct));
        if (cift !== c) return false;
        const simdi = digerleri.get(p.id); if (simdi && simdi.v === m.v) return false;
        birak(simdi); digerleri.set(p.id, { v: m.v, url: URL.createObjectURL(new Blob([d], { type: 'image/jpeg' })) }); tamam(); return true;
      } catch { return false; }
    },
    onay(m) { const g = giden.get(m.kime + m.hedef + m.v); if (g) g.tamam = true; },
    // Kamera sayfanın içinde açılır; telefonun kamera uygulaması kullanılmadığı için galeriye kayıt düşmez
    cek() {
      return new Promise(bitir => {
        const d = document.createElement('dialog'); d.className = 'cam';
        d.innerHTML = `<h2>Oda fotoğrafı</h2><p>Fotoğrafın hiçbir yere kaydedilmez, galerine de düşmez. Şifreli olarak yalnızca bu odadaki oyuncuların ekranına gider. Oda kapandığında ya da sen çıktığında silinir.</p><div class="yuvar"><video playsinline muted></video></div><p class="warn" role="alert" hidden></p><button class="b">Kamerayı aç</button><button class="link">Vazgeç</button>`;
        const v = d.querySelector('video'), [ac, vaz] = d.querySelectorAll('button'), h = d.querySelector('.warn'); let akis = null, bitti = false;
        const son = b => { if (bitti) return; bitti = true; akis && akis.getTracks().forEach(t => t.stop()); v.srcObject = null; d.close(); d.remove(); bitir(b); };
        ac.onclick = async () => {
          if (!akis) {
            ac.disabled = true; h.hidden = true;
            try { akis = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } }, audio: false }); if (bitti) return akis.getTracks().forEach(t => t.stop()); v.srcObject = akis; await v.play(); ac.textContent = 'Fotoğrafı çek'; }
            catch { akis && akis.getTracks().forEach(t => t.stop()); akis = null; h.textContent = 'Kamera açılamadı. Tarayıcı ayarlarından kamera izni ver ya da simgeyle oyna.'; h.hidden = false; }
            ac.disabled = false; return;
          }
          const c = document.createElement('canvas'), n = Math.min(v.videoWidth, v.videoHeight); if (!n) return;
          c.width = c.height = 200; const x = c.getContext('2d'); x.translate(200, 0); x.scale(-1, 1);
          x.drawImage(v, (v.videoWidth - n) / 2, (v.videoHeight - n) / 2, n, n, 0, 0, 200, 200);
          c.toBlob(b => { c.width = c.height = 0; son(b); }, 'image/jpeg', .75);
        };
        vaz.onclick = () => son(null); d.addEventListener('cancel', () => son(null));
        document.body.append(d); d.showModal();
      });
    }
  };
})();
