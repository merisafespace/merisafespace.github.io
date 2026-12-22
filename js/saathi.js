/* Saathi — the friendly guide.
   This is NOT an AI. Every answer below is pre-written. Nothing a visitor taps is sent anywhere or stored.
   To change what Saathi says, edit the NODES object. Each node has: label (button text), say (her reply),
   opts (buttons that follow), call (phone buttons) and link (a page link). All text is {en, ur}. */
(function () {
  var root = document.documentElement;
  function lang() { return root.getAttribute('data-lang') === 'ur' ? 'ur' : 'en'; }
  function tx(o) { return o[lang()] || o.en; }

  var FACE =
    '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
    '<circle cx="32" cy="32" r="32" fill="#F2C8CE"/>' +
    '<path d="M11 41C8 24 17 11 32 11s24 13 21 30c-2 11-9 17-21 17S13 52 11 41z" fill="#6B3340"/>' +
    '<ellipse cx="32" cy="37" rx="15" ry="17" fill="#F3CDBB"/>' +
    '<path d="M15.5 35C15 22 22 13.5 32 13.5S49 22 48.5 35C44 27 38.5 23 32 23S20 27 15.5 35z" fill="#8C4F5A"/>' +
    '<g class="eyes"><ellipse cx="26" cy="38" rx="1.9" ry="2.3" fill="#3D2228"/><ellipse cx="38" cy="38" rx="1.9" ry="2.3" fill="#3D2228"/></g>' +
    '<ellipse cx="21.5" cy="44" rx="3.4" ry="2.2" fill="#E9A5AE" opacity=".65"/>' +
    '<ellipse cx="42.5" cy="44" rx="3.4" ry="2.2" fill="#E9A5AE" opacity=".65"/>' +
    '<path d="M27 46.5q5 4.6 10 0" fill="none" stroke="#6B3340" stroke-width="1.8" stroke-linecap="round"/>' +
    '</svg>';

  var ROZAN = ['0800-22444', 'ROZAN'], DRF = ['0800-39393', 'DRF'], NCCIA = ['1799', 'NCCIA'], POLICE = ['15', { en: 'Police', ur: 'پولیس' }];

  var NODES = {
    start: {
      say: { en: 'Hi, I\'m Saathi. I\'m here to point you to the right place. What do you need?',
             ur: 'سلام، میں ساتھی ہوں۔ میں آپ کو درست جگہ تک پہنچانے میں مدد کروں گی۔ آپ کو کس چیز کی ضرورت ہے؟' },
      opts: ['danger', 'photos', 'harass', 'nikah', 'talk']
    },
    danger: {
      label: { en: 'I am in danger right now', ur: 'میں ابھی خطرے میں ہوں' },
      say: { en: 'Please call now. 15 is the police emergency line and 1799 is the NCCIA. Everything else can wait.',
             ur: 'براہ کرم ابھی کال کریں۔ 15 پولیس ایمرجنسی لائن ہے اور 1799 این سی سی آئی اے۔ باقی سب بعد میں ہو سکتا ہے۔' },
      call: [POLICE, NCCIA], opts: ['start']
    },
    photos: {
      label: { en: 'Someone is sharing or morphing my photos', ur: 'کوئی میری تصاویر شیئر یا ان میں رد و بدل کر رہا ہے' },
      say: { en: 'I\'m sorry this is happening. It is not your fault, and a morphed picture is still abuse. Before you block or delete anything, take full-screen screenshots that show the profile, link, date and time.',
             ur: 'مجھے افسوس ہے کہ آپ کے ساتھ ایسا ہو رہا ہے۔ اس میں آپ کا کوئی قصور نہیں، اور تبدیل شدہ تصویر بھی ہراسانی ہے۔ کچھ بھی بلاک یا ڈیلیٹ کرنے سے پہلے ایسے مکمل اسکرین شاٹس لیں جن میں پروفائل، لنک، تاریخ اور وقت نظر آئے۔' },
      opts: ['report', 'talk', 'start']
    },
    harass: {
      label: { en: 'Someone is harassing or stalking me online', ur: 'کوئی مجھے آن لائن ہراساں یا میرا پیچھا کر رہا ہے' },
      say: { en: 'That is not okay. Pakistani law treats online harassment and stalking as offences under PECA 2016. Start by saving evidence, then report.',
             ur: 'یہ بالکل درست نہیں۔ پاکستانی قانون میں آن لائن ہراسانی اور پیچھا کرنا پیکا 2016 کے تحت جرم ہے۔ پہلے ثبوت محفوظ کریں، پھر رپورٹ کریں۔' },
      opts: ['report', 'talk', 'start']
    },
    report: {
      label: { en: 'How do I report it?', ur: 'میں اسے رپورٹ کیسے کروں؟' },
      say: { en: 'Four steps. 1) Screenshot everything first. 2) Report it on the platform, then block. 3) Call the NCCIA on 1799. Keep your CNIC ready, or a parent or guardian\'s if you are under 18. 4) The DRF helpline can guide you for free.',
             ur: 'چار مراحل۔ 1) سب سے پہلے ہر چیز کا اسکرین شاٹ لیں۔ 2) پلیٹ فارم پر رپورٹ کریں، پھر بلاک کریں۔ 3) این سی سی آئی اے کو 1799 پر کال کریں۔ اپنا شناختی کارڈ تیار رکھیں، یا 18 سال سے کم عمر ہونے پر والدین یا سرپرست کا۔ 4) ڈی آر ایف ہیلپ لائن مفت رہنمائی دے سکتی ہے۔' },
      call: [NCCIA, DRF], link: ['digital-rights.html#steps', { en: 'Read the full steps', ur: 'مکمل مراحل پڑھیں' }], opts: ['talk', 'start']
    },
    talk: {
      label: { en: 'I would like to talk to someone', ur: 'میں کسی سے بات کرنا چاہتی ہوں' },
      say: { en: 'You do not have to carry this alone. ROZAN offers emotional support on 0800-22444 (10 AM to 6 PM). The DRF helpline, 0800-39393, is open 9 AM to 5 PM. Both are toll-free.',
             ur: 'آپ کو یہ بوجھ اکیلے اٹھانے کی ضرورت نہیں۔ روزن 0800-22444 پر جذباتی مدد دیتی ہے (صبح 10 تا شام 6 بجے)۔ ڈی آر ایف ہیلپ لائن 0800-39393 صبح 9 تا شام 5 بجے کھلی ہے۔ دونوں ٹول فری ہیں۔' },
      call: [ROZAN, DRF], link: ['get-help.html', { en: 'See all helplines', ur: 'تمام ہیلپ لائنز دیکھیں' }], opts: ['start']
    },
    nikah: {
      label: { en: 'I am about to sign my Nikah Nama', ur: 'میں نکاح نامے پر دستخط کرنے والی ہوں' },
      say: { en: 'Good thinking, asking before you sign. You can read it, ask questions, and ask for terms to be added. Three places to look: Haq Mehr, Clause 17 and Column 18.',
             ur: 'دستخط سے پہلے پوچھنا اچھی بات ہے۔ آپ اسے پڑھ سکتی ہیں، سوال کر سکتی ہیں، اور شرائط شامل کروانے کا کہہ سکتی ہیں۔ تین جگہیں دیکھیں: حق مہر، شق 17 اور کالم 18۔' },
      opts: ['haq', 'c17', 'c18', 'checklist', 'start']
    },
    haq: {
      label: { en: 'What about Haq Mehr?', ur: 'حق مہر کے بارے میں؟' },
      say: { en: 'Haq Mehr is your own legal right, not a gift controlled by relatives. Check that the total amount, the part paid at the wedding and the deferred part are all written down.',
             ur: 'حق مہر آپ کا اپنا قانونی حق ہے، ایسا تحفہ نہیں جو رشتہ داروں کے اختیار میں ہو۔ دیکھ لیں کہ کل رقم، نکاح پر ادا ہونے والا حصہ اور مؤخر حصہ، سب لکھے ہوئے ہیں۔' },
      opts: ['c17', 'c18', 'start']
    },
    c17: {
      label: { en: 'What is Clause 17?', ur: 'شق 17 کیا ہے؟' },
      say: { en: 'Clause 17 is for special conditions. Anything written there becomes binding once signed, and leaving it blank is a choice, not a requirement. For example, you can ask to keep your right to study or to work.',
             ur: 'شق 17 خصوصی شرائط کے لیے ہے۔ یہاں جو لکھا جائے وہ دستخط کے بعد نافذ العمل ہو جاتا ہے، اور اسے خالی چھوڑنا ایک انتخاب ہے، لازمی نہیں۔ مثال کے طور پر آپ تعلیم یا ملازمت جاری رکھنے کا حق لکھوا سکتی ہیں۔' },
      link: ['nikah-nama.html#clause-17', { en: 'See sample wording', ur: 'نمونے کے جملے دیکھیں' }], opts: ['haq', 'c18', 'start']
    },
    c18: {
      label: { en: 'What is Column 18?', ur: 'کالم 18 کیا ہے؟' },
      say: { en: 'Column 18 is Talaq-e-Tafweez. It lets the husband delegate his right of divorce to his wife under agreed conditions. You only need to ask whether it is filled in. It is not the same as Khul.',
             ur: 'کالم 18 طلاقِ تفویض ہے۔ اس کے ذریعے شوہر طے شدہ شرائط کے تحت طلاق کا حق بیوی کو تفویض کرتا ہے۔ آپ کو صرف پوچھنا ہے کہ یہ پُر کیا گیا ہے یا نہیں۔ یہ خلع سے مختلف ہے۔' },
      link: ['nikah-nama.html#column-18', { en: 'Read more', ur: 'مزید پڑھیں' }], opts: ['haq', 'c17', 'start']
    },
    checklist: {
      label: { en: 'Show me a checklist', ur: 'مجھے چیک لسٹ دکھائیں' },
      say: { en: 'There is a short checklist you can tick through before you sign.',
             ur: 'دستخط سے پہلے دیکھنے کے لیے ایک مختصر چیک لسٹ موجود ہے۔' },
      link: ['nikah-nama.html#before-you-sign', { en: 'Open the checklist', ur: 'چیک لسٹ کھولیں' }], opts: ['start']
    }
  };

  var fab, bubble, panel, log, optsEl, built = false;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function build() {
    if (built) return; built = true;
    fab = el('button', 'saathi-fab', FACE);
    fab.type = 'button';
    fab.id = 'saathiFab';
    fab.setAttribute('aria-haspopup', 'dialog');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'saathiPanel');

    bubble = el('div', 'saathi-hello');
    bubble.setAttribute('hidden', '');
    var bt = el('button', 'saathi-hello-btn');
    bt.type = 'button';
    bubble.appendChild(bt);
    var bx = el('button', 'saathi-hello-x', '×');
    bx.type = 'button';
    bx.setAttribute('aria-label', 'Dismiss');
    bubble.appendChild(bx);

    panel = el('section', 'saathi-panel');
    panel.id = 'saathiPanel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-labelledby', 'saathiTitle');
    panel.setAttribute('hidden', '');
    var head = el('div', 'saathi-head');
    head.appendChild(el('div', 'saathi-avatar', FACE));
    var ht = el('div', 'saathi-head-text',
      '<strong id="saathiTitle"><span class="en">Saathi</span><span class="ur" lang="ur">ساتھی</span></strong>' +
      '<span class="saathi-sub"><span class="en">Your guide to Meri Safe Space</span><span class="ur" lang="ur">میری سیف اسپیس میں آپ کی رہنما</span></span>');
    head.appendChild(ht);
    var close = el('button', 'saathi-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    head.appendChild(close);
    panel.appendChild(head);

    log = el('div', 'saathi-log');
    log.setAttribute('aria-live', 'polite');
    panel.appendChild(log);
    optsEl = el('div', 'saathi-opts');
    panel.appendChild(optsEl);
    panel.appendChild(el('p', 'saathi-note',
      '<span class="en">Saathi is a guide with pre-written answers, not an AI. Nothing you tap is saved or sent anywhere.</span>' +
      '<span class="ur" lang="ur">ساتھی پہلے سے لکھے گئے جوابات والی رہنما ہے، مصنوعی ذہانت نہیں۔ آپ جو بھی منتخب کریں وہ کہیں محفوظ یا ارسال نہیں ہوتا۔</span>'));

    document.body.appendChild(panel);
    document.body.appendChild(bubble);
    document.body.appendChild(fab);

    fab.addEventListener('click', function () { panel.hasAttribute('hidden') ? open() : closePanel(); });
    close.addEventListener('click', closePanel);
    bt.addEventListener('click', function () { dismissHello(); open(); });
    bx.addEventListener('click', dismissHello);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hasAttribute('hidden')) closePanel();
    });
  }

  function dismissHello() {
    bubble.setAttribute('hidden', '');
    try { sessionStorage.setItem('mss-saathi-hello', '1'); } catch (e) {}
  }

  function scrollDown() { log.scrollTop = log.scrollHeight; }

  function say(node, instant) {
    var m = el('div', 'saathi-msg saathi-bot');
    m.appendChild(el('div', 'saathi-msg-av', FACE));
    var body = el('div', 'saathi-msg-body');
    body.appendChild(el('p', null, tx(node.say)));
    if (node.call) {
      var row = el('div', 'saathi-calls');
      node.call.forEach(function (c) {
        var name = typeof c[1] === 'string' ? c[1] : tx(c[1]);
        var a = el('a', 'saathi-call', '<span class="num">' + c[0] + '</span> <span>' + name + '</span>');
        a.href = 'tel:' + c[0].replace(/-/g, '');
        row.appendChild(a);
      });
      body.appendChild(row);
    }
    if (node.link) {
      var l = el('a', 'saathi-link', tx(node.link[1]) + (lang() === 'ur' ? ' ←' : ' →'));
      l.href = node.link[0];
      body.appendChild(l);
    }
    m.appendChild(body);
    log.appendChild(m);
    scrollDown();
  }

  function showOpts(node) {
    optsEl.innerHTML = '';
    (node.opts || []).forEach(function (k) {
      var n = NODES[k];
      var b = el('button', 'saathi-opt', k === 'start' ? (lang() === 'ur' ? 'شروع سے' : 'Start over') : tx(n.label));
      b.type = 'button';
      b.addEventListener('click', function () { choose(k); });
      optsEl.appendChild(b);
    });
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function choose(key) {
    var n = NODES[key];
    if (key !== 'start') {
      var u = el('div', 'saathi-msg saathi-me');
      u.appendChild(el('div', 'saathi-msg-body', '<p>' + tx(n.label) + '</p>'));
      log.appendChild(u);
    }
    optsEl.innerHTML = '';
    var go = function () { say(n); showOpts(n); scrollDown(); setTimeout(scrollDown, 60); };
    if (reduce) go(); else setTimeout(go, 380);
    scrollDown();
  }

  function restart() {
    log.innerHTML = '';
    optsEl.innerHTML = '';
    say(NODES.start);
    showOpts(NODES.start);
  }

  function open() {
    if (!log.childNodes.length) restart();
    panel.removeAttribute('hidden');
    fab.setAttribute('aria-expanded', 'true');
    dismissHello();
    var first = optsEl.querySelector('button');
    if (first) first.focus();
  }
  function closePanel() {
    panel.setAttribute('hidden', '');
    fab.setAttribute('aria-expanded', 'false');
    fab.focus();
  }

  function init() {
    build();
    var seen = false;
    try { seen = sessionStorage.getItem('mss-saathi-hello') === '1'; } catch (e) {}
    function setHello() {
      bubble.querySelector('.saathi-hello-btn').textContent =
        lang() === 'ur' ? 'سلام، میں ساتھی ہوں۔ شروع کہاں سے کریں؟' : 'Hi, I\'m Saathi. Not sure where to start?';
    }
    setHello();
    if (!seen) setTimeout(function () { if (panel.hasAttribute('hidden')) bubble.removeAttribute('hidden'); }, 2500);
    new MutationObserver(function () {
      setHello();
      if (!panel.hasAttribute('hidden')) restart(); else log.innerHTML = '';
    }).observe(root, { attributes: true, attributeFilter: ['data-lang'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
