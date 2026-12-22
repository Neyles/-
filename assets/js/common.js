/* ==========================================================================
   Тренажёр ОГЭ — общие модули: навигация, localStorage, утилиты
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.OGE_DATA;
  var KEY = DATA.meta.storageKey;

  /* ---------------------------------------------------------------- */
  /* Хранилище прогресса                                               */
  /* ---------------------------------------------------------------- */

  var Store = {
    read: function () {
      try {
        var raw = localStorage.getItem(KEY);
        if (!raw) return Store.blank();
        var parsed = JSON.parse(raw);
        return Store.normalize(parsed);
      } catch (e) {
        return Store.blank();
      }
    },
    blank: function () {
      return { version: 1, answers: {}, results: {}, works: [], lastSection: null, updated: null };
    },
    normalize: function (obj) {
      if (!obj || typeof obj !== 'object') return Store.blank();
      return {
        version: 1,
        answers: obj.answers && typeof obj.answers === 'object' ? obj.answers : {},
        results: obj.results && typeof obj.results === 'object' ? obj.results : {},
        works: Array.isArray(obj.works) ? obj.works : [],
        lastSection: obj.lastSection || null,
        updated: obj.updated || null
      };
    },
    write: function (state) {
      state.updated = new Date().toISOString();
      try {
        localStorage.setItem(KEY, JSON.stringify(state));
      } catch (e) {
        /* переполнение хранилища или приватный режим — молча продолжаем */
      }
      return state;
    },
    available: function () {
      try {
        var t = '__oge_test__';
        localStorage.setItem(t, '1');
        localStorage.removeItem(t);
        return true;
      } catch (e) {
        return false;
      }
    },
    reset: function () {
      try { localStorage.removeItem(KEY); } catch (e) { /* noop */ }
    },

    /* --- ответы заданий --- */
    getAnswer: function (key) {
      return Store.read().answers[key] || '';
    },
    setAnswer: function (key, value) {
      var s = Store.read();
      if (value === '' || value === null || typeof value === 'undefined') {
        delete s.answers[key];
      } else {
        s.answers[key] = value;
      }
      Store.write(s);
    },
    getResult: function (key) {
      return Store.read().results[key] || null;
    },
    setResult: function (key, ok) {
      var s = Store.read();
      s.results[key] = !!ok;
      Store.write(s);
    },
    clearResult: function (key) {
      var s = Store.read();
      delete s.results[key];
      Store.write(s);
    },

    /* --- работы (письмо, устная часть) --- */
    saveWork: function (work) {
      var s = Store.read();
      work.id = work.id || 'w' + Date.now() + Math.floor(Math.random() * 1000);
      work.savedAt = new Date().toISOString();
      var replaced = false;
      for (var i = 0; i < s.works.length; i++) {
        if (s.works[i].id === work.id) {
          s.works[i] = work;
          replaced = true;
          break;
        }
      }
      if (!replaced) s.works.unshift(work);
      Store.write(s);
      return work;
    },
    deleteWork: function (id) {
      var s = Store.read();
      s.works = s.works.filter(function (w) { return w.id !== id; });
      Store.write(s);
    },
    getWorks: function (kind) {
      var s = Store.read();
      if (!kind) return s.works;
      return s.works.filter(function (w) { return w.kind === kind; });
    }
  };

  /* ---------------------------------------------------------------- */
  /* Шапка, подвал, шаблон                                             */
  /* ---------------------------------------------------------------- */

  var NAV = [
    { key: 'home', href: 'index.html', label: 'Главная' },
    { key: 'listening', href: 'section-listening.html', label: 'Аудирование' },
    { key: 'reading', href: 'section-reading.html', label: 'Чтение' },
    { key: 'grammar', href: 'section-grammar.html', label: 'Грамматика' },
    { key: 'word-formation', href: 'section-word-formation.html', label: 'Словообразование' },
    { key: 'vocabulary', href: 'section-vocabulary.html', label: 'Лексика' },
    { key: 'writing', href: 'section-writing.html', label: 'Письмо' },
    { key: 'speaking', href: 'section-speaking.html', label: 'Устная часть' }
  ];

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'text') node.textContent = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (typeof c === 'string') node.appendChild(document.createTextNode(c));
      else if (c) node.appendChild(c);
    });
    return node;
  }

  function totalAnswered() {
    var s = Store.read();
    var answered = Object.keys(s.answers).length;
    var results = Object.keys(s.results);
    var correct = 0;
    results.forEach(function (k) { if (s.results[k]) correct++; });
    return { answered: answered, checked: results.length, correct: correct };
  }

  function buildHeader(activeKey) {
    var header = document.getElementById('site-header');
    if (!header) return;
    header.innerHTML = '';

    var brand = el('a', { href: 'index.html', 'class': 'brand' }, [
      el('span', { 'class': 'brand-title', text: 'ОГЭ · Английский язык' }),
      el('span', { 'class': 'brand-sub', text: 'тренажёр открытого банка ФИПИ' })
    ]);

    var nav = el('nav', { 'class': 'main-nav', 'aria-label': 'Разделы ОГЭ' });
    var ul = el('ul');
    NAV.forEach(function (item) {
      var a = el('a', { href: item.href, text: item.label });
      if (item.key === activeKey) a.setAttribute('aria-current', 'page');
      ul.appendChild(el('li', null, [a]));
    });
    nav.appendChild(ul);

    var prog = totalAnswered();
    var meta = el('div', { 'class': 'header-meta' }, [
      el('span', { text: 'Формат КИМ ОГЭ, 35 письменных заданий' }),
      el('span', { 'class': 'progress-line' }, [
        el('span', { text: 'Проверено заданий: ' }),
        el('strong', { text: prog.checked + ' / 34' }),
        el('span', { text: ' · верно: ' }),
        el('strong', { text: String(prog.correct) })
      ])
    ]);

    var inner = el('div', { 'class': 'wrap header-inner' }, [brand, nav, meta]);
    header.appendChild(inner);
  }

  function buildFooter() {
    var footer = document.getElementById('site-footer');
    if (!footer) return;
    footer.innerHTML = '';
    var inner = el('div', { 'class': 'wrap footer-inner' }, [
      el('div', null, [
        el('p', { html: '<strong>Тренажёр ОГЭ по английскому языку</strong> — учебный проект, не сайт ФИПИ.' }),
        el('p', { text: 'Задания с пометкой «ФИПИ» приведены по демонстрационному варианту.' }),
        el('p', { text: 'Автор: Лазарева О.С.' })
      ]),
      el('nav', { 'aria-label': 'Ссылки в подвале' }, [
        el('ul', null, [
          el('li', null, [el('a', { href: 'index.html#how', text: 'Как заниматься' })]),
          el('li', null, [el('a', { href: 'index.html#structure', text: 'Структура варианта' })]),
          el('li', null, [el('a', { href: 'answers.html?section=listening&variant=1', text: 'Пример разбора' })])
        ])
      ])
    ]);
    footer.appendChild(inner);
  }

  /* ---------------------------------------------------------------- */
  /* Работа с URL                                                      */
  /* ---------------------------------------------------------------- */

  function param(name) {
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(window.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : null;
  }

  /* ---------------------------------------------------------------- */
  /* Проверка ответов                                                  */
  /* ---------------------------------------------------------------- */

  function normalize(value) {
    return String(value == null ? '' : value)
      .toLowerCase()
      .replace(/[’`´]/g, "'")
      .replace(/[.,;:!?]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function compact(value) {
    return normalize(value).replace(/[\s'-]/g, '');
  }

  function isCorrect(given, accept) {
    if (!accept || !accept.length) return false;
    var g = normalize(given);
    var gc = compact(given);
    if (!g) return false;
    for (var i = 0; i < accept.length; i++) {
      var a = normalize(accept[i]);
      if (g === a) return true;
      if (gc === compact(accept[i])) return true;
    }
    return false;
  }

  /* ---------------------------------------------------------------- */
  /* Сводный результат по разделам                                     */
  /* ---------------------------------------------------------------- */

  function sectionScore(sectionId, variantNum) {
    var section = DATA.getSection(sectionId);
    if (!section) return { got: 0, max: 0, checked: 0, total: 0 };
    var variant = DATA.getVariant(sectionId, variantNum || 1);
    var got = 0, max = 0, checked = 0, total = 0;
    (variant.questions || []).forEach(function (q) {
      var keys = [];
      if (q.kind === 'grid') {
        q.cells.forEach(function (c) { keys.push(String(c.no)); });
      } else if (q.kind === 'group') {
        q.items.forEach(function (it) { keys.push(String(it.no)); });
      } else if (q.kind === 'choice' || q.kind === 'text') {
        keys.push(String(q.no));
      }
      keys.forEach(function (n) {
        var res = Store.getResult(sectionId + '|' + variant.num + '|' + n);
        if (res !== null) {
          checked++;
          if (res) got++;
        }
        total++;
      });
      max += DATA.maxPoints(q);
    });
    return { got: got, max: max, checked: checked, total: total };
  }

  /* ---------------------------------------------------------------- */
  /* Общие помощники DOM                                               */
  /* ---------------------------------------------------------------- */

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function badge(text, cls) {
    return el('span', { 'class': 'badge ' + (cls || ''), text: text });
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      return d.toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  }

  function wordCount(text) {
    var t = String(text || '').trim();
    if (!t) return 0;
    return t.split(/\s+/).length;
  }

  window.OGE = {
    Store: Store,
    NAV: NAV,
    el: el,
    clear: clear,
    badge: badge,
    backLink: function (href, text) {
      return el('a', { href: href, 'class': 'back-link', text: text });
    },
    param: param,
    normalize: normalize,
    isCorrect: isCorrect,
    sectionScore: sectionScore,
    totalAnswered: totalAnswered,
    formatDate: formatDate,
    wordCount: wordCount,
    initChrome: function (activeKey) {
      buildHeader(activeKey);
      buildFooter();
      document.body.classList.add('is-ready');
    }
  };

  /* Автозапуск шапки и подвала на любой странице */
  document.addEventListener('DOMContentLoaded', function () {
    var key = document.body.getAttribute('data-nav') || '';
    window.OGE.initChrome(key);
    if (!window.OGE.Store.available()) {
      var warn = document.createElement('div');
      warn.className = 'notice warn wrap';
      warn.setAttribute('role', 'status');
      warn.textContent = 'Браузер запретил сохранение данных (приватный режим). Ответы не сохранятся после закрытия страницы.';
      var head = document.querySelector('.site-main');
      if (head) head.insertBefore(warn, head.firstChild);
    }
  });
}());
