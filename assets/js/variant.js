/* ==========================================================================
   Тренажёр ОГЭ — страница варианта (прорешивание)
   URL: variant.html?section=listening&variant=1
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.OGE_DATA;
  var U = window.OGE;
  var el = U.el;
  var Store = U.Store;

  var sectionId = U.param('section') || 'listening';
  var variantNum = U.param('variant') || '1';
  var section = DATA.getSection(sectionId);

  var main = document.getElementById('run-root');
  var topbar = document.getElementById('run-topbar');
  var aside = document.getElementById('run-aside');

  if (!section) {
    main.appendChild(el('div', { 'class': 'notice warn', text: 'Раздел не найден. Вернитесь на главную страницу и выберите раздел.' }));
    return;
  }

  var variant = DATA.getVariant(sectionId, variantNum);
  var state = { total: 0, filled: 0 };

  /* Ключи ответов */
  function key(no) { return sectionId + '|' + variant.num + '|' + no; }
  function anchor(no) { return 'q-' + String(no).replace(/[–—\s]+/g, '-'); }

  /* ---------------------------------------------------------------- */
  /* Шапка страницы                                                    */
  /* ---------------------------------------------------------------- */

  document.title = section.title + ' · ' + variant.label + ' — Тренажёр ОГЭ';
  var crumb = document.getElementById('crumb');
  if (crumb) {
    crumb.appendChild(U.backLink('section-' + section.id + '.html', 'К разделу «' + section.title + '»'));
  }

  var h1 = document.getElementById('run-title');
  if (h1) h1.textContent = variant.label + ' · ' + section.title;

  var lead = document.getElementById('run-lead');
  if (lead) {
    lead.textContent = 'Задания ' + section.numbers + '. ' + variant.note + '. Максимум за вариант — ' +
      DATA.variantMax(variant) + ' баллов. Краткие ответы проверяются сразу после ввода.';
  }

  /* ---------------------------------------------------------------- */
  /* Рендер заданий                                                    */
  /* ---------------------------------------------------------------- */

  function numLabel(no) {
    var single = String(no).indexOf('–') === -1 && String(no).indexOf('-') === -1;
    return (single ? 'Задание ' : 'Задания ') + no;
  }

  function renderStub(q) {
    return el('section', { 'class': 'question', id: anchor(q.no) }, [
      el('div', { 'class': 'q-head' }, [
        el('span', { 'class': 'q-num', text: q.no === '—' ? 'Пустой вариант' : numLabel(q.no) }),
        el('span', { 'class': 'q-type', text: q.typeCode || '' }),
        U.badge('добавить из банка ФИПИ', 'stub')
      ]),
      el('p', { 'class': 'q-prompt', text: q.title }),
      el('p', { 'class': 'notice warn', text: q.note + '. Формулировка задания, ключи и пояснение будут добавлены из открытого банка ФИПИ.' })
    ]);
  }

  function renderChoice(q) {
    var fieldset = el('fieldset', { 'class': 'choices', style: 'border:0;padding:0;margin:0' });
    var legend = el('legend', { 'class': 'visually-hidden', text: 'Варианты ответа на задание ' + q.no });
    fieldset.appendChild(legend);
    var name = 'q' + String(q.no).replace(/[^\w]/g, '');

    q.options.forEach(function (opt) {
      var input = el('input', { type: 'radio', name: name, value: opt.v, id: name + '-' + opt.v });
      var saved = Store.getAnswer(key(q.no));
      if (saved === opt.v) input.checked = true;
      var label = el('label', { for: name + '-' + opt.v }, [input, el('span', { text: opt.v + ') ' + opt.t })]);
      input.addEventListener('change', function () {
        Store.setAnswer(key(q.no), opt.v);
        Store.clearResult(key(q.no));
        resetFeedback(q.no);
        updateProgress();
      });
      fieldset.appendChild(label);
    });

    var wrap = el('section', { 'class': 'question', id: anchor(q.no) }, [
      el('div', { 'class': 'q-head' }, [
        el('span', { 'class': 'q-num', text: numLabel(q.no) }),
        el('span', { 'class': 'q-type', text: q.typeCode }),
        U.badge('1 балл', 'fipi')
      ]),
      el('p', { 'class': 'q-instruction', text: q.instruction })
    ]);
    if (q.audio) {
      wrap.appendChild(audioPlayer(q.audio, q.audioPending
        ? 'Аудиозапись задания готовится — доступен транскрипт'
        : 'Прослушайте запись к заданиям 1–4: каждый текст читает другой голос', q.audioPending));
    }
    wrap.appendChild(el('p', { 'class': 'q-prompt en', text: q.prompt }));
    wrap.appendChild(fieldset);
    if (q.script) wrap.appendChild(scriptDetails(q.script));
    wrap.appendChild(feedbackNode(q.no));
    wrap.appendChild(checkRow(q, [String(q.no)]));
    return wrap;
  }

  /* Плеер аудиозаписи (один или несколько файлов) */
  function audioPlayer(sources, label, pending) {
    var wrap = el('div', { 'class': 'audio-block' }, [
      el('div', { 'class': 'audio-label', text: label || 'Аудиозапись задания' })
    ]);
    if (pending) {
      wrap.appendChild(el('p', { 'class': 'audio-hint', style: 'margin:0 0 8px', text: 'Запись этого блока ещё готовится. Пока пользуйтесь транскриптом ниже: он соответствует официальному тексту ФИПИ.' }));
    }
    (pending ? [] : (sources || [])).forEach(function (src, i) {
      var id = 'audio-' + Math.random().toString(36).slice(2, 9);
      wrap.appendChild(el('div', { 'class': 'audio-row' }, [
        el('label', { 'class': 'visually-hidden', for: id, text: 'Аудиозапись ' + (i + 1) }),
        el('audio', { id: id, controls: 'controls', preload: 'metadata', src: src }),
        el('a', { 'class': 'audio-download', href: src, download: '', text: 'скачать' })
      ]));
    });
    if (!pending) {
      wrap.appendChild(el('p', { 'class': 'audio-hint', text: 'На экзамене запись звучит дважды без остановки. Здесь её можно слушать сколько нужно.' }));
    }
    return wrap;
  }

  function scriptDetails(text) {
    var det = el('details', { style: 'margin-top:14px;font-size:14px;color:var(--ink-muted)' });
    det.appendChild(el('summary', { text: 'Текст аудиозаписи (транскрипт)' }));
    det.appendChild(el('p', { style: 'margin:8px 0 0;color:var(--ink-soft)', text: text }));
    return det;
  }

  function renderGrid(q) {
    var isMatch = q.gridStyle === 'match';
    var cellsWrap;

    if (isMatch) {
      cellsWrap = el('div', { 'class': 'match-grid' });
      q.cells.forEach(function (c) {
        var id = 'g-' + anchor(q.no) + '-' + c.no;
        var input = el('input', {
          type: 'text',
          id: id,
          inputmode: 'numeric',
          maxlength: '2',
          'aria-label': 'Ответ к тексту ' + c.no,
          value: Store.getAnswer(key(c.no)) || ''
        });
        bindInput(input, c.no);
        cellsWrap.appendChild(el('div', { 'class': 'match-cell' }, [
          el('label', { for: id, text: c.label }),
          input
        ]));
      });
    } else {
      cellsWrap = el('table', { 'class': 'table-answers' });
      var thead = el('thead');
      thead.appendChild(el('tr', null, [
        el('th', { scope: 'col', text: '№' }),
        el('th', { scope: 'col', text: 'Утверждение / пункт' }),
        el('th', { scope: 'col', text: 'Ответ' })
      ]));
      var tbody = el('tbody');
      q.cells.forEach(function (c) {
        var id = 'g-' + anchor(q.no) + '-' + c.no;
        var input = el('input', {
          type: 'text',
          id: id,
          'class': 'answer',
          autocomplete: 'off',
          'aria-label': 'Ответ на задание ' + c.no,
          value: Store.getAnswer(key(c.no)) || ''
        });
        bindInput(input, c.no);
        tbody.appendChild(el('tr', null, [
          el('td', { text: c.no }),
          el('td', { text: c.label }),
          el('td', { 'class': 'cell-input' }, [input])
        ]));
      });
      cellsWrap.appendChild(thead);
      cellsWrap.appendChild(tbody);
    }

    var wrap = el('section', { 'class': 'question', id: anchor(q.no) }, [
      el('div', { 'class': 'q-head' }, [
        el('span', { 'class': 'q-num', text: numLabel(q.no) }),
        el('span', { 'class': 'q-type', text: q.typeCode }),
        U.badge(q.cells.length + ' баллов', 'fipi')
      ]),
      el('p', { 'class': 'q-instruction', text: q.instruction })
    ]);

    if (q.audio) {
      var label = q.audioPending
        ? 'Аудиозапись задания ' + q.no + ' готовится — доступен транскрипт'
        : 'Аудиозапись задания ' + q.no;
      wrap.appendChild(audioPlayer(q.audio, label, q.audioPending));
    }

    if (q.pool) {
      var pool = el('ol', { style: 'margin:0 0 14px;padding-left:1.4em;font-family:var(--font);font-size:16px' });
      q.pool.forEach(function (p) { pool.appendChild(el('li', { text: p })); });
      wrap.appendChild(pool);
    }

    if (q.passage) {
      var pass = el('div', { 'class': 'gap-text', style: 'margin-bottom:16px' });
      if (q.passageTitle) pass.appendChild(el('h3', { text: q.passageTitle }));
      q.passage.split('\n\n').forEach(function (par) {
        pass.appendChild(el('p', { text: par }));
      });
      wrap.appendChild(pass);
    }

    wrap.appendChild(cellsWrap);
    if (q.gridStyle === 'table' && String(q.no).indexOf('13') === 0) {
      wrap.appendChild(el('p', {
        'class': 'notice',
        text: 'Записывайте цифру: 1 — True, 2 — False, 3 — Not stated. Можно ввести и слово: true / false / not stated.'
      }));
    }
    if (q.script) wrap.appendChild(scriptDetails(q.script));
    wrap.appendChild(feedbackNode(q.no));
    wrap.appendChild(checkRow(q, q.cells.map(function (c) { return String(c.no); })));
    return wrap;
  }

  function renderGroup(q) {
    var rows = el('div', { 'class': 'gap-list' });
    q.items.forEach(function (it) {
      var id = 'i-' + anchor(q.no) + '-' + it.no;
      var input = el('input', {
        type: 'text',
        id: id,
        'class': 'answer',
        autocomplete: 'off',
        spellcheck: 'false',
        'aria-label': 'Ответ на задание ' + it.no,
        value: Store.getAnswer(key(it.no)) || ''
      });
      bindInput(input, it.no);
      rows.appendChild(el('div', { 'class': 'stem-row', id: 'row-' + it.no, style: 'grid-template-columns:28px minmax(0,1fr) 200px 110px' }, [
        el('span', { 'class': 'stem-no', text: String(it.no) }),
        el('span', { 'class': 'stem' }, [
          el('span', { text: it.before }),
          el('span', { 'class': 'gap-mark', text: ' ______ ' }),
          el('span', { text: it.after })
        ]),
        el('span', null, [
          el('label', { for: id, 'class': 'visually-hidden', text: 'Ответ на задание ' + it.no }),
          input
        ]),
        el('span', { 'class': 'stem-word', style: 'text-align:right', text: it.clue })
      ]));
    });

    var wrap = el('section', { 'class': 'question', id: anchor(q.no) }, [
      el('div', { 'class': 'q-head' }, [
        el('span', { 'class': 'q-num', text: numLabel(q.no) }),
        el('span', { 'class': 'q-type', text: q.typeCode }),
        U.badge(q.items.length + ' баллов', 'fipi')
      ]),
      el('p', { 'class': 'q-instruction', text: q.instruction })
    ]);
    if (q.passageTitle) wrap.appendChild(el('h3', { text: q.passageTitle }));
    wrap.appendChild(rows);
    wrap.appendChild(feedbackNode(q.no));
    wrap.appendChild(checkRow(q, q.items.map(function (it) { return String(it.no); })));
    return wrap;
  }

  function bindInput(input, no) {
    input.addEventListener('input', function () {
      Store.setAnswer(key(no), input.value.trim());
      Store.clearResult(key(no));
      input.classList.remove('ok', 'err');
      resetFeedback(no);
      updateProgress();
    });
    input.addEventListener('blur', function () {
      input.value = input.value.trim();
    });
  }

  /* Обратная связь по одной позиции */
  function feedbackNode(no) {
    return el('p', { 'class': 'feedback', id: 'fb-' + anchor(no), hidden: 'hidden' });
  }
  function resetFeedback(no) {
    var fb = document.getElementById('fb-' + anchor(no));
    if (fb) { fb.hidden = true; fb.className = 'feedback'; fb.textContent = ''; }
    var card = document.getElementById(anchor(no));
    if (card) card.classList.remove('is-checked', 'ok', 'err', 'pending');
    Array.prototype.forEach.call(document.querySelectorAll('[data-for="' + anchor(no) + '"]'), function (n) {
      n.classList.remove('ok', 'err');
    });
  }

  /* Строка с кнопкой «Проверить» */
  function checkRow(q, nos) {
    var row = el('div', { 'class': 'btn-row' });
    var btn = el('button', { type: 'button', 'class': 'btn small', text: 'Проверить', 'aria-label': 'Проверить ' + numLabel(q.no).toLowerCase() });
    btn.addEventListener('click', function () { checkQuestion(q, nos, btn); });
    row.appendChild(btn);

    var reset = el('button', { type: 'button', 'class': 'btn ghost small', text: 'Сбросить' });
    reset.addEventListener('click', function () {
      nos.forEach(function (no) {
        Store.setAnswer(key(no), '');
        Store.clearResult(key(no));
        var item = document.getElementById(anchor(no));
        if (!item) return;
      });
      nos.forEach(function (no) {
        var inp = document.querySelector('[data-no="' + no + '"]');
        if (inp) { inp.value = ''; inp.classList.remove('ok', 'err'); }
      });
      resetFeedback(q.no);
      updateProgress();
    });
    row.appendChild(reset);

    row.appendChild(el('span', { 'class': 'spacer' }));
    var next = el('button', { type: 'button', 'class': 'btn secondary small', text: 'Следующее задание →' });
    next.addEventListener('click', function () {
      var cards = Array.prototype.slice.call(document.querySelectorAll('.question'));
      var idx = cards.indexOf(document.getElementById(anchor(q.no)));
      var target = cards[idx + 1];
      if (!target) {
        window.location.href = 'answers.html?section=' + sectionId + '&variant=' + variant.num;
        return;
      }
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var first = target.querySelector('input[type="text"], input[type="radio"]');
      if (first) first.focus({ preventScroll: true });
    });
    row.appendChild(next);

    /* выделение всех полей группы после проверки — удобно исправить ответ */
    if (nos.length > 1) {
      btn.addEventListener('click', function () {
        var firstWrong = nos.filter(function (n) { return Store.getResult(key(n)) === false; })[0];
        if (firstWrong) setTimeout(function () { selectAll(firstWrong); }, 60);
      });
    }
    return row;
  }

  /* ---------------------------------------------------------------- */
  /* Проверка                                                          */
  /* ---------------------------------------------------------------- */

  function selectAll(no) {
    var input = document.querySelector('[data-no="' + no + '"]');
    if (input) { input.focus(); input.select(); }
  }

  function checkQuestion(q, nos, btn) {
    var correct = 0;
    var answered = 0;

    nos.forEach(function (no) {
      var value = Store.getAnswer(key(no));
      var accept;
      if (q.kind === 'grid') accept = q.accept[no];
      else if (q.kind === 'group') accept = (q.items.filter(function (i) { return String(i.no) === no; })[0] || {}).accept;
      else accept = q.accept;

      if (String(value).trim() !== '') answered++;

      var ok = U.isCorrect(value, accept);
      if (ok) correct++;
      Store.setResult(key(no), ok);

      /* подсветка поля */
      var input = document.querySelector('[data-no="' + no + '"]');
      if (input) {
        input.classList.remove('ok', 'err');
        if (String(value).trim() !== '') input.classList.add(ok ? 'ok' : 'err');
        input.setAttribute('aria-invalid', ok ? 'false' : 'true');
      }
      if (q.kind === 'choice') {
        var cardEl = document.getElementById(anchor(q.no));
        var labels = cardEl ? cardEl.querySelectorAll('.choices label') : [];
        Array.prototype.forEach.call(labels, function (lb) {
          var rad = lb.querySelector('input');
          if (!rad) return;
          lb.classList.remove('is-correct', 'is-wrong');
          if (accept.indexOf(rad.value) !== -1) lb.classList.add('is-correct');
          else if (rad.checked) lb.classList.add('is-wrong');
        });
      }
    });

    var card = document.getElementById(anchor(q.no));
    var fb = document.getElementById('fb-' + anchor(q.no));
    var max = nos.length;

    if (fb) {
      fb.hidden = false;
      fb.innerHTML = '';
      if (answered === 0) {
        fb.className = 'feedback pending';
        fb.textContent = 'Ответ не введён. Введите ответ и нажмите «Проверить».';
        if (card) { card.classList.remove('ok', 'err'); card.classList.add('is-checked', 'pending'); }
      } else if (correct === max) {
        fb.className = 'feedback ok';
        fb.appendChild(el('strong', { text: 'Верно. ' + correct + ' из ' + max + ' баллов.' }));
        if (q.explain) fb.appendChild(el('span', { 'class': 'explain', text: q.explain }));
        if (card) { card.classList.remove('err', 'pending'); card.classList.add('is-checked', 'ok'); }
      } else {
        fb.className = 'feedback err';
        var text = 'Набрано ' + correct + ' из ' + max + ' баллов. ';
        if (q.kind === 'choice') text += 'Посмотрите на выделенный вариант ответа.';
        else if (q.kind === 'grid' && max > 1) text += 'Сверьте каждую позицию: подсвечены неверные и пустые поля.';
        else if (q.kind === 'group') text += 'Проверьте формы слов в подсвеченных строках.';
        else text += 'Проверьте написание ответа.';
        fb.appendChild(el('strong', { text: text }));
        if (q.explain) fb.appendChild(el('span', { 'class': 'explain', text: q.explain }));
        if (card) { card.classList.remove('ok', 'pending'); card.classList.add('is-checked', 'err'); }
      }
    }

    updateProgress();
  }

  /* ---------------------------------------------------------------- */
  /* Прогресс и карта заданий                                          */
  /* ---------------------------------------------------------------- */

  function numbers() {
    return DATA.variantNumbers(variant);
  }

  function updateProgress() {
    var nums = numbers();
    var checked = 0, filled = 0, correct = 0;
    nums.forEach(function (n) {
      var res = Store.getResult(key(n));
      if (res !== null) { checked++; if (res) correct++; }
      if (String(Store.getAnswer(key(n)) || '').trim() !== '') filled++;
    });

    var pct = nums.length ? Math.round(checked / nums.length * 100) : 0;
    var bar = document.getElementById('run-progress-bar');
    if (bar) bar.style.width = pct + '%';
    var cnt = document.getElementById('run-progress-count');
    if (cnt) cnt.textContent = checked + ' из ' + nums.length + ' проверено · ' + correct + ' верно';
    var fill = document.getElementById('run-filled');
    if (fill) fill.textContent = filled + ' / ' + nums.length;

    /* карта */
    nums.forEach(function (n) {
      var a = document.querySelector('.qmap a[data-no="' + n + '"]');
      if (!a) return;
      var res = Store.getResult(key(n));
      a.removeAttribute('data-result');
      a.setAttribute('data-filled', String(Store.getAnswer(key(n)) || '').trim() !== '' ? '1' : '0');
      if (res === true) a.setAttribute('data-result', 'ok');
      if (res === false) a.setAttribute('data-result', 'err');
      a.setAttribute('aria-label', 'Задание ' + n + (res === true ? ', верно' : res === false ? ', ошибка' : ''));
    });
  }

  function buildAside() {
    if (!aside) return;
    U.clear(aside);
    aside.appendChild(el('h2', { text: 'Задания варианта' }));
    var map = el('div', { 'class': 'qmap' });

    if (!variant.questions || !variant.questions.length) {
      aside.appendChild(el('p', { text: 'Вариант пока не наполнен.' }));
      return;
    }

    numbers().forEach(function (n) {
      var target = anchor(n);
      var exists = document.getElementById(target);
      if (!exists) {
        map.appendChild(el('span', { 'class': 'is-locked', text: n }));
      } else {
        map.appendChild(el('a', { href: '#' + target, 'data-no': n, text: n }));
      }
    });
    aside.appendChild(map);

    var legend = el('div', { 'class': 'qmap-legend' }, [
      el('div', { html: '<i class="filled"></i>ответ введён' }),
      el('div', { html: '<i class="ok"></i>проверено, верно' }),
      el('div', { html: '<i class="err"></i>проверено, ошибка' })
    ]);
    aside.appendChild(legend);

    var block = el('div', { 'class': 'aside-block' }, [
      el('h2', { text: 'Вариант' }),
      el('div', { 'class': 'score-mini' }, [el('span', { text: 'Заполнено' }), el('b', { id: 'run-filled', text: '0 / ' + numbers().length })]),
      el('div', { 'class': 'score-mini' }, [el('span', { text: 'Максимум баллов' }), el('b', { text: String(DATA.variantMax(variant)) })])
    ]);
    aside.appendChild(block);

    var actions = el('div', { 'class': 'aside-block' });
    var checkAll = el('button', { type: 'button', 'class': 'btn secondary small', style: 'width:100%;margin-bottom:8px', text: 'Проверить весь вариант' });
    checkAll.addEventListener('click', function () {
      (variant.questions || []).forEach(function (q) {
        if (q.kind === 'choice') checkQuestion(q, [String(q.no)]);
        else if (q.kind === 'grid') checkQuestion(q, q.cells.map(function (c) { return String(c.no); }));
        else if (q.kind === 'group') checkQuestion(q, q.items.map(function (it) { return String(it.no); }));
      });
    });
    actions.appendChild(checkAll);
    var toAnswers = el('a', {
      'class': 'btn small',
      href: 'answers.html?section=' + sectionId + '&variant=' + variant.num,
      style: 'width:100%;margin-bottom:8px',
      text: 'Открыть разбор'
    });
    actions.appendChild(toAnswers);
    var resetAll = el('button', { type: 'button', 'class': 'btn ghost small', style: 'width:100%', text: 'Очистить ответы варианта' });
    resetAll.addEventListener('click', function () {
      if (!window.confirm('Удалить все ответы этого варианта?')) return;
      numbers().forEach(function (n) { Store.setAnswer(key(n), ''); Store.clearResult(key(n)); });
      window.location.reload();
    });
    actions.appendChild(resetAll);
    aside.appendChild(actions);
  }

  /* ---------------------------------------------------------------- */
  /* Сборка страницы                                                   */
  /* ---------------------------------------------------------------- */

  function buildTopbar() {
    if (!topbar) return;
    var inner = el('div', { 'class': 'wrap topbar-inner' }, [
      el('span', { 'class': 'topbar-title', text: section.title + ' · ' + variant.label }),
      el('div', { 'class': 'topbar-progress' }, [
        el('div', { 'class': 'progress', role: 'progressbar', 'aria-label': 'Прогресс проверки', 'aria-valuemin': '0', 'aria-valuemax': '100' }, [
          el('span', { id: 'run-progress-bar' })
        ])
      ]),
      el('span', { 'class': 'topbar-count', id: 'run-progress-count', text: '0 из 0 проверено' })
    ]);
    topbar.appendChild(inner);
  }

  function buildPager() {
    var pager = el('div', { 'class': 'q-pager' });
    pager.appendChild(el('a', { 'class': 'btn secondary', href: 'section-' + section.id + '.html', text: 'К разделу' }));
    pager.appendChild(el('a', { 'class': 'btn', href: 'answers.html?section=' + sectionId + '&variant=' + variant.num, text: 'Показать разбор' }));
    return pager;
  }

  function build() {
    buildTopbar();

    var list = el('div', { 'class': 'question-list' });

    if (!variant.questions.length) {
      list.appendChild(el('div', { 'class': 'notice warn', text: 'Этот вариант пока не наполнен. Добавьте задания из открытого банка ФИПИ.' }));
    }

    variant.questions.forEach(function (q) {
      var node;
      if (q.kind === 'stub') node = renderStub(q);
      else if (q.kind === 'choice') node = renderChoice(q);
      else if (q.kind === 'grid') node = renderGrid(q);
      else if (q.kind === 'group') node = renderGroup(q);
      if (node) list.appendChild(node);
    });

    /* Проставляем data-no для подсветки полей */
    Array.prototype.forEach.call(list.querySelectorAll('input[type="text"]'), function (inp) {
      var id = inp.id || '';
      var parts = id.split('-');
      var no = parts[parts.length - 1];
      inp.setAttribute('data-no', no);
    });
    Array.prototype.forEach.call(list.querySelectorAll('.question'), function (card) {
      card.setAttribute('data-for', card.id);
    });

    main.appendChild(list);
    main.appendChild(buildPager());

    buildAside();
    updateProgress();
  }

  build();
}());
