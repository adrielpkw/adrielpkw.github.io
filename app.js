(function () {
  'use strict';
  var T = window.I18N;
  var LANGS = ['en', 'zh', 'ms', 'ja'];
  var HTML_LANG = { en: 'en', zh: 'zh', ms: 'ms', ja: 'ja' };
  var lang = 'en';

  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }

  /* ---------- language ---------- */
  function detectLang() {
    var saved = load('lang');
    if (saved && T[saved]) return saved;
    var nav = (navigator.language || 'en').toLowerCase();
    if (nav.indexOf('zh') === 0) return 'zh';
    if (nav.indexOf('ms') === 0 || nav.indexOf('id') === 0) return 'ms';
    if (nav.indexOf('ja') === 0) return 'ja';
    return 'en';
  }

  function applyLang(next) {
    lang = next;
    var d = T[lang];
    document.documentElement.lang = HTML_LANG[lang];
    window.CUR_LANG = lang;
    document.title = d._title;
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      var v = d[el.getAttribute('data-i18n')];
      if (v !== undefined) el.textContent = v;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-resume]'), function (el) {
      if (d.resume_file) el.setAttribute('href', d.resume_file);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-placeholder]'), function (el) {
      var v = d[el.getAttribute('data-i18n-placeholder')];
      if (v !== undefined) el.setAttribute('placeholder', v);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (el) {
      var v = d[el.getAttribute('data-i18n-aria')];
      if (v !== undefined) el.setAttribute('aria-label', v);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.langs button'), function (b) {
      b.setAttribute('aria-current', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    resetChat();
    try { document.dispatchEvent(new Event('langchange')); } catch (e) { /* old browser */ }
  }

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById('themeBtn');
  function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    themeBtn.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0E1116' : '#F7F6F2');
  }
  themeBtn.addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    save('theme', next);
  });
  setTheme(currentTheme());

  /* ---------- chat ---------- */
  var log = document.getElementById('chatLog');
  var form = document.getElementById('chatForm');
  var input = document.getElementById('chatInput');

  function addMsg(text, who) {
    var div = document.createElement('div');
    div.className = 'msg ' + who;
    div.textContent = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }
  function resetChat() {
    log.textContent = '';
    addMsg(T[lang].a_hello, 'bot');
  }

  /* Topics the built-in assistant can answer. Only about Kim Wei; anything else is refused. */
  var TOPICS = [
    ['a_avail',     /avail|relocat|hiring|\bhire\b|job|opportunit|notice period|open to|搬迁|求职|入职|职位|机会|relokasi|berpindah|ketersediaan|terbuka|移住|転職|就業|求人/i],
    ['a_migration', /migrat|react native|angular|cordova|micro-?frontend|storyboard|迁移|微前端|migrasi|移行|マイクロフロント/i],
    ['a_ai',        /\bai\b|claude|copilot|kiro|steering|prompt|artificial|人工智能|智能|提示词|kecerdasan|alat ai|aiツール|プロンプト/i],
    ['a_java',      /java|spring|backend|back-end|mysql|python|后端|bahagian belakang|バックエンド/i],
    ['a_lang',      /language|japanese|jlpt|\bn5\b|chinese|malay|english|语言|日语|中文|马来|bahasa|jepun|言語|日本語|中国語|マレー/i],
    ['a_edu',       /educat|degree|universit|study|studies|gpa|cgpa|学历|大学|学位|pendidikan|ijazah|universiti|学歴/i],
    ['a_contact',   /contact|e-?mail|linkedin|github|phone|联系|电子邮件|hubung|e-mel|連絡|メール/i],
    ['a_about',     /\bwho\b|experience|introduc|summary|background|kim wei|简介|经验|介绍|siapa|pengalaman|perkenal|経歴|経験|紹介|誰/i]
  ];

  function localAnswerKey(q) {
    for (var i = 0; i < TOPICS.length; i++) {
      if (TOPICS[i][1].test(q)) return TOPICS[i][0];
    }
    return 'a_refuse';
  }

  function ask(question) {
    var endpoint = window.CHAT_ENDPOINT;
    if (!endpoint) { return Promise.resolve(T[lang][localAnswerKey(question)]); }
    return fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: question, lang: lang })
    }).then(function (r) {
      if (!r.ok) throw new Error('bad status');
      return r.json();
    }).then(function (j) {
      if (!j || typeof j.answer !== 'string') throw new Error('bad body');
      return j.answer;
    }).catch(function () {
      return T[lang][localAnswerKey(question)] || T[lang].a_error;
    });
  }

  function submit(question) {
    question = (question || '').trim();
    if (!question) return;
    addMsg(question, 'me');
    ask(question).then(function (answer) { addMsg(answer, 'bot'); });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value;
    input.value = '';
    submit(q);
  });
  Array.prototype.forEach.call(document.querySelectorAll('.chip-btn'), function (b) {
    b.addEventListener('click', function () {
      var key = b.getAttribute('data-q');
      addMsg(b.textContent, 'me');
      addMsg(T[lang][key], 'bot');
    });
  });

  /* ---------- language buttons ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.langs button'), function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-lang');
      if (LANGS.indexOf(next) === -1) return;
      save('lang', next);
      applyLang(next);
    });
  });

  applyLang(detectLang());
})();

