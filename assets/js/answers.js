/* ==========================================================================
   Тренажёр ОГЭ — страница разбора (ответы после варианта)
   URL: answers.html?section=listening&variant=1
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

  var root = document.getElementById('answers-root');
  var crumb = document.getElementById('crumb');
  var title = document.getElementById('answers-title');
  var lead = document.getElementById('answers-lead');

  if (!section) {
    root.appendChild(el('div', { 'class': 'notice warn', text: 'Раздел не найден.' }));
    return;
  }

  var variant = DATA.getVariant(sectionId, variantNum);
  document.title = 'Разбор · ' + section.title + ' · ' + variant.label;

  if (crumb) crumb.appendChild(U.backLink('variant.html?section=' + sectionId + '&variant=' + variant.num, 'К варианту'));
  if (title) title.textContent = 'Разбор: ' + section.title + ', ' + variant.label.toLowerCase();
  if (lead) lead.textContent = 'Правильные ответы, ваши ответы и пояснения по каждому заданию. Баллы — первичные. К заданиям аудирования приложены аудиозаписи.';

  function key(no) { return sectionId + '|' + variant.num + '|' + no; }

  function collect() {
    var rows = [];
    (variant.questions || []).forEach(function (q) {
      if (q.kind === 'choice') {
        rows.push({
          no: String(q.no),
          short: q.prompt,
          given: Store.getAnswer(key(q.no)),
          accept: q.accept,
          answerText: q.accept[0] + ') ' + ((q.options.filter(function (o) { return o.v === q.accept[0]; })[0] || {}).t || ''),
          explain: q.explain,
          checked: Store.getResult(key(q.no)) !== null
        });
      } else if (q.kind === 'grid' || q.kind === 'group') {
        var cells = q.kind === 'grid' ? q.cells : q.items;
        cells.forEach(function (c, idx) {
          var accept = q.kind === 'grid' ? q.accept[c.no] : c.accept;
          rows.push({
            no: String(c.no),
            short: q.kind === 'grid' ? c.label : (c.before + ' … ' + c.after),
            given: Store.getAnswer(key(c.no)),
            accept: accept,
            answerText: accept[0],
            explain: q.kind === 'grid' ? (idx === 0 ? q.explain : '') : (c.explain || (idx === 0 ? q.explain : '')),
            checked: Store.getResult(key(c.no)) !== null,
            isGrid: q.kind === 'grid'
          });
        });
      }
    });
    return rows;
  }

  function renderSummary(rows) {
    var total = rows.length;
    var correct = 0, checked = 0, blank = 0;
    rows.forEach(function (r) {
      var res = Store.getResult(key(r.no));
      if (res !== null) checked++;
      if (res === true) correct++;
      if (!String(r.given).trim()) blank++;
    });

    var box = el('div', { 'class': 'result-headline' });
    box.appendChild(el('div', { 'class': 'result-score', html: correct + ' <small>из ' + total + ' ПБ</small>' }));

    var verdict = checked === 0 ? 'Работа не проверена' : (correct === total ? 'Все задания выполнены верно' : 'Есть ошибки — смотрите пояснения ниже');
    var text = el('div', { 'class': 'result-text' }, [
      el('p', { html: '<strong>' + section.title + ', ' + variant.label + '.</strong> ' + verdict + '.' }),
      el('p', {
        text: 'Проверено ' + checked + ' из ' + total + ' заданий, без ответа — ' + blank + '. ' +
          'Автоматическая проверка считает только совпадение с эталоном ФИПИ; развёрнутые ответы проверяет преподаватель.'
      })
    ]);
    box.appendChild(text);

    var actions = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap' }, [
      el('a', { 'class': 'btn small secondary', href: 'variant.html?section=' + sectionId + '&variant=' + variant.num, text: 'Вернуться к варианту' }),
      el('a', { 'class': 'btn small secondary', href: 'section-' + section.id + '.html', text: 'К разделу' })
    ]);
    box.appendChild(actions);

    if (checked === 0) {
      root.appendChild(el('div', {
        'class': 'notice',
        text: 'Вы ещё не нажимали «Проверить» в этом варианте. Ниже показаны эталонные ответы и ваши введённые ответы.'
      }));
    }
    root.appendChild(box);
  }

  function renderAudio() {
    var withAudio = (variant.questions || []).filter(function (q) { return q.audio && q.audio.length; });
    if (!withAudio.length) return;
    var wrap = el('div', { 'class': 'section', style: 'margin-bottom:28px' });
    wrap.appendChild(el('h2', { text: 'Аудиозаписи варианта' }));
    withAudio.forEach(function (q) {
      var block = el('div', { 'class': 'audio-block' }, [
        el('div', { 'class': 'audio-label', text: 'Задания ' + q.no })
      ]);
      (q.audioPending ? [] : q.audio).forEach(function (src, i) {
        block.appendChild(el('div', { 'class': 'audio-row' }, [
          el('span', { style: 'font-size:13px;color:var(--ink-muted);min-width:70px', text: (q.audio.length > 1 ? 'часть ' + (i + 1) : 'запись') }),
          el('audio', { controls: 'controls', preload: 'none', src: src }),
          el('a', { 'class': 'audio-download', href: src, download: '', text: 'скачать' })
        ]));
      });
      if (q.audioPending) {
        block.appendChild(el('p', { 'class': 'audio-hint', text: 'Запись этого блока ещё готовится, транскрипт — на странице варианта.' }));
      }
      wrap.appendChild(block);
    });
    root.appendChild(wrap);
  }

  function renderBreakdown(rows) {
    var list = el('ul', { 'class': 'review-list', style: 'list-style:none;margin:0;padding:0;border-top:1px solid var(--line)' });

    rows.forEach(function (r) {
      var res = Store.getResult(key(r.no));
      var given = String(r.given || '').trim();
      var ok = res === true;
      var pending = !r.isGrid && !given && res === null;

      var item = el('li', { 'class': 'review-item' });

      var head = el('div', { 'class': 'ri-head' }, [
        el('span', { 'class': 'ri-num', text: r.no }),
        el('span', { 'class': 'ri-question', text: r.short })
      ]);
      if (res === null) head.appendChild(el('span', { 'class': 'verdict pending', text: 'не проверено' }));
      else head.appendChild(el('span', { 'class': 'verdict ' + (ok ? 'ok' : 'err'), text: ok ? 'верно · 1 ПБ' : 'ошибка · 0 ПБ' }));
      item.appendChild(head);

      var answers = el('div', { 'class': 'ri-answers' }, [
        el('div', { html: 'Ваш ответ: <b>' + (given || '—') + '</b>' }),
        el('div', { html: 'Правильный ответ: <b>' + r.answerText + '</b>' })
      ]);
      item.appendChild(answers);

      if (r.explain) {
        item.appendChild(el('p', { 'class': 'ri-explain', text: r.explain }));
      }
      list.appendChild(item);
    });

    root.appendChild(list);
  }

  function renderSectionScores() {
    var wrap = el('div', { 'class': 'section', style: 'margin-top:36px' });
    wrap.appendChild(el('h2', { text: 'Баллы по разделам' }));

    var bars = el('div', { 'class': 'bars' });
    var totalGot = 0, totalMax = 0;

    DATA.sections.forEach(function (s) {
      if (s.answerType === 'long') {
        var works = Store.getWorks(s.id).length;
        var row = el('div', { 'class': 'bar-row' }, [
          el('span', { text: s.title }),
          el('span', { 'class': 'bar-track' }, [el('span', { style: 'width:' + (works ? '100%' : '0') + '%' })]),
          el('span', { 'class': 'bar-value', text: works ? works + ' раб.' : '0' })
        ]);
        bars.appendChild(row);
        return;
      }
      var sc = U.sectionScore(s.id, 1);
      totalGot += sc.got;
      totalMax += sc.max;
      var pct = sc.max ? Math.round(sc.got / sc.max * 100) : 0;
      bars.appendChild(el('div', { 'class': 'bar-row' }, [
        el('span', { text: s.title }),
        el('span', { 'class': 'bar-track' }, [el('span', { style: 'width:' + pct + '%' })]),
        el('span', { 'class': 'bar-value', text: sc.got + ' / ' + sc.max })
      ]));
    });

    wrap.appendChild(bars);
    wrap.appendChild(el('p', {
      style: 'margin-top:14px;font-size:14px;color:var(--ink-muted)',
      text: 'Сумма по проверенным разделам (вариант 1): ' + totalGot + ' из ' + totalMax + ' ПБ. Письмо и устная часть оцениваются экспертом по критериям, поэтому в сумму автоматических баллов не входят.'
    }));
    root.appendChild(wrap);
  }

  /* Рендер */
  var rows = collect();

  if (!rows.length) {
    root.appendChild(el('div', { 'class': 'notice warn', text: 'В этом варианте пока нет проверяемых заданий — добавьте их из открытого банка ФИПИ.' }));
    return;
  }

  renderSummary(rows);
  renderAudio();
  renderBreakdown(rows);
  renderSectionScores();
}());
