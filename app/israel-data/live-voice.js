/* Real-time voice conversation tutor (ElevenLabs Conversational AI)
   Lives inside israel.html with the Pinterest scrapbook aesthetic.
   Zero emojis; iOS Safari friendly; marks Práctica 1 done after >= 2 min in ql_israel_v1. */
(function (global) {
  'use strict';

  // Replaced with the live ElevenLabs agent_id once created.
  var AGENT_ID = 'agent_2301mb8w1ysyfbqrvza1wk3vw4m7';
  var MIN_COMPLETE_SECS = 120; // 2 minutes to auto-mark Práctica 1 done
  var CLIENT_CDN = 'https://esm.sh/@elevenlabs/client@1.45.0';

  var sdkPromise = null;
  var session = {
    active: false,
    connecting: false,
    muted: false,
    mode: 'idle', // idle | connecting | listening | speaking | ended | error
    day: 1,
    conv: null,
    startedAt: 0,
    elapsed: 0,
    timerId: null,
    completed: false,
    transcript: [],
    prevHash: '#plan54'
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(t) {
    return String(t == null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function fmtTimer(secs) {
    var m = Math.floor(secs / 60);
    var s = secs % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function getAgentId() {
    var id = (typeof global.__ELEVENLABS_AGENT_ID === 'string' && global.__ELEVENLABS_AGENT_ID.trim())
      ? global.__ELEVENLABS_AGENT_ID.trim()
      : AGENT_ID;
    if (!id || id.indexOf('__') === 0) return '';
    return id;
  }
  function getTodayDay() {
    if (typeof global.__israelTodayDay === 'function') return global.__israelTodayDay();
    var now = new Date();
    var todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var startMid = new Date(2026, 11, 26);
    var n = Math.round((todayMid - startMid) / 86400000) + 1;
    return Math.max(1, Math.min(54, n));
  }
  function getDayContext(day) {
    var all = global.ISRAEL_PRACTICES || {};
    var d = all[day] || all[String(day)] || {};
    var p1 = d.p1 || {};
    var focus = (typeof global.__israelDayFocus === 'function') ? global.__israelDayFocus(day) : '';
    var partner = p1.partner || 'Tutora de inglés · CCBC Jerusalem';
    var intro = p1.intro || 'Conversación guiada en inglés para tu preparación rumbo a Jerusalén.';
    var turns = Array.isArray(p1.turns) ? p1.turns : [];
    var sampleQs = turns.slice(0, 4).map(function (t, i) {
      return (i + 1) + '. ' + (t.q || '');
    }).join(' ');
    var scenario = 'Role: ' + partner + '. ' + intro + (sampleQs ? ' Suggested flow: ' + sampleQs : '');
    var goal = p1.aiPrompt || ('Practice ' + (focus || intro) + ' with short A2-friendly turns and gentle corrections.');
    return {
      day: String(day),
      topic: focus || intro,
      partner: partner,
      partnerShort: partner.split('·')[0].trim(),
      intro: intro,
      scenario: scenario.slice(0, 1200),
      goal: goal.slice(0, 800)
    };
  }

  function loadSDK() {
    if (global.__ELEVENLABS_CLIENT_OVERRIDE) {
      return Promise.resolve(global.__ELEVENLABS_CLIENT_OVERRIDE);
    }
    if (!sdkPromise) {
      sdkPromise = import(CLIENT_CDN).catch(function () {
        return import('https://esm.sh/@elevenlabs/client');
      });
    }
    return sdkPromise;
  }

  function ensureOverlay() {
    var el = document.getElementById('liveVoiceOverlay');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'liveVoiceOverlay';
    el.className = 'live-overlay';
    el.hidden = true;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Conversación de voz en vivo');
    el.innerHTML = '<div class="live-sheet" id="liveVoiceSheet"></div>';
    document.body.appendChild(el);
    return el;
  }

  function stopTimer() {
    if (session.timerId) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
  }

  function markDayP1Done(day) {
    if (session.completed) return;
    session.completed = true;
    if (global.__israelPractices && typeof global.__israelPractices.markDone === 'function') {
      global.__israelPractices.markDone(day, 1);
    }
    updateHeaderBadge();
  }

  function startTimer() {
    stopTimer();
    session.startedAt = Date.now();
    session.elapsed = 0;
    session.timerId = setInterval(function () {
      session.elapsed = Math.floor((Date.now() - session.startedAt) / 1000);
      var tEl = $('#lvTimer');
      if (tEl) tEl.textContent = fmtTimer(session.elapsed);
      if (session.elapsed >= MIN_COMPLETE_SECS && !session.completed) {
        markDayP1Done(session.day);
      }
    }, 1000);
  }

  function updateHeaderBadge() {
    var badge = $('#lvDoneBadge');
    if (!badge) return;
    badge.hidden = !session.completed;
  }

  function setStatus(mode, text) {
    session.mode = mode;
    var orb = $('#lvOrb');
    var pill = $('#lvStatusPill');
    if (orb) {
      orb.classList.remove('is-connecting', 'is-listening', 'is-speaking', 'is-muted', 'is-error');
      if (mode === 'connecting') orb.classList.add('is-connecting');
      else if (mode === 'speaking') orb.classList.add('is-speaking');
      else if (mode === 'listening') orb.classList.add(session.muted ? 'is-muted' : 'is-listening');
      else if (mode === 'error') orb.classList.add('is-error');
    }
    if (pill && text) pill.textContent = text;
  }

  function appendTranscript(who, text) {
    if (!text || !String(text).trim()) return;
    var clean = String(text).trim();
    session.transcript.push({ who: who, text: clean });
    var box = $('#lvTxList');
    if (!box) return;
    var empty = $('#lvTxEmpty');
    if (empty) empty.hidden = true;
    var item = document.createElement('div');
    item.className = 'lv-msg ' + (who === 'user' ? 'is-user' : 'is-ai');
    item.innerHTML =
      '<span class="lv-who">' + (who === 'user' ? 'Tú' : 'Tutora') + '</span>' +
      '<p>' + esc(clean) + '</p>';
    box.appendChild(item);
    box.scrollTop = box.scrollHeight;
  }

  function renderReady(ctx, notice) {
    var sheet = $('#liveVoiceSheet');
    var agentReady = !!getAgentId();
    sheet.innerHTML =
      '<div class="lv-top">' +
        '<button type="button" class="pr-close" id="lvClose"><svg class="ic"><use href="#i-back"/></svg> Volver</button>' +
        '<span class="lv-day-tag">Día ' + esc(ctx.day) + ' · En vivo</span>' +
      '</div>' +
      '<div class="lv-head">' +
        '<span class="blk-tag t-ia">Conversación en tiempo real</span>' +
        '<h2 class="lv-title">Hablar en vivo</h2>' +
        '<p class="lv-topic">' + esc(ctx.topic) + '</p>' +
        '<div class="lv-partner"><span class="note-script">' + esc(ctx.partner) + '</span></div>' +
      '</div>' +
      '<div class="lv-stage">' +
        '<div class="live-orb" id="lvOrb">' +
          '<span class="orb-ring r1"></span>' +
          '<span class="orb-ring r2"></span>' +
          '<span class="orb-core"><svg class="ic"><use href="#i-mic"/></svg></span>' +
        '</div>' +
        '<p class="lv-status" id="lvStatusPill">' + (agentReady ? 'Lista para empezar tu práctica de voz' : 'Conectando configuración de voz…') + '</p>' +
      '</div>' +
      (notice ? '<div class="lv-notice">' + esc(notice) + '</div>' : '') +
      '<div class="lv-ready-actions">' +
        '<button type="button" class="pill-btn coffee lv-start-btn" id="lvStartBtn">' +
          '<svg class="ic"><use href="#i-mic"/></svg> Empezar a hablar' +
        '</button>' +
        '<p class="lv-micro-hint">Al tocar, tu iPhone pedirá permiso del micrófono. Habla despacio y natural; tu tutora responde al instante y te corrige suave.</p>' +
        '<button type="button" class="pill-btn blush lv-fallback-btn" id="lvFallbackBtn">Usar práctica guiada paso a paso</button>' +
      '</div>';

    $('#lvClose').onclick = closeLive;
    $('#lvStartBtn').onclick = function () { startCall(ctx); };
    $('#lvFallbackBtn').onclick = function () {
      var d = session.day;
      closeLive();
      if (global.__israelPractices) global.__israelPractices.open(d, 1, 1);
    };
  }

  function renderInCall(ctx) {
    var sheet = $('#liveVoiceSheet');
    sheet.innerHTML =
      '<div class="lv-top">' +
        '<button type="button" class="pr-close" id="lvClose"><svg class="ic"><use href="#i-back"/></svg> Salir</button>' +
        '<div class="lv-meta-right">' +
          '<span class="lv-done-pill" id="lvDoneBadge"' + (session.completed ? '' : ' hidden') + '><svg class="ic"><use href="#i-check"/></svg> Lista</span>' +
          '<span class="lv-timer" id="lvTimer">00:00</span>' +
        '</div>' +
      '</div>' +
      '<div class="lv-call-card">' +
        '<span class="lv-day-tag">Día ' + esc(ctx.day) + ' · ' + esc(ctx.partnerShort) + '</span>' +
        '<p class="lv-call-topic">' + esc(ctx.topic) + '</p>' +
      '</div>' +
      '<div class="lv-stage is-live">' +
        '<div class="live-orb is-connecting" id="lvOrb">' +
          '<span class="orb-ring r1"></span>' +
          '<span class="orb-ring r2"></span>' +
          '<span class="orb-core"><svg class="ic"><use href="#i-mic"/></svg></span>' +
        '</div>' +
        '<p class="lv-status" id="lvStatusPill">Conectando con tu tutora…</p>' +
      '</div>' +
      '<div class="lv-tx-card">' +
        '<div class="lv-tx-head"><span>Transcripción</span><span class="note-script">inglés + correcciones</span></div>' +
        '<div class="lv-tx-list" id="lvTxList">' +
          '<p class="lv-tx-empty" id="lvTxEmpty">Aquí verás lo que dicen tú y tu tutora en tiempo real.</p>' +
        '</div>' +
      '</div>' +
      '<div class="lv-controls">' +
        '<button type="button" class="pill-btn blush lv-ctrl-btn" id="lvMuteBtn">' +
          '<svg class="ic"><use href="#i-mic"/></svg><span>Silenciar</span>' +
        '</button>' +
        '<button type="button" class="pill-btn coffee lv-end-btn" id="lvEndBtn">' +
          '<svg class="ic"><use href="#i-phone-off"/></svg><span>Terminar</span>' +
        '</button>' +
      '</div>';

    $('#lvClose').onclick = function () { endCall(true); };
    $('#lvEndBtn').onclick = function () { endCall(false); };
    $('#lvMuteBtn').onclick = toggleMute;
  }

  function renderSummary(ctx) {
    var sheet = $('#liveVoiceSheet');
    var done = session.completed || session.elapsed >= MIN_COMPLETE_SECS;
    if (done) markDayP1Done(session.day);
    sheet.innerHTML =
      '<div class="lv-top">' +
        '<button type="button" class="pr-close" id="lvClose"><svg class="ic"><use href="#i-back"/></svg> Volver</button>' +
        '<span class="lv-day-tag">Día ' + esc(ctx.day) + ' · Resumen</span>' +
      '</div>' +
      '<div class="lv-summary">' +
        '<span class="note-script lv-sum-script">' + (done ? '¡Práctica 1 completada!' : 'Buen calentamiento, Eli') + '</span>' +
        '<h3>Hablaste ' + esc(fmtTimer(session.elapsed)) + ' en vivo</h3>' +
        '<p>' + (done
          ? 'Marcamos tu Práctica 1 como lista en tu progreso de hoy. Ya puedes pasar a la Práctica 2.'
          : 'Con 2 minutos de conversación en vivo se marca automáticamente como lista. ¿Quieres seguir otro ratito?') + '</p>' +
        '<div class="lv-sum-actions">' +
          (done
            ? '<button type="button" class="pill-btn coffee" id="lvNextP2">Ir a Práctica 2</button>'
            : '<button type="button" class="pill-btn coffee" id="lvAgain">Hablar de nuevo</button>') +
          '<button type="button" class="pill-btn blush" id="lvBackDay">Volver a mi plan</button>' +
        '</div>' +
      '</div>';

    $('#lvClose').onclick = closeLive;
    $('#lvBackDay').onclick = closeLive;
    var nextBtn = $('#lvNextP2');
    if (nextBtn) nextBtn.onclick = function () {
      var d = session.day;
      closeLive();
      if (global.__israelPractices) global.__israelPractices.open(d, 2, 0);
    };
    var againBtn = $('#lvAgain');
    if (againBtn) againBtn.onclick = function () { startCall(ctx); };
  }

  function toggleMute() {
    if (!session.conv) return;
    session.muted = !session.muted;
    try {
      if (typeof session.conv.setMicMuted === 'function') {
        session.conv.setMicMuted(session.muted);
      }
    } catch (e) {}
    var btn = $('#lvMuteBtn');
    if (btn) {
      btn.classList.toggle('is-muted', session.muted);
      btn.innerHTML = session.muted
        ? '<svg class="ic"><use href="#i-mic-off"/></svg><span>Activar mic</span>'
        : '<svg class="ic"><use href="#i-mic"/></svg><span>Silenciar</span>';
    }
    if (session.mode === 'listening') {
      setStatus('listening', session.muted ? 'Micrófono en silencio' : 'Escuchando… habla en inglés');
    }
  }

  async function requestMicPermission() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('NO_MIC_API');
    }
    var stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    // Release probe stream immediately so ElevenLabs SDK can claim cleanly on iOS Safari
    try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
  }

  async function startCall(ctx) {
    if (session.connecting || session.active) return;
    var agentId = getAgentId();
    if (!agentId) {
      renderReady(ctx, 'Tu tutora de voz en vivo aún está esperando la conexión de ElevenLabs para activarse. Mientras tanto puedes usar la práctica guiada aquí abajo.');
      return;
    }

    session.connecting = true;
    session.muted = false;
    session.completed = false;
    session.transcript = [];
    renderInCall(ctx);

    try {
      await requestMicPermission();
    } catch (micErr) {
      session.connecting = false;
      var msg = (micErr && micErr.message === 'NO_MIC_API')
        ? 'Tu navegador no permite acceso al micrófono en esta vista. Ábrelo en Safari en tu iPhone.'
        : 'Necesitamos permiso del micrófono para hablar en vivo. En Safari toca "Permitir" cuando te lo pida (o en Ajustes > Safari > Micrófono).';
      renderReady(ctx, msg);
      return;
    }

    try {
      var mod = await loadSDK();
      var Conversation = mod.Conversation || (mod.default && mod.default.Conversation);
      if (!Conversation || typeof Conversation.startSession !== 'function') {
        throw new Error('SDK_UNAVAILABLE');
      }

      var baseOpts = {
        agentId: agentId,
        dynamicVariables: {
          day: ctx.day,
          topic: ctx.topic,
          scenario: ctx.scenario,
          partner: ctx.partnerShort,
          goal: ctx.goal
        },
        onConnect: function () {
          session.connecting = false;
          session.active = true;
          startTimer();
          setStatus('listening', 'Escuchando… habla en inglés');
        },
        onDisconnect: function () {
          var wasActive = session.active;
          session.active = false;
          session.connecting = false;
          session.conv = null;
          stopTimer();
          if (wasActive && !document.getElementById('liveVoiceOverlay').hidden) {
            renderSummary(ctx);
          }
        },
        onModeChange: function (info) {
          var m = (info && info.mode) || 'listening';
          if (m === 'speaking') {
            setStatus('speaking', 'Tutora hablando…');
          } else {
            setStatus('listening', session.muted ? 'Micrófono en silencio' : 'Escuchando… habla en inglés');
          }
        },
        onMessage: function (payload) {
          if (!payload) return;
          var text = payload.message || payload.text || '';
          var src = payload.source || payload.role || 'ai';
          var who = (src === 'user' || src === 'human') ? 'user' : 'ai';
          appendTranscript(who, text);
        },
        onError: function (err) {
          console.error('[live-voice] session error:', err);
          setStatus('error', 'Hubo un corte de audio. Puedes reintentar.');
        }
      };

      var conv;
      try {
        conv = await Conversation.startSession(Object.assign({ connectionType: 'webrtc' }, baseOpts));
      } catch (rtcErr) {
        conv = await Conversation.startSession(Object.assign({ connectionType: 'websocket' }, baseOpts));
      }
      session.conv = conv;
    } catch (err) {
      session.connecting = false;
      session.active = false;
      stopTimer();
      console.error('[live-voice] failed to start:', err);
      renderReady(ctx, 'No se pudo conectar la llamada de voz ahorita. Revisa tu conexión e inténtalo de nuevo, o usa la práctica guiada.');
    }
  }

  async function endCall(closeAfter) {
    stopTimer();
    var ctx = getDayContext(session.day);
    var conv = session.conv;
    session.conv = null;
    session.active = false;
    session.connecting = false;
    if (conv && typeof conv.endSession === 'function') {
      try { await conv.endSession(); } catch (e) {}
    }
    if (closeAfter) {
      if (session.elapsed >= MIN_COMPLETE_SECS) markDayP1Done(session.day);
      closeLive();
    } else {
      renderSummary(ctx);
    }
  }

  function closeLive() {
    if (session.conv) {
      endCall(true);
      return;
    }
    stopTimer();
    var ov = document.getElementById('liveVoiceOverlay');
    if (ov) ov.hidden = true;
    document.body.classList.remove('practice-open');
    if (/^#(en-vivo|dia-\d+-en-vivo)$/i.test(location.hash || '')) {
      history.replaceState(null, '', session.prevHash || '#plan54');
    }
  }

  function openLive(day, opts) {
    opts = opts || {};
    var d = Math.max(1, Math.min(54, Number(day) || getTodayDay()));
    session.day = d;
    if (location.hash && !/^#(en-vivo|dia-\d+-en-vivo)$/i.test(location.hash)) {
      session.prevHash = location.hash;
    }
    // Close practice overlay if open so layers don't stack
    var prOv = document.getElementById('practiceOverlay');
    if (prOv && !prOv.hidden && global.__israelPractices) {
      global.__israelPractices.close();
    }
    ensureOverlay();
    document.body.classList.add('practice-open');
    document.getElementById('liveVoiceOverlay').hidden = false;

    var targetHash = '#dia-' + d + '-en-vivo';
    if (location.hash !== targetHash && location.hash !== '#en-vivo') {
      history.replaceState(null, '', targetHash);
    }

    var ctx = getDayContext(d);
    if (opts.autoStart && getAgentId()) {
      startCall(ctx);
    } else {
      renderReady(ctx);
    }
  }

  function parseLiveHash() {
    var h = (location.hash || '').replace(/^#/, '');
    if (/^en-vivo$/i.test(h)) return { day: getTodayDay() };
    var m = h.match(/^dia-(\d+)-en-vivo$/i);
    if (m) return { day: +m[1] };
    return null;
  }

  function bootLiveHash() {
    var parsed = parseLiveHash();
    if (!parsed) return;
    var tries = 0;
    (function wait() {
      var all = global.ISRAEL_PRACTICES || {};
      if (all[parsed.day] || all[String(parsed.day)] || tries > 40) {
        openLive(parsed.day, { autoStart: false });
        return;
      }
      tries++;
      setTimeout(wait, 120);
    })();
  }

  global.__israelLive = {
    open: openLive,
    close: closeLive,
    getAgentId: getAgentId,
    _previewInCall: function (day) {
      openLive(day || getTodayDay(), { autoStart: false });
      var ctx = getDayContext(session.day);
      renderInCall(ctx);
      setStatus('speaking', 'Tutora hablando…');
      appendTranscript('ai', 'Hi Eli! Welcome to Day ' + ctx.day + '. Ready to practice?');
      appendTranscript('user', 'Yes! Could I have a coffee, please?');
      appendTranscript('ai', 'Great job! Very natural. Now ask me politely for a glass of water.');
    }
  };

  document.addEventListener('DOMContentLoaded', bootLiveHash);
  window.addEventListener('hashchange', function () {
    var parsed = parseLiveHash();
    if (parsed) openLive(parsed.day, { autoStart: false });
  });
})(window);
