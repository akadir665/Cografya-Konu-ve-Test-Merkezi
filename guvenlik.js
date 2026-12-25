/* akadir Coğrafya: Birleştirilmiş Güvenlik ve Profesyonel Arayüz Eki (v7 - Çözüldükçe Gizle + Orijinal Koordinat)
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

  const UNSURLAR = {
    'Dağlar': ['Ağrı Dağı', 'Süphan Dağı', 'Erciyes Dağı', 'Hasan Dağı', 'Uludağ', 'Kaçkar Dağları', 'Küre Dağları', 'Köroğlu Dağları', 'Toros Dağları', 'Nur (Amanos) Dağları', 'Yıldız Dağları'],
    'Ovalar': ['Çukurova', 'Konya Ovası', 'Bafra Ovası', 'Çarşamba Ovası', 'Gediz Ovası', 'Büyük Menderes Ovası', 'Harran Ovası', 'Muş Ovası', 'Iğdır Ovası'],
    'Göller': ['Van Gölü', 'Tuz Gölü', 'Beyşehir Gölü', 'Eğirdir Gölü', 'İznik Gölü', 'Manyas (Kuş) Gölü', 'Burdur Gölü', 'Çıldır Gölü'],
    'Akarsular': ['Kızılırmak', 'Yeşilırmak', 'Sakarya', 'Fırat', 'Dicle', 'Seyhan', 'Ceyhan', 'Gediz', 'Büyük Menderes', 'Çoruh', 'Aras', 'Meriç']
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
    .map-stage .marker-btn,.map-stage.compact-pins .marker-btn{min-width:14px;height:14px;padding:0 2px;font-size:8px;border-width:1px}
    .map-stage .marker-btn.oyun-pin:not(.active-target){min-width:8px;width:8px;height:8px;padding:0;font-size:0;opacity:.85}
    .map-stage .marker-btn.active-target{min-width:18px;height:18px;font-size:10px;background:#ea580c;opacity:1;z-index:7}
    #oyunResim{display:block;width:100%;height:auto;margin:0;padding:0;border:0}
    .map-stage.is-fs #oyunResim{width:auto;max-width:100%;max-height:84vh!important}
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

  /* ===== Harita Pin Bulut Senkronu & Ülke/Bölge Harita Oyunu ===== */
  el('tab-maps').insertAdjacentHTML('afterbegin', `
    <div class="card">
      <div class="row" style="justify-content:space-between">
        <h3 style="margin:0">🎯 Dilsiz Harita Oyunu</h3>
        <div class="row" style="gap:6px;margin:0">
          <span class="badge timer-badge" id="oyunSureBadge">⏱️ 20 sn</span>
          <span class="badge" id="oyunSkorBadge">Rekor: ${readLS('akadir_map_best_v1') || 0}</span>
        </div>
      </div>
      <div class="row" style="margin-top:8px">
        <select id="oyunSec" style="flex:1;margin:0"></select>
        <select id="oyunMod" style="max-width:210px;margin:0">
          <option value="pickCountry">Numaraya tıkla → Ülke seç</option>
          <option value="pickMap">Ülke adı ver → Haritada bul</option>
        </select>
        <input type="number" id="oyunSureAyar" value="20" min="5" max="120" title="Ülke başı süre (sn)" style="max-width:78px;margin:0">
        <button id="oyunBasla">Oyna</button>
        <button class="sec" id="liderBtn" type="button">🏆 Liderlik</button>
      </div>
      <div class="card hidden" id="ogretmenPinKur" style="margin-top:10px;background:#f8fafc">
        <h4 style="margin:0 0 6px">Öğretmen: Kıta / Dünya Ülke Noktaları</h4>
        <p class="muted" style="margin:0 0 8px">Kıta veya Dünya Siyasi şablonunu yükleyip noktaları haritaya göre sürükleyerek/silerek ayarla ya da tek tek tıkla.</p>
        <div class="row" style="margin-bottom:8px">
          <select id="kitaSec" style="flex:1;margin:0">
            ${Object.keys(KITA_LISTELERI).map(k => `<option value="${esc(k)}">${esc(k)}</option>`).join('')}
          </select>
          <button class="sec" id="kitaYukleBtn" type="button">Kıta Şablonunu Yükle</button>
        </div>
        <div class="row">
          <select id="pinUlkeSec" style="flex:1;margin:0">
            <option value="">Hazır yer seç...</option>
            ${Object.entries(UNSURLAR).map(([k, l]) => `<optgroup label="Türkiye: ${k}">${l.map(u => `<option value="${esc(u)}">${esc(u)}</option>`).join('')}</optgroup>`).join('')}
            ${Object.values(KITA_LISTELERI).flat().map(x => x.label).filter((v,i,a)=>a.indexOf(v)===i).map(u => `<option value="${esc(u)}">${esc(u)}</option>`).join('')}
          </select>
          <input id="pinUlkeOzel" placeholder="Veya bölge/ülke yaz" style="flex:1;margin:0">
          <button class="sec" id="pinTemizleBtn" type="button">Noktaları Sil</button>
          <button id="pinKaydetBtn" type="button">Buluta Kaydet</button>
        </div>
        <p class="muted" id="pinDurum" style="margin:6px 0 0"></p>
      </div>
      <div class="map-stage compact-pins" id="oyunSahne">
        <div class="map-controls hidden" id="oyunKontroller">
          <button class="map-ctrl-btn" id="oyunZoomOut" type="button" title="Uzaklaştır">−</button>
          <button class="map-ctrl-btn" id="oyunZoomReset" type="button" title="Sıfırla">%100</button>
          <button class="map-ctrl-btn" id="oyunZoomIn" type="button" title="Yakınlaştır">+</button>
          <button class="map-ctrl-btn" id="oyunCozulenGizleBtn" type="button">Çözüldükçe Gizle: Açık</button>
          <button class="map-ctrl-btn" id="oyunPinGizleBtn" type="button">Pinleri Gizle</button>
          <button class="map-ctrl-btn" id="oyunFsBtn" type="button">⛶ Tam Ekran</button>
        </div>
        <h3 id="oyunSoru" style="margin-bottom:8px"></h3>
        <div class="pin-wrap hidden" id="oyunAlan">
          <div class="pin-canvas" id="oyunTuval">
            <img class="q-map" id="oyunResim" style="max-height:none">
            <div id="oyunKatman"></div>
          </div>
        </div>
        <div id="oyunSecenekler" class="choice-grid hidden"></div>
      </div>
      <div id="oyunOzet" class="hidden item-box" style="margin-top:10px"></div>
      <div id="liderKutu" class="hidden item-box" style="margin-top:10px"></div>
    </div>`);

  const pinler = (id) => (readLS(KEYS.pins) || {})[id] || [];
  const kaydetYerelPin = (id, liste) => {
    const pins = readLS(KEYS.pins) || {};
    pins[id] = liste;
    writeLS(KEYS.pins, pins);
  };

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

  function dagitPinler(liste) {
    const minDist = 2.6;
    const pts = liste.map((p, idx) => ({ ...p, idx, rx: Number(p.x), ry: Number(p.y) }));
    for (let iter = 0; iter < 6; iter++) {
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[j].rx - pts[i].rx;
          const dy = pts[j].ry - pts[i].ry;
          const dist = Math.hypot(dx, dy) || 0.001;
          if (dist < minDist) {
            const push = (minDist - dist) * 0.35;
            const ux = dx / dist, uy = dy / dist;
            pts[i].rx = Math.max(1, Math.min(99, pts[i].rx - ux * push));
            pts[i].ry = Math.max(1, Math.min(99, pts[i].ry - uy * push));
            pts[j].rx = Math.max(1, Math.min(99, pts[j].rx + ux * push));
            pts[j].ry = Math.max(1, Math.min(99, pts[j].ry + uy * push));
          }
        }
      }
    }
    return pts;
  }

  let pinTooltip = null;
  function gosterTooltip(ev, text) {
    if (!pinTooltip) {
      pinTooltip = document.createElement('div');
      pinTooltip.className = 'pin-tooltip';
      document.body.appendChild(pinTooltip);
    }
    pinTooltip.textContent = text;
    pinTooltip.style.left = `${ev.clientX + 12}px`;
    pinTooltip.style.top = `${ev.clientY - 28}px`;
  }
  function gizleTooltip() {
    if (pinTooltip) { pinTooltip.remove(); pinTooltip = null; }
  }

  function cizKurulumPinleri() {
    const katman = el('oyunKatman');
    if (state.game && state.game.i < state.game.p.length) return;
    katman.innerHTML = '';
    if (!state.mapSetupId || !isTeacher()) return;
    const liste = pinler(state.mapSetupId);
    liste.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'marker-btn';
      btn.style.left = `${Number(p.x)}%`;
      btn.style.top = `${Number(p.y)}%`;
      btn.textContent = idx + 1;
      btn.onmouseenter = (ev) => gosterTooltip(ev, `${idx + 1}: ${p.label} (sürükle: taşı, tıkla: sil)`);
      btn.onmousemove = (ev) => gosterTooltip(ev, `${idx + 1}: ${p.label} (sürükle: taşı, tıkla: sil)`);
      btn.onmouseleave = gizleTooltip;
      let basla = null, tasindi = false, yeniX = p.x, yeniY = p.y;
      btn.style.touchAction = 'none';
      btn.onpointerdown = (ev) => {
        basla = { x: ev.clientX, y: ev.clientY };
        tasindi = false;
        btn.setPointerCapture(ev.pointerId);
      };
      btn.onpointermove = (ev) => {
        if (!basla) return;
        if (Math.hypot(ev.clientX - basla.x, ev.clientY - basla.y) > 5) tasindi = true;
        if (!tasindi) return;
        gizleTooltip();
        const k = el('oyunResim').getBoundingClientRect();
        const sinirla = (v) => Math.round(Math.max(0, Math.min(100, v)) * 10) / 10;
        yeniX = sinirla((ev.clientX - k.left) / k.width * 100);
        yeniY = sinirla((ev.clientY - k.top) / k.height * 100);
        btn.style.left = `${yeniX}%`;
        btn.style.top = `${yeniY}%`;
      };
      btn.onpointerup = () => {
        basla = null;
        if (!tasindi) return;
        const yeni = pinler(state.mapSetupId).map((n, i) => i === idx ? { ...n, x: yeniX, y: yeniY } : n);
        kaydetYerelPin(state.mapSetupId, yeni);
        el('pinDurum').textContent = `${p.label} taşındı. Buluta Kaydet'e basmayı unutma.`;
      };
      btn.onpointercancel = () => { basla = null; cizKurulumPinleri(); };
      btn.onclick = (ev) => {
        ev.stopPropagation();
        if (tasindi) { tasindi = false; return; }
        gizleTooltip();
        const yeni = pinler(state.mapSetupId).filter((_, i) => i !== idx);
        kaydetYerelPin(state.mapSetupId, yeni);
        el('pinDurum').textContent = `${yeni.length} nokta kaldı.`;
        cizKurulumPinleri();
      };
      katman.appendChild(btn);
    });
  }

  renderMaps = () => {
    eskiMaps();
    if (isTeacher()) {
      const pins = readLS(KEYS.pins) || {};
      cloudContents.filter(x => x.kind === 'map' && pins[x.id]).forEach(m => {
        if (JSON.stringify(m.pins || []) === JSON.stringify(pins[m.id])) return;
        m.pins = pins[m.id];
        const { id, kind, grade, title, created_at, ...payload } = m;
        sbReq('contents', 'PATCH', { payload }, `?id=eq.${id}`).catch(() => alert('Pin kaydedilemedi.'));
      });
    }
    const maps = cloudContents.filter(m => m.kind === 'map');
    const sec = el('oyunSec');
    sec.innerHTML = maps.map(m => {
      const n = pinler(m.id).length;
      return `<option value="${Number(m.id)}">${esc(m.title)} (${n} nokta)</option>`;
    }).join('') || '<option>Önce Haritalar bölümünden dilsiz harita yükle</option>';

    el('ogretmenPinKur').classList.toggle('hidden', !isTeacher() || !maps.length);
    mapList.closest('.card').classList.toggle('hidden', !isTeacher());
    if (isTeacher() && maps.length) {
      state.mapSetupId = Number(sec.value) || maps[0].id;
      const m = maps.find(x => x.id === state.mapSetupId) || maps[0];
      el('oyunResim').src = m.url;
      el('oyunAlan').classList.remove('hidden');
      el('oyunKontroller').classList.remove('hidden');
      el('pinDurum').textContent = `Seçili harita: ${m.title} (${pinler(m.id).length} nokta)`;
      cizKurulumPinleri();
    }
  };

  function oyunuIptalEt() {
    durdurOyunTimer();
    state.game = null;
    el('oyunSoru').textContent = '';
    el('oyunSecenekler').classList.add('hidden');
  }

  el('oyunSec').onchange = () => {
    oyunuIptalEt();
    state.mapSetupId = Number(el('oyunSec').value) || null;
    const m = cloudContents.find(x => x.id === state.mapSetupId);
    if (m && isTeacher()) {
      el('oyunResim').src = m.url;
      el('oyunAlan').classList.remove('hidden');
      el('oyunSecenekler').classList.add('hidden');
      el('oyunOzet').classList.add('hidden');
      el('pinDurum').textContent = `Seçili harita: ${m.title} (${pinler(m.id).length} nokta)`;
      cizKurulumPinleri();
    }
  };

  el('kitaYukleBtn').onclick = () => {
    if (!state.mapSetupId) return;
    const kita = el('kitaSec').value;
    const sablon = (KITA_LISTELERI[kita] || []).map(p => ({ x: p.x, y: p.y, label: esc(p.label) }));
    if (!sablon.length) return;
    oyunuIptalEt();
    kaydetYerelPin(state.mapSetupId, sablon);
    cizKurulumPinleri();
    el('pinDurum').textContent = `${kita} şablonu yüklendi (${sablon.length} ülke). Gerekirse noktalara tıklayıp düzenle ve Buluta Kaydet'e bas.`;
  };

  el('pinTemizleBtn').onclick = () => {
    if (!state.mapSetupId || !confirm('Bu haritadaki tüm ülke noktaları silinsin mi?')) return;
    oyunuIptalEt();
    kaydetYerelPin(state.mapSetupId, []);
    cizKurulumPinleri();
    el('pinDurum').textContent = 'Tüm noktalar temizlendi. Kaydetmeyi unutma.';
  };

  el('pinKaydetBtn').onclick = async () => {
    if (!state.mapSetupId) return;
    const m = cloudContents.find(x => x.id === state.mapSetupId);
    if (!m) return;
    const liste = pinler(m.id);
    m.pins = liste;
    const { id, kind, grade, title, created_at, ...payload } = m;
    try {
      await sbReq('contents', 'PATCH', { payload }, `?id=eq.${id}`);
      el('pinDurum').textContent = `Buluta kaydedildi (${liste.length} nokta).`;
    } catch (e) {
      alert('Kaydedilemedi: ' + e.message);
    }
  };

  const SURE_VARSAYILAN = 20;
  let oyunTimerId = null;

  function durdurOyunTimer() {
    if (oyunTimerId) {
      clearInterval(oyunTimerId);
      oyunTimerId = null;
    }
  }

  function guncelleSureRozeti(sn) {
    const b = el('oyunSureBadge');
    if (!b) return;
    b.textContent = `⏱️ ${Math.max(0, sn)} sn`;
    b.className = 'badge timer-badge' + (sn <= 5 ? ' err' : sn <= 10 ? ' warn' : '');
  }

  function sureDoldu() {
    const g = state.game;
    if (!g || g.bekle || g.i >= g.p.length) return;
    g.bekle = true;
    g.seri = 0;
    const hedef = g.p[g.i];
    g.yanlislar.push(hedef.label);
    g.cozulen[hedef.no] = 'err';
    el('oyunSoru').textContent = `Süre doldu! Doğrusu: ${hedef.label}`;
    el('oyunSecenekler').querySelectorAll('button').forEach(btn => {
      btn.disabled = true;
      if (btn.textContent === hedef.label) btn.classList.add('ok');
    });
    const dot = document.createElement('div');
    dot.className = 'pin-dot';
    dot.style.left = `${hedef.x}%`;
    dot.style.top = `${hedef.y}%`;
    dot.style.background = '#dc2626';
    dot.textContent = '!';
    el('oyunKatman').appendChild(dot);
    setTimeout(() => {
      if (state.game !== g) return;
      g.i++;
      g.bekle = false;
      oyunSoruCiz();
    }, 1350);
  }

  function baslatOyunTimer(sureSn) {
    durdurOyunTimer();
    let kalan = sureSn;
    guncelleSureRozeti(kalan);
    oyunTimerId = setInterval(() => {
      const g = state.game;
      if (!g || g.i >= g.p.length) return durdurOyunTimer();
      if (g.bekle) return;
      kalan -= 1;
      guncelleSureRozeti(kalan);
      if (kalan <= 0) {
        durdurOyunTimer();
        sureDoldu();
      }
    }, 1000);
  }

  function toggleHaritaTamEkran() {
    const sahne = el('oyunSahne');
    const btn = el('oyunFsBtn');
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      sahne.classList.remove('is-fs');
      btn.textContent = '⛶ Tam Ekran';
      return;
    }
    const nextState = !sahne.classList.contains('is-fs');
    sahne.classList.toggle('is-fs', nextState);
    btn.textContent = nextState ? '✕ Küçült' : '⛶ Tam Ekran';
    if (nextState && sahne.requestFullscreen) {
      sahne.requestFullscreen().catch(() => {});
    }
  }

  let oyunZoom = 1;
  function uygulaZoom() {
    const tuvalPin = el('oyunTuval');
    if (tuvalPin) { tuvalPin.style.transform = `scale(${oyunZoom})`; tuvalPin.style.setProperty('--pin-scale', 1 / oyunZoom); }
    if (el('oyunZoomReset')) el('oyunZoomReset').textContent = `%${Math.round(oyunZoom * 100)}`;
  }
  el('oyunZoomIn').onclick = () => { oyunZoom = Math.min(2.6, +(oyunZoom + 0.25).toFixed(2)); uygulaZoom(); };
  el('oyunZoomOut').onclick = () => { oyunZoom = Math.max(1, +(oyunZoom - 0.25).toFixed(2)); uygulaZoom(); };
  el('oyunZoomReset').onclick = () => { oyunZoom = 1; uygulaZoom(); };
  el('oyunCozulenGizleBtn').onclick = () => {
    if (!state.game) return;
    state.game.hideSolved = !state.game.hideSolved;
    el('oyunCozulenGizleBtn').textContent = `Çözüldükçe Gizle: ${state.game.hideSolved ? 'Açık' : 'Kapalı'}`;
    oyunSoruCiz();
  };
  el('oyunPinGizleBtn').onclick = () => {
    const sahne = el('oyunSahne');
    const hiddenPins = sahne.classList.toggle('hide-pins');
    el('oyunPinGizleBtn').textContent = hiddenPins ? 'Pinleri Göster' : 'Pinleri Gizle';
  };
  el('oyunFsBtn').onclick = toggleHaritaTamEkran;
  document.addEventListener('fullscreenchange', () => {
    const sahne = el('oyunSahne');
    const btn = el('oyunFsBtn');
    if (!document.fullscreenElement && sahne.classList.contains('is-fs')) {
      sahne.classList.remove('is-fs');
      btn.textContent = '⛶ Tam Ekran';
    }
  });

  async function liderlik(harita) {
    const kutu = el('liderKutu');
    kutu.classList.remove('hidden');
    kutu.textContent = 'Liderlik tablosu yükleniyor...';
    try {
      const rows = await sbReq('rpc/harita_liderlik', 'POST', { harita });
      kutu.innerHTML = `<b>🏆 ${esc(harita)}: İlk 10</b>` + (rows.length
        ? `<ol>${rows.map(x => `<li>${esc(x.ad)}: ${Number(x.puan)}/${Number(x.toplam)}</li>`).join('')}</ol>`
        : '<p class="muted">Henüz puan yok.</p>');
    } catch (_) {
      kutu.textContent = 'Liderlik tablosu alınamadı.';
    }
  }

  el('liderBtn').onclick = () => {
    const m = cloudContents.find(x => x.id === Number(el('oyunSec').value));
    if (m) liderlik(m.title);
  };

  function oyunSoruCiz() {
    const g = state.game;
    const katman = el('oyunKatman');
    const secGrid = el('oyunSecenekler');
    katman.innerHTML = '';
    secGrid.innerHTML = '';

    if (g.i >= g.p.length) {
      durdurOyunTimer();
      const finalSkor = Math.round(g.puan * 10) / 10;
      const best = Math.max(readLS('akadir_map_best_v1') || 0, g.tekrar ? 0 : finalSkor);
      writeLS('akadir_map_best_v1', best);
      el('oyunSkorBadge').textContent = `Rekor: ${best}`;
      el('oyunSoru').textContent = `Bitti! ${g.p.length} sorudan ${finalSkor} puan.`;
      secGrid.classList.add('hidden');
      el('oyunOzet').classList.remove('hidden');
      el('oyunOzet').innerHTML = g.yanlislar.length
        ? `<b>Tekrar çalışılacak yerler:</b><br>${g.yanlislar.map(esc).join(' · ')}`
        : '<b>Harika! Hepsini doğru bildin. 🎉</b>';
      if (g.yanlislar.length) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = `🔁 Yanlışları tekrar çöz (${g.yanlislar.length})`;
        b.style.marginTop = '8px';
        b.onclick = () => {
          const yanlis = g.tum.filter(x => g.yanlislar.includes(x.label));
          state.game = { ...g, tekrar: true, p: yanlis.sort(() => Math.random() - 0.5), cozulen: {}, i: 0, puan: 0, seri: 0, yanlislar: [], bekle: false };
          el('oyunOzet').classList.add('hidden');
          oyunSoruCiz();
        };
        el('oyunOzet').append(document.createElement('br'), b);
      }
      if (!g.tekrar && !isTeacher() && currentMember()) {
        const mem = currentMember();
        sbReq('results', 'POST', {
          student: mem.username,
          class_no: mem.classNo,
          score: `Harita Oyunu (${g.haritaAdi}): ${finalSkor}/${g.p.length}`
        }).then(() => liderlik(g.haritaAdi)).catch(() => {});
      } else {
        liderlik(g.haritaAdi);
      }
      return;
    }

    const hedef = g.p[g.i];
    baslatOyunTimer(g.sureSn || SURE_VARSAYILAN);
    if (g.mod === 'pickCountry') {
      el('oyunSoru').textContent = `${hedef.no}. numaralı yer neresi? (Puan: ${g.puan} · Seri: ${g.seri})`;
      g.tum.forEach(item => {
        const durum = g.cozulen[item.no];
        const isTarget = item.no === hedef.no;
        if (g.hideSolved && durum === 'ok' && !isTarget) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'marker-btn oyun-pin'
          + (isTarget ? ' active-target' : '')
          + (durum === 'ok' ? ' done' : durum === 'err' ? ' wrong' : '');
        btn.style.left = `${Number(item.x)}%`;
        btn.style.top = `${Number(item.y)}%`;
        btn.textContent = item.no;
        btn.disabled = !isTarget || g.bekle;
        katman.appendChild(btn);
      });

      let havuz = [...new Set(g.tum.map(x => x.label))];
      const tur = Object.values(UNSURLAR).find(l => l.includes(hedef.label));
      if (tur) {
        const ayni = havuz.filter(x => tur.includes(x));
        havuz = ayni.length >= 4 ? ayni : [...new Set([...ayni, ...tur])];
      }
      if (havuz.length < 4) havuz = [...new Set([...havuz, ...Object.values(KITA_LISTELERI).flat().map(x => x.label)])];
      const siklar = [hedef.label];
      while (siklar.length < Math.min(4, havuz.length)) {
        const aday = havuz[Math.floor(Math.random() * havuz.length)];
        if (!siklar.includes(aday)) siklar.push(aday);
      }
      siklar.sort(() => Math.random() - 0.5);
      secGrid.classList.remove('hidden');
      siklar.forEach(ad => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'choice-btn';
        b.textContent = ad;
        b.onclick = () => {
          if (g.bekle) return;
          g.bekle = true;
          durdurOyunTimer();
          if (ad === hedef.label) {
            g.puan += 1; g.seri += 1; g.cozulen[hedef.no] = 'ok';
            b.classList.add('ok');
            el('oyunSoru').textContent = `Doğru! 🎯 ${hedef.label} (+1 puan)`;
          } else {
            g.seri = 0; g.cozulen[hedef.no] = 'err'; g.yanlislar.push(hedef.label);
            b.classList.add('err');
            el('oyunSoru').textContent = `Yanlış! Doğrusu: ${hedef.label}`;
          }
          setTimeout(() => {
            if (state.game !== g) return;
            katman.innerHTML = '';
            g.tum.forEach(item => {
              const durum = g.cozulen[item.no];
              if (g.hideSolved && durum === 'ok') return;
              const mBtn = document.createElement('button');
              mBtn.type = 'button';
              mBtn.className = 'marker-btn oyun-pin' + (durum === 'ok' ? ' done' : durum === 'err' ? ' wrong' : '');
              mBtn.style.left = `${Number(item.x)}%`; mBtn.style.top = `${Number(item.y)}%`; mBtn.textContent = item.no;
              katman.appendChild(mBtn);
            });
            g.i++; g.bekle = false; oyunSoruCiz();
          }, 1250);
        };
        secGrid.appendChild(b);
      });
    } else {
      secGrid.classList.add('hidden');
      el('oyunSoru').textContent = `${hedef.label} nerede? Haritada tıkla. (Puan: ${g.puan} · Seri: ${g.seri})`;
    }
  }

  el('oyunBasla').onclick = () => {
    const m = cloudContents.find(x => x.id === Number(el('oyunSec').value));
    if (!m) return;
    const rawPins = pinler(m.id);
    if (!rawPins.length) return alert('Bu haritada işaretli ülke noktası yok. Öğretmen girişiyle noktaları ekle.');
    const tum = rawPins.map((p, idx) => ({ ...p, no: idx + 1 }));
    const sureSn = Math.max(5, Math.min(120, Number(el('oyunSureAyar').value) || SURE_VARSAYILAN));
    el('oyunSureAyar').value = sureSn;
    state.game = {
      haritaAdi: m.title,
      mod: el('oyunMod').value,
      sureSn,
      hideSolved: true,
      tum,
      p: [...tum].sort(() => Math.random() - 0.5),
      cozulen: {},
      i: 0, puan: 0, seri: 0, yanlislar: [], bekle: false
    };
    el('liderKutu').classList.add('hidden');
    el('oyunOzet').classList.add('hidden');
    el('oyunResim').src = m.url;
    el('oyunAlan').classList.remove('hidden');
    el('oyunKontroller').classList.remove('hidden');
    el('oyunCozulenGizleBtn').textContent = 'Çözüldükçe Gizle: Açık';
    el('oyunFsBtn').classList.remove('hidden');
    oyunSoruCiz();
  };

  el('oyunResim').onclick = (e) => {
    const g = state.game;
    const r = e.target.getBoundingClientRect();
    const xPct = Math.round(((e.clientX - r.left) / r.width) * 1000) / 10;
    const yPct = Math.round(((e.clientY - r.top) / r.height) * 1000) / 10;

    // Öğretmen kurulum modundaysa (oyun aktif değilse) ülke noktası ekle
    if (isTeacher() && state.mapSetupId && (!g || g.i >= g.p.length)) {
      const etiket = (el('pinUlkeOzel').value.trim() || el('pinUlkeSec').value.trim());
      if (!etiket) return alert('Önce listeden bir ülke seç veya kutuya ülke/bölge adı yaz.');
      const liste = [...pinler(state.mapSetupId), { x: xPct, y: yPct, label: esc(etiket) }];
      kaydetYerelPin(state.mapSetupId, liste);
      const secim = el('pinUlkeSec');
      if (!el('pinUlkeOzel').value.trim() && secim.selectedIndex < secim.options.length - 1) secim.selectedIndex += 1;
      el('pinUlkeOzel').value = '';
      el('pinDurum').textContent = `${liste.length}. nokta eklendi: ${etiket}. Buluta Kaydet'e basmayı unutma.`;
      cizKurulumPinleri();
      return;
    }

    if (!g || g.mod !== 'pickMap' || g.bekle || g.i >= g.p.length) return;
    const h = g.p[g.i];
    const uzak = Math.hypot((e.clientX - r.left) - h.x / 100 * r.width, (e.clientY - r.top) - h.y / 100 * r.height) / r.width;
    if (uzak < 0.055) {
      g.puan += 1; g.seri += 1;
      el('oyunSoru').textContent = `Tam İsabet! 🎯 ${h.label} (+1 puan)`;
    } else if (uzak < 0.095) {
      g.puan += 0.5; g.seri += 1;
      el('oyunSoru').textContent = `Çok Yakın! 👍 ${h.label} (+0.5 puan)`;
    } else {
      g.seri = 0; g.yanlislar.push(h.label);
      el('oyunSoru').textContent = `Yanlış. ${h.label} işaretlendi.`;
    }
    const dot = document.createElement('div');
    dot.className = 'pin-dot';
    dot.style.left = `${h.x}%`; dot.style.top = `${h.y}%`; dot.style.background = '#15803d';
    dot.textContent = '✓';
    el('oyunKatman').appendChild(dot);
    g.bekle = true;
    durdurOyunTimer();
    setTimeout(() => { if (state.game !== g) return; g.i++; g.bekle = false; oyunSoruCiz(); }, 1350);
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
})();
