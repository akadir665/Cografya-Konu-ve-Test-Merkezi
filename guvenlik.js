/* akadir Coğrafya: güvenlik eki. index.html içinde </body> etiketinden hemen önce yüklenir. */
(() => {
  const TK = 'akadir_teacher_token';
  const oku = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } };
  const temiz = (v) => String(v ?? '').replace(/</g, '‹').replace(/>/g, '›').replace(/"/g, '”');

  getCloud = () => ({ url: DEFAULT_CLOUD.url, key: DEFAULT_CLOUD.key });
  loadCloudInputs = () => {};
  localStorage.removeItem('akadir_teacher_v1');

  function cikis() {
    localStorage.removeItem(TK);
    localStorage.removeItem(KEYS.session);
    updateHeader();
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
    localStorage.setItem(TK, JSON.stringify(t));
    return t;
  }

  async function basliklar() {
    const h = { apikey: getCloud().key };
    let t = oku(TK);
    if (t && Date.now() > t.bitis) {
      try { t = await oturumAl('refresh_token', { refresh_token: t.refresh }); }
      catch (_) { cikis(); alert('Oturum süresi doldu, tekrar giriş yapın.'); t = null; }
    }
    if (t) h.Authorization = `Bearer ${t.access}`;
    return h;
  }

  sbReq = async function (table, method = 'GET', body = null, query = '') {
    const h = await basliklar();
    h['Content-Type'] = 'application/json';
    if (method === 'POST' || method === 'PATCH') h.Prefer = table === 'results' ? 'return=minimal' : 'return=representation';
    const res = await fetch(`${getCloud().url}/rest/v1/${table}${query}`, { method, headers: h, body: body ? JSON.stringify(body) : null });
    if (!res.ok) throw new Error(await res.text());
    return res.json().catch(() => []);
  };

  uploadToStorage = async function (blob, fileName, folder) {
    const c = getCloud();
    const yol = `${folder}/${Date.now()}_${(fileName || 'dosya').replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const h = await basliklar();
    h['Content-Type'] = blob.type || 'application/octet-stream';
    const res = await fetch(`${c.url}/storage/v1/object/${STORAGE_BUCKET}/${yol}`, { method: 'POST', headers: h, body: blob });
    if (!res.ok) throw new Error(await res.text());
    return `${c.url}/storage/v1/object/public/${STORAGE_BUCKET}/${yol}`;
  };

  /* Giriş ekranı */
  document.getElementById('tab-auth').innerHTML = `
    <div class="card">
      <h3>Öğrenci Girişi</h3>
      <input id="ogrAd" placeholder="Ad Soyad" maxlength="60">
      <input id="ogrNo" placeholder="Okul numarası" inputmode="numeric" maxlength="10">
      <div class="row"><button id="ogrGir">Devam Et</button><button class="sec" id="cikisBtn">Çıkış</button></div>
    </div>
    <div class="card">
      <h3>Öğretmen Girişi</h3>
      <input id="ogtMail" type="email" placeholder="E-posta">
      <input id="ogtSifre" type="password" placeholder="Şifre">
      <button id="ogtGir">Öğretmen Olarak Gir</button>
    </div>`;
  const el = (id) => document.getElementById(id);
  el('cikisBtn').onclick = cikis;
  el('ogrGir').onclick = () => {
    const ad = temiz(el('ogrAd').value.trim()), no = el('ogrNo').value.trim();
    if (!ad || !/^\d{1,10}$/.test(no)) return alert('Adınızı ve okul numaranızı yazın.');
    cikis();
    localStorage.setItem(KEYS.session, JSON.stringify({ role: 'student', username: ad, classNo: no }));
    updateHeader();
    openTab('questions');
  };
  el('ogtGir').onclick = async () => {
    try {
      const email = el('ogtMail').value.trim();
      await oturumAl('password', { email, password: el('ogtSifre').value });
      localStorage.setItem(KEYS.session, JSON.stringify({ role: 'teacher', username: 'akadir' }));
      el('ogtSifre').value = '';
      openTab('home');
    } catch (e) { alert('E-posta veya şifre hatalı.'); }
  };

  /* Ad ve numara yazmadan soru çözülemesin */
  const kimlikVar = () => {
    if (currentMember()) return true;
    alert('Önce adınızı ve okul numaranızı yazın.');
    openTab('auth');
    return false;
  };
  const eskiPick = pickQ, eskiStart = startExam;
  pickQ = (i) => { if (kimlikVar()) eskiPick(i); };
  startExam = (i) => { if (kimlikVar()) eskiStart(i); };

  /* Sonuçlardaki zararlı karakterleri etkisizleştir */
  renderResults = async function () {
    if (!isTeacher()) { resultsHint.textContent = 'Sonuçlar öğretmen girişinde görünür.'; resultsBody.innerHTML = ''; lastResultsRows = []; return; }
    try {
      const rows = await sbReq('results', 'GET', null, '?order=id.desc&limit=200');
      const guvenli = (v) => temiz(v).replace(/^[=+\-@]/, "'$&");
      lastResultsRows = rows.map(r => ({ student: guvenli(r.student), classNo: guvenli(r.class_no), score: guvenli(r.score), date: new Date(r.created_at).toLocaleString('tr-TR') }));
      resultsHint.textContent = 'Kayıtlı sonuçlar (Sınıf sütununda okul numarası yazar):';
      resultsBody.innerHTML = lastResultsRows.map(r => `<tr><td>${r.student}</td><td>${r.classNo}</td><td>${r.score}</td><td>${r.date}</td></tr>`).join('') || '<tr><td colspan="4">Henüz kayıt yok.</td></tr>';
    } catch (e) { resultsHint.textContent = 'Sonuçlar alınamadı.'; }
  };

  /* Şıklar tek satırdaysa ayır, cevabı eksik soru varsa uyar */
  const eskiParse = parseQuestionText;
  parseQuestionText = (raw) => {
    const metin = raw.replace(/[ \t]+(?=[A-E]\)\s)/g, '\n');
    const sorular = eskiParse(metin);
    const cevap = (metin.match(/^\s*(cevap|yanıt|doğru\s*cevap)\s*[:\-]?\s*[A-E]/gim) || []).length;
    if (cevap < sorular.length) alert(`${sorular.length - cevap} soruda "Cevap:" satırı yok. Bunlarda doğru şık A sayıldı, kontrol edin.`);
    return sorular;
  };

  /* Harita pinleri buluta kaydedilsin, öğrenciler de görsün */
  const eskiSync = syncContents, eskiMaps = renderMaps;
  syncContents = async (kind) => {
    const liste = await eskiSync(kind);
    const pins = oku(KEYS.pins) || {};
    liste.filter(x => x.kind === 'map' && x.pins).forEach(m => { pins[m.id] = m.pins.map(p => ({ x: Number(p.x), y: Number(p.y), label: temiz(p.label) })); });
    localStorage.setItem(KEYS.pins, JSON.stringify(pins));
    return liste;
  };
  renderMaps = () => {
    eskiMaps();
    if (!isTeacher()) return;
    const pins = oku(KEYS.pins) || {};
    cloudContents.filter(x => x.kind === 'map' && pins[x.id]).forEach(m => {
      if (JSON.stringify(m.pins || []) === JSON.stringify(pins[m.id])) return;
      m.pins = pins[m.id];
      const { id, kind, grade, title, created_at, ...payload } = m;
      sbReq('contents', 'PATCH', { payload }, `?id=eq.${id}`).catch(() => alert('Pin kaydedilemedi.'));
    });
  };

  if (isTeacher() && !oku(TK)) localStorage.removeItem(KEYS.session);
  updateHeader();
})();
