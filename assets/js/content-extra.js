/* ==========================================================================
   Дополнительные варианты: аудирование (вариант 2) и тренировочные варианты
   по всем разделам, составленные по образцу КИМ ОГЭ (ФИПИ).
   Подключается после data.js.
   ========================================================================== */

(function () {
  'use strict';

  var D = window.OGE_DATA;
  if (!D) return;

  var AUDIO = 'assets/audio/';

  /* ====================================================================== */
  /* АУДИРОВАНИЕ · ВАРИАНТ 2                                                */
  /* ====================================================================== */

  var L2_T14_SCRIPT = [
    'Text A. Hi, Kate! Sorry I didn’t answer yesterday. I spent the whole Saturday at my grandparents’ place – we were planting tomatoes in their garden. I know you wanted to go to that concert, but I was far away. On Sunday I was free, though, and I’d love to walk somewhere.',
    'Text B. Hi, Sam! About your mum’s birthday – I’d skip the perfume and get her a book. She’s always reading. A scarf? No, it’s June! I think a book is the best idea, and we can both sign it.',
    'Text C. Dan, are we taking the train to the lake tomorrow? – The train leaves at six in the morning, so we’d have to get up at five. Let’s take my dad’s car instead, it’s only two hours. – Good idea, the car will help us to get there early and start fishing.',
    'Text D. Lucy, how was your trip to London? – Great! But the museum was closed on Monday, so we went shopping instead. – And what did you like most? – Honestly, the boat trip down the Thames. The city looks fantastic from the water.'
  ].join('\n\n');

  var L2_T5_SCRIPT = [
    'Presenter: Good morning, everyone. Today five teenagers tell us how they keep fit. Speaker A. For me there is nothing better than the swimming pool. I go three times a week before school, and in summer I swim in the lake. The water makes me calm and strong. I am not interested in running or lifting weights at all.',
    'Speaker B. Everybody says I should buy a gym membership, but I don’t want to. Gyms are expensive and boring. I’d rather walk to school, use the stairs and ride my bike to my friend’s place. I don’t need a special club to stay in shape.',
    'Speaker C. My day is full of movement. I cycle to school, I help my dad in the garden, and in the evening I play football with my brother. I don’t have special training days – I am simply moving all the time.',
    'Speaker D. Sport is different when you are in a team. We have basketball practice four times a week and competitions at weekends. My coach, the boys and the victories – that’s what keeps me going.',
    'Speaker E. I’ve never liked sport at all. But now I go dancing twice a week with my friends, and it doesn’t feel like sport – just fun and music. That’s the only activity I really enjoy.'
  ].join('\n\n');

  var L2_INT_SCRIPT = [
    'Interviewer: Excuse me, could I ask you a few questions for our school radio?',
    'Respondent: Sure, go ahead.',
    'Interviewer: First of all, what do you do? Are you a student?',
    'Respondent: Yes, I’m a student, but not at school – I’m at university. I study languages.',
    'Interviewer: Which country would you most like to visit?',
    'Respondent: Japan. I’ve read a lot about it and I’d love to see the cherry blossom in spring.',
    'Interviewer: And what foreign language are you learning now?',
    'Respondent: French. I’ve been learning it for two years, and I still find the pronunciation difficult.',
    'Interviewer: What is your favourite food?',
    'Respondent: Pizza. I could eat it every day, though my mum says it’s not healthy.',
    'Interviewer: What do you do in your free time? Have you got a hobby?',
    'Respondent: I like drawing. I draw people and buildings, mostly with a pencil.',
    'Interviewer: Do you do any sport?',
    'Respondent: I play volleyball. We have a university team and we practise twice a week.',
    'Interviewer: Thank you very much for your time.'
  ].join('\n');

  var listening2 = {
    id: 'listening-2',
    num: 2,
    label: 'Вариант 2',
    note: 'Тренировочный вариант по образцу КИМ: задания 1–11, аудио синтезировано',
    source: 'trainer',
    questions: [
      {
        no: 1,
        typeCode: 'Задания 1–4 · понимание запрашиваемой информации',
        kind: 'choice',
        instruction: 'Вы услышите четыре коротких текста, обозначенных буквами A–D. Запишите цифру 1, 2 или 3, соответствующую выбранному варианту ответа. Запись звучит дважды.',
        audio: [AUDIO + 'l2-part1.m4a'],
        audioPending: true,
        prompt: 'What did Anna do on Saturday?',
        options: [
          { v: '1', t: 'She went to a concert.' },
          { v: '2', t: 'She visited her grandparents.' },
          { v: '3', t: 'She planted flowers at school.' }
        ],
        accept: ['2'],
        explain: '«I spent the whole Saturday at my grandparents’ place — we were planting tomatoes in their garden». Концерт она как раз пропустила.',
        script: L2_T14_SCRIPT
      },
      {
        no: 2,
        typeCode: 'Задания 1–4 · понимание запрашиваемой информации',
        kind: 'choice',
        instruction: 'Запишите цифру 1, 2 или 3, соответствующую выбранному варианту ответа.',
        audio: [AUDIO + 'l2-part1.m4a'],
        audioPending: true,
        prompt: 'What does Peter suggest buying for Sam’s mother?',
        options: [
          { v: '1', t: 'A book.' },
          { v: '2', t: 'A scarf.' },
          { v: '3', t: 'Some perfume.' }
        ],
        accept: ['1'],
        explain: '«I’d skip the perfume and get her a book. She’s always reading». Шарф он отвергает: «A scarf? No, it’s June!»',
        script: L2_T14_SCRIPT
      },
      {
        no: 3,
        typeCode: 'Задания 1–4 · понимание запрашиваемой информации',
        kind: 'choice',
        instruction: 'Запишите цифру 1, 2 или 3, соответствующую выбранному варианту ответа.',
        audio: [AUDIO + 'l2-part1.m4a'],
        audioPending: true,
        prompt: 'How are Dan and his friend going to the lake?',
        options: [
          { v: '1', t: 'By train.' },
          { v: '2', t: 'By car.' },
          { v: '3', t: 'By bike.' }
        ],
        accept: ['2'],
        explain: '«Let’s take my dad’s car instead, it’s only two hours». Поезд отменяется: он уходит в шесть утра.',
        script: L2_T14_SCRIPT
      },
      {
        no: 4,
        typeCode: 'Задания 1–4 · понимание запрашиваемой информации',
        kind: 'choice',
        instruction: 'Запишите цифру 1, 2 или 3, соответствующую выбранному варианту ответа.',
        audio: [AUDIO + 'l2-part1.m4a'],
        audioPending: true,
        prompt: 'What did Lucy like most in London?',
        options: [
          { v: '1', t: 'The museum.' },
          { v: '2', t: 'The shops.' },
          { v: '3', t: 'The boat trip.' }
        ],
        accept: ['3'],
        explain: '«Honestly, the boat trip down the Thames». Музей был закрыт, шопинг был лишь заменой.',
        script: L2_T14_SCRIPT
      },
      {
        no: '5',
        typeCode: 'Задание 5 · понимание основного содержания',
        kind: 'grid',
        gridStyle: 'match',
        instruction: 'Вы готовите радиопередачу с высказываниями пяти подростков A–E о том, как они поддерживают форму. Подберите к каждому высказыванию рубрику из списка 1–6. Каждую рубрику используйте только один раз. В списке есть одна лишняя рубрика.',
        audio: [AUDIO + 'l2-part2.m4a'],
        audioPending: true,
        pool: [
          'I train with my team',
          'I avoid the gym',
          'I choose the water',
          'I keep moving all day',
          'I do it for pleasure',
          'I need professional help'
        ],
        cells: [
          { no: 'A', label: 'A' },
          { no: 'B', label: 'B' },
          { no: 'C', label: 'C' },
          { no: 'D', label: 'D' },
          { no: 'E', label: 'E' }
        ],
        accept: { A: ['3'], B: ['2'], C: ['4'], D: ['1'], E: ['5'] },
        explain: 'A — «I choose the water»: бассейн и озеро. B — «I avoid the gym»: спортзал дорогой и скучный. C — «I keep moving all day»: велосипед, сад, футбол с братом без специальных тренировок. D — «I train with my team»: тренировки и соревнования по баскетболу. E — «I do it for pleasure»: танцы «just fun and music». Лишняя рубрика — «I need professional help».',
        script: L2_T5_SCRIPT
      },
      {
        no: '6–11',
        typeCode: 'Задания 6–11 · заполнение таблицы',
        kind: 'grid',
        gridStyle: 'table',
        instruction: 'Прослушайте интервью и занесите данные в таблицу. Вы можете вписать не более одного слова (без артиклей) из прозвучавшего текста. Числа записывайте буквами.',
        audio: [AUDIO + 'l2-part3.m4a'],
        audioPending: true,
        cells: [
          { no: '6', label: 'Current job / статус' },
          { no: '7', label: 'Country he/she wants to visit' },
          { no: '8', label: 'The foreign language he/she studies' },
          { no: '9', label: 'Favourite food' },
          { no: '10', label: 'Hobby' },
          { no: '11', label: 'Sport he/she does' }
        ],
        accept: {
          '6': ['student'],
          '7': ['japan'],
          '8': ['french'],
          '9': ['pizza'],
          '10': ['drawing'],
          '11': ['volleyball']
        },
        explain: '6 — «I’m a student… at university». 7 — «Japan. I’ve read a lot about it…». 8 — «French. I’ve been learning it for two years». 9 — «Pizza. I could eat it every day». 10 — «I like drawing». 11 — «I play volleyball».',
        script: L2_INT_SCRIPT
      }
    ]
  };

  /* Записи варианта 2 озвучиваются по одному треку на текст (l2-t1…l2-t4, l2-s-a…l2-s-e,
     l2-int-q/l2-int-a) и склеиваются в три блока: l2-part1 / l2-part2 / l2-part3. */

  /* ====================================================================== */
  /* ЧТЕНИЕ · ВАРИАНТ 2                                                     */
  /* ====================================================================== */

  var R2_T12_TEXTS = [
    'A. The Drama Club is one of the oldest clubs in our school: it was started in 1975 by a literature teacher, Mrs Brown, and it has never stopped working since then. We meet every Wednesday, prepare two performances a year and take part in the city theatre festival. New members are always welcome, but you have to come to the audition in September.',
    'B. If you want to keep fit without spending money on a gym, join the Running Club. We meet every Tuesday and Thursday after classes and run in the park for about an hour. Our coach, a former athlete, plans the distance for each group, so both beginners and experienced runners feel comfortable.',
    'C. The Language Café is not a lesson, it is a place to talk. Every second Friday we meet in the school library and speak English and Spanish only. There are no marks and no homework: we play board games, discuss films and cook simple dishes from different countries. You need at least one year of the language to join us.',
    'D. The Photography Club works for the school newspaper. Our photos are published in every issue, and last year we made a big exhibition about our town. We meet on Mondays, and twice a term we go on a photo walk. A camera is useful but a good phone will do as well.',
    'E. The Chess Club is open only on Saturday mornings, from ten to twelve. That is the only time when our coach, a university student, is free. We play, solve chess puzzles and take part in online tournaments. The club is free, and boards are provided by the school.',
    'F. The Book Club is the easiest place to start. You do not need to have read anything before you come: we choose a short story together and read it aloud, one page each. After that we discuss it, and nobody is afraid to say something silly because there are no right answers. We meet on Fridays after the last lesson.'
  ].join('\n\n');

  var R2_TEXT13 = [
    'A week without my phone',
    'Last month my phone broke, and my parents said they would not buy a new one until the end of the term. I was sure it was the worst day of my life: no chats, no music, no videos before sleep.',
    'The first evening was terrible. I kept taking the phone out of my pocket, and there was nothing there. Then I took a book from the shelf — an old detective story that my grandfather had given me. I read it until midnight and finished it the next day. I had forgotten how much I liked reading.',
    'The second problem was the alarm clock. Without my phone I had no alarm, so I asked my mum to wake me up. She did it, though she was not happy about it. In a week I learned to get up at seven without any help at all.',
    'The mornings turned out to be the best part. I had breakfast with my family and talked to my brother, who is usually silent because he is playing on his phone. We even started to walk to school together.',
    'During that week the weather was sunny and warm, and I spent every afternoon outside with my friends. We played badminton in the park and rode our bikes to the river. Nobody took photos, and strangely, I did not miss them.',
    'Now the term is over and I have a new phone. But I use it much less than before: I leave it at home when I go for a walk and I never take it to the kitchen table. My parents say the broken phone was the best present they ever gave me.'
  ].join('\n\n');

  var reading2 = {
    id: 'reading-2',
    num: 2,
    label: 'Вариант 2',
    note: 'Тренировочный вариант по образцу КИМ: задания 12–19',
    source: 'trainer',
    questions: [
      {
        no: '12',
        typeCode: 'Задание 12 · понимание основного содержания',
        kind: 'grid',
        gridStyle: 'match',
        instruction: 'Определите, в каком из текстов A–F содержатся ответы на интересующие вас вопросы 1–7. Один из вопросов останется без ответа. Занесите ответы в таблицу.',
        pool: [
          'Which club can help you to keep fit?',
          'Which club gives you practice in a foreign language?',
          'Which club meets only at weekends?',
          'Which club works for the school newspaper?',
          'Which club is the oldest in the school?',
          'Which club welcomes people with no experience?',
          'Which club is the most expensive?'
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
        passage: R2_T12_TEXTS,
        accept: { A: ['5'], B: ['1'], C: ['2'], D: ['4'], E: ['3'], F: ['6'] },
        explain: 'A — «Which club is the oldest in the school?» («started in 1975… has never stopped working since then»). B — «…help you to keep fit» (бег в парке). C — «…practice in a foreign language» (English and Spanish only). D — «…works for the school newspaper» (фотографии в каждом выпуске). E — «…meets only at weekends» (Saturday mornings). F — «…welcomes people with no experience» («You do not need to have read anything before you come»). Вопрос о самом дорогом клубе остаётся без ответа.'
      },
      {
        no: '13–19',
        typeCode: 'Задания 13–19 · понимание запрашиваемой информации',
        kind: 'grid',
        gridStyle: 'table',
        instruction: 'Прочитайте текст. Определите, какие из утверждений 13–19 соответствуют содержанию текста (1 – True), какие не соответствуют (2 – False) и о чём в тексте не сказано (3 – Not stated).',
        passageTitle: 'A week without my phone',
        passage: R2_TEXT13,
        cells: [
          { no: '13', label: 'Kate’s parents bought her a new phone at once.' },
          { no: '14', label: 'Kate spent the first evening reading a book.' },
          { no: '15', label: 'It was easy for Kate to get up in the morning without her phone.' },
          { no: '16', label: 'Kate’s teacher helped her with her homework.' },
          { no: '17', label: 'The weather was good during that week.' },
          { no: '18', label: 'Kate missed her favourite TV series.' },
          { no: '19', label: 'After the experiment Kate uses her phone less than before.' }
        ],
        accept: {
          '13': ['2', 'false', 'f', 'неверно'],
          '14': ['1', 'true', 't', 'верно'],
          '15': ['2', 'false', 'f', 'неверно'],
          '16': ['3', 'not stated', 'ns', 'не сказано'],
          '17': ['1', 'true', 't', 'верно'],
          '18': ['3', 'not stated', 'ns', 'не сказано'],
          '19': ['1', 'true', 't', 'верно']
        },
        explain: '13 – False: «my parents said they would not buy a new one until the end of the term». 14 – True: «I took a book from the shelf… I read it until midnight». 15 – False: сначала её будила мама («I had no alarm»), и это было неудобно. 16 – Not stated: о помощи учителя в тексте нет ни слова. 17 – True: «the weather was sunny and warm». 18 – Not stated: сериалы в тексте не упоминаются. 19 – True: «I use it much less than before».'
      }
    ]
  };

  /* ====================================================================== */
  /* ГРАММАТИКА · ВАРИАНТ 2 (20–28)                                         */
  /* ====================================================================== */

  var grammar2 = {
    id: 'grammar-2',
    num: 2,
    label: 'Вариант 2',
    note: 'Тренировочный вариант по образцу КИМ: задания 20–28',
    source: 'trainer',
    questions: [
      {
        no: '20–28',
        typeCode: 'Задания 20–28 · грамматические формы',
        kind: 'group',
        instruction: 'Прочитайте текст. Преобразуйте слова, напечатанные заглавными буквами в конце строк, так, чтобы они грамматически соответствовали содержанию текста. Заполните пропуски полученными словами.',
        passageTitle: 'Lake Baikal',
        items: [
          { no: 20, before: 'Last July my family and I', after: 'to Lake Baikal. It was our first trip to Siberia.', clue: 'GO', accept: ['went'], explain: 'Past Simple: поездка состоялась в прошлом июле.' },
          { no: 21, before: 'While the train', after: 'across Siberia, I watched films and talked to other passengers.', clue: 'MOVE', accept: ['was moving'], explain: 'Past Continuous для действия, происходившего в момент другого действия в прошлом.' },
          { no: 22, before: 'Baikal is the', after: 'lake in the world: it is more than 1,600 metres deep.', clue: 'DEEP', accept: ['deepest'], explain: 'Превосходная степень прилагательного: the deepest.' },
          { no: 23, before: 'The local people say that the water of the lake is the', after: 'in the world.', clue: 'CLEAN', accept: ['cleanest'], explain: 'Превосходная степень: the cleanest.' },
          { no: 24, before: 'There', after: 'many small islands on the lake, and we visited two of them.', clue: 'BE', accept: ['are'], explain: 'Конструкция there + be; подлежащее islands во множественном числе, речь о факте в настоящем.' },
          { no: 25, before: 'One afternoon, while we', after: 'around one of the islands, we saw a seal.', clue: 'SAIL', accept: ['were sailing'], explain: 'Past Continuous: длительное действие, прерванное другим («we saw a seal»).' },
          { no: 26, before: 'Every day I', after: 'hundreds of photos. Most of them are in a special album now.', clue: 'TAKE', accept: ['took'], explain: 'Past Simple; «every day» здесь относится к прошедшему периоду поездки.' },
          { no: 27, before: 'The lake is famous all over the world for', after: 'clear water.', clue: 'IT', accept: ['its'], explain: 'Притяжательное местоимение its.' },
          { no: 28, before: 'Now my best photo', after: 'in a frame above my desk.', clue: 'KEEP', accept: ['is kept'], explain: 'Present Simple Passive: фото «хранится» (is kept).' }
        ]
      }
    ]
  };

  /* ====================================================================== */
  /* СЛОВООБРАЗОВАНИЕ · ВАРИАНТ 2 (29–34)                                   */
  /* ====================================================================== */

  var wf2 = {
    id: 'word-formation-2',
    num: 2,
    label: 'Вариант 2',
    note: 'Тренировочный вариант по образцу КИМ: задания 29–34',
    source: 'trainer',
    questions: [
      {
        no: '29–34',
        typeCode: 'Задания 29–34 · словообразование',
        kind: 'group',
        instruction: 'Прочитайте текст. Преобразуйте слова, напечатанные заглавными буквами, так, чтобы они грамматически и лексически соответствовали содержанию текста.',
        passageTitle: 'Our new library',
        items: [
          { no: 29, before: 'Our town library was rebuilt last year. Now it is a', after: 'place with big windows and soft chairs.', clue: 'WONDER', accept: ['wonderful'], explain: 'Прилагательное с суффиксом -ful: wonderful.' },
          { no: 30, before: 'On Saturdays the reading hall is full of', after: '– students, parents and even small children.', clue: 'VISIT', accept: ['visitors'], explain: 'Существительное с суффиксом -or и окончанием мн. числа: visitors.' },
          { no: 31, before: 'The librarians', after: 'choose books for each reader, so everybody can find something to their taste.', clue: 'CARE', accept: ['carefully'], explain: 'Наречие с суффиксом -ly: carefully.' },
          { no: 32, before: 'There are also art classes for teenagers, and everybody can find an', after: 'book in the new hall.', clue: 'INTEREST', accept: ['interesting'], explain: 'Прилагательное с суффиксом -ing: interesting.' },
          { no: 33, before: 'The teachers help young artists to develop their', after: '.', clue: 'CREATE', accept: ['creativity'], explain: 'Существительное с суффиксом -ity: creativity (творческие способности).' },
          { no: 34, before: 'The only', after: 'is that the library closes at seven o’clock, and many people would like to stay longer.', clue: 'DIFFICULT', accept: ['difficulty'], explain: 'Существительное с суффиксом -y: difficulty.' }
        ]
      }
    ]
  };

  /* ====================================================================== */
  /* ЛЕКСИКА · ВАРИАНТ 2 (29–34)                                            */
  /* ====================================================================== */

  var vocab2 = {
    id: 'vocabulary-2',
    num: 2,
    label: 'Вариант 2',
    note: 'Тренировочный вариант: лексическая сторона речи, задания 29–34',
    source: 'trainer',
    questions: [
      {
        no: '29–34',
        typeCode: 'Задания 29–34 · лексическая сторона речи',
        kind: 'group',
        instruction: 'Прочитайте текст. Преобразуйте слова так, чтобы они грамматически и лексически соответствовали содержанию текста. Обращайте внимание на часть речи и значение слова.',
        passageTitle: 'A student exchange',
        items: [
          { no: 29, before: 'Last spring I took part in a student exchange programme. It was a very', after: 'trip, and I still remember every day of it.', clue: 'SUCCESS', accept: ['successful'], explain: 'Прилагательное с суффиксом -ful: successful (успешный).' },
          { no: 30, before: 'My host family were', after: 'and patient with my English.', clue: 'FRIEND', accept: ['friendly'], explain: 'Прилагательное с суффиксом -ly: friendly (дружелюбный).' },
          { no: 31, before: 'At first I was afraid of making mistakes, but my teacher said that mistakes are a natural part of', after: '.', clue: 'LEARN', accept: ['learning'], explain: 'Существительное с суффиксом -ing: learning (учение, изучение).' },
          { no: 32, before: 'By the end of the month my', after: 'had become much better.', clue: 'PRONOUNCE', accept: ['pronunciation'], explain: 'Существительное с суффиксом -tion: pronunciation (произношение).' },
          { no: 33, before: 'The only', after: 'was that the trip was too short.', clue: 'DISAPPOINT', accept: ['disappointment'], explain: 'Существительное с суффиксом -ment: disappointment (разочарование).' },
          { no: 34, before: '', after: ', we promised to write to each other and meet again.', clue: 'FINAL', accept: ['finally'], explain: 'Наречие с суффиксом -ly: finally (в конце концов).' }
        ]
      }
    ]
  };

  /* ====================================================================== */
  /* ПИСЬМО · ВАРИАНТ 2 (35)                                                */
  /* ====================================================================== */

  var writing2 = {
    id: 'writing-2',
    num: 2,
    label: 'Вариант 2',
    title: 'Free time and hobbies',
    real: true,
    source: 'trainer',
    from: 'Tom@mail.uk',
    to: 'Russian_friend@oge.ru',
    subject: 'Free time',
    stimulus: '…I’ve got a new hobby: I’ve started collecting old coins. My dad says it’s boring, but I love reading about the history of every coin.\n\n…What do you do in your free time? What hobby would you like to start, and why? Do your friends share your interests?…',
    task: 'Write a message to Tom and answer his 3 questions.',
    limit: 'Write 100–120 words. Remember the rules of email writing.',
    words: '100–120',
    questions: [
      'What do you do in your free time?',
      'What hobby would you like to start, and why?',
      'Do your friends share your interests?'
    ]
  };

  /* ====================================================================== */
  /* УСТНАЯ ЧАСТЬ · ВАРИАНТ 2                                               */
  /* ====================================================================== */

  var speaking2 = {
    id: 'speaking-2',
    num: 2,
    label: 'Вариант 2',
    title: 'Свободное время · чтение вслух, опрос, монолог',
    real: true,
    source: 'trainer',
    parts: [
      {
        no: 1,
        title: 'Задание 1. Чтение текста вслух',
        time: 'Подготовка — 1,5 минуты, чтение — не более 2 минут',
        text: 'Museums are not only quiet buildings with old things inside. Many modern museums are interactive: you can touch the exhibits, press buttons and even take part in experiments. In the past, visitors were asked not to touch anything, but today the situation has changed. Museum workers believe that people remember much more when they use their hands, not only their eyes. That is why science museums are so popular with schoolchildren. Some of them also offer special programmes for families at weekends, and the entrance is often free for children under sixteen.'
      },
      {
        no: 2,
        title: 'Задание 2. Условный диалог-расспрос (телефонный опрос)',
        time: '40 секунд на каждый ответ, всего 6 вопросов',
        intro: 'Electronic assistant: Hello! It’s the electronic assistant of Teen Life. We kindly ask you to take part in our survey. We would like to find out how teenagers spend their free time. Please answer six questions. The survey is anonymous – you don’t have to give your name.',
        questions: [
          'How much free time do you have on school days?',
          'What do you usually do after school?',
          'Do you prefer to spend your free time alone or with friends?',
          'How often do you go to the cinema or to museums?',
          'What do you usually do at weekends?',
          'What would you recommend to a teenager who has no hobby?'
        ]
      },
      {
        no: 3,
        title: 'Задание 3. Тематическое монологическое высказывание',
        time: 'Подготовка — 1,5 минуты, высказывание — не более 2 минут (10–12 предложений)',
        topic: 'You are going to give a talk about your hobby. You will have to start in 1.5 minutes and speak for not more than 2 minutes (10–12 sentences).',
        points: [
          'what hobby you have and when you started it;',
          'why you find it interesting;',
          'who you share your hobby with;',
          'what you would like to try in the future.'
        ],
        note: 'You have to talk continuously.'
      }
    ]
  };

  /* ====================================================================== */
  /* Подстановка вариантов вместо заглушек                                   */
  /* ====================================================================== */

  function setVariants(sectionId, variants) {
    var s = D.getSection(sectionId);
    if (s) s.variants = variants;
  }

  var listening = D.getSection('listening');
  setVariants('listening', [listening.variants[0], listening2]);

  var reading = D.getSection('reading');
  setVariants('reading', [reading.variants[0], reading2]);

  var grammar = D.getSection('grammar');
  setVariants('grammar', [grammar.variants[0], grammar2]);

  var wf = D.getSection('word-formation');
  setVariants('word-formation', [wf.variants[0], wf2]);

  var vocab = D.getSection('vocabulary');
  setVariants('vocabulary', [vocab.variants[0], vocab2]);

  D.writingTasks = [D.writingTasks[0], writing2];
  D.getSection('writing').variants = D.writingTasks;

  D.speakingTasks = [D.speakingTasks[0], speaking2];
  D.getSection('speaking').variants = D.speakingTasks;

  window.OGE_EXTRA = { listening2: listening2, reading2: reading2, grammar2: grammar2, wf2: wf2, vocab2: vocab2, writing2: writing2, speaking2: speaking2 };
}());
