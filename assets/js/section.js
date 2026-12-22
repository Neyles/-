/* ==========================================================================
   Тренажёр ОГЭ — страница раздела
   Определяет раздел по data-section у <main>
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.OGE_DATA;
  var U = window.OGE;
  var el = U.el;
  var Store = U.Store;

  var host = document.getElementById('section-root');
  if (!host) return;

  var sectionId = host.getAttribute('data-section');
  var section = DATA.getSection(sectionId);
  if (!section) {
    host.appendChild(el('div', { 'class': 'notice warn', text: 'Раздел не найден.' }));
    return;
  }

  /* Заголовок страницы */
  document.title = section.title + ' — Тренажёр ОГЭ по английскому языку';

  var crumb = document.getElementById('crumb');
  if (crumb) crumb.appendChild(U.backLink('index.html', 'На главную'));

  var h1 = document.getElementById('section-title');
  if (h1) h1.textContent = section.title;

  var eyebrow = document.getElementById('section-eyebrow');
  if (eyebrow) eyebrow.textContent = 'Раздел · задания ' + section.numbers + ' · до ' + section.maxScore + ' первичных баллов';

  var lead = document.getElementById('section-lead');
  if (lead) lead.textContent = section.summary;

  /* Описание раздела */
  var desc = document.getElementById('section-description');
  if (desc) {
    section.description.forEach(function (text) {
      desc.appendChild(el('p', { text: text }));
    });
    if (section.answerType === 'short') {
      desc.appendChild(el('p', {
        'class': 'notice',
        text: 'Краткий ответ проверяется сразу после нажатия «Проверить». Регистр, лишние пробелы и апострофы при проверке нормализуются.'
      }));
    } else {
      desc.appendChild(el('p', {
        'class': 'notice',
        text: 'Результат за письмо и устную часть в тренажёре не выставляется: сверяйтесь с критериями ФИПИ или показывайте работу преподавателю.'
      }));
    }
  }

  /* Показатели */
  var facts = document.getElementById('section-facts');
  if (facts) {
    var sc = section.answerType === 'long' ? null : U.sectionScore(section.id, 1);
    facts.appendChild(el('div', null, [el('dt', { text: 'Задания' }), el('dd', { text: section.numbers })]));
    facts.appendChild(el('div', null, [el('dt', { text: 'Максимум' }), el('dd', { html: section.maxScore + ' <small>ПБ</small>' })]));
    facts.appendChild(el('div', null, [el('dt', { text: 'Время' }), el('dd', { style: 'font-size:16px', text: section.time })]));
    facts.appendChild(el('div', null, [
      el('dt', { text: 'Прогресс' }),
      el('dd', {
        style: 'font-size:16px',
        text: sc ? (sc.checked + ' / ' + sc.total + ' проверено') : (Store.getWorks(section.id).length + ' работ')
      })
    ]));
  }

  /* Типы заданий */
  var typesHost = document.getElementById('section-types');
  if (typesHost) {
    var list = el('ul', { 'class': 'task-list' });
    section.types.forEach(function (t) {
      list.appendChild(el('li', null, [
        el('span', { 'class': 'task-no', text: t.code }),
        el('span', { 'class': 'task-body' }, [
          el('h3', { text: t.title }),
          el('p', { text: t.desc }),
          el('span', { 'class': 'task-tags' }, [el('span', { 'class': 'badge', text: t.points })])
        ]),
        el('span', { 'class': 'task-action' }, [
          el('a', {
            'class': 'btn small secondary',
            href: section.answerType === 'long'
              ? section.workPage
              : 'variant.html?section=' + section.id + '&variant=1',
            text: section.answerType === 'long' ? 'К заданию' : 'Тренировать'
          })
        ])
      ]));
    });
    typesHost.appendChild(list);
  }

  /* Варианты */
  var variantsHost = document.getElementById('section-variants');
  if (variantsHost) {
    var picker = el('div', { 'class': 'variant-picker' });
    var pickerLabel = el('label', { 'for': 'variant-number', text: 'Перейти к варианту №' });
    var pickerSelect = el('select', { id: 'variant-number', 'aria-label': 'Выберите номер варианта' });
    section.variants.forEach(function (v) {
      pickerSelect.appendChild(el('option', { value: String(v.num), text: String(v.num) }));
    });
    var pickerButton = el('button', { type: 'button', 'class': 'btn small', text: 'Открыть вариант' });
    pickerButton.addEventListener('click', function () {
      var chosen = section.variants.filter(function (v) { return String(v.num) === pickerSelect.value; })[0];
      if (!chosen) return;
      if (section.answerType === 'long') {
        window.location.href = (section.workPage || 'writing-work.html') + '?task=' + encodeURIComponent(chosen.id);
      } else {
        window.location.href = 'variant.html?section=' + encodeURIComponent(section.id) + '&variant=' + encodeURIComponent(chosen.num);
      }
    });
    picker.appendChild(pickerLabel);
    picker.appendChild(pickerSelect);
    picker.appendChild(pickerButton);
    variantsHost.appendChild(picker);

    var vlist = el('ul', { 'class': 'variant-list' });
    section.variants.forEach(function (v) {
      var isLong = section.answerType === 'long';
      var sc = isLong ? null : U.sectionScore(section.id, v.num);
      var real = !!(v.real || v.questions && v.questions.some(function (q) { return q.kind !== 'stub'; }));

      var actions = el('span', { 'class': 'v-actions' });
      if (isLong) {
        actions.appendChild(el('a', {
          'class': 'btn small secondary',
          href: (section.workPage || 'writing-work.html') + '?task=' + v.id,
          text: real ? 'Открыть задание' : 'Добавить из банка ФИПИ'
        }));
      } else {
        actions.appendChild(el('a', {
          'class': 'btn small',
          href: 'variant.html?section=' + section.id + '&variant=' + v.num,
          text: real ? 'Начать' : 'Открыть'
        }));
        actions.appendChild(el('a', {
          'class': 'btn small secondary',
          href: 'answers.html?section=' + section.id + '&variant=' + v.num,
          text: 'Разбор'
        }));
      }

      var metaBits = [];
      if (!real) {
        metaBits.push('вариант не наполнен — добавить из банка ФИПИ');
      } else if (v.source === 'trainer') {
        metaBits.push('тренировочный вариант по образцу КИМ');
      } else if (isLong) {
        metaBits.push('формулировка ФИПИ');
      } else {
        metaBits.push(DATA.variantMax(v) + ' ПБ за вариант');
      }

      vlist.appendChild(el('li', null, [
        el('span', { 'class': 'v-name', text: v.label }),
        el('span', { 'class': 'v-desc', text: metaBits.join(' · ') }),
        real && sc ? el('span', { 'class': 'badge', text: 'проверено ' + sc.checked + '/' + sc.total }) : null,
        !real ? el('span', { 'class': 'badge stub', text: 'заглушка' }) : null,
        actions
      ]));
    });
    variantsHost.appendChild(vlist);

    if (section.workPage) {
      variantsHost.appendChild(el('p', { style: 'margin-top:14px' }, [
        el('a', { href: section.workPage, text: section.workPageLabel }),
        el('span', { text: '. Там же список сохранённых работ.' })
      ]));
    }
  }

  /* Навигация по разделам */
  var nav = document.getElementById('section-nav');
  if (nav) {
    var idx = DATA.sections.indexOf(section);
    var prev = DATA.sections[idx - 1];
    var next = DATA.sections[idx + 1];
    if (prev) nav.appendChild(el('a', { href: 'section-' + prev.id + '.html', text: '← ' + prev.title }));
    else nav.appendChild(el('a', { href: 'index.html', text: '← На главную' }));
    if (next) nav.appendChild(el('a', { href: 'section-' + next.id + '.html', text: next.title + ' →' }));
    else nav.appendChild(el('a', { href: 'index.html', text: 'На главную →' }));
  }
}());
