// Ağ katmanı: WebSocket üzerinden küçük bir MQTT 3.1.1 istemcisi.
// Kendi sunucumuz yok; herkes aynı üç açık aktarıcıya birden bağlanır, biri çökerse oyun sürer.
// Mesajlar oda kodundan türetilen anahtarla şifrelenir.
const AKTARICILAR = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];

async function odaAc(kod, onMesaj) {
  const enc = new TextEncoder(), dec = new TextDecoder();
  const ham = await crypto.subtle.importKey('raw', enc.encode(kod), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('zoka-ev-oyunu-1'), iterations: 150000 }, ham, 384));
  const key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const konu = enc.encode('zk1/' + [...bits.slice(32)].map(b => b.toString(16).padStart(2, '0')).join(''));
  const str = b => [b.length >> 8, b.length & 255, ...b];
  const paket = (tip, govde) => {
    let n = govde.length; const len = [];
    do { let d = n % 128; n = n / 128 | 0; if (n) d |= 128; len.push(d); } while (n);
    const p = new Uint8Array(1 + len.length + govde.length);
    p[0] = tip; p.set(len, 1); p.set(govde, 1 + len.length); return p;
  };
  let kapali = false;
  const hatlar = AKTARICILAR.map(url => {
    const h = { ws: null, hazir: false, son: 0, bekle: 1000, t: 0 };
    h.bagla = () => {
      if (kapali) return;
      clearTimeout(h.t); h.hazir = false; h.son = Date.now();
      let ws; try { ws = new WebSocket(url, 'mqtt'); } catch { return; }
      h.ws = ws; ws.binaryType = 'arraybuffer';
      let buf = new Uint8Array(0);
      ws.onopen = () => {
        const id = enc.encode('zk' + Math.random().toString(36).slice(2, 14));
        ws.send(paket(0x10, [...str(enc.encode('MQTT')), 4, 2, 0, 30, ...str(id)]));
      };
      ws.onmessage = e => {
        h.son = Date.now();
        const ek = new Uint8Array(e.data), y = new Uint8Array(buf.length + ek.length);
        y.set(buf); y.set(ek, buf.length); buf = y;
        for (;;) {
          let i = 1, n = 0, c = 1, d;
          do { if (i >= buf.length) return; d = buf[i++]; n += (d & 127) * c; c *= 128; } while (d & 128);
          if (buf.length < i + n) return;
          const tip = buf[0] >> 4, g = buf.slice(i, i + n); buf = buf.slice(i + n);
          if (tip === 2) { if (g[1]) ws.close(); else ws.send(paket(0x82, [0, 1, ...str(konu), 0])); }
          else if (tip === 9) { h.hazir = true; h.bekle = 1000; onMesaj(null); }
          else if (tip === 3) coz(g.slice(2 + (g[0] << 8 | g[1])));
        }
      };
      ws.onclose = () => { if (h.ws !== ws) return; h.hazir = false; h.t = setTimeout(h.bagla, h.bekle); h.bekle = Math.min(h.bekle * 2, 15000); };
    };
    h.yenile = () => { const w = h.ws; h.ws = null; try { w && w.close(); } catch {} h.bagla(); };
    h.bagla(); return h;
  });
  async function coz(b) {
    let m;
    try { m = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12)))); } catch { return; }
    onMesaj(m);
  }
  const nabiz = setInterval(() => {
    for (const h of hatlar) {
      if (h.hazir) try { h.ws.send(new Uint8Array([0xC0, 0])); } catch {}
      if (h.ws && h.ws.readyState < 2 && Date.now() - h.son > 14000) h.yenile();
    }
  }, 5000);
  const uyan = () => { if (!document.hidden) for (const h of hatlar) if (!h.hazir || Date.now() - h.son > 7000) h.yenile(); };
  document.addEventListener('visibilitychange', uyan); addEventListener('online', uyan);
  return {
    bagli: () => hatlar.filter(h => h.hazir).length,
    async gonder(m) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(m))));
      const g = new Uint8Array(2 + konu.length + 12 + ct.length);
      g.set(str(konu)); g.set(iv, 2 + konu.length); g.set(ct, 14 + konu.length);
      const p = paket(0x30, g);
      for (const h of hatlar) if (h.hazir && h.ws.readyState === 1) h.ws.send(p);
    },
    kapat() { kapali = true; clearInterval(nabiz); document.removeEventListener('visibilitychange', uyan); removeEventListener('online', uyan); for (const h of hatlar) { clearTimeout(h.t); h.ws && h.ws.close(); } }
  };
}
