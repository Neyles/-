/* ==========================================================================
   Тренажёр ОГЭ по английскому языку — данные сайта
   Задания 1-35 и устная часть: реальные формулировки из демонстрационного
   варианта ОГЭ (ФИПИ). Всё остальное — заглушки с пометкой вида задания.
   ========================================================================== */

(function () {
  'use strict';

  var DATA = {};

  DATA.meta = {
    title: 'Тренажёр ОГЭ по английскому языку',
    totalPrimary: 68,
    writtenPrimary: 53,
    oralPrimary: 15,
    writtenTasks: 35,
    oralTasks: 3,
    storageKey: 'oge-english-trainer-v1'
  };

  /* Разбивка первичных баллов по разделам (спецификация КИМ ОГЭ) */
  DATA.structure = [
    { section: 'listening',      label: 'Аудирование',       numbers: '1–11',  points: 15, time: '30 мин' },
    { section: 'reading',        label: 'Чтение',            numbers: '12–19', points: 13, time: '30 мин' },
    { section: 'grammar',        label: 'Грамматика',        numbers: '20–28', points: 9,  time: '~15 мин' },
    { section: 'word-formation', label: 'Словообразование',  numbers: '29–34', points: 6,  time: '~15 мин' },
    { section: 'vocabulary',     label: 'Лексика',           numbers: '29–34', points: 6,  time: '~10 мин', shared: true },
    { section: 'writing',        label: 'Письмо',            numbers: '35',    points: 10, time: '30 мин' },
    { section: 'speaking',       label: 'Устная часть',      numbers: '1–3',   points: 15, time: '15 мин' }
  ];

  /* ------------------------------------------------------------------ */
  /* Заглушки                                                            */
  /* ------------------------------------------------------------------ */

  function stub(no, typeCode, title, note) {
    return {
      no: no,
      typeCode: typeCode,
      kind: 'stub',
      title: title,
      note: note || 'Добавить из банка ФИПИ',
      points: 0
    };
  }

  function stubVariant(sectionId, num) {
    return {
      id: sectionId + '-' + num,
      num: num,
      label: 'Вариант ' + num,
      note: 'Наполняется: задания добавляются из открытого банка ФИПИ',
      questions: [{ kind: 'stub', no: '—', typeCode: 'весь раздел', title: 'Вариант ' + num + ' ещё не наполнен', note: 'Добавить из банка ФИПИ', points: 0 }]
    };
  }

  /* ------------------------------------------------------------------ */
  /* 1. АУДИРОВАНИЕ                                                      */
  /* ------------------------------------------------------------------ */

  var listeningDemo = {
    id: 'listening-1',
    num: 1,
    label: 'Вариант 1',
    note: 'Демонстрационный вариант ОГЭ (ФИПИ), задания 1–11',
    questions: [
      {
        no: 1,
        typeCode: 'Задания 1–4 · понимание запрашиваемой информации',
        kind: 'choice',
        instruction: 'Вы услышите четыре коротких текста, обозначенных буквами A–D. Запишите цифру 1, 2 или 3, соответствующую выбранному варианту ответа.',
        audio: ['assets/audio/l1-t1.m4a'],
        prompt: 'The hiking instructor advises the hikers on …',
        options: [
          { v: '1', t: 'how to cook food on a fire.' },
          { v: '2', t: 'what to wear on the hiking trip.' },
          { v: '3', t: 'how to find the way through the forest.' }
        ],
        accept: ['2'],
        explain: 'Инструктор говорит об одежде: «don’t go with bare legs… Wear comfortable jeans or sport trousers». О еде он лишь просит не брать её много, как развести костёр и найти дорогу — не обсуждается.',
        script: 'Hi, everyone! I’d like to give you some advice on our hiking holiday. Tomorrow, I’ll be waiting for you at the railway station at 8 am. It’s hot… but, anyway, don’t go with bare legs. Our route goes through bushes and rocky hills. Wear comfortable jeans or sport trousers – if you don’t want your legs to be scratched and mosquito-bitten. Do not forget water, but don’t take much food. We’ll be taking breaks at places equipped with barbeques where we can enjoy baked and grilled food.'
      },
      {
        no: 2,
        typeCode: 'Задания 1–4 · понимание запрашиваемой информации',
        kind: 'choice',
        instruction: 'Запишите цифру 1, 2 или 3, соответствующую выбранному варианту ответа.',
        audio: ['assets/audio/l1-t2.m4a'],
        prompt: 'What present does Mary suggest buying for their mother?',
        options: [
          { v: '1', t: 'A pot plant.' },
          { v: '2', t: 'An umbrella.' },
          { v: '3', t: 'A cherry cake.' }
        ],
        accept: ['1'],
        explain: 'Мэри нашла «a large indoor plant in a ceramic pot» — большой комнатный цветок в керамическом горшке. Торт она уже заказала, а зонт ей не понравился из-за «awful flower print».',
        script: 'Hi, Steve! It’s Mary. I’ve already ordered a cherry cake for mum’s birthday so don’t worry about it. Now I’m in the shopping centre looking for a present for mum. From both of us. I’ve found nothing except a large indoor plant in a ceramic pot. At first, I wanted to buy her an umbrella, but they all had an awful flower print, which I think she won’t like. As for the green plant – she’s always liked things like that. If you agree, I’ll pay and order the delivery. Bye!'
      },
      {
        no: 3,
        typeCode: 'Задания 1–4 · понимание запрашиваемой информации',
        kind: 'choice',
        instruction: 'Запишите цифру 1, 2 или 3, соответствующую выбранному варианту ответа.',
        audio: ['assets/audio/l1-t3.m4a'],
        prompt: 'Nancy doesn’t want to participate in the family business because …',
        options: [
          { v: '1', t: 'she is allergic to cats.' },
          { v: '2', t: 'she doesn’t like animals.' },
          { v: '3', t: 'she’s chosen another profession.' }
        ],
        accept: ['3'],
        explain: 'Нэнси говорит: «I’ve always dreamed of a career in professional sports». Аллергия на животных у её сестры, а животных Нэнси как раз любит.',
        script: 'Max: You are always busy at weekends, Nancy. What’s wrong? — Nancy: Nothing, Max. I just have to help my mum in her vet clinic. They are doing some renovations there. — Max: Oh, yeah. A small family business always requires time and effort! Are you going to work as a vet too? Together with your mum? — Nancy: She’d be happy! My sister is allergic to cats, dogs and whatever. So, I’m mum’s only hope of taking over the clinic which she’s so proud of. But… — Max: Don’t tell me you don’t like animals! — Nancy: Of course, I do! But I’ve always dreamed of a career in professional sports, which can’t be combined with running a clinic.'
      },
      {
        no: 4,
        typeCode: 'Задания 1–4 · понимание запрашиваемой информации',
        kind: 'choice',
        instruction: 'Запишите цифру 1, 2 или 3, соответствующую выбранному варианту ответа.',
        audio: ['assets/audio/l1-t4.m4a'],
        prompt: 'What are Alice and Ron going to have for lunch?',
        options: [
          { v: '1', t: 'Pancakes.' },
          { v: '2', t: 'Spaghetti.' },
          { v: '3', t: 'Sandwiches.' }
        ],
        accept: ['2'],
        explain: 'Блинчики приготовить нельзя — нет яиц и молока. Рон всегда рад спагетти «three times a day», Алиса тоже выбирает спагетти.',
        script: 'Alice: It’s almost lunch time. Are you hungry, Ron? — Ron: No, Alice, not really. Though I wouldn’t mind some pancakes with strawberry jam. — Alice: I wouldn’t mind pancakes either but sorry – we’ve got neither eggs nor milk to make them. What we can make is either spaghetti or sandwiches with ham and cheese. — Ron: You know what I’ll choose, don’t you? — Alice: Oh, yeah! I know that you’re happy to eat spaghetti three times a day. Ok. I’ll have it too, so as not to cook anything else.'
      },
      {
        no: '5',
        typeCode: 'Задание 5 · понимание основного содержания',
        kind: 'grid',
        gridStyle: 'match',
        instruction: 'Вы готовите тематическую радиопередачу с высказываниями пяти разных людей A–E. Подберите к каждому высказыванию соответствующую ему по содержанию рубрику из списка 1–6. Используйте каждую рубрику только один раз. В списке есть одна лишняя рубрика.',
        audio: [
          'assets/audio/l1-s-a.m4a',
          'assets/audio/l1-s-b.m4a',
          'assets/audio/l1-s-c.m4a',
          'assets/audio/l1-s-d.m4a',
          'assets/audio/l1-s-e.m4a'
        ],
        pool: [
          'I avoid these kinds of films',
          'I choose wisely',
          'I dislike cinemas',
          'I find cinemas expensive',
          'I learn from these films',
          'I recommend this film'
        ],
        cells: [
          { no: 'A', label: 'A' },
          { no: 'B', label: 'B' },
          { no: 'C', label: 'C' },
          { no: 'D', label: 'D' },
          { no: 'E', label: 'E' }
        ],
        accept: { A: ['3'], B: ['2'], C: ['6'], D: ['1'], E: ['4'] },
        explain: 'A — «I dislike cinemas»: говорящему мешает поведение зрителей в зале. B — «I choose wisely»: он читает рецензии критиков и советуется с друзьями. C — «I recommend this film»: «It is absolutely essential to watch it at least once». D — «I avoid these kinds of films»: не смотрит хорроры и боевики. E — «I find cinemas expensive»: не готов платить за билет и снеки. Лишняя рубрика — «I learn from these films».',
        script: 'Speaker A: Don’t get me wrong, I love watching films on a big screen, but the rest of the experience is pretty awful… someone next to you has a bag of popcorn… they start chewing loudly… they talk on their cell phones through the entire movie. — Speaker B: Personally, I always read the official reviews on the Internet… Apart from that, I rely on my friends’ opinions… — Speaker C: I am sure that it is one of the most celebrated films in the entire history of filmmaking… It is absolutely essential to watch it at least once. — Speaker D: I don’t watch horror films… You’ll never see me watching an action film, either. — Speaker E: I don’t like going to the cinema… I can’t make myself pay for a ticket, and spend that much money on snacks.'
      },
      {
        no: '6–11',
        typeCode: 'Задания 6–11 · заполнение таблицы',
        kind: 'grid',
        gridStyle: 'table',
        instruction: 'Прослушайте интервью и занесите данные в таблицу. Вы можете вписать не более одного слова (без артиклей) из прозвучавшего текста. Числа записывайте буквами.',
        audio: ['assets/audio/l1-part3.m4a'],
        audioPending: true,
        cells: [
          { no: '6', label: 'Current job' },
          { no: '7', label: 'Number of jobs he/she has done' },
          { no: '8', label: 'The foreign language he/she speaks' },
          { no: '9', label: 'Hobby' },
          { no: '10', label: 'The musical instrument he/she plays' },
          { no: '11', label: 'Regular sports activity' }
        ],
        accept: {
          '6': ['librarian'],
          '7': ['twelve'],
          '8': ['chinese'],
          '9': ['travelling', 'traveling'],
          '10': ['piano'],
          '11': ['jogging']
        },
        explain: '6 — «I work there. I’m a librarian». 7 — «This is my twelfth job». 8 — «The language I learned in college was Chinese». 9 — «I like travelling. It’s my real hobby». 10 — «But I play the piano». 11 — «I go jogging… I jog almost every evening».',
        script: 'Interviewer: I see that you’ve just left the library. Do you often go there to borrow books? — Respondent: In fact… I was in the library for a different reason. I work there. I’m a librarian. — Interviewer: Have you ever worked in any other places? — Respondent: Of course. I’ve worked as a waitress, a secretary, an office manager and whatever! This is my twelfth job, in fact. — Interviewer: Can I ask you about the foreign languages you speak? — Respondent: Of course. The language I learned in college was Chinese. And I’m still learning it… — Interviewer: What is your hobby? — Respondent: I like travelling. It’s my real hobby. — Interviewer: Can you play any traditional musical instruments? — Respondent: Do you mean the Chinese bamboo flute? No! But I play the piano. Well enough. — Interviewer: And what about sports? What do you do to keep fit? — Respondent: I go jogging. I would like to go swimming but there’s no swimming pool nearby, so I jog almost every evening.'
      }
    ]
  };

  /* ------------------------------------------------------------------ */
  /* 2. ЧТЕНИЕ                                                           */
  /* ------------------------------------------------------------------ */

  var readingThamesText = [
    'Three friends Alan, Tom and Martin decided to run 184 miles along the most famous British river – from the beginning of the Thames down to its mouth, where the river runs into the sea.',
    'Their preparations for the marathon didn’t take long and they set out. It was not easy to find the place marked on the map as the official source of the river Thames. In reality, it was an old stone under a big tree. Surprisingly, there was practically no water at the source, just a small pit. However, at the end of the first day they came to a narrow stream running under a wooden bridge.',
    'The runners were lucky with the weather; it was cool and bright for the whole week. Soft winds blew and the sun shone. In spite of the weather, the start of the marathon was not very promising. On the first day, Martin accidentally fell over a tree root and hurt his foot. In addition to that, Alan said he had damaged his rucksack during their preparation. However, the friends went on running.',
    'They passed lovely houses and some wonderful nature. The Thames had grown from a small river into a strong stream. Hypnotised by the view of the river, Tom missed the path and fell into the mud. Cold and angry, he was a real trouble the first day. In the evening, the runners reached the point where the river became possible to navigate. The friends were so tired that they stopped at a cheap hotel for food, drink and sleep.',
    'The second day they ran along arched stone bridges and through forty-five river locks, each one having its own history. The runners stopped at the first lock to take a photo by the 19th century statue of Old Father Thames. The other locks and the bridges, dating from the 13th century, could have told much about British royal families, writers and inventors, battles and victories. So the runners spent the second day exploring the locks and the old bridges and taking photos.',
    'The next few days Alan, Tom and Martin ran through quiet and peaceful places in Oxfordshire. The calm river occupied all their thoughts and they left their troubles behind them. They spent nights at small Bed-and-Breakfasts with unusual foreign guests who were discovering the old British towns, castles and churches.',
    'Closer to London the Thames changed its character. It became wide and busy with numerous boats and ships. The banks were full of grand houses with green lawns, street markets and modern walkways.',
    'On the seventh day the runners followed the river as it cut the capital in two. The friends made their way past famous London sights such as The Tower, The London Eye and Greenwich.',
    'Finally the friends got to The Thames Barrier, where the river ran into the sea. The marathon was over.'
  ].join('\n\n');

  var readingDemo = {
    id: 'reading-1',
    num: 1,
    label: 'Вариант 1',
    note: 'Демонстрационный вариант ОГЭ (ФИПИ), задания 12–19',
    questions: [
      {
        no: '12',
        typeCode: 'Задание 12 · понимание основного содержания',
        kind: 'grid',
        gridStyle: 'match',
        instruction: 'Вы проводите информационный поиск в ходе выполнения проектной работы. Определите, в каком из текстов A–F содержатся ответы на интересующие вас вопросы 1–7. Один из вопросов останется без ответа. Занесите ответы в таблицу.',
        pool: [
          'What goods were made from the plant, the symbol of Scotland?',
          'What is the national sporting event of the country?',
          'What endangered plants grow in the Scottish Highlands?',
          'What plant brings luck and success?',
          'What is the stereotype of Scotland like?',
          'Why is Scotland an attractive place for those who love sports?',
          'What is the modern profile of Scotland like?'
        ],
        cells: [
          { no: 'A', label: 'A' },
          { no: 'B', label: 'B' },
          { no: 'C', label: 'C' },
          { no: 'D', label: 'D' },
          { no: 'E', label: 'E' },
          { no: 'F', label: 'F' }
        ],
        passageTitle: 'Тексты A–F',
        passage: [
          'A. Thanks to television and films, Scotland is often seen by the rest of the world as a magical country, a land of misty mountains and the home of a lake creature called Nessie. This is the image most people have in mind. The truth, however, is completely different from the way the world thinks of Scotland. You may be surprised to find out that most Scots live in the lowlands and don’t believe in Nessie.',
          'B. Scotland is much more than green hills and picturesque valleys. It’s dynamic and cosmopolitan, with a colourful history of invention and innovation. It’s the home of big businesses and a centre of new medical and scientific development. Each year, it hosts the world’s biggest contemporary arts festivals.',
          'C. Scottish heather, a small bush with flowers, is the floral symbol of the country. The colour of the flowers usually varies from purple to lilac, but they can also be white. In the past, the Scots believed that they would never be captured by enemies and would win victories if they wore white heather. Today, when getting married, girls add white heather to bouquets to bring fortune to their family.',
          'D. Heather has grown in Scotland as far back as its history goes. It is an essential thing for any household. Famous heather honey is rich in minerals, and was traditionally used in medicinal drinks. Traditionally dried heather was used to make perfumes, and the tough stems were used to make ropes. On many of the northern Scottish islands, heather was used in the construction of houses.',
          'E. Scotland is an excellent destination for open-air activities all year round. Its lakes and coastline are ideal for boating and rowing and have some of the best sea-kayaking in the world. The rivers are perfect for fishing and the mountains are wonderful for hill climbing and skiing. Scotland is also good for walkers. You can enjoy easy family walks or more difficult mountain hikes.',
          'F. The history of Scotland is rich in armed conflicts. The Scots have always valued physical power and the skills needed for battle and survival. That’s why the Highland Games were very popular. They date back to long before Scotland’s written history. The Games are still held today and include the athletic competitions in their original form as well as dancing contests. Traditional bagpipe music accompanies all the events.'
        ].join('\n\n'),
        accept: { A: ['5'], B: ['7'], C: ['4'], D: ['1'], E: ['6'], F: ['2'] },
        explain: 'A — «What is the stereotype of Scotland like?» (образ «a magical country» и Несси). B — «What is the modern profile of Scotland like?» (современная Шотландия: бизнес, наука, фестивали). C — «What plant brings luck and success?» (white heather в букетах невест). D — «What goods were made from the plant, the symbol of Scotland?» (перфюм, верёвки, дома, мёд). E — «Why is Scotland an attractive place for those who love sports?» (озёра, реки, горы). F — «What is the national sporting event of the country?» (Highland Games). Вопрос об исчезающих растениях остаётся без ответа.'
      },
      {
        no: '13–19',
        typeCode: 'Задания 13–19 · понимание запрашиваемой информации',
        kind: 'grid',
        gridStyle: 'table',
        instruction: 'Прочитайте текст. Определите, какие из утверждений 13–19 соответствуют содержанию текста (1 – True), какие не соответствуют (2 – False) и о чём в тексте не сказано, то есть на основании текста нельзя дать ни положительного, ни отрицательного ответа (3 – Not stated).',
        passageTitle: 'Running the Thames',
        passage: readingThamesText,
        cells: [
          { no: '13', label: 'There was a natural mark which indicated the start of the river Thames.' },
          { no: '14', label: 'During the marathon the weather was fine.' },
          { no: '15', label: 'After the accident with Martin’s leg, Tom carried his rucksack.' },
          { no: '16', label: 'During the marathon the friends spent all their nights in the tent.' },
          { no: '17', label: 'There were a lot of tourists near the statue of Old Father Thames.' },
          { no: '18', label: 'Near London the Thames was closed to navigation.' },
          { no: '19', label: 'The marathon route went through London.' }
        ],
        accept: {
          '13': ['1', 'true', 't', 'верно'],
          '14': ['1', 'true', 't', 'верно'],
          '15': ['3', 'not stated', 'ns', 'не сказано'],
          '16': ['2', 'false', 'f', 'неверно'],
          '17': ['3', 'not stated', 'ns', 'не сказано'],
          '18': ['2', 'false', 'f', 'неверно'],
          '19': ['1', 'true', 't', 'верно']
        },
        explain: '13 – True (по ключам ФИПИ): место истока отмечено — «an old stone under a big tree», и друзья нашли его по карте; официальный ключ — 1. Формально камень нельзя назвать природной отметкой, но в демонстрационном варианте именно такой ответ засчитывается. 14 – True: «it was cool and bright for the whole week». 15 – Not stated: об этом в тексте не говорится, рюкзак повредил сам Алан. 16 – False: ночевали в дешёвом отеле и в Bed-and-Breakfasts. 17 – Not stated: количество туристов у статуи не упоминается. 18 – False: река стала «wide and busy with numerous boats and ships». 19 – True: «the runners followed the river as it cut the capital in two».'
      }
    ]
  };

  /* ------------------------------------------------------------------ */
  /* 3. ГРАММАТИКА (20–28)                                               */
  /* ------------------------------------------------------------------ */

  var grammarDemo = {
    id: 'grammar-1',
    num: 1,
    label: 'Вариант 1',
    note: 'Демонстрационный вариант ОГЭ (ФИПИ), задания 20–28',
    questions: [
      {
        no: '20–28',
        typeCode: 'Задания 20–28 · грамматические формы',
        kind: 'group',
        instruction: 'Прочитайте приведённый ниже текст. Преобразуйте слова, напечатанные заглавными буквами в конце строк, обозначенных номерами 20–28, так, чтобы они грамматически соответствовали содержанию текста. Заполните пропуски полученными словами.',
        passageTitle: 'The Bolshoi Theatre',
        items: [
          { no: 20, before: 'It was a great day yesterday. My friends and I', after: 'to see a performance at the Bolshoi Theatre.', clue: 'GO', accept: ['went'], explain: 'Past Simple: есть указание на прошедшее время «yesterday».' },
          { no: 21, before: 'You certainly know that the Bolshoi Theatre is the', after: 'theatre in Russia and probably in the world.', clue: 'FAMOUS', accept: ['most famous'], explain: 'Превосходная степень многосложного прилагательного: the most famous.' },
          { no: 22, before: 'But not everyone', after: 'the history of the Bolshoi Theatre.', clue: 'KNOW', accept: ['knows'], explain: 'Present Simple, 3-е лицо единственного числа: everyone knows.' },
          { no: 23, before: 'According to historical documents, it', after: 'in March 1776 when Prince Pyotr Urusov was granted Royal permission to build a public theatre in Moscow.', clue: 'BEGIN', accept: ['began'], explain: 'Past Simple, неправильный глагол begin – began.' },
          { no: 24, before: 'Catherine II, Empress of Russia, was fond of arts. She', after: 'having a new theatre in her country.', clue: 'NOT MIND', accept: ['did not mind', 'didn’t mind', 'didnt mind'], explain: 'Past Simple с отрицанием: did not mind (didn’t mind).' },
          { no: 25, before: 'Directly over the stage there', after: 'boxes where the most noble fans of the theatre had their seats.', clue: 'BE', accept: ['were'], explain: 'Конструкция there + be, подлежащее boxes во множественном числе, время прошедшее: there were.' },
          { no: 26, before: 'The theatre has changed several times during', after: 'history.', clue: 'IT', accept: ['its'], explain: 'Притяжательное местоимение its.' },
          { no: 27, before: 'The building we can see today opened in 1825. It', after: 'by architect Andrei Mikhailov who was also the architect of the Maly Theatre.', clue: 'DESIGN', accept: ['was designed'], explain: 'Past Simple Passive: здание было спроектировано — was designed.' },
          { no: 28, before: 'If I', after: 'the opportunity to go there more often, I would do it every week.', clue: 'HAVE', accept: ['had'], explain: 'Условное предложение нереального характера (Conditional II): If I had…, I would do…' }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------------ */
  /* 4. СЛОВООБРАЗОВАНИЕ (29–34)                                         */
  /* ------------------------------------------------------------------ */

  var wordFormationDemo = {
    id: 'word-formation-1',
    num: 1,
    label: 'Вариант 1',
    note: 'Демонстрационный вариант ОГЭ (ФИПИ), задания 29–34',
    questions: [
      {
        no: '29–34',
        typeCode: 'Задания 29–34 · словообразование',
        kind: 'group',
        instruction: 'Прочитайте приведённый ниже текст. Преобразуйте слова, напечатанные заглавными буквами в конце строк, обозначенных номерами 29–34, так, чтобы они грамматически и лексически соответствовали содержанию текста. Заполните пропуски полученными словами.',
        passageTitle: 'Chocolate and mood',
        items: [
          { no: 29, before: 'There are lots of products that help us fight bad moods and depression. If you feel down and', after: ', just get a bar of dark chocolate from the fridge.', clue: 'SLEEP', accept: ['sleepy'], explain: 'Прилагательное с суффиксом -y: sleepy (сонный).' },
          { no: 30, before: 'Chocolate will improve your mood and you’ll feel', after: 'and happy again.', clue: 'CHEER', accept: ['cheerful'], explain: 'Прилагательное с суффиксом -ful: cheerful (бодрый, весёлый).' },
          { no: 31, before: 'This', after: 'is often used in chocolate adverts.', clue: 'INFORM', accept: ['information'], explain: 'Существительное с суффиксом -tion: information.' },
          { no: 32, before: 'Unfortunately, we can’t use this method too often. Meanwhile chocolate is not', after: 'food.', clue: 'HARM', accept: ['harmless'], explain: 'Прилагательное с отрицательным суффиксом -less: harmless (безвредный).' },
          { no: 33, before: 'It contains fat and sugar which can make you overweight. Some people may also be allergic to chocolate and it can affect their', after: ', causing skin problems.', clue: 'APPEAR', accept: ['appearance'], explain: 'Существительное с суффиксом -ance: appearance (внешность).' },
          { no: 34, before: 'The alternative and', after: 'safe method to fight depression is doing sport. It can be recommended to everyone!', clue: 'ABSOLUTE', accept: ['absolutely'], explain: 'Наречие с суффиксом -ly: absolutely (абсолютно).' }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------------ */
  /* 5. ЛЕКСИКА                                                          */
  /* ------------------------------------------------------------------ */

  var vocabularyDemo = {
    id: 'vocabulary-1',
    num: 1,
    label: 'Вариант 1',
    note: 'Лексико-грамматические задания 29–34: выбор нужной части речи и значения',
    questions: [
      {
        no: '29–34',
        typeCode: 'Задания 29–34 · лексическая сторона речи',
        kind: 'group',
        instruction: 'Прочитайте текст. Преобразуйте слова так, чтобы они грамматически и лексически соответствовали содержанию текста. В этом разделе тренируется выбор нужной части речи и значения слова, поэтому подписывайте ответ полностью, без сокращений.',
        passageTitle: 'Chocolate and mood',
        items: [
          { no: 29, before: 'If you feel down and', after: ', just get a bar of dark chocolate from the fridge.', clue: 'SLEEP', accept: ['sleepy'], explain: 'Нужно прилагательное со значением «сонный» — sleepy.' },
          { no: 30, before: 'Chocolate will improve your mood and you’ll feel', after: 'and happy again.', clue: 'CHEER', accept: ['cheerful'], explain: 'Прилагательное с положительным значением — cheerful.' },
          { no: 31, before: 'This', after: 'is often used in chocolate adverts.', clue: 'INFORM', accept: ['information'], explain: 'Нужно существительное: information (неисчисляемое, без артикля a).' },
          { no: 32, before: 'Meanwhile chocolate is not', after: 'food.', clue: 'HARM', accept: ['harmless'], explain: 'Нужно прилагательное с отрицательным значением «безвредный» — harmless.' },
          { no: 33, before: 'Some people may also be allergic to chocolate and it can affect their', after: ', causing skin problems.', clue: 'APPEAR', accept: ['appearance'], explain: 'Существительное appearance (внешность, вид).' },
          { no: 34, before: 'The alternative and', after: 'safe method to fight depression is doing sport.', clue: 'ABSOLUTE', accept: ['absolutely'], explain: 'Наречие, усиливающее прилагательное safe — absolutely.' }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------------ */
  /* 6. ПИСЬМО (35)                                                      */
  /* ------------------------------------------------------------------ */

  DATA.writingTasks = [
    {
      id: 'writing-1',
      num: 1,
      label: 'Вариант 1',
      title: 'Russian towns',
      real: true,
      from: 'Mary@mail.uk',
      to: 'Russian_friend@oge.ru',
      subject: 'Russian towns',
      stimulus: '…My teacher told me that Russia has many beautiful small towns. I’d love to travel and see some of them.\n\n…What small Russian towns would you recommend visiting and why? What is the best way to travel around Russia? Where would you prefer to live, in a big city or in a town, and why?…',
      task: 'Write a message to Mary and answer her 3 questions.',
      limit: 'Write 100–120 words. Remember the rules of email writing.',
      words: '100–120',
      questions: [
        'What small Russian towns would you recommend visiting and why?',
        'What is the best way to travel around Russia?',
        'Where would you prefer to live, in a big city or in a town, and why?'
      ]
    },
    {
      id: 'writing-2',
      num: 2,
      label: 'Вариант 2',
      title: 'Тема из банка ФИПИ',
      real: false,
      stub: true,
      stimulus: 'Задание 35 (электронное письмо) — добавить из банка ФИПИ.',
      task: 'Write a message and answer 3 questions.',
      limit: 'Write 100–120 words. Remember the rules of email writing.',
      words: '100–120',
      questions: []
    },
    {
      id: 'writing-3',
      num: 3,
      label: 'Вариант 3',
      title: 'Тема из банка ФИПИ',
      real: false,
      stub: true,
      stimulus: 'Задание 35 (электронное письмо) — добавить из банка ФИПИ.',
      task: 'Write a message and answer 3 questions.',
      limit: 'Write 100–120 words. Remember the rules of email writing.',
      words: '100–120',
      questions: []
    }
  ];

  /* ------------------------------------------------------------------ */
  /* 7. УСТНАЯ ЧАСТЬ                                                     */
  /* ------------------------------------------------------------------ */

  DATA.speakingTasks = [
    {
      id: 'speaking-1',
      num: 1,
      label: 'Вариант 1',
      title: 'Школа · чтение вслух, опрос, монолог',
      real: true,
      parts: [
        {
          no: 1,
          title: 'Задание 1. Чтение текста вслух',
          time: 'Подготовка — 1,5 минуты, чтение — не более 2 минут',
          audio: ['assets/audio/s1-task1.m4a'],
          text: 'Bicycles or bikes are an important means of transportation in many parts of the world. The first bicycles turned up in Europe in the first half of the 19th century but the word “bicycle” only appeared later, in 1868. There are more bicycles in the world than cars. A lot of people have realized that cycling is an easy way to get around and a great way to cut down on pollution. More and more cities have special places where people can borrow a bike and ride around the city. Over the past few years, a bicycle infrastructure has been created in Moscow. Cycling in the centre of Moscow in summer is one of the most pleasant and quickest ways of seeing the city.'
        },
        {
          no: 2,
          title: 'Задание 2. Условный диалог-расспрос (телефонный опрос)',
          time: '40 секунд на каждый ответ, всего 6 вопросов',
          audio: ['assets/audio/s1-task2.m4a'],
          intro: 'Electronic assistant: Hello! It’s the electronic assistant of The TeenWeb. We kindly ask you to take part in our survey. We would like to find out how teenagers feel about their homework. Please answer six questions. The survey is anonymous – you don’t have to give your name.',
          questions: [
            'How many lessons do you usually have?',
            'What do you usually do after lessons?',
            'How much time do you need to do your homework?',
            'Who helps you to do your homework?',
            'Do you use the Internet when you do your homework? What for?',
            'What would you recommend to a student who wants to spend less time on his/her homework?'
          ]
        },
        {
          no: 3,
          title: 'Задание 3. Тематическое монологическое высказывание',
          time: 'Подготовка — 1,5 минуты, высказывание — не более 2 минут (10–12 предложений)',
          topic: 'You are going to give a talk about your school. You will have to start in 1.5 minutes and speak for not more than 2 minutes (10–12 sentences).',
          points: [
            'what your typical school day is like;',
            'what your favourite subject is, and why;',
            'what you like most about your school;',
            'what your attitude to your school life is.'
          ],
          note: 'You have to talk continuously.'
        }
      ]
    },
    {
      id: 'speaking-2',
      num: 2,
      label: 'Вариант 2',
      title: 'Задания из банка ФИПИ',
      real: false,
      stub: true,
      parts: []
    },
    {
      id: 'speaking-3',
      num: 3,
      label: 'Вариант 3',
      title: 'Задания из банка ФИПИ',
      real: false,
      stub: true,
      parts: []
    }
  ];

  /* ------------------------------------------------------------------ */
  /* Разделы                                                             */
  /* ------------------------------------------------------------------ */

  DATA.sections = [
    {
      id: 'listening',
      title: 'Аудирование',
      navTitle: 'Аудирование',
      numbers: '1–11',
      maxScore: 15,
      time: '30 минут',
      answerType: 'short',
      summary: 'Одиннадцать заданий на понимание речи на слух: четыре коротких текста, пять высказываний и интервью.',
      description: [
        'Раздел 1 письменной части. Задания 1–4 — четыре коротких текста A–D, к каждому нужно выбрать один из трёх вариантов ответа (понимание запрашиваемой информации). Задание 5 — пять высказываний A–E и шесть рубрик, одна рубрика лишняя; за задание дают 5 баллов.',
        'Задания 6–11 — интервью: нужно вписать в таблицу не более одного слова из прозвучавшего текста (без артиклей), числа записываются буквами. Максимальный балл за раздел — 15.',
        'Аудиозаписи встроены в каждое задание: их можно слушать сколько угодно раз, перематывать и останавливать. Записи озвучены синтезом речи по официальным транскриптам демонстрационного варианта — это не оригинальные аудиофайлы ФИПИ, но тексты и формулировки заданий подлинные.'
      ],
      types: [
        { code: 'Задания 1–4', points: '4 балла · по 1 за задание', title: 'Понимание запрашиваемой информации', desc: 'Четыре коротких текста, выбор одного ответа из трёх.' },
        { code: 'Задание 5', points: '5 баллов', title: 'Понимание основного содержания', desc: 'Соответствие высказываний A–E рубрикам 1–6, одна рубрика лишняя.' },
        { code: 'Задания 6–11', points: '6 баллов · по 1 за задание', title: 'Заполнение таблицы', desc: 'Интервью: не более одного слова в каждой ячейке таблицы.' }
      ],
      variants: [listeningDemo, stubVariant('listening', 2), stubVariant('listening', 3)]
    },
    {
      id: 'reading',
      title: 'Чтение',
      navTitle: 'Чтение',
      numbers: '12–19',
      maxScore: 13,
      time: '30 минут',
      answerType: 'short',
      summary: 'Восемь заданий: поиск информации в шести текстах и семь утверждений True / False / Not stated по одному тексту.',
      description: [
        'Раздел 2 письменной части. Задание 12 — шесть текстов A–F и семь вопросов 1–7: нужно установить соответствие, один вопрос остаётся лишним. Задание оценивается 6 баллами.',
        'Задания 13–19 — один текст и семь утверждений: 1 – True, 2 – False, 3 – Not stated. Каждый верный ответ — 1 балл. Максимальный балл за раздел — 13.'
      ],
      types: [
        { code: 'Задание 12', points: '6 баллов', title: 'Поиск информации в текстах A–F', desc: 'Соответствие «текст — вопрос», лишний вопрос не оценивается.' },
        { code: 'Задания 13–19', points: '7 баллов · по 1 за задание', title: 'True / False / Not stated', desc: 'Утверждения по одному тексту, ответ записывается цифрой.' }
      ],
      variants: [readingDemo, stubVariant('reading', 2), stubVariant('reading', 3)]
    },
    {
      id: 'grammar',
      title: 'Грамматика',
      navTitle: 'Грамматика',
      numbers: '20–28',
      maxScore: 9,
      time: 'около 15 минут',
      answerType: 'short',
      summary: 'Девять пропусков в связном тексте: нужную грамматическую форму нужно образовать от слова-подсказки.',
      description: [
        'Часть раздела 3 «Грамматика и лексика». В тексте 9 пропусков; справа от строки дано слово заглавными буквами — его нужно поставить в нужную грамматическую форму: время глагола, залог, множественное число, степень сравнения, местоимение, порядковое числительное.',
        'Ответ записывается слитно, без пробелов в бланке; в тренажёре можно писать привычно — пробелы нормализуются при проверке. Каждое задание — 1 балл, максимум за раздел — 9.'
      ],
      types: [
        { code: 'Задания 20–28', points: '9 баллов · по 1 за задание', title: 'Грамматические формы слова', desc: 'Времена Simple / Continuous / Perfect, пассив, притяжательные местоимения «its», степени сравнения, местоимения, числительные.' }
      ],
      variants: [grammarDemo, stubVariant('grammar', 2), stubVariant('grammar', 3)]
    },
    {
      id: 'word-formation',
      title: 'Словообразование',
      navTitle: 'Словообразование',
      numbers: '29–34',
      maxScore: 6,
      time: 'около 15 минут',
      answerType: 'short',
      summary: 'Шесть пропусков: от слова-подсказки нужно образовать родственное слово нужной части речи с помощью приставки или суффикса.',
      description: [
        'Часть раздела 3. Нужно образовать однокоренное слово: существительное, прилагательное, наречие или числительное. Проверяются суффиксы существительных (-er/-or, -ness, -ist, -ship, -ing, -sion/-tion, -ance/-ence, -ment, -ity/-ty), прилагательных (-y, -ic, -ful, -al, -ly, -ian/-an, -ing, -ous, -ible/-able, -less, -ive), наречий (-ly), а также отрицательные приставки un-, in-/im-.',
        'Каждое задание — 1 балл, максимум за раздел — 6.'
      ],
      types: [
        { code: 'Задания 29–34', points: '6 баллов · по 1 за задание', title: 'Образование родственного слова', desc: 'Суффиксы и приставки: sleepy, cheerful, harmless, appearance, absolutely и подобные.' }
      ],
      variants: [wordFormationDemo, stubVariant('word-formation', 2), stubVariant('word-formation', 3)]
    },
    {
      id: 'vocabulary',
      title: 'Лексика',
      navTitle: 'Лексика',
      numbers: '29–34',
      maxScore: 6,
      time: 'около 10 минут',
      answerType: 'short',
      summary: 'Лексическая сторона речи: выбор нужной части речи и значения слова в заданиях 29–34.',
      description: [
        'Отдельного лексического задания в КИМ ОГЭ нет: лексические навыки проверяются в заданиях 29–34 (раздел «Грамматика и лексика») и в письме (задание 35). Поэтому в разделе «Лексика» используются те же задания 29–34, но с акцентом на выбор нужной части речи и подходящего по смыслу слова.',
        'Если количество ошибок в заданиях 29–34 больше, чем в грамматике, начинайте повторение с лексических тем кодификатора: свободное время, школа, путешествия, здоровый образ жизни, СМИ и Интернет.'
      ],
      types: [
        { code: 'Задания 29–34', points: '6 баллов · по 1 за задание', title: 'Лексико-грамматические навыки', desc: 'Словообразование и выбор части речи в связном тексте.' },
        { code: 'Задание 35', points: '10 баллов', title: 'Лексика письменной речи', desc: 'Лексическое оформление электронного письма оценивается критерием К3.' }
      ],
      variants: [vocabularyDemo, stubVariant('vocabulary', 2)]
    },
    {
      id: 'writing',
      title: 'Письмо',
      navTitle: 'Письмо',
      numbers: '35',
      maxScore: 10,
      time: '30 минут',
      answerType: 'long',
      summary: 'Электронное письмо личному другу по переписке: три вопроса, объём 100–120 слов, проверка по четырём критериям.',
      description: [
        'Раздел 4 письменной части. Нужно ответить на электронное письмо зарубежного друга по переписке: дать три полных ответа на его вопросы, соблюсти нормы вежливости и правила оформления электронного письма. Объём — 100–120 слов; если слов меньше 90, задание оценивается в 0 баллов.',
        'Работа проверяется экспертом по критериям К1–К4: решение коммуникативной задачи (3), организация текста (2), лексико-грамматическое оформление (3), орфография и пунктуация (2). Автоматической проверки письма в тренажёре нет: работу можно сохранить, вернуться к ней позже и показать преподавателю.'
      ],
      types: [
        { code: 'Задание 35', points: '10 баллов', title: 'Электронное письмо личного характера', desc: 'Три ответа на вопросы, обращение, завершающая фраза, подпись, объём 100–120 слов.' }
      ],
      variants: DATA.writingTasks,
      workPage: 'writing-work.html',
      workPageLabel: 'Открыть рабочее поле для письма'
    },
    {
      id: 'speaking',
      title: 'Устная часть',
      navTitle: 'Устная часть',
      numbers: '1–3',
      maxScore: 15,
      time: '15 минут с подготовкой',
      answerType: 'long',
      summary: 'Три задания: чтение текста вслух, шесть вопросов телефонного опроса, монолог по плану.',
      description: [
        'Раздел 5. Задание 1 — чтение вслух небольшого текста (2 балла, подготовка 1,5 минуты). Задание 2 — условный диалог-расспрос: шесть вопросов телефонного опроса, по 40 секунд на ответ (6 баллов). Задание 3 — тематическое монологическое высказывание по плану, 10–12 предложений (7 баллов).',
        'Ответ записывается на аудио, а в тренажёре — текстом: можно записать план ответа или полный текст, сохранить работу и вернуться к ней позже. Автопроверки нет: сверяйтесь с критериями ФИПИ.'
      ],
      types: [
        { code: 'Задание 1', points: '2 балла', title: 'Чтение текста вслух', desc: 'Фонетическая сторона речи: паузы, ударение, интонация, произношение.' },
        { code: 'Задание 2', points: '6 баллов · по 1 за ответ', title: 'Условный диалог-расспрос', desc: 'Шесть вопросов телефонного опроса, полный ответ — 1 балл.' },
        { code: 'Задание 3', points: '7 баллов', title: 'Тематическое монологическое высказывание', desc: 'К1 — 3 балла, К2 — 2 балла, К3 — 2 балла; при 0 по К1 задание оценивается в 0.' }
      ],
      variants: DATA.speakingTasks,
      workPage: 'speaking-work.html',
      workPageLabel: 'Открыть рабочее поле для устного ответа'
    }
  ];

  /* Утилиты для работы с данными */
  DATA.getSection = function (id) {
    for (var i = 0; i < DATA.sections.length; i++) {
      if (DATA.sections[i].id === id) return DATA.sections[i];
    }
    return null;
  };

  DATA.getVariant = function (sectionId, variantNum) {
    var section = DATA.getSection(sectionId);
    if (!section) return null;
    for (var i = 0; i < section.variants.length; i++) {
      if (String(section.variants[i].num) === String(variantNum)) return section.variants[i];
    }
    return section.variants[0];
  };

  /* Максимум баллов за вопрос/группу */
  DATA.maxPoints = function (question) {
    if (!question) return 0;
    if (question.kind === 'grid') return question.cells.length;
    if (question.kind === 'group') return question.items.length;
    if (question.kind === 'stub') return 0;
    return 1;
  };

  /* Максимум баллов за вариант */
  DATA.variantMax = function (variant) {
    var sum = 0;
    (variant.questions || []).forEach(function (q) { sum += DATA.maxPoints(q); });
    return sum;
  };

  /* Все номера заданий варианта (для карты заданий) */
  DATA.variantNumbers = function (variant) {
    var nums = [];
    (variant.questions || []).forEach(function (q) {
      if (q.kind === 'grid') {
        q.cells.forEach(function (c) { nums.push(String(c.no)); });
      } else if (q.kind === 'group') {
        q.items.forEach(function (it) { nums.push(String(it.no)); });
      } else if (q.kind === 'choice' || q.kind === 'text') {
        nums.push(String(q.no));
      }
    });
    return nums;
  };

  window.OGE_DATA = DATA;
}());
