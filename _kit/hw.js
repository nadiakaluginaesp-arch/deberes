/* Esperanza · deberes — renderer for student self-check mini-decks.
   Reads window.HW (see SPEC.md), builds cover + task slides + final slide.
   Vanilla JS, no build step; works on GitHub Pages and from file://. */
(function () {
  'use strict';

  var HW = window.HW;
  var root = document.getElementById('hw') || document.body.appendChild(document.createElement('div'));
  var scriptSrc = (document.currentScript && document.currentScript.src) || '';
  var KIT = scriptSrc ? scriptSrc.replace(/[^\/]*$/, '') : '../_kit/';

  if (!HW || !Array.isArray(HW.slides)) {
    root.innerHTML = '<p class="hw-fatal">No se ha podido cargar el contenido (content.js).</p>';
    return;
  }

  var LEVEL = String(HW.level || '').toUpperCase();
  var RU = LEVEL === 'A1' || LEVEL === 'A2';
  var RU1 = LEVEL === 'A1';   // A1: all explanations in Russian; A2: Spanish + short Russian line
  var KEY = 'hw-' + (HW.id || ('vacaciones-' + LEVEL.toLowerCase()));
  var KIND_ICON = { reading: '📖', listening: '🎧', grammar: '✏️', writing: '✍️', other: '⭐' };

  document.title = (HW.title || 'Deberes') + (HW.subtitle ? ' · ' + HW.subtitle : '');

  /* ---------- helpers ---------- */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function stripTags(s) { var d = document.createElement('div'); d.innerHTML = String(s || ''); return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function btn(label, cls, onClick) {
    var b = el('button', 'hw-btn' + (cls ? ' ' + cls : ''), label);
    b.type = 'button';
    if (onClick) b.addEventListener('click', onClick);
    return b;
  }
  function warn(msg) { if (window.console) console.warn('[hw] ' + msg); }
  function norm(s) {
    return String(s == null ? '' : s).normalize('NFC').toLowerCase()
      .replace(/[‘’´`]/g, "'").replace(/\s+/g, ' ')
      .replace(/^[\s.,;:!?¡¿…"«»]+|[\s.,;:!?¡¿…"«»]+$/g, '');
  }
  function noAccents(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function countWords(s) { var m = String(s || '').trim().match(/\S+/g); return m ? m.length : 0; }

  /* ---------- state (localStorage) ---------- */
  var S = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  if (typeof S !== 'object' || Array.isArray(S)) S = {};
  S.b = S.b || {}; S.send = S.send || {}; S.draft = S.draft || {}; S.seen = S.seen || {};
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode etc. */ } }, 120);
  }
  function hasProgress() {
    return Object.keys(S.b).some(function (k) { var b = S.b[k]; return b && b.v && b.v.some(function (x) { return x != null && x !== ''; }); }) ||
      Object.keys(S.draft).some(function (k) { return S.draft[k]; }) || (S.last | 0) > 1;
  }

  /* ---------- scorable engine ---------- */
  var engines = [];   // {id, slideIdx, n, ok(), checked()}
  var usedIds = {};

  /* items: [{node, mark, get(), set(v), grade(v), answer, lock(bool), focus?()}]; item.changed(v) is assigned here */
  function engine(def, items, slideIdx) {
    var id = def.id;
    if (!id) { id = 'auto-' + slideIdx + '-' + engines.length; warn('scorable block without id on slide ' + slideIdx); }
    if (usedIds[id]) warn('duplicate block id "' + id + '"');
    usedIds[id] = 1;
    var h = hash(JSON.stringify(def));
    var st = S.b[id];
    if (!st || st.h !== h || !Array.isArray(st.v) || st.v.length !== items.length) {
      st = S.b[id] = { h: h, v: items.map(function () { return null; }), s: items.map(function () { return ''; }), c: false };
    }

    var wrap = el('div', 'hw-bar');
    var bCheck = btn('Comprobar', '', check);
    var bRetry = btn('↺ Intentar otra vez', 'ghost', retry);
    var bShow = btn('👀 Ver respuestas', 'ghost', show);
    var score = el('div', 'hw-score');
    var msg = el('div', 'hw-msg');
    wrap.append(bCheck, score, bRetry, bShow, msg);

    items.forEach(function (it, i) {
      if (st.v[i] != null) it.set(st.v[i]);
      it.changed = function (v) {
        st.v[i] = v;
        if (st.s[i] === 'bad' || st.s[i] === 'almost') { st.s[i] = ''; paint(); }
        msg.textContent = '';
        save();
      };
    });

    function paint() {
      var ok = 0, wrong = 0, pending = 0, shown = 0;
      items.forEach(function (it, i) {
        var s = st.s[i] || '';
        it.node.setAttribute('data-st', s);
        it.mark.textContent = s === 'ok' ? '✓' : s === 'bad' ? '✗' : s === 'almost' ? 'casi: revisa la tilde' : s === 'shown' ? 'respuesta' : '';
        it.mark.setAttribute('aria-label', s === 'ok' ? 'correcto' : s === 'bad' ? 'incorrecto' : s);
        it.lock(s === 'ok' || s === 'shown');
        if (s === 'ok') ok++; else if (s === 'bad' || s === 'almost') wrong++; else if (s === 'shown') shown++; else pending++;
      });
      bCheck.hidden = pending === 0;
      bRetry.hidden = !(wrong || shown);
      bShow.hidden = !(st.c && (wrong || pending));
      score.hidden = !st.c;
      score.textContent = ok + ' / ' + items.length;
      score.className = 'hw-score' + (ok === items.length ? ' full' : ok >= items.length / 2 ? ' good' : '');
      if (st.c && ok === items.length) msg.textContent = '¡Perfecto! 🎉';
    }

    function check() {
      var any = items.some(function (it, i) { var v = it.get(); return !st.s[i] && v != null && v !== ''; });
      if (!any) {
        msg.textContent = 'Primero escribe o elige tus respuestas 🙂';
        wrap.classList.remove('hw-shake'); void wrap.offsetWidth; wrap.classList.add('hw-shake');
        return;
      }
      items.forEach(function (it, i) {
        if (st.s[i]) return;
        var v = it.get();
        st.v[i] = v;
        st.s[i] = (v == null || v === '') ? 'bad' : it.grade(v);
      });
      st.c = true; msg.textContent = '';
      save(); paint();
    }
    function retry() {
      var first = null;
      items.forEach(function (it, i) {
        var s = st.s[i];
        if (s === 'bad' || s === 'shown' || s === 'almost') {
          if (s !== 'almost') { st.v[i] = null; it.set(null); }   // «casi» keeps the text: fix only the accent
          st.s[i] = '';
          if (first == null) first = it;
        }
      });
      msg.textContent = '';
      save(); paint();
      if (first && first.focus && !matchMedia('(pointer: coarse)').matches) first.focus();
    }
    function show() {
      items.forEach(function (it, i) {
        if (st.s[i] === 'ok') return;
        it.set(it.answer);
        st.v[i] = it.answer;
        st.s[i] = 'shown';
      });
      st.c = true; msg.textContent = '';
      save(); paint();
    }

    paint();
    engines.push({
      id: id, slideIdx: slideIdx, n: items.length,
      ok: function () { return st.s.filter(function (x) { return x === 'ok'; }).length; },
      checked: function () { return !!st.c; }
    });
    return wrap;
  }

  /* ---------- block renderers ---------- */
  var R = {};

  R.text = function (b) { return el('div', 'hw-text', b.html || ''); };

  R.image = function (b) {
    var f = el('figure', 'hw-fig');
    var img = el('img');
    img.src = b.src; img.alt = b.alt || ''; img.loading = 'lazy'; img.decoding = 'async';
    f.appendChild(img);
    if (b.caption) f.appendChild(el('figcaption', '', b.caption));
    return f;
  };

  R.audio = function (b) {
    var box = el('div', 'hw-audio');
    var row = el('div', 'hw-audio-row');
    var a = el('audio');
    a.controls = true; a.preload = 'metadata'; a.src = b.src;
    a.setAttribute('controlsList', 'nodownload');
    row.append(el('span', 'hw-audio-ico', '🎧'), a);
    box.appendChild(row);
    if (b.note) box.appendChild(el('p', 'hw-audio-note', b.note));
    return box;
  };

  R.choice = function (b, si) {
    var box = el('div', 'hw-ex');
    var items = (b.items || []).map(function (q, qi) {
      var card = el('div', 'hw-q');
      var qt = el('div', 'hw-q-text');
      var mark = el('span', 'hw-mark');
      qt.append(el('span', '', q.q || ''), mark);
      var opts = el('div', 'hw-opts' + ((q.options || []).some(function (o) { return /<img\b/i.test(String(o)); }) ? ' imgs' : ''));
      opts.setAttribute('role', 'radiogroup');
      var sel = null, buttons = [];
      (q.options || []).forEach(function (o, oi) {
        var txt = String(o), letter = String.fromCharCode(97 + oi);
        var m = txt.match(/^\s*([a-jA-J])\s*[\)\.]\s+/);
        if (m) { letter = m[1]; txt = txt.slice(m[0].length); }
        var ob = el('button', 'hw-opt', '<span class="l">' + letter + '</span><span class="t">' + txt + '</span>');
        ob.type = 'button';
        ob.setAttribute('role', 'radio');
        ob.addEventListener('click', function () { setSel(oi); item.changed(oi); });
        buttons.push(ob); opts.appendChild(ob);
      });
      function setSel(v) {
        sel = (v == null) ? null : v;
        buttons.forEach(function (x, k) { x.classList.toggle('sel', k === sel); x.setAttribute('aria-checked', k === sel ? 'true' : 'false'); });
      }
      if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= buttons.length) warn('choice ' + b.id + ' item ' + qi + ': bad answer index');
      card.append(qt, opts);
      box.appendChild(card);
      var item = {
        node: card, mark: mark, answer: q.answer,
        get: function () { return sel; },
        set: setSel,
        grade: function (v) { return v === q.answer ? 'ok' : 'bad'; },
        lock: function (l) { buttons.forEach(function (x) { x.disabled = l; }); }
      };
      return item;
    });
    box.appendChild(engine(b, items, si));
    return box;
  };

  R.match = function (b, si) {
    var box = el('div', 'hw-ex');
    var options = b.options || [];
    var answers = b.answers || {};
    var hasText = options.some(function (o) { return o.text || o.img; });
    if (hasText) {
      var imgs = options.some(function (o) { return o.img; });
      var long = options.some(function (o) { return stripTags(o.text).length > 70; });
      var list = el('div', 'hw-mopts' + (imgs ? ' imgs' : long ? '' : ' cols'));
      options.forEach(function (o) {
        var card;
        if (o.img) {
          card = el('div', 'hw-mopt img', '<span class="k">' + esc(o.key) + '</span>');
          var im = el('img'); im.src = o.img; im.alt = o.alt || stripTags(o.text) || o.key; im.loading = 'lazy';
          card.appendChild(im);
          if (o.text) card.appendChild(el('div', 't', o.text));
        } else {
          card = el('div', 'hw-mopt', '<span class="k">' + esc(o.key) + '</span><div class="t">' + (o.text || '') + '</div>');
        }
        list.appendChild(card);
      });
      box.appendChild(list);
    }
    var rows = el('div', 'hw-mrows');
    function label(o) {
      var t = stripTags(o.text);
      if (t.length > 60) t = t.slice(0, 58).trim() + '…';
      return t ? o.key + ' — ' + t : o.key;
    }
    function promptHTML(p) {
      return (p.text || '') + (p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.alt || '') + '" loading="lazy">' : '');
    }
    if (b.example) {
      var ex = el('div', 'hw-mrow example');
      var exText = b.example.text || '';
      if (!exText) { var exP = (b.prompts || []).filter(function (p) { return String(p.n) === String(b.example.n); })[0]; if (exP) exText = promptHTML(exP); }
      ex.innerHTML = '<span class="n">' + esc(b.example.n) + '</span><div class="t">' + exText + ' <span class="ex">ejemplo</span></div><span class="hw-pick has"><span class="v">' + esc(b.example.key) + '</span></span>';
      rows.appendChild(ex);
    }
    var items = (b.prompts || []).filter(function (p) { return !b.example || String(p.n) !== String(b.example.n); }).map(function (p) {
      var row = el('div', 'hw-mrow');
      var pick = el('label', 'hw-pick');
      var v = el('span', 'v', '?');
      var s = el('select');
      s.setAttribute('aria-label', 'Respuesta ' + stripTags(p.n));
      s.appendChild(new Option('—', ''));
      options.forEach(function (o) { s.appendChild(new Option(label(o), o.key)); });
      pick.append(v, s);
      var mark = el('span', 'hw-mark');
      row.innerHTML = '<span class="n">' + esc(p.n) + '</span><div class="t">' + promptHTML(p) + '</div>';
      row.append(pick, mark);
      rows.appendChild(row);
      var ans = answers[p.n];
      if (ans == null) warn('match ' + b.id + ': no answer for prompt ' + p.n);
      function set(val) { s.value = val || ''; v.textContent = val || '?'; pick.classList.toggle('has', !!val); }
      s.addEventListener('change', function () { set(s.value); item.changed(s.value || null); });
      var item = {
        node: row, mark: mark, answer: ans,
        get: function () { return s.value || null; },
        set: set,
        grade: function (val) { return norm(val) === norm(ans) ? 'ok' : 'bad'; },
        lock: function (l) { s.disabled = l; },
        focus: function () { s.focus(); }
      };
      return item;
    });
    box.appendChild(rows);
    box.appendChild(engine(b, items, si));
    return box;
  };

  R.gaps = function (b, si) {
    var box = el('div', 'hw-ex');
    var gaps = b.gaps || [];
    var card = el('div', 'hw-gaps');
    var seen = {};
    card.innerHTML = String(b.html || '').replace(/\{\{\s*(\d+)\s*\}\}/g, function (m, i) {
      seen[i] = 1;
      return '<span class="hw-gap" data-gap="' + i + '"></span>';
    });
    if (Object.keys(seen).length !== gaps.length) warn('gaps ' + b.id + ': ' + Object.keys(seen).length + ' placeholders vs ' + gaps.length + ' gaps');
    var inputs = [];
    var items = gaps.map(function (g, gi) {
      var span = card.querySelector('[data-gap="' + gi + '"]');
      if (!span) { span = el('span', 'hw-gap'); card.appendChild(span); }
      var inp = el('input');
      inp.type = 'text';
      inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocorrect', 'off');
      inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('spellcheck', 'false');
      inp.setAttribute('enterkeyhint', 'next');
      inp.setAttribute('aria-label', 'Hueco ' + (gi + 1) + (g.hint ? ' (' + g.hint + ')' : ''));
      var accepted = (Array.isArray(g.answers) ? g.answers : [g.answers]).filter(function (x) { return x != null; }).map(String);
      if (!accepted.length) warn('gaps ' + b.id + ' gap ' + gi + ': no answers');
      var longest = accepted.reduce(function (m, a) { return Math.max(m, a.length); }, 0);
      var minCh = Math.min(Math.max(longest + 1, 5), 14);
      function size() { inp.style.width = Math.max(minCh, inp.value.length + 2) + 'ch'; }
      size();
      var mark = el('span', 'hw-mark');
      span.appendChild(inp);
      if (g.hint) span.appendChild(el('span', 'hw-hint', '(' + esc(g.hint) + ')'));
      span.appendChild(mark);
      inputs.push(inp);
      inp.addEventListener('input', function () { size(); item.changed(inp.value); });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          var next = inputs.slice(gi + 1).filter(function (x) { return !x.disabled; })[0];
          if (next) next.focus(); else inp.blur();
        }
      });
      var na = accepted.map(norm), nb = na.map(noAccents);
      var item = {
        node: span, mark: mark, answer: accepted[0] || '',
        get: function () { return inp.value.trim() ? inp.value : null; },
        set: function (v) { inp.value = v == null ? '' : v; size(); },
        grade: function (v) {
          var x = norm(v);
          if (na.indexOf(x) >= 0) return 'ok';
          if (nb.indexOf(noAccents(x)) >= 0) return 'almost';
          return 'bad';
        },
        lock: function (l) { inp.disabled = l; },
        focus: function () { inp.focus(); }
      };
      return item;
    });
    box.appendChild(card);
    box.appendChild(engine(b, items, si));
    return box;
  };

  var sendTasks = [];   // {slideIdx, key, mode, title}
  R.send = function (b, si, bi, slide) {
    var box = el('div', 'hw-ex');
    var audio = b.mode === 'audio';
    var key = b.id || ('send-' + si + '-' + bi);
    sendTasks.push({ slideIdx: si, key: key, mode: audio ? 'audio' : 'write', title: slide.title || '' });
    if (b.task_html) box.appendChild(el('div', 'hw-text hw-task', b.task_html));
    var card = el('div', 'hw-send');
    var title = b.note || (RU1
      ? (audio ? 'Запишите аудио и отправьте его преподавателю в личные сообщения WhatsApp.'
               : 'Напишите текст и отправьте его преподавателю в личные сообщения WhatsApp.')
      : (audio ? 'Graba un audio y envíalo a tu profesor/a por WhatsApp (mensaje privado).'
               : 'Escribe tu texto y envíalo a tu profesor/a por WhatsApp (mensaje privado).'));
    var ru = b.note_ru || (RU && !RU1 ? (audio ? 'Запишите аудио и отправьте преподавателю в личные сообщения WhatsApp' : 'Напишите текст и отправьте преподавателю в личные сообщения WhatsApp') : '');
    var head = el('div', 'hw-send-head');
    var txt = el('div');
    txt.appendChild(el('p', 'hw-send-title', title));
    if (ru) txt.appendChild(el('p', 'hw-send-ru', ru));
    head.append(el('div', 'hw-send-ico', audio ? '🎙️' : '✍️'), txt);
    card.appendChild(head);
    var minW = b.min_words | 0, maxW = b.max_words | 0;
    if (minW || maxW) {
      card.appendChild(el('p', 'hw-send-words', RU1 ? (minW && maxW ? 'Объём: ' + minW + '–' + maxW + ' слов.' : minW ? 'Минимум ' + minW + ' слов.' : 'Максимум ' + maxW + ' слов.') : (minW && maxW ? 'Entre ' + minW + ' y ' + maxW + ' palabras.' : minW ? 'Mínimo ' + minW + ' palabras.' : 'Máximo ' + maxW + ' palabras.')));
    }
    if (!audio) {
      var d = el('div', 'hw-draft');
      var taId = 'hw-ta-' + key.replace(/[^\w-]/g, '');
      d.innerHTML = '<label for="' + taId + '">Tu borrador (se guarda solo en este dispositivo):</label>';
      var ta = el('textarea');
      ta.id = taId; ta.rows = 6; ta.value = S.draft[key] || '';
      ta.setAttribute('spellcheck', 'true'); ta.setAttribute('lang', 'es');
      var wc = el('div', 'hw-wc');
      function upd() {
        var n = countWords(ta.value);
        wc.textContent = n + (minW ? ' / ' + minW : '') + (RU1 ? ' слов' : ' palabras');
        wc.classList.toggle('enough', !!minW && n >= minW && (!maxW || n <= maxW));
      }
      ta.addEventListener('input', function () { S.draft[key] = ta.value; upd(); save(); });
      upd();
      var bar = el('div', 'hw-bar');
      var copied = el('span', 'hw-msg');
      var bCopy = btn(RU1 ? 'Скопировать текст' : 'Copiar texto', 'wa', function () {
        if (!ta.value.trim()) { copied.textContent = RU1 ? 'Сначала напишите текст 🙂' : 'Primero escribe tu texto 🙂'; return; }
        var done = function () { copied.textContent = RU1 ? 'Скопировано ✓ Теперь отправьте преподавателю.' : 'Copiado ✓ Ahora envíalo a tu profesor/a.'; setTimeout(function () { copied.textContent = ''; }, 4000); };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(ta.value).then(done, function () { ta.select(); document.execCommand('copy'); done(); });
        else { ta.select(); try { document.execCommand('copy'); } catch (e) { /* ignore */ } done(); }
      });
      bar.append(bCopy, copied);
      var how = el('p', 'hw-send-how', RU1 ? 'Скопируйте текст и отправьте его преподавателю, пожалуйста, — для личной проверки.'
                                          : 'Copia el texto y envíalo a tu profesor/a, por favor, para la corrección personal.');
      d.append(ta, wc, bar, how);
      if (RU && !RU1) d.appendChild(el('p', 'hw-send-ru', 'Скопируйте текст и отправьте его преподавателю, пожалуйста, — для личной проверки.'));
      card.appendChild(d);
    }
    var lab = el('label', 'hw-sent');
    var cb = el('input'); cb.type = 'checkbox'; cb.checked = !!S.send[key];
    cb.addEventListener('change', function () { S.send[key] = cb.checked; save(); });
    lab.append(cb, el('span', '', RU1 ? 'Я уже отправил(а)' : 'Ya lo he enviado'));
    card.appendChild(lab);
    box.appendChild(card);
    return box;
  };

  R.reveal = function (b) {
    var box = el('div');
    var body = el('div', 'hw-text hw-reveal-body', b.html || '');
    body.hidden = true;
    var lbl = b.label || 'Ver respuesta modelo';
    var t = btn('👀 ' + esc(lbl), 'ghost', function () {
      body.hidden = !body.hidden;
      t.innerHTML = body.hidden ? '👀 ' + esc(lbl) : 'Ocultar';
      t.setAttribute('aria-expanded', String(!body.hidden));
    });
    t.setAttribute('aria-expanded', 'false');
    box.append(t, body);
    return box;
  };

  /* ---------- build ---------- */
  var top = el('header', 'hw-top');
  top.innerHTML = '<div class="hw-top-in"><img class="hw-top-logo" alt="Esperanza" src="' + KIT + 'logo.png"><div class="hw-top-title"></div><div class="hw-dots"></div><div class="hw-count"></div></div><div class="hw-progress"><i></i></div>';
  top.querySelector('.hw-top-title').textContent = (HW.title || '') + (LEVEL ? ' · ' + LEVEL : '');
  var main = el('main', 'hw-main');
  var nav = el('nav', 'hw-nav');
  nav.innerHTML = '<div class="hw-nav-in"><button type="button" class="hw-prev" aria-label="Anterior">◀</button><div class="hw-swipe-hint"></div><button type="button" class="hw-btn hw-next"></button></div>';
  root.append(top, main, nav);
  var bPrev = nav.querySelector('.hw-prev'), bNext = nav.querySelector('.hw-next'), hint = nav.querySelector('.hw-swipe-hint');
  var countEl = top.querySelector('.hw-count'), barEl = top.querySelector('.hw-progress i'), dotsEl = top.querySelector('.hw-dots');

  var slides = [];   // index 0 = cover, 1..N = tasks, N+1 = final
  var N = HW.slides.length;

  // task slides first (engines/sendTasks are needed by the cover meta and final slide)
  var taskEls = HW.slides.map(function (s, k) {
    var si = k + 1;
    var kind = KIND_ICON[s.kind] ? s.kind : 'other';
    var sec = el('section', 'hw-slide k-' + kind);
    sec.setAttribute('aria-label', s.title || ('Tarea ' + si));
    var head = el('div', 'hw-head');
    head.append(el('div', 'hw-ico', KIND_ICON[kind]), el('h2', '', s.title || ''));
    sec.appendChild(head);
    if (s.instructions) sec.appendChild(el('p', 'hw-instr', s.instructions));
    if (s.instructions_ru) sec.appendChild(el('p', 'hw-ru', s.instructions_ru));
    var blocks = el('div', 'hw-blocks');
    (s.blocks || []).forEach(function (b, bi) {
      var fn = R[b && b.type];
      if (!fn) { warn('unknown block type "' + (b && b.type) + '" on slide ' + si); return; }
      try { blocks.appendChild(fn(b, si, bi, s)); }
      catch (e) { warn('block ' + bi + ' on slide ' + si + ' failed: ' + e.message); }
    });
    sec.appendChild(blocks);
    sec.hidden = true;
    return sec;
  });

  /* cover */
  var cover = el('section', 'hw-cover');
  (function () {
    var snow = el('div', 'hw-snow');
    var flakes = ['❄', '✦', '❅', '·', '❄', '✧'];
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (var i = 0; i < 18; i++) {
      var f = el('i', '', flakes[i % flakes.length]);
      var size = 10 + Math.round(Math.random() * 16);
      f.style.left = (Math.random() * 100).toFixed(1) + '%';
      f.style.fontSize = size + 'px';
      f.style.setProperty('--o', (0.25 + Math.random() * 0.4).toFixed(2));
      f.style.setProperty('--dx', (Math.random() * 80 - 40).toFixed(0) + 'px');
      f.style.setProperty('--y', (Math.random() * 90).toFixed(0) + '%');
      f.style.animationDuration = (11 + Math.random() * 12).toFixed(1) + 's';
      f.style.animationDelay = (-Math.random() * 20).toFixed(1) + 's';
      if (reduce && i % 2) continue;
      snow.appendChild(f);
    }
    var inn = el('div', 'hw-cover-in');
    var logo = el('img', 'hw-cover-logo'); logo.src = KIT + 'logo.png'; logo.alt = 'Escuela Esperanza';
    inn.appendChild(logo);
    if (HW.subtitle) inn.appendChild(el('p', 'hw-cover-sub', esc(HW.subtitle)));
    inn.appendChild(el('h1', '', esc(HW.title || 'Deberes') + ''));
    if (HW.intro) inn.appendChild(el('div', 'hw-cover-intro', HW.intro));
    if (HW.intro_ru) inn.appendChild(el('p', 'hw-cover-ru', HW.intro_ru));
    var meta = el('div', 'hw-cover-meta');
    var nItems = engines.reduce(function (a, e) { return a + e.n; }, 0);
    meta.appendChild(el('span', '', N + (N === 1 ? ' pantalla' : ' pantallas')));
    if (engines.length) meta.appendChild(el('span', '', '✓ ' + nItems + ' respuestas con corrección'));
    if (sendTasks.length) meta.appendChild(el('span', '', '📲 ' + sendTasks.length + (sendTasks.length === 1 ? ' tarea' : ' tareas') + ' para enviar'));
    inn.appendChild(meta);
    var btns = el('div', 'hw-cover-btns');
    if (hasProgress()) {
      var last = Math.min(Math.max(S.last | 0, 1), N + 1);
      btns.append(btn('Continuar ▶', 'big', function () { go(last); }), btn('Empezar de nuevo', 'link', restart));
    } else {
      btns.appendChild(btn('Empezar ▶', 'big', function () { go(1); }));
    }
    inn.appendChild(btns);
    inn.appendChild(el('div', 'hw-cover-keys', matchMedia('(pointer: coarse)').matches ? 'Desliza ← → para pasar de pantalla' : 'Usa las flechas ← → del teclado'));
    cover.append(inn);
  })();

  var finalEl = el('section', 'hw-slide hw-final');
  finalEl.hidden = true;

  slides = [cover].concat(taskEls, [finalEl]);
  cover.hidden = true;
  slides.forEach(function (s) { main.appendChild(s); });

  // dots (desktop only, if not too many)
  if (N <= 24) {
    for (var d = 1; d <= N + 1; d++) {
      (function (i) {
        var dot = el('button', 'hw-dot');
        dot.type = 'button';
        dot.setAttribute('aria-label', i === N + 1 ? 'Resultado' : 'Pantalla ' + i);
        dot.addEventListener('click', function () { go(i); });
        dotsEl.appendChild(dot);
      })(d);
    }
  }

  /* ---------- final slide ---------- */
  function renderFinal() {
    var total = 0, ok = 0, unchecked = [];
    engines.forEach(function (e) { total += e.n; ok += e.ok(); if (!e.checked()) unchecked.push(e); });
    var pct = total ? ok / total : 0;
    var R0 = 84, C = 2 * Math.PI * R0;
    var head = pct >= 0.9 ? '¡Excelente! 🎉' : pct >= 0.7 ? '¡Muy bien! 👏' : pct >= 0.5 ? '¡Bien! Repasa los errores' : 'Sigue practicando 💪';
    if (!total) head = '¡Has terminado!';
    var h = '';
    if (total) {
      h += '<div class="hw-ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle class="bg" cx="100" cy="100" r="' + R0 + '"></circle>' +
        '<circle class="fg" cx="100" cy="100" r="' + R0 + '" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '"></circle></svg>' +
        '<div class="hw-ring-n"><b>' + ok + ' / ' + total + '</b><span>respuestas correctas</span></div></div>';
    }
    h += '<h2>' + head + '</h2>';
    h += '<p class="hw-final-sub">' + (unchecked.length ? 'Te ' + (unchecked.length === 1 ? 'queda 1 ejercicio' : 'quedan ' + unchecked.length + ' ejercicios') + ' sin comprobar' : '¡Felices vacaciones! ✨') + '</p>';
    finalEl.innerHTML = h;

    if (sendTasks.length) {
      var sendBox = el('div', 'hw-send hw-final-send');
      var allSent = sendTasks.every(function (t) { return S.send[t.key]; });
      sendBox.innerHTML = '<div class="hw-send-head"><div class="hw-send-ico">📲</div><div><h3>' +
        (RU1 ? (allSent ? 'Всё отправлено! Спасибо.' : 'Не забудьте отправить преподавателю в WhatsApp:')
            : (allSent ? '¡Todo enviado! Gracias.' : 'No olvides enviar a tu profesor/a por WhatsApp:')) + '</h3>' +
        (RU && !RU1 && !allSent ? '<p class="hw-send-ru">Не забудьте отправить преподавателю в WhatsApp:</p>' : '') + '</div></div>';
      var sl = el('div', 'hw-final-list');
      sendTasks.forEach(function (t) {
        var row = el('button', 'hw-final-row');
        row.type = 'button';
        var sent = !!S.send[t.key];
        row.innerHTML = '<span class="ico" style="background:var(--wa-bg)">' + (t.mode === 'audio' ? '🎙️' : '✍️') + '</span><span class="t">' + esc(t.title) + '</span><span class="s ' + (sent ? 'done' : 'todo') + '">' + (sent ? (RU1 ? '✓ отправлено' : '✓ enviado') : (RU1 ? 'не отправлено' : 'pendiente')) + '</span>';
        row.addEventListener('click', function () { go(t.slideIdx); });
        sl.appendChild(row);
      });
      sendBox.appendChild(sl);
      finalEl.appendChild(sendBox);
    }

    // per-slide scores
    var bySlide = {};
    engines.forEach(function (e) { var x = bySlide[e.slideIdx] = bySlide[e.slideIdx] || { ok: 0, n: 0, checked: true }; x.ok += e.ok(); x.n += e.n; if (!e.checked()) x.checked = false; });
    var keys = Object.keys(bySlide).map(Number).sort(function (a, b) { return a - b; });
    if (keys.length) {
      var list = el('div', 'hw-final-list');
      keys.forEach(function (si) {
        var s = HW.slides[si - 1], x = bySlide[si];
        var kind = KIND_ICON[s.kind] ? s.kind : 'other';
        var row = el('button', 'hw-final-row k-' + kind);
        row.type = 'button';
        var sc = !x.checked && x.ok === 0 ? '<span class="s todo">sin comprobar</span>' : '<span class="s' + (x.ok === x.n ? ' full' : '') + '">' + x.ok + ' / ' + x.n + '</span>';
        row.innerHTML = '<span class="ico">' + KIND_ICON[kind] + '</span><span class="t">' + esc(s.title || ('Pantalla ' + si)) + '</span>' + sc;
        row.addEventListener('click', function () { go(si); });
        list.appendChild(row);
      });
      finalEl.appendChild(list);
    }
    var again = el('div', 'hw-bar');
    again.style.justifyContent = 'center';
    again.appendChild(btn('↺ Empezar de nuevo', 'ghost', restart));
    finalEl.appendChild(again);

    var fg = finalEl.querySelector('.fg');
    if (fg) requestAnimationFrame(function () { requestAnimationFrame(function () { fg.style.strokeDashoffset = (C * (1 - pct)).toFixed(1); }); });
  }

  function restart() {
    if (!confirm('¿Borrar todas tus respuestas y empezar de nuevo?')) return;
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    S = { b: {}, send: {}, draft: {}, seen: {} };
    clearTimeout(saveTimer);
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    location.reload();
  }

  /* ---------- navigation ---------- */
  var cur = -1;
  function go(i, fromHash) {
    i = Math.max(0, Math.min(slides.length - 1, i | 0));
    if (i === cur) return;
    var back = i < cur;
    if (cur >= 0) {
      slides[cur].hidden = true;
      slides[cur].querySelectorAll('audio').forEach(function (a) { a.pause(); });
    }
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    cur = i;
    var s = slides[i];
    if (i === N + 1) renderFinal();
    s.classList.remove('from-left');
    if (back) s.classList.add('from-left');
    s.hidden = false;
    s.style.animation = 'none'; void s.offsetWidth; s.style.animation = '';
    document.body.classList.toggle('on-cover', i === 0);
    if (i > 0) { S.last = i; S.seen[i] = 1; save(); }
    window.scrollTo(0, 0);
    updateChrome();
    if (!fromHash) {
      var h = i === 0 ? location.pathname + location.search : '#' + i;
      try { history.replaceState(null, '', h); } catch (e) { /* file:// in some browsers */ }
    }
  }
  function updateChrome() {
    var isFinal = cur === N + 1;
    countEl.textContent = isFinal ? 'Resultado' : cur + ' / ' + N;
    barEl.style.width = (isFinal ? 100 : (cur / N) * 100) + '%';
    bPrev.disabled = cur === 0;
    bNext.hidden = isFinal;
    bNext.innerHTML = cur === N ? 'Ver resultado ▶' : 'Siguiente ▶';
    Array.prototype.forEach.call(dotsEl.children, function (d, k) {
      d.classList.toggle('cur', k + 1 === cur);
      d.classList.toggle('seen', !!S.seen[k + 1]);
    });
  }
  bPrev.addEventListener('click', function () { go(cur - 1); });
  bNext.addEventListener('click', function () { go(cur + 1); });

  function isField(t) {
    return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|AUDIO|VIDEO)$/.test(t.tagName));
  }
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (isField(e.target) || isField(document.activeElement)) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
  });

  // swipe: horizontal, quick, single finger, not in fields / horizontal scrollers / while zoomed or typing
  var sw = null;
  function inHScroller(t) {
    for (var n = t; n && n !== document.body && n.nodeType === 1; n = n.parentNode) {
      if (n.scrollWidth > n.clientWidth + 2) {
        var ox = getComputedStyle(n).overflowX;
        if (ox === 'auto' || ox === 'scroll') return true;
      }
    }
    return false;
  }
  document.addEventListener('touchstart', function (e) {
    sw = null;
    if (e.touches.length !== 1 || cur === 0) return;
    var t = e.target;
    if (isField(t) || isField(document.activeElement) || (t.closest && t.closest('.hw-pick, .hw-draft, .no-swipe'))) return;
    if (window.visualViewport && window.visualViewport.scale > 1.05) return;
    if (inHScroller(t)) return;
    var p = e.touches[0];
    sw = { x: p.clientX, y: p.clientY, t: Date.now() };
  }, { passive: true });
  document.addEventListener('touchmove', function (e) { if (sw && e.touches.length > 1) sw = null; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (!sw) return;
    var p = e.changedTouches[0], dx = p.clientX - sw.x, dy = p.clientY - sw.y, dt = Date.now() - sw.t;
    sw = null;
    var sel = window.getSelection && String(window.getSelection());
    if (sel) return;
    if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy) && dt < 800) go(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // hide bottom nav while the on-screen keyboard is likely open
  document.addEventListener('focusin', function (e) {
    if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'checkbox' && matchMedia('(pointer: coarse)').matches) document.body.classList.add('typing');
  });
  document.addEventListener('focusout', function () { document.body.classList.remove('typing'); });

  window.addEventListener('hashchange', function () {
    var m = location.hash.match(/^#(\d+)$/);
    go(m ? +m[1] : 0, true);
  });
  window.addEventListener('pagehide', function () { clearTimeout(saveTimer); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } });

  var m0 = location.hash.match(/^#(\d+)$/);
  go(m0 ? +m0[1] : 0, true);

  // tiny hook for tests / teachers
  window.HW_KIT = { go: go, state: function () { return S; }, engines: engines, key: KEY };
})();
