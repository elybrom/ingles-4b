/* Israel interactive practices engine */
(function (global) {
  'use strict';
  var STORAGE_KEY = 'ql_israel_v1';
  var AUDIO_BASE = 'app/audio/israel/';

  // Shared store: israel.html and this engine use the SAME state object,
  // so practice answers/checks are never overwritten by the page's saves.
  function normalize(o) {
    if (!o || typeof o !== 'object' || Array.isArray(o)) o = {};
    if (!o.checks || typeof o.checks !== 'object') o.checks = {};
    if (!o.notes || typeof o.notes !== 'object') o.notes = {};
    if (!o.answers || typeof o.answers !== 'object') o.answers = {};
    return o;
  }
  function readDisk() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch (e) {}
    return null;
  }
  function createStore() {
    var st = readDisk() || normalize({});
    var store = {
      state: st,
      // Merge-on-save: anything written to disk by someone else is kept,
      // and our in-memory values win for the keys we hold.
      save: function () {
        var disk = readDisk();
        var out = {};
        var k;
        if (disk) for (k in disk) out[k] = disk[k];
        for (k in st) out[k] = st[k];
        ['checks', 'notes', 'answers'].forEach(function (field) {
          var merged = {};
          if (disk && disk[field]) for (var a in disk[field]) merged[a] = disk[field][a];
          for (var b in st[field]) merged[b] = st[field][b];
          out[field] = merged;
          st[field] = merged;
        });
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(out)); } catch (e) {}
      },
      // Pull disk values into the same object (keeps object identity).
      sync: function () {
        var disk = readDisk();
        if (!disk) return st;
        ['checks', 'notes', 'answers'].forEach(function (field) {
          for (var a in disk[field]) if (!(a in st[field])) st[field][a] = disk[field][a];
        });
        return st;
      }
    };
    return store;
  }
  var store = global.__israelStore || (global.__israelStore = createStore());
  var state = store.state;
  function saveState() { store.save(); }

  var current = { day: null, practice: null, step: 0, media: null, recorder: null, chunks: [] };
  var synthUtter = null;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function practiceLabels() {
    return [
      { id: 1, key: 'p1', short: 'Práctica 1', title: 'Conversación', tag: 'Conversación · 30 min', cls: 't-ia' },
      { id: 2, key: 'p2', short: 'Práctica 2', title: 'Listening + Shadowing', tag: 'Listening · 30 min', cls: 't-ls' },
      { id: 3, key: 'p3', short: 'Práctica 3', title: 'Gramática + Como nativo', tag: 'QL + App · 30 min', cls: 't-ql' },
      { id: 4, key: 'p4', short: 'Práctica 4', title: 'Producción', tag: 'Producción · 30 min', cls: 't-pr' }
    ];
  }

  function getDayData(day) {
    var all = global.ISRAEL_PRACTICES || {};
    return all[day] || all[String(day)] || null;
  }

  function markPracticeDone(day, practiceIdx) {
    var arr = Array.isArray(state.checks[String(day)]) ? state.checks[String(day)].slice(0, 4) : [false, false, false, false];
    while (arr.length < 4) arr.push(false);
    arr[practiceIdx - 1] = true;
    state.checks[String(day)] = arr;
    saveState(state);
    if (typeof global.__israelRefreshProgress === 'function') global.__israelRefreshProgress();
  }

  function saveAnswer(day, practiceIdx, key, value) {
    var d = String(day);
    state.answers[d] = state.answers[d] || {};
    state.answers[d]['p' + practiceIdx] = state.answers[d]['p' + practiceIdx] || {};
    state.answers[d]['p' + practiceIdx][key] = value;
    saveState(state);
  }

  function getAnswers(day, practiceIdx) {
    var d = (state.answers[String(day)] || {})['p' + practiceIdx] || {};
    return d;
  }

  // ---- Audio: one reusable <audio> element, played synchronously inside the tap
  // (iOS Safari drops the user gesture if play() is deferred), with playbackRate for slow mode.
  var player = null;
  var playSeq = 0;
  var unlocked = false;
  var SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

  function getPlayer() {
    if (player) return player;
    player = document.getElementById('israelAudioPlayer');
    if (!player) {
      player = new Audio();
      player.id = 'israelAudioPlayer';
      player.preload = 'auto';
      player.style.display = 'none';
      (document.body || document.documentElement).appendChild(player);
      player.setAttribute('playsinline', '');
      player.setAttribute('webkit-playsinline', '');
      try { player.playsInline = true; } catch (e) {}
    }
    return player;
  }

  function setRate(a, rate) {
    var r = (rate && rate < 0.85) ? 0.7 : 1;
    try { a.defaultPlaybackRate = r; } catch (e) {}
    try { a.playbackRate = r; } catch (e) {}
    try { a.preservesPitch = true; a.webkitPreservesPitch = true; } catch (e) {}
  }

  function stopAudio() {
    playSeq++;
    if (player) {
      try { player.pause(); } catch (e) {}
      player.onended = null;
      player.onerror = null;
    }
    if (window.speechSynthesis) {
      try { speechSynthesis.cancel(); } catch (e) {}
    }
    synthUtter = null;
  }

  // Call inside any tap so iOS unlocks the shared element for later plays.
  function unlockAudio() {
    if (unlocked) return;
    unlocked = true;
    try {
      var a = getPlayer();
      if (!a.getAttribute('src')) {
        a.src = SILENT;
        var p = a.play();
        if (p && p.then) p.then(function () { try { a.pause(); } catch (e) {} }).catch(function () { unlocked = false; });
      }
    } catch (e) {}
  }

  function speakFallback(text, voiceHint, rate, onEnd) {
    if (!window.speechSynthesis || !text) { if (onEnd) onEnd(false); return; }
    try { speechSynthesis.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = (rate && rate < 0.85) ? 0.7 : (rate || 0.95);
    var voices = [];
    try { voices = speechSynthesis.getVoices() || []; } catch (e) {}
    var preferFemale = voiceHint === 'f';
    var pick = voices.find(function (v) {
      return v.lang && v.lang.indexOf('en') === 0 && (preferFemale ? /female|samantha|victoria|karen|zira|aria|jenny/i.test(v.name) : /male|daniel|alex|david|andrew|guy/i.test(v.name));
    }) || voices.find(function (v) { return v.lang && v.lang.indexOf('en') === 0; });
    if (pick) u.voice = pick;
    u.onend = function () { if (onEnd) onEnd(true); };
    synthUtter = u;
    try { speechSynthesis.speak(u); } catch (e) { if (onEnd) onEnd(false); }
  }

  function audioName(day, kind, n) {
    // kinds: q (question), m (model), pass, sh (shadow), nat (native expression)
    return 'd' + day + '-' + kind + (n != null ? n : '');
  }

  function hasAudio(name) {
    var m = global.ISRAEL_AUDIO;
    if (!m) return false;
    if (Array.isArray(m)) return m.indexOf(name) !== -1;
    return !!m[name];
  }

  function playFile(name, text, voiceHint, rate, onEnd) {
    stopAudio();
    var seq = playSeq;
    if (!hasAudio(name)) {
      speakFallback(text, voiceHint, rate, onEnd);
      return;
    }
    var a = getPlayer();
    var fellBack = false;
    function fallback() {
      if (fellBack || seq !== playSeq) return;
      fellBack = true;
      speakFallback(text, voiceHint, rate, onEnd);
    }
    a.onended = function () { if (seq === playSeq && onEnd) onEnd(true); };
    a.onerror = fallback;
    try {
      a.src = AUDIO_BASE + name + '.mp3';
    } catch (e) { fallback(); return; }
    setRate(a, rate);
    var p;
    try { p = a.play(); } catch (e) { fallback(); return; }
    setRate(a, rate);
    if (p && p.then) {
      p.then(function () { if (seq === playSeq) setRate(a, rate); }).catch(function (err) {
        // AbortError happens when a newer tap stops this clip: not a failure.
        if (err && err.name === 'AbortError') return;
        fallback();
      });
    }
    unlocked = true;
  }

  function playLine(day, kind, n, text, voiceHint, rate, onEnd) {
    playFile(audioName(day, kind, n), text, voiceHint, rate, onEnd);
  }

  function ensureOverlay() {
    var el = document.getElementById('practiceOverlay');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'practiceOverlay';
    el.className = 'practice-overlay';
    el.hidden = true;
    el.innerHTML = '<div class="practice-sheet" id="practiceSheet"></div>';
    document.body.appendChild(el);
    return el;
  }

  function setHash(day, practice, step) {
    var h = '#dia-' + day + '-practica-' + practice;
    if (step != null && step > 0) h += '-paso-' + (step + 1);
    if (location.hash !== h) history.replaceState(null, '', h);
  }

  function closePractice() {
    stopAudio();
    if (current.recorder) {
      try { current.recorder.stop(); } catch (e) {}
      current.recorder = null;
    }
    var ov = document.getElementById('practiceOverlay');
    if (ov) ov.hidden = true;
    document.body.classList.remove('practice-open');
    current.day = null;
    current.practice = null;
    current.step = 0;
    if (location.hash.indexOf('-practica-') > -1) {
      history.replaceState(null, '', '#plan54');
    }
  }

  function openPractice(day, practiceIdx, step) {
    var data = getDayData(day);
    if (!data) {
      alert('Esta práctica aún se está cargando. Recarga en unos segundos.');
      return;
    }
    var key = 'p' + practiceIdx;
    if (!data[key]) return;
    ensureOverlay();
    current.day = day;
    current.practice = practiceIdx;
    current.step = step || 0;
    document.body.classList.add('practice-open');
    document.getElementById('practiceOverlay').hidden = false;
    setHash(day, practiceIdx, current.step);
    renderPractice();
  }

  function headerHTML(day, practiceIdx, stepLabel, totalSteps) {
    var meta = practiceLabels()[practiceIdx - 1];
    var pct = totalSteps ? Math.round(((stepLabel) / totalSteps) * 100) : 0;
    return (
      '<div class="pr-top">' +
        '<button type="button" class="pr-close" id="prClose" aria-label="Cerrar"><svg class="ic"><use href="#i-back"/></svg> Cerrar</button>' +
        '<div class="pr-progress"><span>' + meta.short + ' · Día ' + day + '</span><b>' + Math.min(stepLabel, totalSteps) + '/' + totalSteps + '</b></div>' +
      '</div>' +
      '<div class="pr-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="pr-title-block">' +
        '<span class="blk-tag ' + meta.cls + '">' + meta.tag + '</span>' +
        '<h2 class="pr-h">' + meta.title + '</h2>' +
      '</div>'
    );
  }

  function audioBtn(id, label) {
    return '<button type="button" class="pill-btn coffee pr-audio" id="' + id + '"><svg class="ic"><use href="#i-headphones"/></svg> ' + label + '</button>';
  }

  // ========== P1 Conversación ==========
  function renderP1() {
    var day = current.day, p = getDayData(day).p1;
    var turns = p.turns || [];
    var total = turns.length + 2; // intro + turns + done
    var step = current.step;
    var sheet = document.getElementById('practiceSheet');
    var saved = getAnswers(day, 1);

    if (step === 0) {
      sheet.innerHTML = headerHTML(day, 1, 0, total) +
        '<div class="p1-live-card">' +
          '<span class="tape blush" style="top:-8px;right:18px;transform:rotate(3deg)"></span>' +
          '<div class="p1-live-top"><span class="blk-tag t-ia">Voz en tiempo real · estilo EWA</span></div>' +
          '<h3>Habla en vivo con tu tutora</h3>' +
          '<p>Toca el botón, habla en inglés en voz alta y tu tutora te responde al instante con correcciones suaves.</p>' +
          '<button type="button" class="pill-btn coffee p1-live-btn" id="prLiveBtn"><svg class="ic"><use href="#i-mic"/></svg> Hablar en vivo</button>' +
        '</div>' +
        '<div class="p1-fallback-head"><span class="note-script">O hazla guiada paso a paso</span></div>' +
        '<p class="pr-intro">' + p.intro + '</p>' +
        '<div class="pr-partner"><span class="note-script">' + p.partner + '</span></div>' +
        '<div class="pr-actions">' +
          '<button type="button" class="pill-btn blush" id="prNext">Práctica guiada por pasos</button>' +
          '<button type="button" class="pill-btn blush" id="prCopyAI">Copiar prompt para IA</button>' +
        '</div>';
      $('#prLiveBtn').onclick = function () {
        if (global.__israelLive) global.__israelLive.open(day, { autoStart: true });
      };
      $('#prNext').onclick = function () { current.step = 1; setHash(day, 1, 1); renderPractice(); };
      $('#prCopyAI').onclick = function () { copyText(p.aiPrompt || '', this); };
      $('#prClose').onclick = closePractice;
      return;
    }

    if (step > turns.length) {
      sheet.innerHTML = headerHTML(day, 1, total, total) +
        '<div class="pr-done">' +
          '<p class="note-script">¡Conversación completa!</p>' +
          '<p>Guardamos tus respuestas. Ya puedes pasar a la siguiente práctica.</p>' +
          '<div class="pr-actions">' +
            '<button type="button" class="pill-btn coffee" id="prToNext">Ir a Práctica 2</button>' +
            '<button type="button" class="pill-btn blush" id="prClose2">Volver al día</button>' +
          '</div>' +
        '</div>';
      markPracticeDone(day, 1);
      $('#prToNext').onclick = function () { openPractice(day, 2, 0); };
      $('#prClose2').onclick = closePractice;
      $('#prClose').onclick = closePractice;
      return;
    }

    var t = turns[step - 1];
    var prevAns = saved['t' + (step - 1)] || '';
    if (prevAns === '(skipped)') prevAns = '';
    sheet.innerHTML = headerHTML(day, 1, step, total) +
      '<div class="pr-bubble them">' +
        '<div class="pr-who">' + (p.partner.split('·')[0].trim()) + '</div>' +
        '<p>' + t.q + '</p>' +
        '<div class="pr-inline">' + audioBtn('prPlayQ', 'Escuchar pregunta') +
        '<button type="button" class="pill-btn blush" id="prSlowQ">Lento</button></div>' +
      '</div>' +
      '<p class="pr-hint"><span class="note-script">Pista:</span> ' + (t.hint || '') + '</p>' +
      '<label class="pr-label">Tu respuesta en inglés</label>' +
      '<textarea class="lined-note pr-input" id="prAns" rows="3" placeholder="Escribe tu respuesta aquí…">' + prevAns.replace(/</g, '&lt;') + '</textarea>' +
      '<div class="pr-actions">' +
        '<button type="button" class="pill-btn coffee" id="prShowModel">Ver modelo + audio</button>' +
        '<button type="button" class="pill-btn blush" id="prNext">Siguiente</button>' +
      '</div>' +
      '<div class="pr-model" id="prModelBox" hidden>' +
        '<p class="pr-label">Modelo natural</p>' +
        '<p class="pr-model-text">' + t.model + '</p>' +
        '<div class="pr-inline">' + audioBtn('prPlayM', 'Escuchar modelo') + '</div>' +
      '</div>';

    $('#prClose').onclick = closePractice;
    $('#prPlayQ').onclick = function () { playLine(day, 'q', step, t.q, p.voice || 'f', 0.95); };
    $('#prSlowQ').onclick = function () { playLine(day, 'q', step, t.q, p.voice || 'f', 0.72); };
    $('#prShowModel').onclick = function () {
      $('#prModelBox').hidden = false;
    };
    var playM = $('#prPlayM');
    if (playM) playM.onclick = function () { playLine(day, 'm', step, t.model, 'm', 0.95); };
    $('#prNext').onclick = function () {
      var ansEl = $('#prAns');
      var val = ansEl ? (ansEl.value || '').trim() : '';
      saveAnswer(day, 1, 't' + (step - 1), val);
      current.step = step + 1;
      setHash(day, 1, current.step);
      renderPractice();
    };
  }

  // ========== P2 Listening ==========
  function renderP2() {
    var day = current.day, p = getDayData(day).p2;
    var qs = p.questions || [];
    var sh = p.shadowing || [];
    // steps: 0 intro+listen, 1..qs questions, then shadowing block as one step, then done
    var total = 1 + qs.length + 1 + 1;
    var step = current.step;
    var sheet = document.getElementById('practiceSheet');
    var saved = getAnswers(day, 2);

    if (step === 0) {
      var showTx = !!saved.showTranscript;
      sheet.innerHTML = headerHTML(day, 2, 0, total) +
        '<p class="pr-intro">' + p.intro + '</p>' +
        '<h3 class="pr-sub">' + p.title + '</h3>' +
        '<div class="pr-actions">' +
          audioBtn('prPlayPass', 'Play normal') +
          '<button type="button" class="pill-btn blush" id="prSlowPass">Play lento</button>' +
          '<button type="button" class="pill-btn blush" id="prToggleTx">' + (showTx ? 'Ocultar texto' : 'Ver transcripción') + '</button>' +
        '</div>' +
        '<div class="pr-transcript" id="prTx"' + (showTx ? '' : ' hidden') + '>' + p.passage + '</div>' +
        '<div class="pr-actions"><button type="button" class="pill-btn coffee" id="prNext">Ir a preguntas</button></div>';
      $('#prClose').onclick = closePractice;
      $('#prPlayPass').onclick = function () { playLine(day, 'pass', null, p.passage, p.voice || 'f', 0.95); };
      $('#prSlowPass').onclick = function () { playLine(day, 'pass', null, p.passage, p.voice || 'f', 0.72); };
      $('#prToggleTx').onclick = function () {
        var box = $('#prTx');
        box.hidden = !box.hidden;
        saveAnswer(day, 2, 'showTranscript', !box.hidden);
        this.textContent = box.hidden ? 'Ver transcripción' : 'Ocultar texto';
      };
      $('#prNext').onclick = function () { current.step = 1; setHash(day, 2, 1); renderPractice(); };
      return;
    }

    if (step >= 1 && step <= qs.length) {
      var qi = step - 1;
      var q = qs[qi];
      var picked = saved['q' + qi];
      sheet.innerHTML = headerHTML(day, 2, step, total) +
        '<p class="pr-label">Pregunta ' + (qi + 1) + ' de ' + qs.length + '</p>' +
        '<h3 class="pr-sub">' + q.q + '</h3>' +
        '<div class="pr-opts" id="prOpts"></div>' +
        '<div class="pr-feedback" id="prFb" hidden></div>' +
        '<div class="pr-actions"><button type="button" class="pill-btn coffee" id="prNext" ' + (picked == null ? 'disabled' : '') + '>Siguiente</button></div>';
      var opts = $('#prOpts');
      q.opts.forEach(function (opt, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'pr-opt' + (picked === i ? (i === q.ans ? ' ok' : ' bad') : '');
        b.textContent = opt;
        b.onclick = function () {
          saveAnswer(day, 2, 'q' + qi, i);
          $$('.pr-opt', opts).forEach(function (x) { x.classList.remove('ok', 'bad'); });
          b.classList.add(i === q.ans ? 'ok' : 'bad');
          if (i !== q.ans) {
            $$('.pr-opt', opts)[q.ans].classList.add('ok');
          }
          var fb = $('#prFb');
          fb.hidden = false;
          fb.innerHTML = (i === q.ans ? '<b>¡Correcto!</b> ' : '<b>Casi.</b> ') + (q.why || '');
          $('#prNext').disabled = false;
        };
        opts.appendChild(b);
      });
      if (picked != null) {
        var fb = $('#prFb');
        fb.hidden = false;
        fb.innerHTML = (picked === q.ans ? '<b>¡Correcto!</b> ' : '<b>Casi.</b> ') + (q.why || '');
      }
      $('#prClose').onclick = closePractice;
      $('#prNext').onclick = function () { current.step = step + 1; setHash(day, 2, current.step); renderPractice(); };
      return;
    }

    if (step === qs.length + 1) {
      var doneSh = saved.shadowDone || {};
      sheet.innerHTML = headerHTML(day, 2, step, total) +
        '<p class="pr-intro">Ahora shadowing: escucha cada frase, repítela en voz alta y márcala.</p>' +
        '<div class="pr-shadow" id="prSh"></div>' +
        '<div class="pr-actions"><button type="button" class="pill-btn coffee" id="prNext">Terminar práctica</button></div>';
      var wrap = $('#prSh');
      sh.forEach(function (s, i) {
        var row = document.createElement('div');
        row.className = 'pr-sh-row' + (doneSh[i] ? ' done' : '');
        row.innerHTML = '<div><b>' + s.en + '</b><span>' + s.es + '</span></div>' +
          '<div class="pr-inline">' +
            '<button type="button" class="pill-btn blush pr-sh-play" data-i="' + i + '">Play</button>' +
            '<button type="button" class="pill-btn coffee pr-sh-mark" data-i="' + i + '">' + (doneSh[i] ? 'Repetida' : 'Ya la repetí') + '</button>' +
          '</div>';
        wrap.appendChild(row);
      });
      $$('.pr-sh-play', wrap).forEach(function (b) {
        b.onclick = function () {
          var i = +b.getAttribute('data-i');
          playLine(day, 'sh', i + 1, sh[i].en, p.voice || 'f', 0.9);
        };
      });
      $$('.pr-sh-mark', wrap).forEach(function (b) {
        b.onclick = function () {
          var i = +b.getAttribute('data-i');
          doneSh[i] = true;
          saveAnswer(day, 2, 'shadowDone', doneSh);
          b.textContent = 'Repetida';
          b.closest('.pr-sh-row').classList.add('done');
        };
      });
      $('#prClose').onclick = closePractice;
      $('#prNext').onclick = function () { current.step = step + 1; setHash(day, 2, current.step); renderPractice(); };
      return;
    }

    // done
    sheet.innerHTML = headerHTML(day, 2, total, total) +
      '<div class="pr-done"><p class="note-script">¡Listening listo!</p>' +
      '<div class="pr-actions">' +
        '<button type="button" class="pill-btn coffee" id="prToNext">Ir a Práctica 3</button>' +
        '<button type="button" class="pill-btn blush" id="prClose2">Volver al día</button>' +
      '</div></div>';
    markPracticeDone(day, 2);
    $('#prToNext').onclick = function () { openPractice(day, 3, 0); };
    $('#prClose2').onclick = closePractice;
    $('#prClose').onclick = closePractice;
  }

  // ========== P3 Grammar ==========
  function renderP3() {
    var day = current.day, p = getDayData(day).p3;
    var drills = p.drills || [];
    var total = 1 + drills.length + 1 + 1; // intro, drills, native, done
    var step = current.step;
    var sheet = document.getElementById('practiceSheet');
    var saved = getAnswers(day, 3);

    if (step === 0) {
      sheet.innerHTML = headerHTML(day, 3, 0, total) +
        '<h3 class="pr-sub">' + p.topic + '</h3>' +
        '<p class="pr-intro">' + p.intro + '</p>' +
        (p.appLink ? '<a class="pill-btn blush" href="' + p.appLink.href + '" target="_top">' + p.appLink.label + '</a>' : '') +
        '<div class="pr-actions"><button type="button" class="pill-btn coffee" id="prNext">Empezar drills</button></div>';
      $('#prClose').onclick = closePractice;
      $('#prNext').onclick = function () { current.step = 1; setHash(day, 3, 1); renderPractice(); };
      return;
    }

    if (step >= 1 && step <= drills.length) {
      var di = step - 1;
      var d = drills[di];
      sheet.innerHTML = headerHTML(day, 3, step, total) +
        '<p class="pr-label">Drill ' + (di + 1) + ' / ' + drills.length + '</p>' +
        '<div id="prDrill"></div>' +
        '<div class="pr-feedback" id="prFb" hidden></div>' +
        '<div class="pr-actions"><button type="button" class="pill-btn coffee" id="prNext" disabled>Siguiente</button></div>';
      var box = $('#prDrill');
      if (d.type === 'mc') {
        box.innerHTML = '<h3 class="pr-sub">' + d.q + '</h3><div class="pr-opts" id="prOpts"></div>';
        d.opts.forEach(function (opt, i) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'pr-opt'; b.textContent = opt;
          b.onclick = function () {
            var ok = i === d.ans;
            saveAnswer(day, 3, 'd' + di, i);
            $$('.pr-opt', box).forEach(function (x) { x.classList.remove('ok', 'bad'); });
            b.classList.add(ok ? 'ok' : 'bad');
            if (!ok) $$('.pr-opt', box)[d.ans].classList.add('ok');
            var fb = $('#prFb'); fb.hidden = false;
            fb.innerHTML = (ok ? '<b>¡Bien!</b> ' : '<b>Revisa:</b> ') + (d.tip || '');
            $('#prNext').disabled = false;
          };
          $('#prOpts').appendChild(b);
        });
      } else if (d.type === 'fill') {
        box.innerHTML = '<h3 class="pr-sub">Completa</h3><p class="pr-fill">' + d.before +
          ' <input class="pr-fill-in" id="prFill" autocomplete="off" /> ' + d.after + '</p>' +
          '<button type="button" class="pill-btn blush" id="prCheck">Revisar</button>';
        $('#prCheck').onclick = function () {
          var val = ($('#prFill').value || '').trim().toLowerCase();
          var ok = (d.answers || []).some(function (a) { return a.toLowerCase() === val; });
          saveAnswer(day, 3, 'd' + di, val);
          var fb = $('#prFb'); fb.hidden = false;
          fb.innerHTML = (ok ? '<b>¡Correcto!</b> ' : '<b>Respuesta esperada:</b> ' + d.answers[0] + '. ') + (d.tip || '');
          $('#prNext').disabled = false;
        };
      } else if (d.type === 'order') {
        var words = (d.words || []).slice();
        // shuffle copy
        var shuffled = words.slice();
        for (var i = shuffled.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = tmp;
        }
        box.innerHTML = '<h3 class="pr-sub">' + (d.es || 'Ordena las palabras') + '</h3>' +
          '<div class="pr-order-out" id="prOut"></div>' +
          '<div class="pr-order-bank" id="prBank"></div>' +
          '<button type="button" class="pill-btn blush" id="prCheck">Revisar</button>';
        var bank = $('#prBank'), out = $('#prOut'), chosen = [];
        function paint() {
          bank.innerHTML = ''; out.innerHTML = '';
          shuffled.forEach(function (w, idx) {
            if (chosen.indexOf(idx) >= 0) return;
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'pr-chip'; b.textContent = w;
            b.onclick = function () { chosen.push(idx); paint(); };
            bank.appendChild(b);
          });
          chosen.forEach(function (idx, ci) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'pr-chip on'; b.textContent = shuffled[idx];
            b.onclick = function () { chosen.splice(ci, 1); paint(); };
            out.appendChild(b);
          });
        }
        paint();
        $('#prCheck').onclick = function () {
          var built = chosen.map(function (idx) { return shuffled[idx]; }).join(' ');
          var ok = built.replace(/\s+/g, ' ').trim() === (d.answer || '').replace(/\s+/g, ' ').trim();
          saveAnswer(day, 3, 'd' + di, built);
          var fb = $('#prFb'); fb.hidden = false;
          fb.innerHTML = (ok ? '<b>¡Perfecto!</b> ' : '<b>Modelo:</b> ' + d.answer + '. ') + (d.tip || '');
          $('#prNext').disabled = false;
        };
      }
      $('#prClose').onclick = closePractice;
      $('#prNext').onclick = function () { current.step = step + 1; setHash(day, 3, current.step); renderPractice(); };
      return;
    }

    if (step === drills.length + 1) {
      var native = p.native || [];
      sheet.innerHTML = headerHTML(day, 3, step, total) +
        '<p class="pr-intro">Expresiones como nativo de hoy</p>' +
        '<div class="pr-native" id="prNat"></div>' +
        (p.appLink ? '<a class="pill-btn blush" style="margin-top:10px" href="' + p.appLink.href + '" target="_top">' + p.appLink.label + '</a>' : '') +
        '<div class="pr-actions"><button type="button" class="pill-btn coffee" id="prNext">Terminar práctica</button></div>';
      var nat = $('#prNat');
      native.forEach(function (n) {
        var card = document.createElement('div');
        card.className = 'pr-nat-card';
        card.innerHTML = '<b>' + n.expr + '</b><span class="note-script">' + (n.sounds || '') + '</span>' +
          '<p>' + n.es + '</p><p class="pr-ex">' + n.ex + '</p>' +
          '<button type="button" class="pill-btn blush pr-nat-play">Escuchar</button>';
        (function (idx) {
          card.querySelector('.pr-nat-play').onclick = function () {
            playLine(day, 'nat', idx + 1, n.expr + '. ' + n.ex, 'f', 0.9);
          };
        })(native.indexOf(n));
        nat.appendChild(card);
      });
      $('#prClose').onclick = closePractice;
      $('#prNext').onclick = function () { current.step = step + 1; setHash(day, 3, current.step); renderPractice(); };
      return;
    }

    sheet.innerHTML = headerHTML(day, 3, total, total) +
      '<div class="pr-done"><p class="note-script">¡Gramática lista!</p>' +
      '<div class="pr-actions">' +
        '<button type="button" class="pill-btn coffee" id="prToNext">Ir a Práctica 4</button>' +
        '<button type="button" class="pill-btn blush" id="prClose2">Volver al día</button>' +
      '</div></div>';
    markPracticeDone(day, 3);
    $('#prToNext').onclick = function () { openPractice(day, 4, 0); };
    $('#prClose2').onclick = closePractice;
    $('#prClose').onclick = closePractice;
  }

  // ========== P4 Production ==========
  function renderP4() {
    var day = current.day, p = getDayData(day).p4;
    var total = 3;
    var step = current.step;
    var sheet = document.getElementById('practiceSheet');
    var saved = getAnswers(day, 4);
    var text = saved.text || '';

    if (step === 0) {
      sheet.innerHTML = headerHTML(day, 4, 0, total) +
        '<p class="pr-intro">' + p.prompt + '</p>' +
        '<p class="pr-label">Bancos de inicio</p>' +
        '<div class="pr-starters" id="prSt"></div>' +
        '<div class="pr-actions"><button type="button" class="pill-btn coffee" id="prNext">Escribir / grabar</button></div>';
      var st = $('#prSt');
      (p.starters || []).forEach(function (s) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'pr-chip'; b.textContent = s;
        b.onclick = function () {
          saveAnswer(day, 4, 'starter', s);
          current.step = 1; setHash(day, 4, 1); renderPractice();
        };
        st.appendChild(b);
      });
      $('#prClose').onclick = closePractice;
      $('#prNext').onclick = function () { current.step = 1; setHash(day, 4, 1); renderPractice(); };
      return;
    }

    if (step === 1) {
      var starter = saved.starter || '';
      if (!text && starter) text = starter + ' ';
      sheet.innerHTML = headerHTML(day, 4, 1, total) +
        '<label class="pr-label">Tu producción en inglés</label>' +
        '<textarea class="lined-note pr-input" id="prText" rows="8" placeholder="Escribe aquí…">' + text.replace(/</g, '&lt;') + '</textarea>' +
        '<div class="pr-count" id="prCount">0 palabras</div>' +
        (p.mode === 'voice' ? '<div class="pr-actions"><button type="button" class="pill-btn blush" id="prRec">Grabar nota de voz (opcional)</button><audio id="prRecAudio" controls hidden style="width:100%;margin-top:8px"></audio></div><p class="pr-hint">La grabación solo vive en esta sesión (no se guarda en el teléfono). Puedes escribir en vez de grabar.</p>' : '') +
        '<div class="pr-actions">' +
          '<button type="button" class="pill-btn blush" id="prExample">Ver ejemplo</button>' +
          '<button type="button" class="pill-btn coffee" id="prNext">Revisar checklist</button>' +
        '</div>' +
        '<div class="pr-model" id="prExBox" hidden><p class="pr-model-text">' + (p.example || '') + '</p></div>';
      var ta = $('#prText');
      function upd() {
        var words = (ta.value.trim().match(/\S+/g) || []).length;
        $('#prCount').textContent = words + ' palabras';
        saveAnswer(day, 4, 'text', ta.value);
      }
      ta.addEventListener('input', upd); upd();
      $('#prExample').onclick = function () { $('#prExBox').hidden = !$('#prExBox').hidden; };
      var recBtn = $('#prRec');
      if (recBtn) {
        recBtn.onclick = function () { toggleRec(recBtn, $('#prRecAudio')); };
      }
      $('#prClose').onclick = closePractice;
      $('#prNext').onclick = function () {
        saveAnswer(day, 4, 'text', ta.value);
        current.step = 2; setHash(day, 4, 2); renderPractice();
      };
      return;
    }

    // checklist + done
    var finalText = saved.text || '';
    var words = (finalText.trim().match(/\S+/g) || []).length;
    sheet.innerHTML = headerHTML(day, 4, 2, total) +
      '<p class="pr-intro">Checklist de hoy</p>' +
      '<div class="pr-checkList" id="prCL"></div>' +
      '<div class="pr-actions">' +
        '<button type="button" class="pill-btn coffee" id="prFinish">Marcar Práctica 4 completa</button>' +
        '<button type="button" class="pill-btn blush" id="prBack">Seguir editando</button>' +
      '</div>';
    var cl = $('#prCL');
    (p.checklist || []).forEach(function (c, i) {
      var ok = true;
      if (c.minWords) ok = words >= c.minWords;
      var row = document.createElement('label');
      row.className = 'pr-check-row';
      row.innerHTML = '<input type="checkbox" ' + (ok ? 'checked' : '') + ' data-i="' + i + '"/> <span>' + c.label +
        (c.minWords ? ' <small>(' + words + '/' + c.minWords + ')</small>' : '') + '</span>';
      cl.appendChild(row);
    });
    $('#prFinish').onclick = function () {
      markPracticeDone(day, 4);
      sheet.innerHTML = headerHTML(day, 4, total, total) +
        '<div class="pr-done"><p class="note-script">¡Día completo si marcaste las 4!</p>' +
        '<div class="pr-actions"><button type="button" class="pill-btn coffee" id="prClose2">Volver al plan</button></div></div>';
      $('#prClose2').onclick = closePractice;
      $('#prClose').onclick = closePractice;
    };
    $('#prBack').onclick = function () { current.step = 1; setHash(day, 4, 1); renderPractice(); };
    $('#prClose').onclick = closePractice;
  }

  function toggleRec(btn, audioEl) {
    if (current.recorder && current.recorder.state === 'recording') {
      current.recorder.stop();
      btn.textContent = 'Grabar nota de voz (opcional)';
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('Tu navegador no permite grabar audio. Usa la escritura.');
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      current.chunks = [];
      var rec = new MediaRecorder(stream);
      current.recorder = rec;
      rec.ondataavailable = function (e) { if (e.data.size) current.chunks.push(e.data); };
      rec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        var blob = new Blob(current.chunks, { type: 'audio/webm' });
        audioEl.src = URL.createObjectURL(blob);
        audioEl.hidden = false;
      };
      rec.start();
      btn.textContent = 'Detener grabación';
    }).catch(function () {
      alert('No se pudo acceder al micrófono. Escribe tu respuesta.');
    });
  }

  function copyText(text, btn) {
    function done() {
      var old = btn.textContent;
      btn.textContent = '¡Copiado!';
      setTimeout(function () { btn.textContent = old; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(t); done();
      });
    }
  }

  function persistVisibleInputs() {
    var day = current.day, p = current.practice, step = current.step;
    if (!day || !p) return;
    var ans = document.getElementById('prAns');
    if (ans && p === 1 && step >= 1) saveAnswer(day, 1, 't' + (step - 1), (ans.value || '').trim());
    var tx = document.getElementById('prText');
    if (tx && p === 4) saveAnswer(day, 4, 'text', tx.value);
    var fill = document.getElementById('prFill');
    if (fill && p === 3 && step >= 1) saveAnswer(day, 3, 'd' + (step - 1), (fill.value || '').trim().toLowerCase());
  }

  function goToStep(step) {
    current.step = Math.max(0, step);
    setHash(current.day, current.practice, current.step);
    renderPractice();
    var ov = document.getElementById('practiceOverlay');
    if (ov) ov.scrollTop = 0;
  }

  function addPrevButton() {
    if (!current.practice || current.step <= 0) return;
    var sheet = document.getElementById('practiceSheet');
    if (!sheet || sheet.querySelector('#prPrev')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pill-btn blush pr-prev';
    b.id = 'prPrev';
    b.innerHTML = '<svg class="ic"><use href="#i-back"/></svg> Anterior';
    b.onclick = function () {
      persistVisibleInputs();
      goToStep(current.step - 1);
    };
    // Prefer the last action row; otherwise append one.
    var rows = sheet.querySelectorAll('.pr-actions');
    var target = rows.length ? rows[rows.length - 1] : null;
    if (!target) {
      target = document.createElement('div');
      target.className = 'pr-actions';
      sheet.appendChild(target);
    }
    target.insertBefore(b, target.firstChild);
  }

  function renderPractice() {
    stopAudio();
    var p = current.practice;
    if (p === 1) renderP1();
    else if (p === 2) renderP2();
    else if (p === 3) renderP3();
    else if (p === 4) renderP4();
    addPrevButton();
  }

  function parseHash() {
    var h = (location.hash || '').replace(/^#/, '');
    var m = h.match(/^dia-(\d+)-practica-(\d+)(?:-paso-(\d+))?$/i);
    if (!m) return null;
    return { day: +m[1], practice: +m[2], step: m[3] ? (+m[3] - 1) : 0 };
  }

  function esc(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function dayChecks(day) {
    var arr = state.checks[String(day)];
    var out = [false, false, false, false];
    if (Array.isArray(arr)) for (var i = 0; i < 4; i++) out[i] = !!arr[i];
    return out;
  }

  function practiceDesc(day, idx) {
    var d = getDayData(day);
    if (!d) return '';
    if (idx === 1) return d.p1 && d.p1.partner ? 'Platica con ' + d.p1.partner.split('·')[0].trim() : 'Responde en inglés';
    if (idx === 2) return d.p2 && d.p2.title ? d.p2.title : 'Escucha y repite';
    if (idx === 3) return d.p3 && d.p3.topic ? d.p3.topic : 'Drills y expresiones';
    if (idx === 4) return d.p4 && d.p4.mode === 'voice' ? 'Escribe o graba tu producción' : 'Escribe tu producción';
    return '';
  }

  function practiceButtonsHTML(day) {
    var checks = dayChecks(day);
    return practiceLabels().map(function (meta, i) {
      var done = checks[i];
      return '<button type="button" class="practice-btn' + (done ? ' is-done' : '') + '" data-day="' + day + '" data-pr="' + meta.id + '">' +
        '<span class="pb-top"><span class="blk-tag ' + meta.cls + '">' + meta.short + '</span>' +
        '<span class="pb-state">' + (done ? '<svg class="ic"><use href="#i-check"/></svg> Lista' : '30 min') + '</span></span>' +
        '<b>' + meta.title + '</b>' +
        '<small>' + esc(practiceDesc(day, meta.id)) + '</small>' +
      '</button>';
    }).join('');
  }

  function bindPracticeButtons(root) {
    $$('.practice-btn[data-pr]', root).forEach(function (b) {
      b.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        openPractice(+b.getAttribute('data-day'), +b.getAttribute('data-pr'), 0);
      };
    });
  }

  function enhanceDayCard(card, dayNum) {
    if (!card || card.querySelector('.practice-launch')) return;
    var launch = document.createElement('div');
    launch.className = 'practice-launch';
    var checks = dayChecks(dayNum);
    var n = checks.filter(Boolean).length;
    launch.innerHTML = '<div class="pl-head"><p class="note-script">Hazlas una por una aquí dentro</p><span class="pl-count">' + n + '/4</span></div>' +
      '<div class="practice-btns">' + practiceButtonsHTML(dayNum) + '</div>';
    bindPracticeButtons(launch);
    var notes = card.querySelector('.note-det');
    var oldList = card.querySelector('.chk-list');
    if (oldList) card.replaceChild(launch, oldList);
    else if (notes) card.insertBefore(launch, notes);
    else card.appendChild(launch);
  }

  function nextPractice(day) {
    var checks = dayChecks(day);
    for (var i = 0; i < 4; i++) if (!checks[i]) return i + 1;
    return 0;
  }

  function renderTodayCard(day, opts) {
    var host = document.getElementById('hoyCard');
    if (!host) return;
    opts = opts || {};
    day = Math.max(1, Math.min(54, day || 1));
    var checks = dayChecks(day);
    var n = checks.filter(Boolean).length;
    var next = nextPractice(day);
    var focus = opts.focus || '';
    var dateLabel = opts.date || '';
    var rows = practiceLabels().map(function (meta, i) {
      var done = checks[i];
      var isNext = (i + 1) === next;
      return '<button type="button" class="hoy-row' + (done ? ' is-done' : '') + (isNext ? ' is-next' : '') + '" data-day="' + day + '" data-pr="' + meta.id + '">' +
        '<span class="hoy-num">' + (done ? '<svg class="ic"><use href="#i-check"/></svg>' : meta.id) + '</span>' +
        '<span class="hoy-body"><b>' + meta.short + ' · ' + meta.title + '</b><small>' + esc(practiceDesc(day, meta.id)) + '</small></span>' +
        '<span class="hoy-state">' + (done ? 'Lista' : (isNext ? 'Sigue' : 'Pendiente')) + '</span>' +
      '</button>';
    }).join('');
    var mainLabel = n === 0 ? 'Empezar Práctica 1' : (next ? 'Continuar con Práctica ' + next : 'Repasar Práctica 1');
    host.innerHTML =
      '<span class="tape butter" style="top:-8px;left:26px;transform:rotate(-4deg)"></span>' +
      '<div class="hoy-head">' +
        '<div><span class="sec-kicker">' + (opts.before ? 'Tu plan empieza pronto' : (opts.after ? 'Plan terminado' : 'Tu tarea de hoy')) + '</span>' +
        '<h2 class="hoy-title">Hoy · <em>Día ' + day + '</em></h2></div>' +
        '<span class="hoy-frac">' + n + '/4</span>' +
      '</div>' +
      (focus ? '<p class="hoy-focus">' + esc(focus) + '</p>' : '') +
      (dateLabel ? '<p class="hoy-date">' + esc(dateLabel) + '</p>' : '') +
      '<div class="hoy-list">' + rows + '</div>' +
      '<div class="hoy-ctas">' +
        '<button type="button" class="pill-btn coffee hoy-live-btn" id="hoyLiveBtn"><svg class="ic"><use href="#i-mic"/></svg> Hablar en vivo</button>' +
        '<button type="button" class="pill-btn blush hoy-main" id="hoyMainBtn">' + mainLabel + ' <svg class="ic"><use href="#i-plane"/></svg></button>' +
      '</div>' +
      (n === 4 ? '<p class="hoy-done-note note-script">¡Día completo! Qué bonito avance.</p>' : '<p class="hoy-tip">Habla en vivo con tu tutora o haz las 4 prácticas en orden aquí dentro.</p>');
    $$('.hoy-row', host).forEach(function (b) {
      b.onclick = function () { openPractice(+b.getAttribute('data-day'), +b.getAttribute('data-pr'), 0); };
    });
    var liveBtn = document.getElementById('hoyLiveBtn');
    if (liveBtn) liveBtn.onclick = function () {
      if (global.__israelLive) global.__israelLive.open(day, { autoStart: true });
    };
    var main = document.getElementById('hoyMainBtn');
    if (main) main.onclick = function () { openPractice(day, next || 1, 0); };
  }

  function bootFromHash() {
    var parsed = parseHash();
    if (!parsed) return;
    // wait for data
    var tries = 0;
    (function wait() {
      if (getDayData(parsed.day) || tries > 40) {
        if (getDayData(parsed.day)) openPractice(parsed.day, parsed.practice, parsed.step || 0);
        return;
      }
      tries++;
      setTimeout(wait, 150);
    })();
  }

  global.__israelPractices = {
    open: openPractice,
    close: closePractice,
    enhanceDayCard: enhanceDayCard,
    renderTodayCard: renderTodayCard,
    nextPractice: nextPractice,
    dayChecks: dayChecks,
    markDone: markPracticeDone,
    practiceLabels: practiceLabels,
    getState: function () { return state; },
    reloadState: function () { return store.sync(); }
  };


  document.addEventListener('DOMContentLoaded', function () {
    ensureOverlay();
    bootFromHash();
  });
  window.addEventListener('hashchange', function () {
    var parsed = parseHash();
    if (parsed) openPractice(parsed.day, parsed.practice, parsed.step || 0);
  });
})(window);
