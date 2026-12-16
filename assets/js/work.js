/* ==========================================================================
   Тренажёр ОГЭ — рабочие страницы письма и устной части
   writing-work.html?task=writing-1
   speaking-work.html?task=speaking-1
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.OGE_DATA;
  var U = window.OGE;
  var el = U.el;
  var Store = U.Store;

  var host = document.getElementById('work-root');
  if (!host) return;

  var kind = host.getAttribute('data-kind') || 'writing';
  var isWriting = kind === 'writing';
  var section = DATA.getSection(kind);
  var tasks = isWriting ? DATA.writingTasks : DATA.speakingTasks;
  var paramId = U.param('task');

  var current = tasks.filter(function (t) { return t.id === paramId; })[0] || tasks[0];

  var taskField = document.getElementById('work-task');
  var editor = document.getElementById('work-editor');
  var counter = document.getElementById('work-counter');
  var status = document.getElementById('work-status');
  var savedHost = document.getElementById('work-saved');
  var currentId = { value: null };

  /* ---------------------------------------------------------------- */
  /* Крошки и заголовок                                                */
  /* ---------------------------------------------------------------- */

  var crumb = document.getElementById('crumb');
  if (crumb) crumb.appendChild(U.backLink('section-' + kind + '.html', 'К разделу «' + section.title + '»'));

  var h1 = document.getElementById('work-title');
  if (h1) h1.textContent = isWriting ? 'Письмо · задание 35' : 'Устная часть · задания 1–3';

  var lead = document.getElementById('work-lead');
  if (lead) {
    lead.textContent = isWriting
      ? 'Электронное письмо личному другу по переписке. Автоматической проверки нет: работу можно сохранить, вернуться к ней позже и показать преподавателю.'
      : 'Чтение вслух, диалог-расспрос и монолог. Запишите план или полный текст ответа и сохраните работу, чтобы вернуться к ней позже.';
  }

  /* ---------------------------------------------------------------- */
  /* Выбор задания                                                     */
  /* ---------------------------------------------------------------- */

  function renderTaskField() {
    if (!taskField) return;
    U.clear(taskField);
    var select = el('select', {
      id: 'task-select',
      style: 'min-height:42px;padding:8px 12px;border:1px solid var(--line);border-radius:var(--radius);font-size:15px;background:#fff;color:var(--ink)'
    });
    tasks.forEach(function (t) {
      var opt = el('option', { value: t.id, text: t.label + ' — ' + t.title });
      if (t.id === current.id) opt.selected = true;
      select.appendChild(opt);
    });
    select.addEventListener('change', function () {
      window.location.href = window.location.pathname.split('/').pop() + '?task=' + select.value;
    });
    taskField.appendChild(el('label', { for: 'task-select', style: 'display:block;font-size:13px;color:var(--ink-soft);margin-bottom:4px', text: 'Задание' }));
    taskField.appendChild(select);
  }

  /* ---------------------------------------------------------------- */
  /* Письмо: стимул                                                    */
  /* ---------------------------------------------------------------- */

  function renderWritingTask() {
    var box = el('div');
    if (current.stub) {
      box.appendChild(el('div', {
        'class': 'notice warn',
        text: 'Задание 35 «' + current.label + '» — добавить из банка ФИПИ. Формулировка письма-стимула, вопросы друга и ключи будут заполнены из открытого банка.'
      }));
    }

    var mock = el('div', { 'class': 'email-mock' });
    var dl = el('dl');
    var head = el('div', { 'class': 'email-head' });
    [['From', current.from || '—'], ['To', current.to || '—'], ['Subject', current.subject || '—']].forEach(function (pair) {
      head.appendChild(el('dt', { text: pair[0] }));
      head.appendChild(el('dd', { text: pair[1] }));
    });
    dl.appendChild(head);
    var body = el('div', { 'class': 'email-body', text: current.stimulus });
    dl.appendChild(body);
    mock.appendChild(dl);
    box.appendChild(mock);

    var instruct = el('div', { 'class': 'card' }, [
      el('h3', { text: 'Задание' }),
      el('p', { text: current.task }),
      el('p', { html: '<strong>Write ' + current.words + ' words.</strong> ' + (current.questions && current.questions.length ? 'Ответьте на три вопроса друга: стилевое оформление (обращение, завершающая фраза, подпись) обязательно.' : '') })
    ]);
    if (current.questions && current.questions.length) {
      var ol = el('ol', { style: 'margin:8px 0 0;font-size:15px' });
      current.questions.forEach(function (q) { ol.appendChild(el('li', { text: q })); });
      instruct.appendChild(ol);
    }
    box.appendChild(instruct);
    return box;
  }

  function renderSpeakingTask() {
    var box = el('div');
    if (current.stub || !current.parts.length) {
      box.appendChild(el('div', {
        'class': 'notice warn',
        text: 'Задание «' + current.label + '» — добавить из банка ФИПИ. Тексты для чтения вслух, вопросы телефонного опроса и планы монолога будут добавлены из открытого банка.'
      }));
      return box;
    }

    current.parts.forEach(function (p) {
      var card = el('div', { 'class': 'card', style: 'margin-bottom:16px' }, [
        el('h3', { text: p.title }),
        el('p', { 'class': 'q-instruction', style: 'margin-bottom:12px', text: p.time })
      ]);
      if (p.audio) {
        var audioWrap = el('div', { 'class': 'audio-block' });
        audioWrap.appendChild(el('div', { 'class': 'audio-label', text: 'Аудиозапись задания' }));
        p.audio.forEach(function (src, i) {
          var aid = 'sound-' + p.no + '-' + i;
          audioWrap.appendChild(el('div', { 'class': 'audio-row' }, [
            el('label', { 'class': 'visually-hidden', for: aid, text: 'Аудиозапись задания ' + p.no }),
            el('audio', { id: aid, controls: 'controls', preload: 'metadata', src: src }),
            el('a', { 'class': 'audio-download', href: src, download: '', text: 'скачать' })
          ]));
        });
        card.appendChild(audioWrap);
      }
      if (p.text) {
        card.appendChild(el('p', { 'class': 'gap-text', text: p.text }));
      }
      if (p.intro) {
        card.appendChild(el('p', { text: p.intro }));
      }
      if (p.questions) {
        var ol = el('ol', { style: 'margin:8px 0 0;font-family:var(--font);font-size:16px' });
        p.questions.forEach(function (q) { ol.appendChild(el('li', { text: q })); });
        card.appendChild(ol);
      }
      if (p.topic) {
        card.appendChild(el('p', { 'class': 'q-prompt en', text: p.topic }));
        var ul = el('ul');
        (p.points || []).forEach(function (pt) { ul.appendChild(el('li', { text: pt })); });
        card.appendChild(ul);
        if (p.note) card.appendChild(el('p', { style: 'font-size:14px;color:var(--ink-muted)', text: p.note }));
      }
      box.appendChild(card);
    });
    return box;
  }

  /* ---------------------------------------------------------------- */
  /* Редактор и сохранение                                             */
  /* ---------------------------------------------------------------- */

  function draftKey() {
    return 'draft:' + kind + ':' + current.id;
  }

  function loadDraft() {
    if (!editor) return;
    var draft = Store.getAnswer(draftKey());
    if (draft) {
      editor.value = draft;
      setStatus('Черновик восстановлен из браузера. Не забудьте сохранить работу.');
    }
    updateCounter();
  }

  function setStatus(text, cls) {
    if (!status) return;
    status.textContent = text;
    status.className = 'feedback' + (cls ? ' ' + cls : '');
    status.hidden = !text;
  }

  function limits() {
    return isWriting ? { min: 90, target: 100, max: 132, ideal: '100–120' } : { min: 0, target: 0, max: 0, ideal: '' };
  }

  function updateCounter() {
    if (!counter || !editor) return;
    var words = U.wordCount(editor.value);
    var lim = limits();
    U.clear(counter);

    var left = el('span');
    left.innerHTML = 'Слов: <b>' + words + '</b>';
    counter.appendChild(left);

    if (isWriting) {
      var hint = words < lim.min
        ? 'меньше 90 слов — на экзамене работа получит 0 баллов'
        : words > lim.max
          ? 'больше 132 слов — проверяются только первые 120'
          : 'объём в норме (' + lim.ideal + ')';
      counter.appendChild(el('span', { text: hint }));
      counter.className = 'word-counter' + (words < lim.min ? ' is-low' : (words <= lim.max ? ' is-ok' : ''));
    } else {
      counter.appendChild(el('span', { text: 'Черновик ответа: план или полный текст' }));
      counter.className = 'word-counter';
    }
  }

  if (editor) {
    editor.addEventListener('input', function () {
      Store.setAnswer(draftKey(), editor.value);
      updateCounter();
      setStatus('');
    });
  }

  var saveBtn = document.getElementById('work-save');
  if (saveBtn) {
    saveBtn.addEventListener('click', function () {
      var text = editor ? editor.value.trim() : '';
      if (!text) {
        setStatus('Пустая работа не сохраняется. Введите текст ответа.', 'pending');
        if (editor) editor.focus();
        return;
      }
      var words = U.wordCount(text);
      var work = {
        id: currentId.value || null,
        kind: kind,
        taskId: current.id,
        taskLabel: (isWriting ? 'Задание 35 · ' : 'Устная часть · ') + current.label + ' — ' + current.title,
        words: words,
        text: text,
        preview: text.slice(0, 220)
      };
      var saved = Store.saveWork(work);
      currentId.value = saved.id;
      setStatus('Работа сохранена: ' + U.formatDate(saved.savedAt) + '.', 'ok');
      renderSaved();
      if (isWriting) {
        var lim = limits();
        if (words < lim.min) {
          setStatus('Работа сохранена, но объём меньше 90 слов — на экзамене такая работа не проверяется.', 'pending');
        }
      }
    });
  }

  var clearBtn = document.getElementById('work-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      if (!window.confirm('Очистить поле? Сохранённые работы останутся в списке.')) return;
      if (editor) { editor.value = ''; }
      Store.setAnswer(draftKey(), '');
      currentId.value = null;
      updateCounter();
      setStatus('Поле очищено.', '');
    });
  }

  /* ---------------------------------------------------------------- */
  /* Список сохранённых работ                                          */
  /* ---------------------------------------------------------------- */

  function renderSaved() {
    if (!savedHost) return;
    U.clear(savedHost);

    var works = Store.getWorks(kind);
    var head = el('div', { 'class': 'progress-meta' }, [
      el('span', { text: 'Сохранённые работы' }),
      el('strong', { text: String(works.length) })
    ]);
    savedHost.appendChild(head);

    if (!works.length) {
      savedHost.appendChild(el('div', { 'class': 'empty-state', text: 'Пока ничего не сохранено. Напишите ответ и нажмите «Сохранить работу».' }));
      return;
    }

    var list = el('ul', { 'class': 'saved-list' });
    works.forEach(function (w) {
      var li = el('li', null, [
        el('div', { 'class': 'sl-head' }, [
          el('span', { text: U.formatDate(w.savedAt) }),
          el('span', { text: w.words + ' сл.' })
        ]),
        el('div', { 'class': 'sl-title', text: w.taskLabel }),
        el('div', { 'class': 'sl-preview', text: w.preview || '' })
      ]);

      var actions = el('div', { 'class': 'sl-actions' });
      var openBtn = el('button', { type: 'button', 'class': 'btn ghost small', text: 'Открыть' });
      openBtn.addEventListener('click', function () {
        if (editor) {
          editor.value = w.text;
          Store.setAnswer(draftKey(), w.text);
          currentId.value = w.id;
          updateCounter();
          setStatus('Работа открыта в редакторе. Правки нужно сохранить заново.', '');
          editor.focus();
        }
      });
      var delBtn = el('button', { type: 'button', 'class': 'btn ghost small', text: 'Удалить' });
      delBtn.addEventListener('click', function () {
        if (!window.confirm('Удалить эту работу?')) return;
        Store.deleteWork(w.id);
        if (currentId.value === w.id) currentId.value = null;
        renderSaved();
        setStatus('Работа удалена.', '');
      });
      actions.appendChild(openBtn);
      actions.appendChild(delBtn);
      li.appendChild(actions);
      list.appendChild(li);
    });
    savedHost.appendChild(list);
  }

  /* ---------------------------------------------------------------- */
  /* Сборка                                                            */
  /* ---------------------------------------------------------------- */

  var taskHost = document.getElementById('work-task-card');
  if (taskHost) {
    taskHost.appendChild(isWriting ? renderWritingTask() : renderSpeakingTask());
  }

  renderTaskField();
  loadDraft();
  renderSaved();
}());
