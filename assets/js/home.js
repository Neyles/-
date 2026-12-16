/* ==========================================================================
   Тренажёр ОГЭ — главная страница
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.OGE_DATA;
  var U = window.OGE;
  var el = U.el;
  var Store = U.Store;

  var root = document.getElementById('home-root') || document.querySelector('.site-main');
  if (!root) return;

  /* --- Список разделов --- */
  var sectionsGrid = el('div', { 'class': 'grid cols-4' });
  DATA.sections.forEach(function (s) {
    var sc = s.answerType === 'long'
      ? { got: 0, max: 0, checked: 0, total: 0 }
      : U.sectionScore(s.id, 1);
    var card = el('a', { 'class': 'section-card', href: 'section-' + s.id + '.html' }, [
      el('span', { 'class': 'card-eyebrow', text: 'Задания ' + s.numbers }),
      el('h3', { text: s.title }),
      el('p', { text: s.summary }),
      el('span', { 'class': 'card-foot' }, [
        el('span', { text: 'до ' + s.maxScore + ' ПБ' }),
        el('span', {
          text: s.answerType === 'long'
            ? (Store.getWorks(s.id).length ? 'работ сохранено: ' + Store.getWorks(s.id).length : 'сохранение работ')
            : 'проверено: ' + sc.checked + ' / ' + sc.total
        })
      ])
    ]);
    sectionsGrid.appendChild(card);
  });
  var sectionsHost = document.getElementById('home-sections');
  if (sectionsHost) sectionsHost.appendChild(sectionsGrid);

  /* --- Кнопка «Начать вариант» и быстрый переход --- */
  var startBtn = document.getElementById('start-variant');
  if (startBtn) {
    startBtn.setAttribute('href', 'variant.html?section=listening&variant=1');
  }

  /* --- Прогресс на главной --- */
  var p = U.totalAnswered();
  var totalTasks = 34; /* задания 1–34 проверяются автоматически */
  var host = document.getElementById('home-progress');
  if (host) {
    var pct = Math.round(p.checked / totalTasks * 100);
    host.appendChild(el('div', { 'class': 'progress-meta' }, [
      el('span', { text: 'Автоматически проверяемых заданий пройдено' }),
      el('strong', { text: p.checked + ' / ' + totalTasks })
    ]));
    host.appendChild(el('div', { 'class': 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(pct), 'aria-label': 'Прогресс по проверяемым заданиям' }, [
      el('span', { style: 'width:' + pct + '%' })
    ]));
    host.appendChild(el('p', { style: 'margin-top:10px;font-size:14px;color:var(--ink-muted)', text: 'Верных ответов: ' + p.correct + '. Письмо и устная часть сохраняются отдельно: ' + (Store.getWorks('writing').length + Store.getWorks('speaking').length) + ' работ.' }));
  }

  /* --- Таблица структуры --- */
  var tbody = document.getElementById('structure-body');
  if (tbody) {
    DATA.structure.forEach(function (row) {
      tbody.appendChild(el('tr', null, [
        el('td', null, [el('a', { href: 'section-' + row.section + '.html', text: row.label })]),
        el('td', { text: row.numbers }),
        el('td', { 'class': 'num', text: row.shared ? row.points + '*' : String(row.points) }),
        el('td', { text: row.time })
      ]));
    });
    tbody.appendChild(el('tr', { 'class': 'is-total' }, [
      el('td', { text: 'Итого' }),
      el('td', { text: '1–35 + устная часть' }),
      el('td', { 'class': 'num', text: '68' }),
      el('td', { text: '120 мин + 15 мин' })
    ]));
  }

  /* --- Последние сохранённые работы --- */
  var worksHost = document.getElementById('home-works');
  if (worksHost) {
    var works = Store.getWorks().slice(0, 3);
    if (!works.length) {
      worksHost.appendChild(el('div', { 'class': 'empty-state', text: 'Сохранённых работ пока нет. Напишите письмо или запишите ответ устной части — работа появится здесь.' }));
    } else {
      var list = el('ul', { 'class': 'saved-list' });
      works.forEach(function (w) {
        list.appendChild(el('li', null, [
          el('div', { 'class': 'sl-head' }, [
            el('span', { text: w.kind === 'writing' ? 'Письмо' : 'Устная часть' }),
            el('span', { text: U.formatDate(w.savedAt) })
          ]),
          el('div', { 'class': 'sl-title', text: w.taskLabel || 'Работа' }),
          el('div', { 'class': 'sl-preview', text: w.preview || '' })
        ]));
      });
      worksHost.appendChild(list);
      worksHost.appendChild(el('p', { style: 'margin-top:12px' }, [
        el('a', { href: 'writing-work.html', text: 'Открыть работы по письму' }),
        el('span', { text: ' · ' }),
        el('a', { href: 'speaking-work.html', text: 'Открыть работы по устной части' })
      ]));
    }
  }
}());
