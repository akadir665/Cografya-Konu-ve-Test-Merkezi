/* akadir Coğrafya: Birleştirilmiş Güvenlik ve Profesyonel Arayüz Eki (v9 - Özel Ülke Listesi Desteği)
   index.html içinde </body> etiketinden hemen önce yüklenir. */
(() => {
  const TK = 'akadir_teacher_token';
  const readLS = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } };
  const writeLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
  const esc = (v) => String(v ?? '').replace(/</g, '‹').replace(/>/g, '›').replace(/"/g, '”');
  const el = (id) => document.getElementById(id);

  getCloud = () => ({ url: DEFAULT_CLOUD.url, key: DEFAULT_CLOUD.key });
  loadCloudInputs = () => {};
  localStorage.removeItem('akadir_teacher_v1');

  const state = {
    selectedTest: '',
    resultFilter: '',
    game: null,
    mapSetupId: null
  };

  const KITA_LISTELERI = {
    'Dünya Siyasi (Genel)': [
      { label: "Grönland (Dan.)", x: 38.5, y: 14.5 },
      { label: "Kanada", x: 20.5, y: 24.5 },
      { label: "Alaska (ABD)", x: 9.8, y: 21.5 },
      { label: "ABD", x: 20.2, y: 35.8 },
      { label: "Meksika", x: 18.8, y: 46.8 },
      { label: "Küba", x: 26.8, y: 49.5 },
      { label: "Guatemala", x: 23.0, y: 51.8 },
      { label: "Honduras", x: 24.6, y: 52.3 },
      { label: "Nikaragua", x: 25.0, y: 53.5 },
      { label: "Kosta Rika", x: 25.3, y: 54.8 },
      { label: "Panama", x: 26.4, y: 55.8 },
      { label: "Kolombiya", x: 27.6, y: 59.5 },
      { label: "Venezuela", x: 30.8, y: 58.5 },
      { label: "Guyana", x: 33.0, y: 59.2 },
      { label: "Surinam", x: 34.0, y: 59.8 },
      { label: "Ekvador", x: 26.2, y: 62.2 },
      { label: "Peru", x: 27.8, y: 66.2 },
      { label: "Brezilya", x: 35.5, y: 65.5 },
      { label: "Bolivya", x: 31.4, y: 68.5 },
      { label: "Paraguay", x: 33.2, y: 71.2 },
      { label: "Şili", x: 29.8, y: 75.5 },
      { label: "Arjantin", x: 31.8, y: 76.5 },
      { label: "Uruguay", x: 34.4, y: 77.2 },
      { label: "İzlanda", x: 45.2, y: 21.8 },
      { label: "Norveç", x: 51.2, y: 22.8 },
      { label: "İsveç", x: 53.5, y: 23.8 },
      { label: "Finlandiya", x: 57.2, y: 22.5 },
      { label: "İrlanda", x: 46.5, y: 29.5 },
      { label: "Birleşik Krallık", x: 48.2, y: 29.8 },
      { label: "Portekiz", x: 46.3, y: 36.8 },
      { label: "İspanya", x: 47.6, y: 36.5 },
      { label: "Fransa", x: 49.6, y: 33.5 },
      { label: "Belçika", x: 50.1, y: 31.2 },
      { label: "Hollanda", x: 50.5, y: 30.2 },
      { label: "Almanya", x: 51.8, y: 31.2 },
      { label: "Danimarka", x: 51.6, y: 28.2 },
      { label: "İsviçre", x: 51.1, y: 33.6 },
      { label: "İtalya", x: 52.3, y: 35.8 },
      { label: "Avusturya", x: 52.7, y: 33.2 },
      { label: "Çekya", x: 53.0, y: 31.8 },
      { label: "Polonya", x: 54.3, y: 30.4 },
      { label: "Ukrayna", x: 57.8, y: 31.8 },
      { label: "Belarus", x: 57.4, y: 29.2 },
      { label: "Romanya", x: 56.2, y: 34.2 },
      { label: "Bulgaristan", x: 56.3, y: 36.0 },
      { label: "Yunanistan", x: 55.4, y: 37.8 },
      { label: "Fas", x: 47.2, y: 41.8 },
      { label: "Cezayir", x: 50.2, y: 43.2 },
      { label: "Tunus", x: 51.8, y: 40.5 },
      { label: "Libya", x: 53.6, y: 43.8 },
      { label: "Mısır", x: 56.9, y: 44.5 },
      { label: "Moritanya", x: 47.4, y: 48.2 },
      { label: "Mali", x: 49.8, y: 49.8 },
      { label: "Nijer", x: 52.5, y: 49.8 },
      { label: "Çad", x: 55.2, y: 50.5 },
      { label: "Sudan", x: 57.4, y: 50.8 },
      { label: "Eritre", x: 59.6, y: 50.8 },
      { label: "Etiyopya", x: 60.2, y: 54.5 },
      { label: "Somali", x: 62.6, y: 56.8 },
      { label: "Senegal", x: 46.4, y: 51.8 },
      { label: "Gine", x: 47.3, y: 53.8 },
      { label: "Fildişi Sahili", x: 48.5, y: 55.5 },
      { label: "Gana", x: 49.8, y: 55.5 },
      { label: "Nijerya", x: 52.2, y: 54.8 },
      { label: "Kamerun", x: 53.8, y: 56.2 },
      { label: "Orta Afrika Cum.", x: 55.6, y: 56.5 },
      { label: "Kongo Cum.", x: 54.4, y: 60.2 },
      { label: "Kongo DC", x: 56.4, y: 61.5 },
      { label: "Kenya", x: 59.8, y: 59.5 },
      { label: "Tanzanya", x: 59.4, y: 64.2 },
      { label: "Angola", x: 55.2, y: 67.2 },
      { label: "Zambiya", x: 57.6, y: 68.8 },
      { label: "Mozambik", x: 60.2, y: 70.5 },
      { label: "Zimbabve", x: 58.4, y: 71.8 },
      { label: "Namibya", x: 55.4, y: 73.8 },
      { label: "Botsvana", x: 57.4, y: 74.5 },
      { label: "Güney Afrika", x: 56.8, y: 78.5 },
      { label: "Madagaskar", x: 62.8, y: 72.5 },
      { label: "Türkiye", x: 58.4, y: 38.2 },
      { label: "Rusya Federasyonu", x: 73.5, y: 24.5 },
      { label: "Gürcistan", x: 60.8, y: 36.8 },
      { label: "Azerbaycan", x: 62.0, y: 37.5 },
      { label: "Ermenistan", x: 61.3, y: 37.8 },
      { label: "Suriye", x: 59.8, y: 40.5 },
      { label: "Irak", x: 61.2, y: 41.2 },
      { label: "İran", x: 63.6, y: 42.2 },
      { label: "Suudi Arabistan", x: 61.4, y: 46.8 },
      { label: "Yemen", x: 62.8, y: 51.5 },
      { label: "Umman", x: 64.8, y: 49.5 },
      { label: "BAE", x: 64.4, y: 47.8 },
      { label: "Kazakistan", x: 67.2, y: 32.5 },
      { label: "Özbekistan", x: 66.2, y: 36.2 },
      { label: "Türkmenistan", x: 65.2, y: 37.8 },
      { label: "Kırgızistan", x: 68.8, y: 36.5 },
      { label: "Tacikistan", x: 68.2, y: 38.2 },
      { label: "Afganistan", x: 66.8, y: 40.8 },
      { label: "Pakistan", x: 68.4, y: 44.2 },
      { label: "Hindistan", x: 71.4, y: 48.2 },
      { label: "Nepal", x: 72.8, y: 45.2 },
      { label: "Bangladeş", x: 74.4, y: 47.8 },
      { label: "Sri Lanka", x: 72.2, y: 54.5 },
      { label: "Moğolistan", x: 76.2, y: 32.5 },
      { label: "Çin", x: 76.8, y: 41.5 },
      { label: "Kuzey Kore", x: 82.8, y: 38.2 },
      { label: "Güney Kore", x: 83.2, y: 40.2 },
      { label: "Japonya", x: 86.2, y: 39.8 },
      { label: "Myanmar", x: 76.8, y: 49.5 },
      { label: "Tayland", x: 78.2, y: 52.8 },
      { label: "Laos", x: 78.8, y: 50.5 },
      { label: "Kamboçya", x: 79.2, y: 54.2 },
      { label: "Vietnam", x: 80.2, y: 52.5 },
      { label: "Malezya", x: 78.8, y: 58.8 },
      { label: "Endonezya", x: 81.8, y: 62.5 },
      { label: "Filipinler", x: 83.8, y: 54.5 },
      { label: "Papua Yeni Gine", x: 88.2, y: 63.5 },
      { label: "Avustralya", x: 86.8, y: 73.5 },
      { label: "Yeni Zelanda", x: 93.8, y: 82.5 }
    ],
    'Avrupa': [
      { label: 'Türkiye', x: 76.5, y: 80.5 },
      { label: 'Almanya', x: 48.5, y: 52.0 },
      { label: 'Fransa', x: 38.5, y: 61.5 },
      { label: 'İtalya', x: 51.5, y: 72.5 },
      { label: 'İspanya', x: 26.5, y: 76.5 },
      { label: 'Portekiz', x: 18.5, y: 77.0 },
      { label: 'Birleşik Krallık', x: 32.5, y: 46.5 },
      { label: 'İrlanda', x: 23.5, y: 47.0 },
      { label: 'Norveç', x: 47.5, y: 26.5 },
      { label: 'İsveç', x: 54.5, y: 27.5 },
      { label: 'Finlandiya', x: 65.5, y: 25.5 },
      { label: 'Polonya', x: 59.5, y: 49.5 },
      { label: 'Ukrayna', x: 73.5, y: 54.5 },
      { label: 'Romanya', x: 67.5, y: 64.5 },
      { label: 'Bulgaristan', x: 68.5, y: 71.5 },
      { label: 'Yunanistan', x: 64.5, y: 79.5 },
      { label: 'Hollanda', x: 41.5, y: 48.5 },
      { label: 'Belçika', x: 40.5, y: 52.5 },
      { label: 'İsviçre', x: 44.5, y: 60.5 },
      { label: 'Avusturya', x: 52.5, y: 58.5 }
    ],
    'Asya': [
      { label: 'Türkiye', x: 22.5, y: 39.5 },
      { label: 'Rusya', x: 56.5, y: 18.5 },
      { label: 'Kazakistan', x: 44.5, y: 31.5 },
      { label: 'İran', x: 34.5, y: 44.5 },
      { label: 'Irak', x: 29.5, y: 45.5 },
      { label: 'Suriye', x: 25.5, y: 44.5 },
      { label: 'Suudi Arabistan', x: 29.5, y: 55.5 },
      { label: 'Hindistan', x: 55.5, y: 61.5 },
      { label: 'Pakistan', x: 47.5, y: 52.5 },
      { label: 'Çin', x: 67.5, y: 47.5 },
      { label: 'Moğolistan', x: 67.5, y: 33.5 },
      { label: 'Japonya', x: 87.5, y: 44.5 },
      { label: 'Güney Kore', x: 81.5, y: 46.5 },
      { label: 'Tayland', x: 68.5, y: 68.5 },
      { label: 'Vietnam', x: 73.5, y: 69.5 },
      { label: 'Endonezya', x: 75.5, y: 83.5 },
      { label: 'Malezya', x: 71.5, y: 78.5 },
      { label: 'Filipinler', x: 82.5, y: 71.5 }
    ],
    'Afrika': [
      { label: 'Fas', x: 24.5, y: 16.5 },
      { label: 'Cezayir', x: 36.5, y: 20.5 },
      { label: 'Tunus', x: 45.5, y: 13.5 },
      { label: 'Libya', x: 51.5, y: 22.5 },
      { label: 'Mısır', x: 64.5, y: 21.5 },
      { label: 'Sudan', x: 63.5, y: 36.5 },
      { label: 'Etiyopya', x: 73.5, y: 45.5 },
      { label: 'Somali', x: 82.5, y: 49.5 },
      { label: 'Kenya', x: 73.5, y: 56.5 },
      { label: 'Tanzanya', x: 71.5, y: 65.5 },
      { label: 'Nijerya', x: 42.5, y: 47.5 },
      { label: 'Gana', x: 34.5, y: 49.5 },
      { label: 'Kongo DC', x: 57.5, y: 61.5 },
      { label: 'Angola', x: 53.5, y: 73.5 },
      { label: 'Namibya', x: 51.5, y: 83.5 },
      { label: 'Botsvana', x: 58.5, y: 84.5 },
      { label: 'Güney Afrika', x: 58.5, y: 92.5 },
      { label: 'Madagaskar', x: 81.5, y: 81.5 }
    ],
    'Kuzey Amerika': [
      { label: 'Kanada', x: 46.5, y: 31.5 },
      { label: 'ABD', x: 45.5, y: 56.5 },
      { label: 'Alaska (ABD)', x: 18.5, y: 26.5 },
      { label: 'Meksika', x: 41.5, y: 76.5 },
      { label: 'Küba', x: 65.5, y: 81.5 },
      { label: 'Guatemala', x: 49.5, y: 87.5 },
      { label: 'Honduras', x: 54.5, y: 89.5 },
      { label: 'Nikaragua', x: 56.5, y: 92.5 },
      { label: 'Kosta Rika', x: 58.5, y: 95.5 },
      { label: 'Panama', x: 63.5, y: 97.5 }
    ],
    'Güney Amerika': [
      { label: 'Kolombiya', x: 31.5, y: 22.5 },
      { label: 'Venezuela', x: 43.5, y: 19.5 },
      { label: 'Guyana', x: 53.5, y: 22.5 },
      { label: 'Surinam', x: 58.5, y: 23.5 },
      { label: 'Ekvador', x: 24.5, y: 32.5 },
      { label: 'Peru', x: 29.5, y: 46.5 },
      { label: 'Brezilya', x: 61.5, y: 43.5 },
      { label: 'Bolivya', x: 43.5, y: 55.5 },
      { label: 'Paraguay', x: 51.5, y: 63.5 },
      { label: 'Şili', x: 34.5, y: 74.5 },
      { label: 'Arjantin', x: 43.5, y: 77.5 },
      { label: 'Uruguay', x: 54.5, y: 75.5 }
    ],
    'Okyanusya': [
      { label: 'Avustralya', x: 42.5, y: 58.5 },
      { label: 'Yeni Zelanda', x: 84.5, y: 84.5 },
      { label: 'Papua Yeni Gine', x: 53.5, y: 26.5 },
      { label: 'Fiji', x: 88.5, y: 54.5 },
      { label: 'Solomon Adaları', x: 76.5, y: 36.5 }
    ]
  };

  function cikis() {
    localStorage.removeItem(TK);
    localStorage.removeItem(KEYS.session);
    updateHeader();
    if (typeof renderHome === 'function') renderHome();
  }

  async function oturumAl(tur, govde) {
    const c = getCloud();
    const r = await fetch(`${c.url}/auth/v1/token?grant_type=${tur}`, {
      method: 'POST',
      headers: { apikey: c.key, 'Content-Type': 'application/json' },
      body: JSON.stringify(govde)
    });
    if (!r.ok) throw new Error('Giriş yapılamadı');
    const d = await r.json();
    const t = { access: d.access_token, refresh: d.refresh_token, bitis: Date.now() + (d.expires_in - 60) * 1000 };
    writeLS(TK, t);
    return t;
  }

  async function basliklar() {
    const h = { apikey: getCloud().key };
    let t = readLS(TK);
    if (t && Date.now() > t.bitis) {
      try { t = await oturumAl('refresh_token', { refresh_token: t.refresh }); }
      catch (_) { cikis(); alert('Oturum süresi doldu, tekrar giriş yapın.'); t = null; }
    }
    if (t) h.Authorization = `Bearer ${t.access}`;
    return h;
  }

  sbReq = async function (table, method = 'GET', body = null, query = '') {
    const c = getCloud();
    if (table === 'cevaplar' && method === 'POST') {
      return fetch(`${c.url}/rest/v1/cevaplar`, {
        method: 'POST',
        headers: { apikey: c.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(body)
      });
    }
    if (table === 'results' && method === 'POST' && state.selectedTest && body?.score && /^\d+D \//.test(body.score)) {
      body = { ...body, score: `${state.selectedTest.slice(0, 60)}: ${body.score}` };
    }
    const h = await basliklar();
    h['Content-Type'] = 'application/json';
    if (method === 'POST' || method === 'PATCH') {
      h.Prefer = table === 'results' ? 'return=minimal' : 'return=representation';
    }
    const res = await fetch(`${c.url}/rest/v1/${table}${query}`, {
      method,
      headers: h,
      body: body ? JSON.stringify(body) : null
    });
    if (!res.ok) throw new Error(await res.text());
    return method === 'DELETE' ? null : res.json().catch(() => []);
  };

  uploadToStorage = async function (blob, fileName, folder) {
    const MAX_MB = folder === 'videos' ? 100 : 20;
    if (blob.size > MAX_MB * 1024 * 1024) {
      throw new Error(`Dosya boyutu ${MAX_MB} MB sınırını aşıyor.`);
    }
    const c = getCloud();
    const yol = `${folder}/${Date.now()}_${(fileName || 'dosya').replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const h = await basliklar();
    h['Content-Type'] = blob.type || 'application/octet-stream';
    const res = await fetch(`${c.url}/storage/v1/object/${STORAGE_BUCKET}/${yol}`, {
      method: 'POST',
      headers: h,
      body: blob
    });
    if (!res.ok) throw new Error(await res.text());
    return `${c.url}/storage/v1/object/public/${STORAGE_BUCKET}/${yol}`;
  };

  /* ===== Tema ve Profesyonel Stiller ===== */
  const desen = encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" fill="none" stroke="#0f766e" stroke-opacity=".11" stroke-width="1.5"><path d="M30 70c20-40 80-45 95-10s-5 55-45 55-65-10-50-45zM48 72c14-25 50-27 60-6s-6 34-30 33-40-7-30-27zM140 170c15-35 70-30 80 0s-20 55-50 48-40-20-30-48zM157 173c9-19 38-17 44 0s-10 30-28 26-22-11-16-26zM0 200c40-20 60 30 110 20M130 20c30 30 70-5 110 25"/></svg>');
  document.head.insertAdjacentHTML('beforeend', `<style>
    body{background:#eef6f3 url("data:image/svg+xml,${desen}") fixed}
    header{background:linear-gradient(120deg,#0f766e,#0369a1);box-shadow:0 2px 10px rgba(15,23,42,.15)}
    header h1::before{content:"🌍 "}
    .card{border-top:4px solid #0f766e;transition:box-shadow .2s ease}
    .card:hover{box-shadow:0 4px 16px rgba(15,23,42,.08)}
    #questionBuilderCard,#examBuilderCard{display:none!important}
    #quizBox .q-map,#examRunner .q-map,#aktarListe .q-map{max-height:none}
    .buyuk{width:100%;padding:18px;font-size:17px;margin-top:10px;display:flex;align-items:center;justify-content:center;gap:8px}
    .stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:10px 0}
    .stat-box{background:#f0fdfa;border:1px solid #99f6e4;border-radius:10px;padding:10px;text-align:center}
    .stat-box strong{display:block;font-size:20px;color:#0f766e}
    .stat-box span{font-size:12px;color:#475569}
    .badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:12px;font-weight:600;background:#e2e8f0;color:#1e293b}
    .badge.ok{background:#dcfce7;color:#15803d}
    .badge.warn{background:#fef3c7;color:#b45309}
    .badge.err{background:#fee2e2;color:#b91c1c}
    .toolbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px}
    .marker-btn{position:absolute;transform:translate(-50%,-50%) scale(var(--pin-scale,1));min-width:20px;height:20px;padding:0 4px;border-radius:999px;border:1.5px solid #fff;background:#0f766e;color:#fff;font-weight:700;font-size:10px;line-height:1;box-shadow:0 1px 4px rgba(15,23,42,.35);cursor:pointer;z-index:4;transition:transform .15s ease}
    .marker-btn:hover,.marker-btn:focus-visible{transform:translate(-50%,-50%) scale(1.35);z-index:8}
    .marker-btn.done{background:#15803d}
    .marker-btn.wrong{background:#dc2626}
    .map-stage.compact-pins .marker-btn{min-width:16px;height:16px;padding:0 3px;font-size:9px;border-width:1px;opacity:.88}
    .map-stage.hide-pins .marker-btn:not(.active-target):not(.done):not(.wrong){opacity:0;pointer-events:none}
    .map-stage.is-fs .marker-btn{--pin-scale:1.15}
    .pin-canvas{position:relative;transform-origin:center center;transition:transform .15s ease;width:100%}
    .map-stage.is-fs .pin-canvas{width:auto;max-width:100%}
    .map-controls{position:absolute;top:10px;right:10px;z-index:9;display:flex;gap:6px;flex-wrap:wrap}
    .map-ctrl-btn{background:rgba(15,23,42,.82);color:#fff;border:none;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:600;cursor:pointer}
    .map-ctrl-btn:hover{background:rgba(15,23,42,.95)}
    .pin-tooltip{position:fixed;z-index:10000;background:#0f172a;color:#fff;padding:4px 8px;border-radius:6px;font-size:12px;pointer-events:none;box-shadow:0 4px 12px rgba(0,0,0,.3);white-space:nowrap}
    .choice-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:10px}
    .choice-btn{background:#fff;color:#0f172a;border:1.5px solid #0f766e;padding:10px;border-radius:10px;font-weight:600;cursor:pointer}
    .choice-btn:hover{background:#f0fdfa}
    .choice-btn.ok{background:#dcfce7;border-color:#15803d;color:#14532d}
    .choice-btn.err{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}
    .map-stage{position:relative}
    .map-fs-btn{position:absolute;top:10px;right:10px;z-index:6;background:rgba(15,23,42,.78);color:#fff;border:none;border-radius:8px;padding:7px 11px;font-size:13px;font-weight:600;cursor:pointer}
    .map-stage.is-fs{position:fixed;inset:0;z-index:9999;background:#0f172a;padding:14px;display:flex;flex-direction:column;gap:10px}
    .map-stage.is-fs .pin-wrap{flex:1;display:flex;align-items:center;justify-content:center;overflow:auto;background:#020617;border-radius:10px}
    .map-stage.is-fs .q-map{max-height:84vh;width:auto;max-width:100%}
    .map-stage.is-fs #oyunSoru{color:#fff;margin:0}
    .map-stage.is-fs .choice-grid{background:#0f172a;padding-bottom:6px}
    .timer-badge{font-variant-numeric:tabular-nums}
    @media print {
      header,.top-nav,nav.bot-nav,#aktarKart,#fotoKart,.no-print,button{display:none!important}
      body{background:#fff;padding:0}
      .card{border:none;box-shadow:none;padding:0}
    }
  </style>`);

  /* ===== Giriş Ekranı ===== */
  el('tab-auth').innerHTML = `
    <div class="card">
      <h3>Öğrenci Girişi</h3>
      <p class="muted">Test çözmek, denemelere katılmak ve sonuçlarını kaydetmek için bilgilerini gir.</p>
      <input id="ogrAd" placeholder="Ad Soyad" maxlength="60">
      <input id="ogrNo" placeholder="Okul numarası" inputmode="numeric" maxlength="10">
      <div class="row">
        <button id="ogrGir">Devam Et</button>
        <button class="sec" id="cikisBtn">Çıkış</button>
      </div>
    </div>
    <div class="card">
      <h3>Öğretmen Girişi</h3>
      <input id="ogtMail" type="email" placeholder="E-posta">
      <input id="ogtSifre" type="password" placeholder="Şifre">
      <button id="ogtGir">Öğretmen Olarak Gir</button>
    </div>`;

  el('cikisBtn').onclick = cikis;
  el('ogrGir').onclick = () => {
    const ad = esc(el('ogrAd').value.trim()), no = el('ogrNo').value.trim();
    if (!ad || !/^\d{1,10}$/.test(no)) return alert('Adınızı ve okul numaranızı yazın.');
    cikis();
    writeLS(KEYS.session, { role: 'student', username: ad, classNo: no });
    updateHeader();
    openTab('home');
  };
  el('ogtGir').onclick = async () => {
    try {
      const email = el('ogtMail').value.trim();
      await oturumAl('password', { email, password: el('ogtSifre').value });
      writeLS(KEYS.session, { role: 'teacher', username: 'akadir' });
      el('ogtSifre').value = '';
      openTab('home');
    } catch (_) { alert('E-posta veya şifre hatalı.'); }
  };

  const kimlikVar = () => {
    if (currentMember()) return true;
    alert('Önce adınızı ve okul numaranızı yazın.');
    openTab('auth');
    return false;
  };
  const eskiPick = pickQ, eskiStart = startExam;
  pickQ = (i) => {
    if (!kimlikVar()) return;
    const q = getFilteredQuestions()[qIdx], once = qDone;
    eskiPick(i);
    if (!once && qDone && !isTeacher()) {
      sbReq('cevaplar', 'POST', [{ soru: String(q.title).slice(0, 150), dogru: i === q.ans }]).catch(() => {});
    }
  };
  startExam = (i) => { if (kimlikVar()) eskiStart(i); };

  const eskiBitir = finishExam;
  finishExam = () => {
    if (!isTeacher() && activeExam?.questions) {
      const liste = activeExam.questions
        .map((q, i) => ({ q, a: examAnswers[i] }))
        .filter(x => x.a >= 0)
        .map(x => ({ soru: String(x.q.text).slice(0, 150), dogru: x.a === x.q.ans }));
      if (liste.length) sbReq('cevaplar', 'POST', liste).catch(() => {});
    }
    eskiBitir();
  };

  /* ===== Ana Sayfa: Öğrenci Paneli & Kısayollar ===== */
  const homeStatsCard = homeStats.closest('.card');
  homeStatsCard.insertAdjacentHTML('beforebegin', `
    <div class="card hidden" id="studentPanel">
      <div class="row" style="justify-content:space-between">
        <h3 style="margin:0" id="studentWelcome">Öğrenci Paneli</h3>
        <button class="sec" onclick="wrongMode=true;openTab('questions')">Yanlışlarıma Git</button>
      </div>
      <div class="stat-grid" id="studentStats"></div>
    </div>
    <div class="card">
      <button class="buyuk" onclick="wrongMode=false;openTab('questions')">📝 Test Çöz</button>
      <button class="buyuk" onclick="openTab('exams')">⏱️ Süreli Denemeler</button>
      <button class="buyuk" onclick="openTab('topics')">📚 Konular (PDF)</button>
      <button class="buyuk" onclick="openTab('maps')">🗺️ Haritalar ve Oyun</button>
    </div>`);
  homeStatsCard.classList.add('hidden');
  el('tab-home').insertAdjacentHTML('beforeend', '<div class="card hidden" id="analiz"></div>');

  function renderStudentPanel() {
    const s = currentMember();
    const panel = el('studentPanel');
    if (!s || s.role !== 'student') {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');
    const wrongs = readLS(KEYS.wrongs) || [];
    const localResults = (readLS(KEYS.results) || []).filter(r => String(r.student) === String(s.username));
    const bestMap = readLS('akadir_map_best_v1') || 0;
    const totalTests = cloudContents.filter(q => q.kind === 'question').length;
    el('studentWelcome').textContent = `Hoş geldin, ${s.username} (${s.classNo})`;
    el('studentStats').innerHTML = `
      <div class="stat-box"><strong>${totalTests}</strong><span>Toplam Soru</span></div>
      <div class="stat-box"><strong>${localResults.length}</strong><span>Çözülen Oturum</span></div>
      <div class="stat-box"><strong>${wrongs.length}</strong><span>Yanlış Defteri</span></div>
      <div class="stat-box"><strong>${bestMap}</strong><span>Harita Rekoru</span></div>`;
  }

  /* ===== Sonuçlar Tablosu ===== */
  const sonucBaslik = resultsBody?.closest('table')?.querySelector('thead tr');
  if (sonucBaslik && !el('sonucSilTh')) {
    sonucBaslik.insertAdjacentHTML('beforeend', '<th id="sonucSilTh" class="no-print">İşlem</th>');
  }
  if (exportCsvBtn && !el('clearResultsBtn')) {
    exportCsvBtn.insertAdjacentHTML('afterend', `
      <button class="sec hidden no-print" id="printResultsBtn" type="button">Yazdır / Karne</button>
      <button class="warn hidden no-print" id="clearResultsBtn" type="button">Tümünü Sil</button>`);
    el('printResultsBtn').onclick = () => window.print();
    el('clearResultsBtn').onclick = async () => {
      if (!isTeacher() || !confirm('Tüm deneme/test sonuçları silinsin mi?')) return;
      try {
        await sbReq('results', 'DELETE', null, '?id=gt.0');
        localStorage.removeItem(KEYS.results);
        await renderResults();
      } catch (e) { alert('Sonuçlar silinemedi: ' + e.message); }
    };
  }
  if (resultsHint && !el('resultFilterInput')) {
    resultsHint.insertAdjacentHTML('afterend', `
      <div class="toolbar no-print hidden" id="resultTools">
        <input id="resultFilterInput" placeholder="Ara: öğrenci adı, okul no veya test adı..." style="margin:0;flex:1;min-width:200px">
        <span class="badge" id="resultCountBadge">0 kayıt</span>
      </div>`);
    el('resultFilterInput').oninput = (e) => {
      state.resultFilter = e.target.value.trim().toLowerCase();
      drawResultsRows();
    };
  }

  window.deleteResultRow = async (id) => {
    if (!isTeacher() || !confirm('Bu sonuç kaydı silinsin mi?')) return;
    try {
      if (id !== undefined && id !== null && String(id) !== '') {
        await sbReq('results', 'DELETE', null, `?id=eq.${encodeURIComponent(id)}`);
      }
      const yerel = readLS(KEYS.results) || [];
      writeLS(KEYS.results, yerel.filter(r => String(r.id) !== String(id)));
      await renderResults();
    } catch (e) { alert('Kayıt silinemedi: ' + e.message); }
  };

  function drawResultsRows() {
    const q = state.resultFilter;
    const filtered = !q ? lastResultsRows : lastResultsRows.filter(r =>
      `${r.student} ${r.classNo} ${r.score} ${r.date}`.toLowerCase().includes(q)
    );
    const badge = el('resultCountBadge');
    if (badge) badge.textContent = `${filtered.length} kayıt`;
    resultsBody.innerHTML = filtered.map(r => `
      <tr>
        <td>${r.student}</td>
        <td>${r.classNo}</td>
        <td>${r.score}</td>
        <td>${r.date}</td>
        <td class="no-print"><button class="warn" style="padding:5px 9px;font-size:12px" type="button" onclick="deleteResultRow('${esc(r.id ?? '')}')">Sil</button></td>
      </tr>`).join('') || '<tr><td colspan="5" class="muted">Eşleşen kayıt yok.</td></tr>';
  }

  renderResults = async function () {
    const show = isTeacher();
    ['clearResultsBtn', 'printResultsBtn', 'sonucSilTh', 'resultTools'].forEach(id => {
      const node = el(id);
      if (node) node.classList.toggle('hidden', !show);
    });
    if (!show) {
      resultsHint.textContent = 'Sonuçlar öğretmen girişinde görünür.';
      resultsBody.innerHTML = '';
      lastResultsRows = [];
      return;
    }
    try {
      const rows = await sbReq('results', 'GET', null, '?order=id.desc&limit=200');
      const guvenli = (v) => esc(v).replace(/^[=+\-@]/, "'$&");
      lastResultsRows = rows.map(r => ({
        id: r.id,
        student: guvenli(r.student),
        classNo: guvenli(r.class_no),
        score: guvenli(r.score),
        date: new Date(r.created_at).toLocaleString('tr-TR')
      }));
      resultsHint.textContent = 'Kayıtlı sonuçlar (Sınıf sütununda okul numarası yazar):';
      drawResultsRows();
    } catch (_) {
      resultsHint.textContent = 'Sonuçlar alınamadı.';
    }
  };

  /* ===== Öğretmen Analiz Kartı ===== */
  async function analiz() {
    const kutu = el('analiz');
    kutu.classList.toggle('hidden', !isTeacher());
    if (!isTeacher()) return;
    try {
      const rows = await sbReq('cevaplar', 'GET', null, '?order=id.desc&limit=1000');
      const say = {};
      rows.forEach(r => {
        const k = say[r.soru] = say[r.soru] || { t: 0, y: 0 };
        k.t++;
        if (!r.dogru) k.y++;
      });
      const liste = Object.entries(say)
        .filter(([, k]) => k.y)
        .sort((a, b) => b[1].y / b[1].t - a[1].y / a[1].t || b[1].y - a[1].y)
        .slice(0, 10);
      kutu.innerHTML = '<h3>En Çok Yanlış Yapılan Sorular</h3>' + (liste.map(([ad, k]) => {
        const oran = Math.round((k.y / k.t) * 100);
        const cls = oran >= 60 ? 'err' : oran >= 35 ? 'warn' : 'ok';
        return `<div class="item-box"><div class="row" style="justify-content:space-between"><b>${esc(ad)}</b><span class="badge ${cls}">%${oran} yanlış</span></div><div class="muted">${k.t} cevabın ${k.y} tanesi yanlış</div></div>`;
      }).join('') || '<p class="muted">Henüz yeterli veri yok.</p>');
    } catch (_) {
      kutu.innerHTML = '<p class="muted">Analiz için Supabase cevaplar tablosunu kontrol edin.</p>';
    }
  }

  /* ===== PDF'ten Otomatik Soru Aktarma ===== */
  el('questionBuilderCard').insertAdjacentHTML('beforebegin', `
    <div class="card" id="aktarKart">
      <h3>PDF'ten Otomatik Soru Aktar</h3>
      <div class="row">
        <select id="aktarSinif" style="max-width:140px"><option value="9">9. Sınıf</option><option value="10">10. Sınıf</option><option value="11">11. Sınıf</option><option value="12">12. Sınıf</option></select>
        <select id="aktarTur" style="flex:1;min-width:180px"><option value="question">Sorular bölümüne ekle</option><option value="exam">Süreli deneme yap</option></select>
      </div>
      <div class="row">
        <input id="aktarAd" placeholder="Test / Deneme adı" style="flex:2;min-width:180px">
        <input type="number" id="aktarSure" value="25" min="1" placeholder="Süre (dk)" style="max-width:120px">
      </div>
      <input type="file" id="aktarPdf" accept="application/pdf">
      <p class="muted" id="aktarDurum"></p>
      <div id="aktarListe"></div>
      <button class="bulk hidden" id="aktarYayinla">Yayınla</button>
    </div>`);
  const HARF = ['A', 'B', 'C', 'D', 'E'];
  let pdfSorular = [];

  function dolu(cv, ust, alt) {
    const w = cv.width, h = alt - ust;
    if (h < 1) return null;
    const d = cv.getContext('2d').getImageData(0, ust, w, h).data;
    let a = -1, b = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x += 2) {
        const i = (y * w + x) * 4;
        if (d[i] + d[i+1] + d[i+2] < 700) { if (a < 0) a = y; b = y; break; }
      }
    }
    return a < 0 ? null : [ust + a, ust + b + 1];
  }

  async function readPdfQuestions(file) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
    const seritler = [], isaretler = [];
    let metin = '', toplam = 0, bitis = null;
    for (let p = 1; p <= pdf.numPages; p++) {
      el('aktarDurum').textContent = `Sayfa ${p}/${pdf.numPages} okunuyor...`;
      const sayfa = await pdf.getPage(p);
      const vp = sayfa.getViewport({ scale: 1.8 });
      const cv = document.createElement('canvas');
      cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
      await sayfa.render({ canvasContext: ctx, viewport: vp }).promise;
      const sinir = dolu(cv, 0, Math.floor(cv.height * 0.92));
      if (!sinir) continue;
      const satirlar = {};
      (await sayfa.getTextContent()).items.forEach(it => {
        const [x, y] = vp.convertToViewportPoint(it.transform[4], it.transform[5]);
        if (y > cv.height * 0.92) return;
        const k = Math.round(y / 4);
        (satirlar[k] = satirlar[k] || []).push({ x, y, s: it.str, h: (it.height || 10) * 1.8 });
      });
      Object.values(satirlar).sort((a, b) => a[0].y - b[0].y).forEach(parca => {
        parca.sort((a, b) => a.x - b.x);
        const s = parca.map(i => i.s).join('').trim();
        const { y, h, x } = parca[0];
        metin += ' ' + s;
        const m = s.match(/^Soru\s*(\d{1,3})\s*[:.)]?/i) || (x < cv.width * 0.16 && s.match(/^(\d{1,3})\s*[.)](?!\d)/));
        const konum = (py) => toplam + Math.max(0, py - sinir[0]);
        if (bitis === null && /^(CEVAPLAR|CEVAP ANAHTARI)/i.test(s)) bitis = konum(y - h * 1.3);
        else if (bitis === null && m && Number(m[1]) === isaretler.length + 1) {
          const etiket = /^Soru/i.test(s);
          isaretler.push({ no: Number(m[1]), ust: konum(y - h * 1.3), bas: konum(etiket ? y + h * 0.5 : y - h * 1.3) });
        }
      });
      seritler.push({ cv, ust: toplam, y0: sinir[0], boy: sinir[1] - sinir[0] });
      toplam += sinir[1] - sinir[0];
    }
    const anahtar = {};
    const bolum = metin.split(/CEVAPLAR|CEVAP ANAHTARI/i)[1] || '';
    for (const m of bolum.matchAll(/(\d{1,3})\s*[-–.):]\s*([A-E])(?![a-zçğıöşü])/g)) anahtar[m[1]] = HARF.indexOf(m[2]);

    const sonuc = [];
    for (let i = 0; i < isaretler.length; i++) {
      const bas = Math.round(isaretler[i].bas);
      const son = Math.round(isaretler[i+1] ? isaretler[i+1].ust : (bitis ?? toplam));
      if (son - bas < 20) continue;
      const tuval = document.createElement('canvas');
      tuval.width = seritler[0].cv.width; tuval.height = son - bas;
      const c = tuval.getContext('2d');
      c.fillStyle = '#fff'; c.fillRect(0, 0, tuval.width, tuval.height);
      seritler.forEach(s => {
        const a = Math.max(bas, s.ust), b = Math.min(son, s.ust + s.boy);
        if (b > a) c.drawImage(s.cv, 0, s.y0 + a - s.ust, s.cv.width, b - a, 0, a - bas, s.cv.width, b - a);
      });
      const k = dolu(tuval, 0, tuval.height);
      if (!k) continue;
      const out = document.createElement('canvas');
      out.width = tuval.width; out.height = k[1] - k[0] + 24;
      const o = out.getContext('2d');
      o.fillStyle = '#fff'; o.fillRect(0, 0, out.width, out.height);
      o.drawImage(tuval, 0, k[0], tuval.width, k[1] - k[0], 0, 12, tuval.width, k[1] - k[0]);
      const blob = await new Promise(r => out.toBlob(r, 'image/jpeg', 0.92));
      sonuc.push({ no: isaretler[i].no, blob, url: URL.createObjectURL(blob), ans: anahtar[isaretler[i].no] ?? -1 });
    }
    return sonuc;
  }

  function cizPdfSorular() {
    el('aktarListe').innerHTML = pdfSorular.map((q, i) => `
      <div class="draft"><strong>Soru ${q.no}</strong>
        <img class="q-map" src="${q.url}">
        <select data-i="${i}"><option value="-1">Doğru cevabı seçin</option>${HARF.map((h, k) => `<option value="${k}" ${q.ans === k ? 'selected' : ''}>Doğru cevap: ${h}</option>`).join('')}</select>
        <button class="warn" data-sil="${i}">Bu soruyu çıkar</button>
      </div>`).join('');
    el('aktarYayinla').classList.toggle('hidden', !pdfSorular.length);
    el('aktarYayinla').textContent = `Yayınla (${pdfSorular.length} soru)`;
  }

  el('aktarListe').onchange = (e) => { pdfSorular[e.target.dataset.i].ans = Number(e.target.value); };
  el('aktarListe').onclick = (e) => {
    if (e.target.dataset.sil !== undefined) {
      pdfSorular.splice(Number(e.target.dataset.sil), 1);
      cizPdfSorular();
    }
  };
  el('aktarPdf').onchange = async () => {
    const f = el('aktarPdf').files[0];
    if (!f) return;
    try {
      pdfSorular = await readPdfQuestions(f);
      el('aktarDurum').textContent = pdfSorular.length
        ? `${pdfSorular.length} soru bulundu. Cevap anahtarını kontrol edin.`
        : 'Soru numarası bulunamadı. Fotoğraftan kutu çizme aracını kullanabilirsiniz.';
      if (!el('aktarAd').value) el('aktarAd').value = f.name.replace(/\.pdf$/i, '');
    } catch (e) {
      pdfSorular = [];
      el('aktarDurum').textContent = 'PDF okunamadı: ' + e.message;
    }
    cizPdfSorular();
  };

  const testAdi = (q) => (String(q.title || '').match(/^(.*) - Soru \d+$/) || [])[1] || 'Diğer sorular';
  const soruNo = (q) => Number((String(q.title || '').match(/ - Soru (\d+)$/) || [])[1]) || 0;

  el('aktarYayinla').onclick = async () => {
    const ad = el('aktarAd').value.trim() || 'Test';
    const deneme = el('aktarTur').value === 'exam';
    if (!deneme && cloudContents.some(q => q.kind === 'question' && testAdi(q) === ad)) {
      return alert('Bu adda bir test zaten var. Farklı bir test adı yazın.');
    }
    if (pdfSorular.some(q => q.ans < 0)) return alert('Cevabı seçilmemiş soru var.');
    const btn = el('aktarYayinla'), sinif = Number(el('aktarSinif').value);
    btn.disabled = true;
    try {
      for (const q of pdfSorular) {
        el('aktarDurum').textContent = `Soru ${q.no} yükleniyor...`;
        q.yuklu = q.yuklu || await uploadToStorage(q.blob, `soru_${q.no}.jpg`, 'question-maps');
      }
      const veri = (q) => ({ text: `${ad} - Soru ${q.no}`, options: ['','','','',''], ans: q.ans, explanation: '', imageUrl: q.yuklu });
      if (deneme) {
        await addContent('exam', sinif, ad, { type: 'Okul', duration: Number(el('aktarSure').value) || 25, questions: pdfSorular.map(veri) });
      } else {
        while (pdfSorular.length) {
          const q = pdfSorular[pdfSorular.length - 1];
          await addContent('question', sinif, veri(q).text, veri(q));
          pdfSorular.pop();
        }
      }
      pdfSorular = []; cizPdfSorular(); el('aktarPdf').value = ''; el('aktarAd').value = '';
      el('aktarDurum').textContent = 'Yayınlandı.';
      openTab(deneme ? 'exams' : 'questions');
    } catch (e) { alert('Yüklenemedi: ' + e.message); cizPdfSorular(); }
    btn.disabled = false;
  };

  /* ===== Fotoğraftan Toplu Soru Ekle ===== */
  el('questionBuilderCard').insertAdjacentHTML('beforebegin', `
    <div class="card" id="fotoKart">
      <h3>Fotoğraftan Toplu Soru Ekle</h3>
      <div class="row">
        <select id="fSinif" style="max-width:140px"><option value="9">9. Sınıf</option><option value="10">10. Sınıf</option><option value="11">11. Sınıf</option><option value="12">12. Sınıf</option></select>
        <select id="fTur" style="flex:1;min-width:180px"><option value="question">Sorular bölümüne ekle</option><option value="exam">Süreli deneme yap</option></select>
      </div>
      <div class="row">
        <input id="fAd" placeholder="Test / Deneme adı" style="flex:2;min-width:180px">
        <input type="number" id="fSure" value="25" min="1" placeholder="Süre (dk)" style="max-width:120px">
      </div>
      <input type="file" id="fDosya" accept="image/*">
      <div class="row">
        <button id="fBul">Otomatik Bul</button>
        <button class="sec" id="fCiz">Kutu Çiz: Kapalı</button>
        <button class="sec" id="fGeri">Son Kutuyu Sil</button>
        <button class="sec" id="fTemizle">Hepsini Sil</button>
      </div>
      <p class="muted" id="fDurum"></p>
      <canvas id="fTuval" style="width:100%"></canvas>
      <input id="fAnahtar" placeholder="Cevap anahtarı, sırayla (ör. BCADE)">
      <button class="bulk" id="fYayinla">Yayınla</button>
    </div>`);

  const tuval = el('fTuval'), ctxF = tuval.getContext('2d');
  let resim = null, kutular = [], bas = null, cizim = false;

  function cizFoto(gecici) {
    if (!resim) return;
    ctxF.drawImage(resim, 0, 0);
    ctxF.lineWidth = 5; ctxF.strokeStyle = '#dc2626'; ctxF.fillStyle = '#dc2626'; ctxF.font = 'bold 44px sans-serif';
    [...kutular, ...(gecici ? [gecici] : [])].forEach((k, i) => {
      ctxF.strokeRect(k.x, k.y, k.w, k.h);
      ctxF.fillText(i + 1, k.x + 8, k.y + 44);
    });
    el('fYayinla').textContent = `Yayınla (${kutular.length} soru)`;
  }

  el('fDosya').onchange = async () => {
    const f = el('fDosya').files[0];
    if (!f) return;
    const { blob } = await preparePhotoFile(f);
    const img = new Image();
    img.onload = () => { resim = img; kutular = []; tuval.width = img.width; tuval.height = img.height; cizFoto(); };
    img.src = URL.createObjectURL(blob);
  };
  el('fCiz').onclick = () => {
    cizim = !cizim;
    el('fCiz').textContent = `Kutu Çiz: ${cizim ? 'Açık' : 'Kapalı'}`;
    tuval.style.touchAction = cizim ? 'none' : 'auto';
  };
  el('fGeri').onclick = () => { kutular.pop(); cizFoto(); };
  el('fTemizle').onclick = () => { kutular = []; cizFoto(); };

  const nokta = (e) => {
    const r = tuval.getBoundingClientRect();
    const sinirla = (v, m) => Math.max(0, Math.min(m, v));
    return { x: sinirla((e.clientX - r.left) / r.width * tuval.width, tuval.width), y: sinirla((e.clientY - r.top) / r.height * tuval.height, tuval.height) };
  };
  const dikdortgen = (a, b) => ({ x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) });
  tuval.onpointerdown = (e) => { if (!cizim || !resim) return; bas = nokta(e); tuval.setPointerCapture(e.pointerId); };
  tuval.onpointermove = (e) => { if (bas) cizFoto(dikdortgen(bas, nokta(e))); };
  tuval.onpointerup = (e) => {
    if (!bas) return;
    const k = dikdortgen(bas, nokta(e)); bas = null;
    if (k.w > 40 && k.h > 40) kutular.push(k);
    cizFoto();
  };
  tuval.onpointercancel = () => { bas = null; cizFoto(); };

  el('fBul').onclick = async () => {
    if (!resim) return alert('Önce fotoğraf seçin.');
    el('fBul').disabled = true;
    el('fDurum').textContent = 'Fotoğraf okunuyor, ilk seferde biraz sürebilir...';
    try {
      if (!window.Tesseract) await new Promise((tamam, hata) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
        s.onload = tamam; s.onerror = () => hata(new Error('Okuma aracı indirilemedi'));
        document.head.appendChild(s);
      });
      const temizTuval = document.createElement('canvas');
      temizTuval.width = resim.width; temizTuval.height = resim.height;
      temizTuval.getContext('2d').drawImage(resim, 0, 0);
      const { data } = await Tesseract.recognize(temizTuval, 'tur');
      const W = resim.width;
      const satirlar = data.lines.map(l => ({ s: l.text.trim(), ...l.bbox }));
      const adaylar = satirlar.map(l => ({ ...l, m: l.s.match(/^(?:soru\s*)?(\d{1,3})\s*[.):]/i) })).filter(l => l.m);
      const iki = adaylar.some(a => a.x0 > W * 0.45) && adaylar.some(a => a.x0 < W * 0.3);
      const sutunlar = iki ? [[0, W / 2], [W / 2, W]] : [[0, W]];
      kutular = [];
      sutunlar.forEach(([sol, sag]) => {
        let n = adaylar.filter(a => a.x0 >= sol - 15 && a.x0 < sag - 15);
        if (!n.length) return;
        const kenar = Math.min(...n.map(a => a.x0));
        n = n.filter(a => a.x0 < kenar + W * 0.05).sort((a, b) => a.y0 - b.y0);
        const son = Math.max(...satirlar.filter(l => l.x0 >= sol - 15 && l.x0 < sag).map(l => l.y1));
        n.forEach((a, i) => {
          const y = Math.max(0, a.y0 - 14), alt = n[i+1] ? n[i+1].y0 - 16 : Math.min(resim.height, son + 16);
          kutular.push({ x: sol, y, w: sag - sol, h: alt - y });
        });
      });
      el('fDurum').textContent = kutular.length
        ? `${kutular.length} soru bulundu. Kontrol edin; yanlışsa "Hepsini Sil" deyip elle çizin.`
        : 'Soru numarası okunamadı. "Kutu Çiz" ile elle işaretleyin.';
      cizFoto();
    } catch (e) { el('fDurum').textContent = 'Okunamadı: ' + e.message + '. Elle çizebilirsiniz.'; }
    el('fBul').disabled = false;
  };

  el('fYayinla').onclick = async () => {
    const ad = el('fAd').value.trim(), harfler = el('fAnahtar').value.toUpperCase().replace(/[^A-E]/g, '');
    if (!ad) return alert('Test adı yazın.');
    if (!kutular.length) return alert('Önce kutuları belirleyin.');
    if (harfler.length !== kutular.length) return alert(`${kutular.length} kutu var, ${harfler.length} cevap yazılmış.`);
    if (cloudContents.some(q => q.kind === 'question' && String(q.title).startsWith(ad + ' - Soru '))) {
      return alert('Bu adda bir test zaten var.');
    }
    el('fYayinla').disabled = true;
    try {
      const yuklenen = [];
      for (let i = 0; i < kutular.length; i++) {
        el('fDurum').textContent = `Soru ${i+1} yükleniyor...`;
        const k = kutular[i], out = document.createElement('canvas');
        out.width = Math.round(k.w); out.height = Math.round(k.h);
        out.getContext('2d').drawImage(resim, k.x, k.y, k.w, k.h, 0, 0, out.width, out.height);
        const blob = await new Promise(r => out.toBlob(r, 'image/jpeg', 0.92));
        yuklenen.push(await uploadToStorage(blob, `foto_${i+1}.jpg`, 'question-maps'));
      }
      const deneme = el('fTur').value === 'exam', sinif = Number(el('fSinif').value);
      const veri = (i) => ({ text: `${ad} - Soru ${i+1}`, options: ['','','','',''], ans: 'ABCDE'.indexOf(harfler[i]), explanation: '', imageUrl: yuklenen[i] });
      if (deneme) await addContent('exam', sinif, ad, { type: 'Okul', duration: Number(el('fSure').value) || 25, questions: yuklenen.map((_, i) => veri(i)) });
      else for (let i = yuklenen.length - 1; i >= 0; i--) await addContent('question', sinif, veri(i).text, veri(i));
      kutular = []; cizFoto(); el('fAnahtar').value = ''; el('fAd').value = '';
      el('fDurum').textContent = 'Yayınlandı.';
      openTab(deneme ? 'exams' : 'questions');
    } catch (e) { alert('Yüklenemedi: ' + e.message); }
    el('fYayinla').disabled = false;
  };

  /* ===== Soruları Test Adına Göre Filtreleme & Çözüm Notu ===== */
  quizBox.insertAdjacentHTML('beforebegin', '<select id="testSec"></select>');
  const testSelect = el('testSec');
  const bastan = () => { qIdx = 0; qCorrect = 0; qWrong = 0; qDone = false; };

  const eskiListe = getFilteredQuestions, eskiQuiz = renderQuiz;
  getFilteredQuestions = () => eskiListe()
    .filter(q => !state.selectedTest || testAdi(q) === state.selectedTest)
    .sort((a, b) => testAdi(a).localeCompare(testAdi(b), 'tr') || soruNo(a) - soruNo(b) || a.id - b.id);

  renderQuiz = () => {
    const adlar = [...new Set(cloudContents.filter(q => q.kind === 'question' && (!quizGrade || q.grade === quizGrade)).map(testAdi))];
    if (state.selectedTest && !adlar.includes(state.selectedTest)) { state.selectedTest = ''; bastan(); }
    testSelect.innerHTML = '<option value="">Tüm testler</option>' + adlar.map(a => `<option value="${esc(a)}">${esc(a)}</option>`).join('');
    testSelect.value = state.selectedTest;
    eskiQuiz();
    const q = getFilteredQuestions()[qIdx];
    if (q && isTeacher()) {
      el('quizBox').insertAdjacentHTML('beforeend', '<button class="sec" id="notBtn" style="margin-top:8px">✏️ Çözüm notu</button>');
      el('notBtn').onclick = async () => {
        const not = prompt('Çözüm notu:', q.explanation || '');
        if (not === null) return;
        const { id, kind, grade, title, created_at, ...payload } = q;
        payload.explanation = esc(not.trim());
        try {
          await sbReq('contents', 'PATCH', { payload }, `?id=eq.${id}`);
          q.explanation = payload.explanation;
          alert('Kaydedildi.');
        } catch (e) { alert('Kaydedilemedi: ' + e.message); }
      };
    }
  };
  testSelect.onchange = () => { state.selectedTest = testSelect.value; bastan(); renderQuiz(); };

  const eskiDeneme = renderExamQuestion;
  renderExamQuestion = () => {
    eskiDeneme();
    const q = activeExam && activeExam.questions[examIdx];
    if (q && q.imageUrl) examRunner.querySelector('h3').insertAdjacentHTML('afterend', `<img class="q-map" src="${q.imageUrl}">`);
  };

  const eskiParse = parseQuestionText;
  parseQuestionText = (raw) => {
    const metin = raw.replace(/[ \t]+(?=[A-E]\)\s)/g, '\n');
    const sorular = eskiParse(metin);
    const cevap = (metin.match(/^\s*(cevap|yanıt|doğru\s*cevap)\s*[:\-]?\s*[A-E]/gim) || []).length;
    if (cevap < sorular.length) {
      alert(`${sorular.length - cevap} soruda "Cevap:" satırı yok. Bunlarda doğru şık A sayıldı, kontrol edin.`);
    }
    return sorular;
  };

  /* ===== Harita Pin Bulut Senkronu & Yeni Sekmede Yanıp Sönen Ülke Oyunu ===== */
  const YANIP_SONEN_OYUN_HTML = `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>akadir Coğrafya — İnteraktif Harita Oyunu</title>
  <script src="https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"><\/script>
  <script src="https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js"><\/script>
  <style>
    :root {
      --bg:#0f172a; --panel:#1e293b; --text:#f8fafc; --muted:#94a3b8;
      --accent:#0f766e; --ok:#16a34a; --err:#dc2626; --warn:#f59e0b;
      --land:#334155; --land-border:#1e293b; --ocean:#0c2340;
    }
    *{box-sizing:border-box}
    body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:var(--bg);color:var(--text);min-height:100vh;display:flex;flex-direction:column}
    header{background:linear-gradient(120deg,#0f766e,#0369a1);padding:12px 18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 2px 12px rgba(0,0,0,.35)}
    header h1{margin:0;font-size:18px}
    .badges{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .badge{background:rgba(15,23,42,.55);border:1px solid rgba(255,255,255,.18);padding:5px 11px;border-radius:999px;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums}
    .badge.warn{background:#b45309;border-color:#fbbf24}
    .badge.err{background:#991b1b;border-color:#f87171}
    .controls{background:var(--panel);padding:10px 18px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;border-bottom:1px solid rgba(255,255,255,.08)}
    select,input[type="number"],button{background:#0f172a;color:var(--text);border:1px solid #475569;border-radius:8px;padding:8px 12px;font-size:14px;font-weight:600}
    button{background:var(--accent);border-color:#14b8a6;cursor:pointer}
    button:disabled{opacity:.45;cursor:not-allowed}
    button.sec{background:#334155;border-color:#64748b}
    main{flex:1;display:flex;flex-direction:column;padding:12px 18px 18px;gap:12px}
    .prompt-bar{background:var(--panel);border-left:5px solid var(--warn);border-radius:10px;padding:12px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
    .prompt-bar h2{margin:0;font-size:19px}
    .map-wrap{position:relative;flex:1;min-height:430px;background:radial-gradient(circle at 50% 45%,#12345a,var(--ocean));border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,.12)}
    svg#worldSvg{width:100%;height:100%;display:block;cursor:grab}
    .country{fill:var(--land);stroke:var(--land-border);stroke-width:.6px;vector-effect:non-scaling-stroke;transition:fill .2s ease}
    .country.dim{fill:#243044}
    .country.target{animation:blinkCountry 1s ease-in-out infinite;stroke:#fff;stroke-width:1.4px}
    .country.ok{fill:var(--ok)!important;stroke:#dcfce7;stroke-width:.9px}
    .country.err{fill:var(--err)!important;stroke:#fee2e2;stroke-width:.9px}
    @keyframes blinkCountry{0%,100%{fill:#f59e0b}50%{fill:#fde047}}
    .zoom-tools{position:absolute;top:12px;right:12px;display:flex;gap:6px;z-index:5}
    .zoom-tools button{padding:6px 11px;background:rgba(15,23,42,.82);border-color:rgba(255,255,255,.25)}
    .status-overlay{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,.72);font-size:17px;font-weight:600;z-index:10}
    .status-overlay.hidden{display:none}
    .choices{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
    .choice-btn{background:#1e293b;color:#f8fafc;border:2px solid #38bdf8;border-radius:10px;padding:14px 12px;font-size:16px;font-weight:700;cursor:pointer}
    .choice-btn:hover:not(:disabled){background:#0f3a52}
    .choice-btn.ok{background:#166534;border-color:#4ade80}
    .choice-btn.err{background:#991b1b;border-color:#f87171}
    .summary{background:var(--panel);border:1px solid #334155;border-radius:12px;padding:16px;display:none}
    .summary.show{display:block}
    .muted{color:var(--muted);font-size:13px}
  </style>
</head>
<body>
  <header>
    <h1>🌍 akadir Coğrafya — Yanıp Sönen Ülke Oyunu</h1>
    <div class="badges">
      <span class="badge" id="bProgress">0 / 0</span>
      <span class="badge" id="bScore">Puan: 0</span>
      <span class="badge" id="bStreak">Seri: 0</span>
      <span class="badge" id="bTimer">⏱️ 20 sn</span>
    </div>
  </header>
  <div class="controls">
    <select id="regionSelect">
      <option value="Dünya">Tüm Dünya</option>
      <option value="Avrupa">Avrupa</option>
      <option value="Asya">Asya</option>
      <option value="Afrika">Afrika</option>
      <option value="Kuzey Amerika">Kuzey Amerika</option>
      <option value="Güney Amerika">Güney Amerika</option>
      <option value="Okyanusya">Okyanusya</option>
    </select>
    <input type="number" id="timeInput" value="20" min="5" max="120" style="width:88px" />
    <span class="muted">sn</span>
    <button id="startBtn">▶ Oyunu Başlat</button>
    <button id="skipBtn" class="sec" disabled>Sonraki</button>
    <button id="fsBtn" class="sec">⛶ Tam Ekran</button>
  </div>
  <main>
    <div class="prompt-bar">
      <h2 id="promptText">Bölgeyi seçip "Oyunu Başlat" butonuna basın.</h2>
      <span class="muted">Haritayı tekerlek veya + / − ile yakınlaştırıp sürükleyebilirsiniz.</span>
    </div>
    <div class="map-wrap" id="mapWrap">
      <div class="zoom-tools">
        <button id="zoomInBtn" type="button">+</button>
        <button id="zoomOutBtn" type="button">−</button>
        <button id="zoomResetBtn" type="button">⟲</button>
      </div>
      <svg id="worldSvg" viewBox="0 0 1100 560" preserveAspectRatio="xMidYMid meet"></svg>
      <div class="status-overlay" id="loadingOverlay">Dünya haritası sınırları yükleniyor...</div>
    </div>
    <div class="choices" id="choicesGrid"></div>
    <div class="summary" id="summaryBox">
      <h3 id="summaryTitle"></h3>
      <p id="summaryDetail" class="muted" style="font-size:15px;margin:6px 0 0"></p>
    </div>
  </main>
  <script>
    const COUNTRIES = {
      "792":["Türkiye","Avrupa"],"276":["Almanya","Avrupa"],"250":["Fransa","Avrupa"],"380":["İtalya","Avrupa"],"724":["İspanya","Avrupa"],"620":["Portekiz","Avrupa"],"826":["Birleşik Krallık","Avrupa"],"372":["İrlanda","Avrupa"],"578":["Norveç","Avrupa"],"752":["İsveç","Avrupa"],"246":["Finlandiya","Avrupa"],"208":["Danimarka","Avrupa"],"528":["Hollanda","Avrupa"],"056":["Belçika","Avrupa"],"756":["İsviçre","Avrupa"],"040":["Avusturya","Avrupa"],"616":["Polonya","Avrupa"],"203":["Çekya","Avrupa"],"703":["Slovakya","Avrupa"],"348":["Macaristan","Avrupa"],"642":["Romanya","Avrupa"],"100":["Bulgaristan","Avrupa"],"300":["Yunanistan","Avrupa"],"804":["Ukrayna","Avrupa"],"112":["Belarus","Avrupa"],"352":["İzlanda","Avrupa"],"688":["Sırbistan","Avrupa"],"191":["Hırvatistan","Avrupa"],"070":["Bosna-Hersek","Avrupa"],"008":["Arnavutluk","Avrupa"],"807":["Kuzey Makedonya","Avrupa"],"705":["Slovenya","Avrupa"],"498":["Moldova","Avrupa"],"233":["Estonya","Avrupa"],"428":["Letonya","Avrupa"],"440":["Litvanya","Avrupa"],
      "643":["Rusya","Asya"],"398":["Kazakistan","Asya"],"860":["Özbekistan","Asya"],"795":["Türkmenistan","Asya"],"417":["Kırgızistan","Asya"],"762":["Tacikistan","Asya"],"004":["Afganistan","Asya"],"364":["İran","Asya"],"368":["Irak","Asya"],"760":["Suriye","Asya"],"682":["Suudi Arabistan","Asya"],"887":["Yemen","Asya"],"512":["Umman","Asya"],"784":["BAE","Asya"],"400":["Ürdün","Asya"],"268":["Gürcistan","Asya"],"031":["Azerbaycan","Asya"],"051":["Ermenistan","Asya"],"586":["Pakistan","Asya"],"356":["Hindistan","Asya"],"524":["Nepal","Asya"],"050":["Bangladeş","Asya"],"144":["Sri Lanka","Asya"],"496":["Moğolistan","Asya"],"156":["Çin","Asya"],"408":["Kuzey Kore","Asya"],"410":["Güney Kore","Asya"],"392":["Japonya","Asya"],"104":["Myanmar","Asya"],"764":["Tayland","Asya"],"418":["Laos","Asya"],"116":["Kamboçya","Asya"],"704":["Vietnam","Asya"],"458":["Malezya","Asya"],"360":["Endonezya","Asya"],"608":["Filipinler","Asya"],
      "504":["Fas","Afrika"],"012":["Cezayir","Afrika"],"788":["Tunus","Afrika"],"434":["Libya","Afrika"],"818":["Mısır","Afrika"],"478":["Moritanya","Afrika"],"466":["Mali","Afrika"],"562":["Nijer","Afrika"],"148":["Çad","Afrika"],"729":["Sudan","Afrika"],"231":["Etiyopya","Afrika"],"706":["Somali","Afrika"],"232":["Eritre","Afrika"],"686":["Senegal","Afrika"],"324":["Gine","Afrika"],"384":["Fildişi Sahili","Afrika"],"288":["Gana","Afrika"],"566":["Nijerya","Afrika"],"120":["Kamerun","Afrika"],"140":["Orta Afrika Cum.","Afrika"],"178":["Kongo Cum.","Afrika"],"180":["Kongo DC","Afrika"],"404":["Kenya","Afrika"],"834":["Tanzanya","Afrika"],"024":["Angola","Afrika"],"894":["Zambiya","Afrika"],"508":["Mozambik","Afrika"],"716":["Zimbabve","Afrika"],"516":["Namibya","Afrika"],"072":["Botsvana","Afrika"],"710":["Güney Afrika","Afrika"],"450":["Madagaskar","Afrika"],"800":["Uganda","Afrika"],
      "124":["Kanada","Kuzey Amerika"],"840":["ABD","Kuzey Amerika"],"484":["Meksika","Kuzey Amerika"],"304":["Grönland","Kuzey Amerika"],"192":["Küba","Kuzey Amerika"],"320":["Guatemala","Kuzey Amerika"],"340":["Honduras","Kuzey Amerika"],"558":["Nikaragua","Kuzey Amerika"],"188":["Kosta Rika","Kuzey Amerika"],"591":["Panama","Kuzey Amerika"],"332":["Haiti","Kuzey Amerika"],"214":["Dominik Cum.","Kuzey Amerika"],
      "170":["Kolombiya","Güney Amerika"],"862":["Venezuela","Güney Amerika"],"328":["Guyana","Güney Amerika"],"740":["Surinam","Güney Amerika"],"218":["Ekvador","Güney Amerika"],"604":["Peru","Güney Amerika"],"076":["Brezilya","Güney Amerika"],"068":["Bolivya","Güney Amerika"],"600":["Paraguay","Güney Amerika"],"152":["Şili","Güney Amerika"],"032":["Arjantin","Güney Amerika"],"858":["Uruguay","Güney Amerika"],
      "036":["Avustralya","Okyanusya"],"554":["Yeni Zelanda","Okyanusya"],"598":["Papua Yeni Gine","Okyanusya"],"242":["Fiji","Okyanusya"],"090":["Solomon Adaları","Okyanusya"]
    };
    const svg = d3.select("#worldSvg"), g = svg.append("g"), W = 1100, H = 560;
    const projection = d3.geoNaturalEarth1().scale(195).translate([W/2, H/2+12]);
    const path = d3.geoPath(projection);
    const zoom = d3.zoom().scaleExtent([1,8]).on("zoom", e => g.attr("transform", e.transform));
    svg.call(zoom);
    const els = {
      overlay:document.getElementById("loadingOverlay"), region:document.getElementById("regionSelect"),
      timeInput:document.getElementById("timeInput"), startBtn:document.getElementById("startBtn"),
      skipBtn:document.getElementById("skipBtn"), fsBtn:document.getElementById("fsBtn"),
      prompt:document.getElementById("promptText"), choices:document.getElementById("choicesGrid"),
      bProgress:document.getElementById("bProgress"), bScore:document.getElementById("bScore"),
      bStreak:document.getElementById("bStreak"), bTimer:document.getElementById("bTimer"),
      summary:document.getElementById("summaryBox"), summaryTitle:document.getElementById("summaryTitle"),
      summaryDetail:document.getElementById("summaryDetail"), mapWrap:document.getElementById("mapWrap")
    };
    let features = [], state = {queue:[],idx:0,score:0,streak:0,wrongs:[],locked:false,timerId:null,perQuestion:20,pool:[]};
    const normId = id => String(id).padStart(3,"0");
    const shuffle = arr => { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
    async function loadMap(){
      try{
        const topo = await (await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")).json();
        features = topojson.feature(topo, topo.objects.countries).features;
        g.selectAll("path.country").data(features).enter().append("path")
          .attr("class","country").attr("data-id",d=>normId(d.id)).attr("d",path);
        els.overlay.classList.add("hidden");
        const params = new URLSearchParams(location.search);
        const reg = params.get("region");
        const sec = Number(params.get("time"));
        const customRaw = params.get("custom") || "";
        window.__CUSTOM_COUNTRIES__ = customRaw
          ? customRaw.split(",").map(s => decodeURIComponent(s).trim()).filter(Boolean)
          : [];
        if (reg && [...els.region.options].some(o => o.value === reg)) els.region.value = reg;
        if (sec >= 5 && sec <= 120) els.timeInput.value = sec;
        startGame();
      }catch(_){ els.overlay.textContent="Harita verisi yüklenemedi."; }
    }
    function stopTimer(){ if(state.timerId){clearInterval(state.timerId);state.timerId=null;} }
    function setTimerBadge(sec){ els.bTimer.textContent=\`⏱️ \${Math.max(0,sec)} sn\`; els.bTimer.className="badge"+(sec<=5?" err":sec<=10?" warn":""); }
    function updateBadges(){ els.bProgress.textContent=\`\${Math.min(state.idx,state.queue.length)} / \${state.queue.length}\`; els.bScore.textContent=\`Puan: \${state.score}\`; els.bStreak.textContent=\`Seri: \${state.streak}\`; }
    function fitRegion(region){
      const tf = region==="Dünya"?features:features.filter(f=>(COUNTRIES[normId(f.id)]||[])[1]===region);
      if(!tf.length)return;
      const b=path.bounds({type:"FeatureCollection",features:tf});
      const scale=Math.max(1,Math.min(6.5,.85/Math.max((b[1][0]-b[0][0])/W,(b[1][1]-b[0][1])/H)));
      const tx=W/2-scale*((b[0][0]+b[1][0])/2), ty=H/2-scale*((b[0][1]+b[1][1])/2);
      svg.transition().duration(550).call(zoom.transform,d3.zoomIdentity.translate(tx,ty).scale(scale));
    }
    function focusCountry(id){
      const feat=features.find(f=>normId(f.id)===id); if(!feat)return;
      const [[x0,y0],[x1,y1]]=path.bounds(feat), t=d3.zoomTransform(svg.node());
      if(Math.max(t.applyX(x1)-t.applyX(x0),t.applyY(y1)-t.applyY(y0))<28){
        const cx=(x0+x1)/2,cy=(y0+y1)/2,ns=Math.min(7,Math.max(t.k,3.6));
        svg.transition().duration(400).call(zoom.transform,d3.zoomIdentity.translate(W/2-ns*cx,H/2-ns*cy).scale(ns));
      }
    }
    function renderQuestion(){
      stopTimer(); els.choices.innerHTML=""; g.selectAll("path.country").classed("target",false);
      if(state.idx>=state.queue.length){
        els.skipBtn.disabled=true;
        els.prompt.textContent=\`Oyun bitti! \${state.queue.length} ülkeden \${state.score} doğru.\`;
        els.summary.classList.add("show");
        els.summaryTitle.textContent=\`Skor: \${state.score} / \${state.queue.length}\`;
        els.summaryDetail.textContent=state.wrongs.length?\`Tekrar çalışılacak ülkeler: \${state.wrongs.join(" · ")}\`:"Tebrikler! Tüm ülkeleri doğru bildiniz. 🎉";
        updateBadges(); return;
      }
      const id=state.queue[state.idx], [name]=COUNTRIES[id];
      state.locked=false; els.skipBtn.disabled=false;
      els.prompt.textContent=\`Yanıp sönen ülke hangisi? (\${state.idx+1}/\${state.queue.length})\`;
      updateBadges();
      g.select(\`path.country[data-id="\${id}"]\`).classed("target",true).raise();
      focusCountry(id);
      shuffle([name,...shuffle(state.pool.filter(x=>x!==name)).slice(0,3)]).forEach(opt=>{
        const btn=document.createElement("button"); btn.className="choice-btn"; btn.textContent=opt;
        btn.onclick=()=>answer(opt,btn); els.choices.appendChild(btn);
      });
      let rem=state.perQuestion; setTimerBadge(rem);
      state.timerId=setInterval(()=>{ if(state.locked)return; rem-=1; setTimerBadge(rem); if(rem<=0){stopTimer();timeOut();} },1000);
    }
    function markAndNext(id,ok,msg){
      state.locked=true; stopTimer();
      g.select(\`path.country[data-id="\${id}"]\`).classed("target",false).classed(ok?"ok":"err",true);
      els.prompt.textContent=msg; els.choices.querySelectorAll("button").forEach(b=>b.disabled=true);
      updateBadges(); setTimeout(()=>{state.idx+=1;renderQuestion();},1150);
    }
    function answer(sel,btn){
      if(state.locked)return;
      const id=state.queue[state.idx], [correct]=COUNTRIES[id];
      if(sel===correct){btn.classList.add("ok");state.score+=1;state.streak+=1;markAndNext(id,true,\`Doğru! 🎯 \${correct}\`);}
      else{btn.classList.add("err");state.streak=0;state.wrongs.push(correct);els.choices.querySelectorAll("button").forEach(b=>{if(b.textContent===correct)b.classList.add("ok");});markAndNext(id,false,\`Yanlış! Doğrusu: \${correct}\`);}
    }
    function timeOut(){
      const id=state.queue[state.idx], [correct]=COUNTRIES[id];
      state.streak=0;state.wrongs.push(correct);
      els.choices.querySelectorAll("button").forEach(b=>{if(b.textContent===correct)b.classList.add("ok");});
      markAndNext(id,false,\`Süre doldu! Doğrusu: \${correct}\`);
    }
    const normName = s => String(s || "").toLocaleLowerCase("tr").replace(/[İI]/g,"i").replace(/ş/g,"s").replace(/ğ/g,"g").replace(/ü/g,"u").replace(/ö/g,"o").replace(/ç/g,"c").replace(/[^a-z0-9]/g,"");
    function startGame(){
      if(!features.length)return;
      const region=els.region.value;
      const customList=Array.isArray(window.__CUSTOM_COUNTRIES__)?window.__CUSTOM_COUNTRIES__:[];
      const customSet=new Set(customList.map(normName).filter(Boolean));
      const useCustom=customSet.size>0;
      const allIds=features.map(f=>normId(f.id)).filter(id=>COUNTRIES[id]);
      let ids=allIds.filter(id=>region==="Dünya"||COUNTRIES[id][1]===region);
      if(useCustom){
        const matched=allIds.filter(id=>customSet.has(normName(COUNTRIES[id][0])));
        if(matched.length) ids=matched;
      }
      if(!ids.length)return;
      stopTimer();
      const activeSet=new Set(ids);
      g.selectAll("path.country").classed("target",false).classed("ok",false).classed("err",false)
        .classed("dim",d=>{
          const id=normId(d.id);
          if(useCustom) return !activeSet.has(id);
          const c=COUNTRIES[id];
          return region!=="Dünya"&&(!c||c[1]!==region);
        });
      const poolNames=[...new Set(allIds.map(id=>COUNTRIES[id][0]))];
      state={queue:shuffle([...new Set(ids)]),idx:0,score:0,streak:0,wrongs:[],locked:false,timerId:null,
        perQuestion:Math.max(5,Math.min(120,Number(els.timeInput.value)||20)),pool:poolNames.length>=4?poolNames:[...new Set(ids.map(id=>COUNTRIES[id][0]))]};
      els.summary.classList.remove("show");
      if(useCustom){
        const tf=features.filter(f=>activeSet.has(normId(f.id)));
        if(tf.length){
          const b=path.bounds({type:"FeatureCollection",features:tf});
          const scale=Math.max(1,Math.min(6.5,.82/Math.max((b[1][0]-b[0][0])/W,(b[1][1]-b[0][1])/H)));
          const tx=W/2-scale*((b[0][0]+b[1][0])/2), ty=H/2-scale*((b[0][1]+b[1][1])/2);
          svg.transition().duration(550).call(zoom.transform,d3.zoomIdentity.translate(tx,ty).scale(scale));
        }
      } else {
        fitRegion(region);
      }
      renderQuestion();
    }
    els.startBtn.onclick=startGame;
    els.skipBtn.onclick=()=>{if(!state.locked&&state.idx<state.queue.length)timeOut();};
    document.getElementById("zoomInBtn").onclick=()=>svg.transition().duration(200).call(zoom.scaleBy,1.35);
    document.getElementById("zoomOutBtn").onclick=()=>svg.transition().duration(200).call(zoom.scaleBy,.74);
    document.getElementById("zoomResetBtn").onclick=()=>fitRegion(els.region.value);
    els.fsBtn.onclick=()=>document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):els.mapWrap.requestFullscreen?.().catch(()=>{});
    loadMap();
  <\/script>
</body>
</html>`;

  function haritaOyununuYeniSekmedeAc(region, sureSn, customCountries = []) {
    const encodedCustom = (customCountries || []).map(x => encodeURIComponent(String(x).trim())).filter(Boolean).join(",");
    const qs = "region=" + encodeURIComponent(region || "Dünya")
      + "&time=" + encodeURIComponent(Number(sureSn) || 20)
      + (encodedCustom ? "&custom=" + encodedCustom : "");
    const htmlWithParams = YANIP_SONEN_OYUN_HTML.replace(
      'const params = new URLSearchParams(location.search);',
      `const params = new URLSearchParams(${JSON.stringify(qs)});`
    );
    const blob = new Blob([htmlWithParams], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank', 'noopener');
    if (!win) {
      alert('Tarayıcı yeni sekmeyi engelledi. Lütfen açılır pencere izni verin.');
    }
    setTimeout(() => URL.revokeObjectURL(url), 15000);
  }

  el('tab-maps').insertAdjacentHTML('afterbegin', `
    <div class="card">
      <div class="row" style="justify-content:space-between">
        <h3 style="margin:0">🌍 Yanıp Sönen Ülke Harita Oyunu (Yeni Sekme)</h3>
        <span class="badge">Pin Yok · Vektörel Sınır</span>
      </div>
      <p class="muted" style="margin:6px 0 10px">
        Seçtiğin harita/bölgeye göre oyun yeni sekmede açılır; hedef ülke sınırları yanıp söner, doğru bilindiğinde yeşile boyanır ve sıradaki ülkeye geçilir.
      </p>
      <div class="row">
        <select id="oyunSec" style="flex:1;margin:0"></select>
        <select id="oyunBolgeSec" style="max-width:190px;margin:0">
          <option value="Dünya">Tüm Dünya</option>
          <option value="Avrupa">Avrupa</option>
          <option value="Asya">Asya</option>
          <option value="Afrika">Afrika</option>
          <option value="Kuzey Amerika">Kuzey Amerika</option>
          <option value="Güney Amerika">Güney Amerika</option>
          <option value="Okyanusya">Okyanusya</option>
        </select>
        <input type="number" id="oyunSureAyar" value="20" min="5" max="120" title="Ülke başı süre (sn)" style="max-width:82px;margin:0">
        <button id="oyunBasla" type="button">↗ Yeni Sekmede Oyna</button>
      </div>
      <div class="row" style="margin-top:8px">
        <input id="ozelUlkelerInput" placeholder="İsteğe bağlı özel ülke listesi (ör. Türkiye, Almanya, Japonya, Brezilya)" style="flex:1;margin:0">
        <button id="ozelOyunBasla" class="sec" type="button">🎯 Sadece Yazdığım Ülkelerle Oyna</button>
      </div>
    </div>`);

  const pinler = (id) => (readLS(KEYS.pins) || {})[id] || [];
  const eskiSync = syncContents, eskiMaps = renderMaps;
  syncContents = async (kind) => {
    const liste = await eskiSync(kind);
    const pins = readLS(KEYS.pins) || {};
    liste.filter(x => x.kind === 'map' && x.pins).forEach(m => {
      pins[m.id] = m.pins.map(p => ({ x: Number(p.x), y: Number(p.y), label: esc(p.label) }));
    });
    writeLS(KEYS.pins, pins);
    return liste;
  };

  renderMaps = () => {
    eskiMaps();
    const maps = cloudContents.filter(m => m.kind === 'map');
    const sec = el('oyunSec');
    sec.innerHTML = maps.map(m => {
      const n = pinler(m.id).length;
      return `<option value="${Number(m.id)}">${esc(m.title)}${n ? ` (${n} nokta)` : ''}</option>`;
    }).join('') || '<option value="Dünya">Dünya Siyasi Haritası</option>';
    mapList.closest('.card').classList.toggle('hidden', !isTeacher());
  };

  el('oyunBasla').onclick = () => {
    const seciliMetin = el('oyunSec').selectedOptions?.[0]?.textContent || '';
    let region = el('oyunBolgeSec').value || 'Dünya';
    const alt = seciliMetin.toLowerCase();
    if (region === 'Dünya') {
      if (alt.includes('avrupa')) region = 'Avrupa';
      else if (alt.includes('asya')) region = 'Asya';
      else if (alt.includes('afrika')) region = 'Afrika';
      else if (alt.includes('kuzey amerika')) region = 'Kuzey Amerika';
      else if (alt.includes('güney amerika')) region = 'Güney Amerika';
      else if (alt.includes('okyanusya')) region = 'Okyanusya';
    }
    const sureSn = Math.max(5, Math.min(120, Number(el('oyunSureAyar').value) || 20));
    el('oyunSureAyar').value = sureSn;
    haritaOyununuYeniSekmedeAc(region, sureSn, []);
  };

  el('ozelOyunBasla').onclick = () => {
    const raw = (el('ozelUlkelerInput')?.value || '').trim();
    const list = raw.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
    if (!list.length) return alert('Lütfen en az bir ülke adı yazın (ör. Türkiye, Yunanistan, Mısır).');
    const sureSn = Math.max(5, Math.min(120, Number(el('oyunSureAyar').value) || 20));
    el('oyunSureAyar').value = sureSn;
    haritaOyununuYeniSekmedeAc('Dünya', sureSn, list);
  };

  /* ===== Merkezi Header & Sekme Güncelleme ===== */
  const eskiHeader = updateHeader;
  updateHeader = () => {
    eskiHeader();
    const t = isTeacher();
    el('aktarKart').classList.toggle('hidden', !t);
    el('fotoKart').classList.toggle('hidden', !t);
  };

  const eskiTab = openTab;
  openTab = async (tab) => {
    if (tab === 'questions' || tab === 'exams') {
      el('tab-' + tab).prepend(el('aktarKart'), el('fotoKart'));
      el('aktarTur').value = el('fTur').value = tab === 'exams' ? 'exam' : 'question';
    }
    await eskiTab(tab);
    if (tab === 'home') {
      renderStudentPanel();
      analiz();
    }
  };

  if (isTeacher() && !readLS(TK)) localStorage.removeItem(KEYS.session);
  updateHeader();
  openTab('home');

  /* ===== Öğrenci Modülleri Paketi (Faz 1 + Faz 2 + Faz 3) ===== */
  try {
const STORAGE_KEY = 'akadir_ogrenci_modulleri_v1';
  const LEADERBOARD_LOCAL_KEY = 'akadir_liderlik_yerel_v1';

  const safeRead = (k, fallback) => {
    try {
      const v = JSON.parse(localStorage.getItem(k));
      return v ?? fallback;
    } catch (_) {
      return fallback;
    }
  };
  const safeWrite = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  };
  const escMod = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const defaultState = () => ({
    masteredCards: [],
    checklist: {},
    dailyAnswered: {},
    leaderboardLocal: []
  });

  const modState = {
    ...defaultState(),
    ...safeRead(STORAGE_KEY, {}),
    activePhaseTab: 'faz1',
    climateIdx: 0,
    climateScore: 0,
    climateTotal: 0,
    isoIdx: 0,
    isoScore: 0,
    isoTotal: 0,
    trCategory: 'all',
    trScore: 0,
    trStreak: 0,
    trTarget: null,
    trFeedback: '',
    flashIdx: 0,
    flashFlipped: false,
    flashOnlyUnmastered: false,
    gradeFilter: '9',
    leaderRows: []
  };

  const persistState = () => {
    safeWrite(STORAGE_KEY, {
      masteredCards: modState.masteredCards,
      checklist: modState.checklist,
      dailyAnswered: modState.dailyAnswered
    });
  };

  /* ===== FAZ 1 VERİLERİ ===== */
  const FLASHCARDS = [
    { id: 'f1', grade: '9', term: 'Litosfer', def: 'Yer kabuğu ve üst mantonun katı bölümünü oluşturan taşküre.' },
    { id: 'f2', grade: '9', term: 'İzohips (Eş Yükselti)', def: 'Deniz seviyesinden aynı yükseklikteki noktaların birleştirilmesiyle oluşan kapalı eğriler.' },
    { id: 'f3', grade: '10', term: 'Horst & Graben', def: 'Kırıklı yapılarda yükselen bloklara horst, çöken bloklara graben denir (Ege kıyıları).' },
    { id: 'f4', grade: '10', term: 'Falez', def: 'Dalga aşındırmasıyla oluşan dik kıyı uçurumları (Antalya çevresi).' },
    { id: 'f5', grade: '10', term: 'Karstik Şekil', def: 'Kalker, jips ve kaya tuzu gibi kolay eriyen kayaçlarda oluşan lapya, dolin, uvala ve polye.' },
    { id: 'f6', grade: '9', term: 'Termik Basınç', def: 'Sıcaklık farkına bağlı oluşan basınçtır; Ekvator termik alçak, kutuplar termik yüksek basınçtır.' },
    { id: 'f7', grade: '11', term: 'Biyom', def: 'Benzer iklim ve bitki örtüsüne sahip geniş ekosistem bölgeleri (Tayga, Savan, Çöl).' },
    { id: 'f8', grade: '12', term: 'Jeopolitik Konum', def: 'Bir ülkenin coğrafi özelliklerinin uluslararası ilişkiler ve strateji üzerindeki etkisi.' }
  ];

  const COMPARISON_TABLES = [
    {
      title: 'Okyanus Akıntıları (Sıcak vs. Soğuk)',
      headers: ['Özellik', 'Sıcak Akıntılar', 'Soğuk Akıntılar'],
      rows: [
        ['Kaynak Yönü', 'Ekvator\'dan kutuplara', 'Kutuplardan Ekvator\'a'],
        ['Kıyı Etkisi', 'Sıcaklığı artırır, yağış ihtimalini yükseltir', 'Sıcaklığı düşürür, kıyı sisini artırabilir'],
        ['Örnekler', 'Golf Stream, Kuroşivo, Brezilya', 'Kanarya, Benguela, Peru (Humboldt), Labrador']
      ]
    },
    {
      title: 'İç Kuvvetler vs. Dış Kuvvetler',
      headers: ['Kriter', 'İç Kuvvetler', 'Dış Kuvvetler'],
      rows: [
        ['Enerji Kaynağı', 'Manto / yer içi ısısı', 'Güneş enerjisi ve yer çekimi'],
        ['Temel Etkisi', 'Yükseltme, kırılma, kıvrılma, volkanizma', 'Aşındırma, taşıma, biriktirme'],
        ['Örnekler', 'Orojenez, epirojenez, deprem', 'Akarsu, rüzgar, buzul, dalga']
      ]
    }
  ];

  const CURRICULUM_UNITS = {
    '9': ['Doğa ve İnsan', 'Harita Bilgisi', 'Dünyanın Şekli ve Hareketleri', 'İklim Bilgisi'],
    '10': ['İç Kuvvetler', 'Dış Kuvvetler', 'Türkiye\'nin Yer Şekilleri', 'Doğal Afetler'],
    '11': ['Biyoçeşitlilik ve Ekosistem', 'Nüfus Politikaları', 'Türkiye\'de Ekonomi', 'Küresel Ticaret'],
    '12': ['Küresel Ortam: Bölgeler ve Ülkeler', 'Çevre ve Toplum', 'Türkiye\'nin Jeopolitik Konumu', 'Sürdürülebilir Kalkınma']
  };

  const DAILY_QUESTIONS = [
    {
      q: 'Türkiye\'de Ege Bölgesi\'nde kıyıya dik uzanan dağların oluşturduğu temel yer şekli hangisidir?',
      opts: ['Fiyort kıyı', 'Enine kıyı ve horst-graben', 'Ria kıyı', 'Haliçli kıyı'],
      ans: 1,
      tip: 'Kırıklı dağlar (Kaz, Madra, Yunt, Boz, Aydın, Menteşe) kıyıya dik uzanır.'
    },
    {
      q: 'Yağışın yıl içine en düzenli dağıldığı ve kurak mevsimi bulunmayan iklim tipi hangisidir?',
      opts: ['Akdeniz İklimi', 'Savan İklimi', 'Ekvatoral İklim', 'Step İklimi'],
      ans: 2,
      tip: 'Ekvatoral iklimde her mevsim yağış görülür; yıllık sıcaklık farkı çok düşüktür.'
    },
    {
      q: 'İzohips eğrilerinin birbirine çok yaklaştığı yerlerde eğim ve akarsu akış hızı nasıldır?',
      opts: ['Eğim az, hız düşük', 'Eğim fazla, hız yüksek', 'Eğim sıfır, ova oluşur', 'Sadece vadi bulunur'],
      ans: 1,
      tip: 'Eğriler sıklaştıkça eğim artar; seyrelirse eğim azalır.'
    }
  ];

  /* ===== FAZ 2 VERİLERİ ===== */
  const CLIMATE_ITEMS = [
    {
      name: 'Akdeniz İklimi',
      temp: [10, 11, 13, 16, 20, 25, 28, 28, 24, 19, 14, 11],
      rain: [110, 85, 65, 42, 24, 8, 3, 5, 18, 58, 95, 120],
      opts: ['Akdeniz İklimi', 'Muson İklimi', 'Sert Karasal İklim', 'Tundra İklimi'],
      ans: 0
    },
    {
      name: 'Muson İklimi',
      temp: [24, 26, 29, 31, 32, 30, 28, 28, 28, 27, 25, 24],
      rain: [15, 20, 25, 45, 120, 340, 480, 420, 260, 90, 30, 15],
      opts: ['Ekvatoral İklim', 'Muson İklimi', 'Okyanusal İklim', 'Kutup İklimi'],
      ans: 1
    },
    {
      name: 'Okyanusal İklim',
      temp: [5, 6, 8, 11, 14, 17, 19, 19, 16, 12, 8, 6],
      rain: [80, 65, 62, 58, 64, 68, 72, 82, 78, 92, 95, 88],
      opts: ['Çöl İklimi', 'Step İklimi', 'Okyanusal İklim', 'Akdeniz İklimi'],
      ans: 2
    }
  ];

  const ISO_ITEMS = [
    {
      title: 'Vadi (Akarsu Yatağı)',
      desc: 'İzohipslerin yüksek kesimlere doğru "V" şeklinde girinti yaptığı yer.',
      opts: ['Vadi', 'Sırt', 'Boyun', 'Delta'],
      ans: 0,
      mode: 'valley'
    },
    {
      title: 'Sırt',
      desc: 'İzohipslerin alçak kesimlere doğru çıkıntı yaptığı, iki vadiyi ayıran hat.',
      opts: ['Kapalı Çukur', 'Sırt', 'Falez', 'Lagün'],
      ans: 1,
      mode: 'ridge'
    },
    {
      title: 'Boyun',
      desc: 'İki tepe arasında kalan geçit niteliğindeki alçak alan.',
      opts: ['Boyun', 'Plato', 'Menderes', 'Kanyon'],
      ans: 0,
      mode: 'saddle'
    }
  ];

  const TR_FEATURES = [
    { id: 't1', cat: 'dag', label: 'Kaçkar Dağları', sub: 'Kuzey Anadolu / Rize', x: 77, y: 24 },
    { id: 't2', cat: 'dag', label: 'Bozdağlar', sub: 'Ege Kırıklı Dağı', x: 20, y: 53 },
    { id: 't3', cat: 'dag', label: 'Toroslar (Aladağlar)', sub: 'Akdeniz Kıvrım Dağı', x: 56, y: 65 },
    { id: 't4', cat: 'ova', label: 'Çukurova', sub: 'Delta Ovası (Seyhan-Ceyhan)', x: 58, y: 72 },
    { id: 't5', cat: 'ova', label: 'Bafra Ovası', sub: 'Delta Ovası (Kızılırmak)', x: 61, y: 21 },
    { id: 't6', cat: 'akarsu', label: 'Fırat Nehri', sub: 'Doğu Anadolu / Güneydoğu', x: 76, y: 58 },
    { id: 't7', cat: 'akarsu', label: 'Kızılırmak', sub: 'En uzun yurt içi akarsu', x: 54, y: 39 },
    { id: 't8', cat: 'gol', label: 'Tuz Gölü', sub: 'Tektonik / İç Anadolu', x: 47, y: 52 },
    { id: 't9', cat: 'gol', label: 'Van Gölü', sub: 'Volkanik set / En büyük göl', x: 87, y: 49 },
    { id: 't10', cat: 'kapi', label: 'Kapıkule Sınır Kapısı', sub: 'Bulgaristan / Edirne', x: 11, y: 25 }
  ];

  /* ===== STİLLER ===== */
  document.head.insertAdjacentHTML('beforeend', `<style>
    #akadirModulesCard{margin-top:14px}
    .mod-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
    .mod-tab{background:#e2e8f0;color:#0f172a;border:none;border-radius:8px;padding:8px 12px;font-weight:700;cursor:pointer}
    .mod-tab.active{background:#0f766e;color:#fff}
    .mod-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:12px}
    .mod-box{background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:12px}
    .flash-card{background:#fff;border:2px solid #0f766e;border-radius:12px;padding:18px;min-height:110px;display:flex;flex-direction:column;justify-content:center;cursor:pointer}
    .cmp-table{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}
    .cmp-table th,.cmp-table td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left}
    .cmp-table th{background:#f0fdfa;color:#0f766e}
    .unit-item{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:6px 0;border-bottom:1px dashed #cbd5e1;font-size:13px}
    .tr-map{position:relative;width:100%;height:260px;background:linear-gradient(180deg,#bae6fd 0%,#e0f2fe 100%);border:1.5px solid #0284c7;border-radius:12px;overflow:hidden}
    .tr-pin{position:absolute;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:999px;border:2px solid #fff;background:#0f766e;color:#fff;font-size:11px;font-weight:700;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.25)}
    .tr-pin.ok{background:#16a34a}
    .tr-pin.err{background:#dc2626}
    .tr-pin.pulse{animation:trPulse 1s infinite}
    @keyframes trPulse{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.28)}}
    .opt-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px;margin-top:8px}
    .opt-btn{background:#fff;color:#0f172a;border:1.5px solid #0f766e;border-radius:8px;padding:8px;font-weight:600;cursor:pointer}
    .opt-btn.ok{background:#dcfce7;border-color:#15803d}
    .opt-btn.err{background:#fee2e2;border-color:#dc2626}
  </style>`);

  /* ===== YERLEŞİM ===== */
  const homeTab = document.getElementById('tab-home');
  if (!homeTab) return;

  homeTab.insertAdjacentHTML('beforeend', `
    <div class="card" id="akadirModulesCard">
      <div class="row" style="justify-content:space-between;align-items:center">
        <h3 style="margin:0">🎓 Öğrenci Çalışma ve Oyun Merkezi (Faz 1–3)</h3>
        <span class="badge ok" id="modSyncBadge">Hazır</span>
      </div>
      <div class="mod-tabs" style="margin-top:10px">
        <button class="mod-tab active" data-phase="faz1" type="button">Faz 1: Kartlar, Tablo & Takip</button>
        <button class="mod-tab" data-phase="faz2" type="button">Faz 2: İklim, İzohips & Türkiye</button>
        <button class="mod-tab" data-phase="faz3" type="button">Faz 3: Liderlik Tablosu</button>
      </div>
      <div id="phasePanel"></div>
    </div>`);

  /* ===== FAZ 1 RENDER ===== */
  function renderFaz1() {
    const todayKey = new Date().toISOString().slice(0, 10);
    const dq = DAILY_QUESTIONS[new Date().getDate() % DAILY_QUESTIONS.length];
    const dqAnswered = modState.dailyAnswered[todayKey];

    const pool = modState.flashOnlyUnmastered
      ? FLASHCARDS.filter(c => !modState.masteredCards.includes(c.id))
      : FLASHCARDS;
    const card = pool[modState.flashIdx % Math.max(1, pool.length)] || FLASHCARDS[0];
    const isMastered = modState.masteredCards.includes(card.id);

    const units = CURRICULUM_UNITS[modState.gradeFilter] || [];

    return `
      <div class="mod-grid">
        <div class="mod-box">
          <h4 style="margin:0 0 6px">📌 Günün Sorusu</h4>
          <p style="margin:0 0 8px;font-size:14px">${escMod(dq.q)}</p>
          <div class="opt-row">
            ${dq.opts.map((o, i) => {
              let cls = 'opt-btn';
              if (dqAnswered !== undefined) {
                if (i === dq.ans) cls += ' ok';
                else if (i === dqAnswered) cls += ' err';
              }
              return `<button class="${cls}" data-dq="${i}" type="button">${escMod(o)}</button>`;
            }).join('')}
          </div>
          ${dqAnswered !== undefined ? `<p class="muted" style="margin:8px 0 0">${escMod(dq.tip)}</p>` : ''}
        </div>

        <div class="mod-box">
          <div class="row" style="justify-content:space-between;align-items:center">
            <h4 style="margin:0">🃏 Kavram Flashcard (${modState.masteredCards.length}/${FLASHCARDS.length})</h4>
            <label style="font-size:12px"><input type="checkbox" id="onlyUnmastered" ${modState.flashOnlyUnmastered ? 'checked' : ''}> Sadece bilmediklerim</label>
          </div>
          <div class="flash-card" id="flashBox" style="margin-top:8px">
            <span class="badge" style="align-self:flex-start;margin-bottom:6px">${card.grade}. Sınıf</span>
            <strong style="font-size:17px">${modState.flashFlipped ? escMod(card.def) : escMod(card.term)}</strong>
            <span class="muted" style="margin-top:6px;font-size:12px">Çevirmek için tıkla</span>
          </div>
          <div class="row" style="margin-top:8px">
            <button class="sec" id="flashPrev" type="button">← Önceki</button>
            <button id="flashMaster" type="button">${isMastered ? '✓ Öğrenildi' : 'Öğrendim'}</button>
            <button class="sec" id="flashNext" type="button">Sonraki →</button>
          </div>
        </div>
      </div>

      <div class="mod-grid" style="margin-top:12px">
        <div class="mod-box">
          <h4 style="margin:0 0 6px">📊 Kavram Karşılaştırma Tabloları</h4>
          ${COMPARISON_TABLES.map(t => `
            <strong style="font-size:13px;display:block;margin-top:8px">${escMod(t.title)}</strong>
            <table class="cmp-table">
              <thead><tr>${t.headers.map(h => `<th>${escMod(h)}</th>`).join('')}</tr></thead>
              <tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${escMod(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          `).join('')}
        </div>

        <div class="mod-box">
          <div class="row" style="justify-content:space-between;align-items:center">
            <h4 style="margin:0">✅ Çalışma Takip Çizelgesi</h4>
            <select id="gradeTrackSel" style="max-width:120px;margin:0">
              ${['9', '10', '11', '12'].map(g => `<option value="${g}" ${modState.gradeFilter === g ? 'selected' : ''}>${g}. Sınıf</option>`).join('')}
            </select>
          </div>
          <div style="margin-top:8px">
            ${units.map((u, idx) => {
              const key = `${modState.gradeFilter}_${idx}`;
              const st = modState.checklist[key] || {};
              return `
                <div class="unit-item">
                  <span>${escMod(u)}</span>
                  <span>
                    <label><input type="checkbox" data-chk="${key}:read" ${st.read ? 'checked' : ''}> Okundu</label>
                    <label style="margin-left:6px"><input type="checkbox" data-chk="${key}:quiz" ${st.quiz ? 'checked' : ''}> Test</label>
                    <label style="margin-left:6px"><input type="checkbox" data-chk="${key}:exam" ${st.exam ? 'checked' : ''}> Deneme</label>
                  </span>
                </div>`;
            }).join('')}
          </div>
        </div>
      </div>`;
  }

  /* ===== FAZ 2 RENDER ===== */
  function drawClimateCanvas() {
    const cv = document.getElementById('climateCanvas');
    if (!cv) return;
    const item = CLIMATE_ITEMS[modState.climateIdx % CLIMATE_ITEMS.length];
    const ctx = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    const maxR = Math.max(...item.rain, 100);
    const barW = (w - 50) / 12;
    item.rain.forEach((r, i) => {
      const bh = (r / maxR) * (h - 55);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(35 + i * barW, h - 24 - bh, barW * 0.65, bh);
    });

    ctx.beginPath();
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2.5;
    item.temp.forEach((t, i) => {
      const x = 35 + i * barW + barW * 0.32;
      const y = h - 24 - (Math.max(0, t) / 40) * (h - 60);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '11px sans-serif';
    ctx.fillText('Mavi: Yağış (mm) · Kırmızı: Sıcaklık (°C)', 35, 16);
  }

  function drawIsoCanvas() {
    const cv = document.getElementById('isoCanvas');
    if (!cv) return;
    const item = ISO_ITEMS[modState.isoIdx % ISO_ITEMS.length];
    const ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1.8;

    [22, 42, 62, 82].forEach((r, idx) => {
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.15) {
        let rad = r;
        if (item.mode === 'valley') rad += Math.cos(a * 3) * (8 + idx * 2);
        if (item.mode === 'ridge') rad -= Math.cos(a * 3) * (8 + idx * 2);
        if (item.mode === 'saddle') rad += Math.cos(a * 2) * 12;
        const x = cv.width / 2 + Math.cos(a) * rad * 1.45;
        const y = cv.height / 2 + Math.sin(a) * rad * 0.85;
        if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    });
  }

  function renderFaz2() {
    const cItem = CLIMATE_ITEMS[modState.climateIdx % CLIMATE_ITEMS.length];
    const iItem = ISO_ITEMS[modState.isoIdx % ISO_ITEMS.length];
    const trList = modState.trCategory === 'all'
      ? TR_FEATURES
      : TR_FEATURES.filter(t => t.cat === modState.trCategory);
    if (!modState.trTarget || !trList.some(t => t.id === modState.trTarget.id)) {
      modState.trTarget = trList[Math.floor(Math.random() * trList.length)] || TR_FEATURES[0];
    }

    return `
      <div class="mod-grid">
        <div class="mod-box">
          <h4 style="margin:0 0 6px">🌦️ İklim Grafiği Oyunu (${modState.climateScore}/${modState.climateTotal})</h4>
          <canvas id="climateCanvas" width="360" height="150" style="width:100%;border-radius:8px;border:1px solid #cbd5e1"></canvas>
          <div class="opt-row">
            ${cItem.opts.map((o, i) => `<button class="opt-btn" data-clim="${i}" type="button">${escMod(o)}</button>`).join('')}
          </div>
        </div>

        <div class="mod-box">
          <h4 style="margin:0 0 6px">⛰️ İzohips Pratiği (${modState.isoScore}/${modState.isoTotal})</h4>
          <p class="muted" style="margin:0 0 6px;font-size:12px">${escMod(iItem.desc)}</p>
          <canvas id="isoCanvas" width="360" height="150" style="width:100%;border-radius:8px;border:1px solid #cbd5e1"></canvas>
          <div class="opt-row">
            ${iItem.opts.map((o, i) => `<button class="opt-btn" data-iso="${i}" type="button">${escMod(o)}</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="mod-box" style="margin-top:12px">
        <div class="row" style="justify-content:space-between;align-items:center">
          <h4 style="margin:0">🇹🇷 Türkiye Coğrafyası Harita Oyunu</h4>
          <select id="trCatSel" style="max-width:190px;margin:0">
            <option value="all" ${modState.trCategory === 'all' ? 'selected' : ''}>Tümü</option>
            <option value="dag" ${modState.trCategory === 'dag' ? 'selected' : ''}>Dağlar</option>
            <option value="ova" ${modState.trCategory === 'ova' ? 'selected' : ''}>Ovalar</option>
            <option value="akarsu" ${modState.trCategory === 'akarsu' ? 'selected' : ''}>Akarsular</option>
            <option value="gol" ${modState.trCategory === 'gol' ? 'selected' : ''}>Göller</option>
            <option value="kapi" ${modState.trCategory === 'kapi' ? 'selected' : ''}>Sınır Kapıları</option>
          </select>
        </div>
        <p style="margin:8px 0"><strong>Hedef:</strong> ${escMod(modState.trTarget?.label || '')} · <span class="badge">Puan: ${modState.trScore}</span> <span class="badge">Seri: ${modState.trStreak}</span></p>
        <div class="tr-map">
          ${trList.map((t, idx) => `
            <button class="tr-pin ${modState.trTarget?.id === t.id ? 'pulse' : ''}"
              data-tr="${t.id}" title="${escMod(t.label)}"
              style="left:${t.x}%;top:${t.y}%" type="button">${idx + 1}</button>
          `).join('')}
        </div>
        ${modState.trFeedback ? `<p class="muted" style="margin:8px 0 0">${escMod(modState.trFeedback)}</p>` : ''}
      </div>`;
  }

  /* ===== FAZ 3: LİDERLİK TABLOSU ===== */
  async function loadLeaderboard() {
    const localRows = safeRead(LEADERBOARD_LOCAL_KEY, []);
    let rows = Array.isArray(localRows) ? [...localRows] : [];
    if (typeof sbReq === 'function') {
      try {
        const remote = await sbReq('results', 'GET', null, '?order=id.desc&limit=50');
        if (Array.isArray(remote)) {
          remote.forEach(r => {
            const m = String(r.score || '').match(/(\d+)/);
            const pts = m ? Number(m[1]) : 0;
            rows.push({
              student: String(r.student || 'Öğrenci'),
              classNo: String(r.class_no || '-'),
              score: pts,
              label: String(r.score || `${pts} puan`)
            });
          });
        }
      } catch (_) {}
    }
    rows.sort((a, b) => (b.score || 0) - (a.score || 0));
    modState.leaderRows = rows.slice(0, 15);
  }

  function renderFaz3() {
    const member = typeof currentMember === 'function' ? currentMember() : null;
    const rowsHtml = modState.leaderRows.length
      ? modState.leaderRows.map((r, i) => `
          <tr>
            <td><strong>#${i + 1}</strong></td>
            <td>${escMod(r.student)}</td>
            <td>${escMod(r.classNo)}</td>
            <td><span class="badge ok">${escMod(r.label || (r.score + ' puan'))}</span></td>
          </tr>`).join('')
      : '<tr><td colspan="4" class="muted">Henüz puan kaydı yok.</td></tr>';

    return `
      <div class="mod-box">
        <div class="row" style="justify-content:space-between;align-items:center">
          <h4 style="margin:0">🏆 Sınıf İçi Liderlik Tablosu</h4>
          <button class="sec" id="refreshLeaderBtn" type="button">Yenile</button>
        </div>
        <p class="muted" style="margin:6px 0 10px">
          ${member ? `Aktif kullanıcı: <strong>${escMod(member.username)}</strong>` : 'Puanını kaydetmek için önce öğrenci girişi yap.'}
        </p>
        <div class="row" style="margin-bottom:10px">
          <button id="submitScoreBtn" type="button">Puanımı Tabloya Gönder</button>
        </div>
        <table class="cmp-table">
          <thead><tr><th>Sıra</th><th>Öğrenci</th><th>No</th><th>Skor</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>`;
  }

  /* ===== ANA ÇİZİM & OLAYLAR ===== */
  async function renderPhase() {
    const panel = document.getElementById('phasePanel');
    if (!panel) return;
    document.querySelectorAll('#akadirModulesCard .mod-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.phase === modState.activePhaseTab);
    });

    if (modState.activePhaseTab === 'faz1') {
      panel.innerHTML = renderFaz1();
    } else if (modState.activePhaseTab === 'faz2') {
      panel.innerHTML = renderFaz2();
      drawClimateCanvas();
      drawIsoCanvas();
    } else {
      await loadLeaderboard();
      panel.innerHTML = renderFaz3();
    }
  }

  document.getElementById('akadirModulesCard')?.addEventListener('click', async (e) => {
    const tabBtn = e.target.closest('.mod-tab');
    if (tabBtn) {
      modState.activePhaseTab = tabBtn.dataset.phase;
      await renderPhase();
      return;
    }

    const dqBtn = e.target.closest('[data-dq]');
    if (dqBtn) {
      const todayKey = new Date().toISOString().slice(0, 10);
      modState.dailyAnswered[todayKey] = Number(dqBtn.dataset.dq);
      persistState();
      await renderPhase();
      return;
    }

    if (e.target.id === 'flashBox') {
      modState.flashFlipped = !modState.flashFlipped;
      await renderPhase();
      return;
    }
    if (e.target.id === 'flashPrev') {
      modState.flashIdx = Math.max(0, modState.flashIdx - 1);
      modState.flashFlipped = false;
      await renderPhase();
      return;
    }
    if (e.target.id === 'flashNext') {
      modState.flashIdx += 1;
      modState.flashFlipped = false;
      await renderPhase();
      return;
    }
    if (e.target.id === 'flashMaster') {
      const pool = modState.flashOnlyUnmastered
        ? FLASHCARDS.filter(c => !modState.masteredCards.includes(c.id))
        : FLASHCARDS;
      const card = pool[modState.flashIdx % Math.max(1, pool.length)] || FLASHCARDS[0];
      if (modState.masteredCards.includes(card.id)) {
        modState.masteredCards = modState.masteredCards.filter(x => x !== card.id);
      } else {
        modState.masteredCards.push(card.id);
      }
      persistState();
      await renderPhase();
      return;
    }

    const climBtn = e.target.closest('[data-clim]');
    if (climBtn) {
      const item = CLIMATE_ITEMS[modState.climateIdx % CLIMATE_ITEMS.length];
      modState.climateTotal += 1;
      if (Number(climBtn.dataset.clim) === item.ans) modState.climateScore += 1;
      modState.climateIdx += 1;
      await renderPhase();
      return;
    }

    const isoBtn = e.target.closest('[data-iso]');
    if (isoBtn) {
      const item = ISO_ITEMS[modState.isoIdx % ISO_ITEMS.length];
      modState.isoTotal += 1;
      if (Number(isoBtn.dataset.iso) === item.ans) modState.isoScore += 1;
      modState.isoIdx += 1;
      await renderPhase();
      return;
    }

    const trPin = e.target.closest('[data-tr]');
    if (trPin && modState.trTarget) {
      if (trPin.dataset.tr === modState.trTarget.id) {
        modState.trScore += 10;
        modState.trStreak += 1;
        modState.trFeedback = `Doğru! ${modState.trTarget.label} (${modState.trTarget.sub})`;
      } else {
        modState.trStreak = 0;
        modState.trFeedback = `Yanlış! Doğru yer: ${modState.trTarget.label}`;
      }
      modState.trTarget = null;
      await renderPhase();
      return;
    }

    if (e.target.id === 'refreshLeaderBtn') {
      await renderPhase();
      return;
    }

    if (e.target.id === 'submitScoreBtn') {
      const member = typeof currentMember === 'function' ? currentMember() : null;
      if (!member) return alert('Önce öğrenci girişi yapın.');
      const totalPts = modState.trScore + modState.climateScore * 10 + modState.isoScore * 10 + modState.masteredCards.length * 5;
      const entry = {
        student: member.username,
        classNo: member.classNo || '-',
        score: totalPts,
        label: `${totalPts} puan`
      };
      const localRows = safeRead(LEADERBOARD_LOCAL_KEY, []);
      localRows.push(entry);
      safeWrite(LEADERBOARD_LOCAL_KEY, localRows);

      if (typeof sbReq === 'function') {
        try {
          await sbReq('results', 'POST', {
            student: member.username,
            class_no: member.classNo || '-',
            score: `Modül Puanı: ${totalPts}`
          });
        } catch (_) {}
      }
      alert(`Puanın kaydedildi: ${totalPts} puan`);
      await renderPhase();
    }
  });

  document.getElementById('akadirModulesCard')?.addEventListener('change', async (e) => {
    if (e.target.id === 'onlyUnmastered') {
      modState.flashOnlyUnmastered = e.target.checked;
      modState.flashIdx = 0;
      modState.flashFlipped = false;
      await renderPhase();
    } else if (e.target.id === 'gradeTrackSel') {
      modState.gradeFilter = e.target.value;
      await renderPhase();
    } else if (e.target.dataset.chk) {
      const [key, field] = e.target.dataset.chk.split(':');
      modState.checklist[key] = { ...(modState.checklist[key] || {}), [field]: e.target.checked };
      persistState();
    } else if (e.target.id === 'trCatSel') {
      modState.trCategory = e.target.value;
      modState.trTarget = null;
      await renderPhase();
    }
  });

  renderPhase();
  } catch (modErr) {
    console.error('[akadir Modüller] Başlatma hatası:', modErr);
  }
})();
