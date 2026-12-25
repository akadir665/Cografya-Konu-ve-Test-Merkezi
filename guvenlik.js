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
    return method === 'DELETE' ? null : res.json().catch(() => []);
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

  /* Sonuçlar: zararlı karakterleri temizle + silme / toplu temizleme */
  const sonucBaslik = resultsBody?.closest('table')?.querySelector('thead tr');
  if (sonucBaslik && !el('sonucSilTh')) {
    sonucBaslik.insertAdjacentHTML('beforeend', '<th id="sonucSilTh">İşlem</th>');
  }
  if (exportCsvBtn && !el('clearResultsBtn')) {
    exportCsvBtn.insertAdjacentHTML('afterend', '<button class="warn hidden" id="clearResultsBtn" type="button">Tümünü Sil</button>');
    el('clearResultsBtn').onclick = async () => {
      if (!isTeacher() || !confirm('Tüm deneme/test sonuçları silinsin mi?')) return;
      try {
        await sbReq('results', 'DELETE', null, '?id=gt.0');
        localStorage.removeItem(KEYS.results);
        await renderResults();
      } catch (e) { alert('Sonuçlar silinemedi: ' + e.message); }
    };
  }
  window.deleteResultRow = async (id) => {
    if (!isTeacher() || !confirm('Bu sonuç kaydı silinsin mi?')) return;
    try {
      if (id !== undefined && id !== null && String(id) !== '') {
        await sbReq('results', 'DELETE', null, `?id=eq.${encodeURIComponent(id)}`);
      }
      const yerel = oku(KEYS.results) || [];
      localStorage.setItem(KEYS.results, JSON.stringify(yerel.filter(r => String(r.id) !== String(id))));
      await renderResults();
    } catch (e) { alert('Kayıt silinemedi: ' + e.message); }
  };

  renderResults = async function () {
    const temizleBtn = el('clearResultsBtn');
    const silTh = el('sonucSilTh');
    if (!isTeacher()) {
      resultsHint.textContent = 'Sonuçlar öğretmen girişinde görünür.';
      resultsBody.innerHTML = '';
      lastResultsRows = [];
      if (temizleBtn) temizleBtn.classList.add('hidden');
      if (silTh) silTh.classList.add('hidden');
      return;
    }
    if (temizleBtn) temizleBtn.classList.remove('hidden');
    if (silTh) silTh.classList.remove('hidden');
    try {
      const rows = await sbReq('results', 'GET', null, '?order=id.desc&limit=200');
      const guvenli = (v) => temiz(v).replace(/^[=+\-@]/, "'$&");
      lastResultsRows = rows.map(r => ({
        id: r.id,
        student: guvenli(r.student),
        classNo: guvenli(r.class_no),
        score: guvenli(r.score),
        date: new Date(r.created_at).toLocaleString('tr-TR')
      }));
      resultsHint.textContent = 'Kayıtlı sonuçlar (Sınıf sütununda okul numarası yazar):';
      resultsBody.innerHTML = lastResultsRows.map(r => `
        <tr>
          <td>${r.student}</td>
          <td>${r.classNo}</td>
          <td>${r.score}</td>
          <td>${r.date}</td>
          <td><button class="warn" style="padding:5px 9px;font-size:12px" type="button" onclick="deleteResultRow('${temiz(r.id ?? '')}')">Sil</button></td>
        </tr>`).join('') || '<tr><td colspan="5">Henüz kayıt yok.</td></tr>';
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

/* ===== PDF'ten otomatik soru aktarma (sorular resim olarak kesilir) ===== */
(() => {
  document.head.insertAdjacentHTML('beforeend', '<style>#quizBox .q-map,#examRunner .q-map,#aktarListe .q-map{max-height:none}</style>');
  document.getElementById('questionBuilderCard').insertAdjacentHTML('beforebegin', `
    <div class="card" id="aktarKart">
      <h3>PDF'ten Otomatik Soru Aktar</h3>
      <select id="aktarSinif"><option value="9">9. Sınıf</option><option value="10">10. Sınıf</option><option value="11">11. Sınıf</option><option value="12">12. Sınıf</option></select>
      <select id="aktarTur"><option value="question">Sorular bölümüne ekle</option><option value="exam">Süreli deneme yap</option></select>
      <input id="aktarAd" placeholder="Test adı">
      <input type="number" id="aktarSure" value="25" min="1" placeholder="Deneme süresi (dk)">
      <input type="file" id="aktarPdf" accept="application/pdf">
      <p class="muted" id="aktarDurum"></p>
      <div id="aktarListe"></div>
      <button class="bulk hidden" id="aktarYayinla">Yayınla</button>
    </div>`);
  const el = (id) => document.getElementById(id);
  const HARF = ['A','B','C','D','E'];
  let sorular = [];

  const eskiHeader = updateHeader;
  updateHeader = () => { eskiHeader(); el('aktarKart').classList.toggle('hidden', !isTeacher()); };

  const eskiDeneme = renderExamQuestion;
  renderExamQuestion = () => {
    eskiDeneme();
    const q = activeExam && activeExam.questions[examIdx];
    if (q && q.imageUrl) examRunner.querySelector('h3').insertAdjacentHTML('afterend', `<img class="q-map" src="${q.imageUrl}">`);
  };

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

  async function oku(file) {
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

  function ciz() {
    el('aktarListe').innerHTML = sorular.map((q, i) => `
      <div class="draft"><strong>Soru ${q.no}</strong>
        <img class="q-map" src="${q.url}">
        <select data-i="${i}"><option value="-1">Doğru cevabı seçin</option>${HARF.map((h, k) => `<option value="${k}" ${q.ans === k ? 'selected' : ''}>Doğru cevap: ${h}</option>`).join('')}</select>
        <button class="warn" data-sil="${i}">Bu soruyu çıkar</button>
      </div>`).join('');
    el('aktarYayinla').classList.toggle('hidden', !sorular.length);
    el('aktarYayinla').textContent = `Yayınla (${sorular.length} soru)`;
  }
  el('aktarListe').onchange = (e) => { sorular[e.target.dataset.i].ans = Number(e.target.value); };
  el('aktarListe').onclick = (e) => { if (e.target.dataset.sil !== undefined) { sorular.splice(Number(e.target.dataset.sil), 1); ciz(); } };
  el('aktarPdf').onchange = async () => {
    const f = el('aktarPdf').files[0];
    if (!f) return;
    try {
      sorular = await oku(f);
      el('aktarDurum').textContent = sorular.length ? `${sorular.length} soru bulundu. Her birini kontrol edin.` : 'Soru numarası bulunamadı. Bu PDF için alttaki kırpma aracını kullanın.';
      if (!el('aktarAd').value) el('aktarAd').value = f.name.replace(/\.pdf$/i, '');
    } catch (e) { sorular = []; el('aktarDurum').textContent = 'PDF okunamadı: ' + e.message; }
    ciz();
  };

  el('aktarYayinla').onclick = async () => {
    const ad = el('aktarAd').value.trim() || 'Test';
    if (sorular.some(q => q.ans < 0)) return alert('Cevabı seçilmemiş soru var.');
    const btn = el('aktarYayinla'), sinif = Number(el('aktarSinif').value), deneme = el('aktarTur').value === 'exam';
    btn.disabled = true;
    try {
      for (const q of sorular) {
        el('aktarDurum').textContent = `Soru ${q.no} yükleniyor...`;
        q.yuklu = q.yuklu || await uploadToStorage(q.blob, `soru_${q.no}.jpg`, 'question-maps');
      }
      const veri = (q) => ({ text: `${ad} - Soru ${q.no}`, options: ['','','','',''], ans: q.ans, explanation: '', imageUrl: q.yuklu });
      if (deneme) await addContent('exam', sinif, ad, { type: 'Okul', duration: Number(el('aktarSure').value) || 25, questions: sorular.map(veri) });
      else while (sorular.length) {
        const q = sorular[sorular.length - 1];
        await addContent('question', sinif, veri(q).text, veri(q));
        sorular.pop();
      }
      sorular = []; ciz(); el('aktarPdf').value = ''; el('aktarAd').value = '';
      el('aktarDurum').textContent = 'Yayınlandı.';
      openTab(deneme ? 'exams' : 'questions');
    } catch (e) { alert('Yüklenemedi: ' + e.message); ciz(); }
    btn.disabled = false;
  };
  updateHeader();
})();

/* ===== Soruları test adına göre ayrı ayrı göster ===== */
(() => {
  let secili = '';
  const testAdi = (q) => (String(q.title || '').match(/^(.*) - Soru \d+$/) || [])[1] || 'Diğer sorular';
  const soruNo = (q) => Number((String(q.title || '').match(/ - Soru (\d+)$/) || [])[1]) || 0;
  const guvenli = (v) => v.replace(/</g, '‹').replace(/>/g, '›').replace(/"/g, '”');

  quizBox.insertAdjacentHTML('beforebegin', '<select id="testSec"></select>');
  const kutu = document.getElementById('testSec');
  const bastan = () => { qIdx = 0; qCorrect = 0; qWrong = 0; qDone = false; };

  const eskiListe = getFilteredQuestions, eskiQuiz = renderQuiz;
  getFilteredQuestions = () => eskiListe()
    .filter(q => !secili || testAdi(q) === secili)
    .sort((a, b) => testAdi(a).localeCompare(testAdi(b), 'tr') || soruNo(a) - soruNo(b) || a.id - b.id);

  renderQuiz = () => {
    const adlar = [...new Set(cloudContents.filter(q => q.kind === 'question' && (!quizGrade || q.grade === quizGrade)).map(testAdi))];
    if (secili && !adlar.includes(secili)) { secili = ''; bastan(); }
    kutu.innerHTML = '<option value="">Tüm testler</option>' + adlar.map(a => `<option value="${guvenli(a)}">${guvenli(a)}</option>`).join('');
    kutu.value = secili;
    eskiQuiz();
  };
  kutu.onchange = () => { secili = kutu.value; bastan(); renderQuiz(); };

  const eskiReq = sbReq;
  sbReq = (table, method, body, query) => {
    if (table === 'results' && method === 'POST' && secili && /^\d+D \//.test(body.score))
      body = { ...body, score: `${secili.slice(0, 60)}: ${body.score}` };
    return eskiReq(table, method, body, query);
  };

  const dugme = document.getElementById('aktarYayinla'), eskiYayinla = dugme.onclick;
  dugme.onclick = () => {
    const ad = document.getElementById('aktarAd').value.trim() || 'Test';
    const varMi = document.getElementById('aktarTur').value === 'question' && cloudContents.some(q => q.kind === 'question' && testAdi(q) === ad);
    if (varMi) return alert('Bu adda bir test zaten var. Farklı bir test adı yazın.');
    return eskiYayinla();
  };
})();

/* ===== Fotoğraftan birden çok soru: otomatik kutu + elle kutu ===== */
(() => {
  document.getElementById('questionBuilderCard').insertAdjacentHTML('beforebegin', `
    <div class="card" id="fotoKart">
      <h3>Fotoğraftan Toplu Soru Ekle</h3>
      <select id="fSinif"><option value="9">9. Sınıf</option><option value="10">10. Sınıf</option><option value="11">11. Sınıf</option><option value="12">12. Sınıf</option></select>
      <input id="fAd" placeholder="Test adı">
      <select id="fTur"><option value="question">Sorular bölümüne ekle</option><option value="exam">Süreli deneme yap</option></select>
      <input type="number" id="fSure" value="25" min="1" placeholder="Deneme süresi (dk)">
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
  const el = (id) => document.getElementById(id);
  const tuval = el('fTuval'), c = tuval.getContext('2d');
  let resim = null, kutular = [], bas = null, cizim = false;

  const eskiHeader = updateHeader;
  updateHeader = () => { eskiHeader(); el('fotoKart').classList.toggle('hidden', !isTeacher()); };

  function ciz(gecici) {
    if (!resim) return;
    c.drawImage(resim, 0, 0);
    c.lineWidth = 5; c.strokeStyle = '#dc2626'; c.fillStyle = '#dc2626'; c.font = 'bold 44px sans-serif';
    [...kutular, ...(gecici ? [gecici] : [])].forEach((k, i) => { c.strokeRect(k.x, k.y, k.w, k.h); c.fillText(i + 1, k.x + 8, k.y + 44); });
    el('fYayinla').textContent = `Yayınla (${kutular.length} soru)`;
  }

  el('fDosya').onchange = async () => {
    const f = el('fDosya').files[0];
    if (!f) return;
    const { blob } = await preparePhotoFile(f);
    const img = new Image();
    img.onload = () => { resim = img; kutular = []; tuval.width = img.width; tuval.height = img.height; ciz(); };
    img.src = URL.createObjectURL(blob);
  };

  el('fCiz').onclick = () => {
    cizim = !cizim;
    el('fCiz').textContent = `Kutu Çiz: ${cizim ? 'Açık' : 'Kapalı'}`;
    tuval.style.touchAction = cizim ? 'none' : 'auto';
  };
  el('fGeri').onclick = () => { kutular.pop(); ciz(); };
  el('fTemizle').onclick = () => { kutular = []; ciz(); };

  const nokta = (e) => {
    const r = tuval.getBoundingClientRect();
    const sinirla = (v, m) => Math.max(0, Math.min(m, v));
    return { x: sinirla((e.clientX - r.left) / r.width * tuval.width, tuval.width), y: sinirla((e.clientY - r.top) / r.height * tuval.height, tuval.height) };
  };
  const dikdortgen = (a, b) => ({ x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) });
  tuval.onpointerdown = (e) => { if (!cizim || !resim) return; bas = nokta(e); tuval.setPointerCapture(e.pointerId); };
  tuval.onpointermove = (e) => { if (bas) ciz(dikdortgen(bas, nokta(e))); };
  tuval.onpointerup = (e) => {
    if (!bas) return;
    const k = dikdortgen(bas, nokta(e)); bas = null;
    if (k.w > 40 && k.h > 40) kutular.push(k);
    ciz();
  };
  tuval.onpointercancel = () => { bas = null; ciz(); };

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
      let adaylar = satirlar.map(l => ({ ...l, m: l.s.match(/^(?:soru\s*)?(\d{1,3})\s*[.):]/i) })).filter(l => l.m);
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
      el('fDurum').textContent = kutular.length ? `${kutular.length} soru bulundu. Kutuları kontrol edin; yanlışsa "Hepsini Sil" deyip elle çizin.` : 'Soru numarası okunamadı. "Kutu Çiz" ile elle işaretleyin.';
      ciz();
    } catch (e) { el('fDurum').textContent = 'Okunamadı: ' + e.message + '. Elle çizebilirsiniz.'; }
    el('fBul').disabled = false;
  };

  el('fYayinla').onclick = async () => {
    const ad = el('fAd').value.trim(), harfler = el('fAnahtar').value.toUpperCase().replace(/[^A-E]/g, '');
    if (!ad) return alert('Test adı yazın.');
    if (!kutular.length) return alert('Önce kutuları belirleyin.');
    if (harfler.length !== kutular.length) return alert(`${kutular.length} kutu var, ${harfler.length} cevap yazılmış.`);
    if (cloudContents.some(q => q.kind === 'question' && String(q.title).startsWith(ad + ' - Soru '))) return alert('Bu adda bir test zaten var.');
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
      else for (let i = yuklenen.length - 1; i >= 0; i--) {
        await addContent('question', sinif, veri(i).text, veri(i));
      }
      kutular = []; ciz(); el('fAnahtar').value = ''; el('fAd').value = '';
      el('fDurum').textContent = 'Yayınlandı.';
      openTab(deneme ? 'exams' : 'questions');
    } catch (e) { alert('Yüklenemedi: ' + e.message); }
    el('fYayinla').disabled = false;
  };
  updateHeader();
})();

/* ===== Görünüm, ana sayfa, deneme ekleme, analiz, çözüm notu, harita oyunu ===== */
(() => {
  const el = (id) => document.getElementById(id);
  const temiz = (v) => String(v ?? '').replace(/</g, '‹').replace(/>/g, '›').replace(/"/g, '”');
  const desen = encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" fill="none" stroke="#0f766e" stroke-opacity=".13" stroke-width="1.5"><path d="M30 70c20-40 80-45 95-10s-5 55-45 55-65-10-50-45zM48 72c14-25 50-27 60-6s-6 34-30 33-40-7-30-27zM140 170c15-35 70-30 80 0s-20 55-50 48-40-20-30-48zM157 173c9-19 38-17 44 0s-10 30-28 26-22-11-16-26zM0 200c40-20 60 30 110 20M130 20c30 30 70-5 110 25"/></svg>');
  document.head.insertAdjacentHTML('beforeend', `<style>
    body{background:#eef6f3 url("data:image/svg+xml,${desen}") fixed}
    header{background:linear-gradient(120deg,#0f766e,#0369a1)}
    header h1::before{content:"🌍 "}
    .card{border-top:4px solid #0f766e}
    #questionBuilderCard,#examBuilderCard{display:none!important}
    .buyuk{width:100%;padding:20px;font-size:18px;margin-top:10px}
  </style>`);

  homeStats.closest('.card').insertAdjacentHTML('beforebegin', `<div class="card">
    <button class="buyuk" onclick="openTab('questions')">📝 Test Çöz</button>
    <button class="buyuk" onclick="openTab('topics')">📚 Konular</button>
    <button class="buyuk" onclick="openTab('maps')">🗺️ Haritalar ve Oyun</button></div>`);
  homeStats.closest('.card').classList.add('hidden');
  el('tab-home').insertAdjacentHTML('beforeend', '<div class="card" id="analiz"></div>');

  const eskiTab = openTab;
  openTab = async (tab) => {
    if (tab === 'questions' || tab === 'exams') {
      el('tab-' + tab).prepend(el('aktarKart'), el('fotoKart'));
      el('aktarTur').value = el('fTur').value = tab === 'exams' ? 'exam' : 'question';
    }
    await eskiTab(tab);
    if (tab === 'home') analiz();
  };

  async function analiz() {
    const kutu = el('analiz');
    kutu.classList.toggle('hidden', !isTeacher());
    if (!isTeacher()) return;
    try {
      const rows = await sbReq('cevaplar', 'GET', null, '?order=id.desc&limit=1000');
      const say = {};
      rows.forEach(r => { const k = say[r.soru] = say[r.soru] || { t: 0, y: 0 }; k.t++; if (!r.dogru) k.y++; });
      const liste = Object.entries(say).filter(([, k]) => k.y).sort((a, b) => b[1].y / b[1].t - a[1].y / a[1].t || b[1].y - a[1].y).slice(0, 10);
      kutu.innerHTML = '<h3>En çok yanlış yapılan sorular</h3>' + (liste.map(([ad, k]) => `<div class="item-box"><b>${temiz(ad)}</b><div class="muted">${k.t} cevabın ${k.y} tanesi yanlış</div></div>`).join('') || '<p class="muted">Henüz veri yok.</p>');
    } catch (e) { kutu.innerHTML = '<p class="muted">Analiz için yeni SQL kodunu çalıştırın.</p>'; }
  }

  const eskiReq = sbReq;
  sbReq = async (table, method, body, query) => {
    if (table !== 'cevaplar' || method !== 'POST') return eskiReq(table, method, body, query);
    const c = getCloud();
    return fetch(`${c.url}/rest/v1/cevaplar`, { method: 'POST', headers: { apikey: c.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
  };
  const kaydet = (liste) => { if (!isTeacher() && liste.length) sbReq('cevaplar', 'POST', liste).catch(() => {}); };

  const eskiPick = pickQ;
  pickQ = (i) => {
    const q = getFilteredQuestions()[qIdx], once = qDone;
    eskiPick(i);
    if (!once && qDone) kaydet([{ soru: String(q.title).slice(0, 150), dogru: i === q.ans }]);
  };
  const eskiBitir = finishExam;
  finishExam = () => {
    kaydet(activeExam.questions.map((q, i) => ({ q, a: examAnswers[i] })).filter(x => x.a >= 0)
      .map(x => ({ soru: String(x.q.text).slice(0, 150), dogru: x.a === x.q.ans })));
    eskiBitir();
  };

  const eskiQuiz = renderQuiz;
  renderQuiz = () => {
    eskiQuiz();
    const q = getFilteredQuestions()[qIdx];
    if (!q || !isTeacher()) return;
    el('quizBox').insertAdjacentHTML('beforeend', '<button class="sec" id="notBtn">✏️ Çözüm notu</button>');
    el('notBtn').onclick = async () => {
      const not = prompt('Çözüm notu:', q.explanation || '');
      if (not === null) return;
      const { id, kind, grade, title, created_at, ...payload } = q;
      payload.explanation = temiz(not.trim());
      try { await sbReq('contents', 'PATCH', { payload }, `?id=eq.${id}`); q.explanation = payload.explanation; alert('Kaydedildi.'); }
      catch (e) { alert('Kaydedilemedi: ' + e.message); }
    };
  };

  el('tab-maps').insertAdjacentHTML('afterbegin', `<div class="card"><h3>🎯 Harita Oyunu</h3>
    <select id="oyunSec"></select><button id="oyunBasla">Oyna</button><h3 id="oyunSoru"></h3>
    <div class="pin-wrap hidden" id="oyunAlan"><img class="q-map" id="oyunResim" style="max-height:none"><div class="pin-dot hidden" id="oyunPin">✓</div></div></div>`);
  const pinler = (id) => (JSON.parse(localStorage.getItem(KEYS.pins) || '{}')[id]) || [];
  let oyun = null;
  const eskiMaps = renderMaps;
  renderMaps = () => {
    eskiMaps();
    const uygun = cloudContents.filter(m => m.kind === 'map' && pinler(m.id).length);
    el('oyunSec').innerHTML = uygun.map(m => `<option value="${Number(m.id)}">${temiz(m.title)}</option>`).join('') || '<option>Oyun için haritaya pin ekleyin</option>';
    mapList.closest('.card').classList.toggle('hidden', !isTeacher());
  };
  const sor = () => {
    el('oyunPin').classList.add('hidden');
    el('oyunSoru').textContent = oyun.i < oyun.p.length ? `${oyun.p[oyun.i].label} nerede? (Puan: ${oyun.puan})` : `Bitti! ${oyun.p.length} sorudan ${oyun.puan} doğru.`;
  };
  el('oyunBasla').onclick = () => {
    const m = cloudContents.find(x => x.id === Number(el('oyunSec').value));
    if (!m) return;
    oyun = { p: [...pinler(m.id)].sort(() => Math.random() - 0.5), i: 0, puan: 0, bekle: false };
    el('oyunResim').src = m.url;
    el('oyunAlan').classList.remove('hidden');
    sor();
  };
  el('oyunResim').onclick = (e) => {
    if (!oyun || oyun.bekle || oyun.i >= oyun.p.length) return;
    const r = e.target.getBoundingClientRect(), h = oyun.p[oyun.i];
    const uzak = Math.hypot((e.clientX - r.left) - h.x / 100 * r.width, (e.clientY - r.top) - h.y / 100 * r.height) / r.width;
    const dogru = uzak < 0.07;
    if (dogru) oyun.puan++;
    el('oyunSoru').textContent = dogru ? 'Doğru! 🎉' : 'Yanlış. Doğru yer işaretlendi.';
    Object.assign(el('oyunPin').style, { left: h.x + '%', top: h.y + '%', background: '#15803d' });
    el('oyunPin').classList.remove('hidden');
    oyun.bekle = true;
    setTimeout(() => { oyun.i++; oyun.bekle = false; sor(); }, 1500);
  };
  openTab('home');
})();
