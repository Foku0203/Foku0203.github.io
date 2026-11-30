/* Poworis Meesaeng — portfolio interactions
   Theme toggle · EN/TH language · ErgoVision gallery & tabs · lightbox · reveal */
(function () {
  'use strict';
  var root = document.documentElement;

  /* ---------------- Thai translations ----------------
     English lives in the HTML; this table swaps it for Thai. */
  var TH = {
    'skip': 'ข้ามไปยังเนื้อหา',
    'nav.work': 'ผลงาน', 'nav.chatbots': 'แชตบอต', 'nav.building': 'กำลังทำ', 'nav.skills': 'ทักษะ', 'nav.about': 'เกี่ยวกับ', 'nav.contact': 'ติดต่อ',
    'cta.resumeShort': 'เรซูเม่', 'cta.resume': 'ดาวน์โหลดเรซูเม่', 'cta.work': 'ดูผลงาน', 'cta.code': 'ดูโค้ด',
    'hero.eyebrow': 'กำลังหาที่ฝึกงานสาย AI & Automation · ม.ค. – พ.ค. 2570',
    'hero.title': 'ผมสร้างเครื่องมือ AI ที่<span class="grad">แก้ปัญหาได้จริง</span> ตั้งแต่โมเดลจนถึงแอปที่คนใช้',
    'hero.lead': 'นักศึกษาปี 4 สาขาวิทยาการข้อมูลและนวัตกรรมซอฟต์แวร์ มหาวิทยาลัยอุบลราชธานี ผมนำ Computer Vision แชตบอต และระบบอัตโนมัติมาทำเป็นผลิตภัณฑ์ที่ใช้งานได้จริง และทดสอบอย่างจริงจังเหมือนจะขึ้นระบบจริง',
    'hero.role': 'AI & Automation · มหาวิทยาลัยอุบลราชธานี',
    'stat.vision': 'แอป AI Vision', 'stat.tests': 'เทสต์อัตโนมัติที่เขียน', 'stat.roles': 'บทบาทผู้ใช้ใน workflow เดียว',

    'work.kicker': '01 — ผลงานเด่น', 'work.title': 'ผลงานที่คัดมา',
    'work.sub': 'ทุกโปรเจกต์ด้านล่างผมออกแบบ พัฒนา และทดสอบเองทั้งหมด ทั้งโมเดล backend เว็บ และแอปมือถือ',
    'ergo.lead': 'แพลตฟอร์ม AI ประเมินท่าทางการทำงานในโรงงาน หัวหน้างานถ่ายวิดีโอพนักงาน AI จับจุดข้อต่อ 33 จุด แล้วคำนวณความเสี่ยงด้านการยศาสตร์ตามมาตรฐาน RULA และ REBA จากนั้นติดตามการแก้ไขจนสถานีงานปลอดภัย',
    'fact.problem': 'ปัญหา', 'fact.built': 'สิ่งที่สร้าง', 'fact.role': 'บทบาทของผม', 'fact.quality': 'คุณภาพ',
    'ergo.problem': 'การประเมิน RULA/REBA แบบเดิมใช้กระดาษ ช้า และติดตามผลยาก',
    'ergo.built': 'เว็บแอป (PWA) + แอป Flutter ใช้ฐานข้อมูลคลาวด์ร่วมกัน sync แบบ real-time',
    'ergo.role': '<b>พัฒนาคนเดียว</b> ตั้งแต่สเปก UI ระบบ AI backend การทดสอบ จนถึงเอกสาร',
    'ergo.quality': '<b>เทสต์อัตโนมัติ 67 ตัว</b> UAT 25 สถานการณ์ และ QA 28 เคส',
    'tab.web': 'เว็บแดชบอร์ด', 'tab.mobile': 'แอปมือถือ',
    'cap.dash': 'แดชบอร์ด — KPI จุดเสี่ยงบนแผนผังร่างกาย คะแนนรายแผนก และแนวโน้มรายเดือน',
    'cap.assess': 'ผลการประเมิน — คะแนน RULA/REBA แผนผังร่างกาย และข้อเสนอแนะการปรับปรุง',
    'cap.stations': 'สถานีงาน — QR ประจำสถานีสำหรับพิมพ์ติดหน้างาน พร้อมคะแนนความเสี่ยงล่าสุด',
    'cap.actions': 'งานแก้ไข — บอร์ดติดตามการปรับปรุงสถานีงาน เทียบคะแนนก่อน/หลัง',
    'cap.history': 'ประวัติ — ค้นหา กรองตามแผนก สถานี วันที่ ความเสี่ยง และส่งออก CSV',
    'cap.login': 'เข้าสู่ระบบ — ล็อกอินด้วยรหัสพนักงาน หรือสแกน QR จากมือถือ',
    'm.s1': 'ข้อมูลงานและรูป/วิดีโอ', 'm.s2': 'AI แนะนำเฟรมที่เสี่ยงที่สุด', 'm.s3': 'AI วัดมุมข้อต่อ', 'm.s4': 'คนตรวจทานและกรอกปัจจัยเพิ่ม',
    'm.s5': 'คะแนน RULA / REBA และระดับการแก้ไข', 'm.sup': 'ภาพรวมแผนกและสแกน QR', 'm.wrk': 'เห็นเฉพาะผลที่ยืนยันแล้วของตัวเอง',
    'ergo.h1': '<b>AI ประมวลผลในเครื่อง:</b> MediaPipe Pose รันในเบราว์เซอร์ วิดีโอดิบจึงไม่ถูกส่งออกจากมือถือโดยค่าเริ่มต้น',
    'ergo.h2': '<b>คนตรวจสอบเสมอ:</b> AI เสนอมุมและคะแนน แต่เจ้าหน้าที่ความปลอดภัยต้องตรวจทานและยืนยันทุกครั้ง',
    'ergo.h3': '<b>Workflow อัตโนมัติ:</b> QR ประจำสถานีงาน อนุมัติตาม 6 บทบาทด้วย row-level security และสร้างรายงาน PDF ภาษาไทยอัตโนมัติ',
    'ergo.h4': '<b>ออกแบบเพื่อความเป็นส่วนตัว:</b> เบลอใบหน้าก่อนจัดเก็บ มีการขอความยินยอมตาม PDPA และตั้งระยะเวลาเก็บข้อมูลได้',
    'ergo.h5': '<b>ทดสอบเพื่อใช้งานจริง:</b> unit 28, e2e (Playwright) 16, Flutter 23 ตัว, UAT 6 บทบาท × 10 หน้า และตรวจ XSS, CSV injection, WCAG AA',
    'ergo.h6': '<b>มีเอกสารครบ:</b> เขียนสเปกและ README ให้ทีม (และ AI ผู้ช่วยเขียนโค้ด) ทำงานต่อได้',
    'mm.f1': 'รูปภาพ', 'mm.f2': 'หาใบหน้า', 'mm.f4': 'เพลงไทย',
    'mm.lead': 'เว็บแอปที่อ่านอารมณ์จากรูปใบหน้า แล้วแนะนำเพลงไทยที่เข้ากับอารมณ์นั้น',
    'mm.b1': 'โมเดล Residual CNN เทรนด้วย FER2013 (7 อารมณ์) ร่วมกับการหาใบหน้าด้วย OpenCV พร้อมค่าความมั่นใจ',
    'mm.b2': 'จัดอันดับเพลงด้วย cosine similarity จาก valence, energy, danceability ผู้ใช้กดถูกใจ บันทึก และเล่นผ่าน Spotify/YouTube ได้',
    'mm.b3': 'ระบบผู้ดูแล: สลับเวอร์ชันโมเดล AI ได้ทันที จัดการคลังเพลง และวิเคราะห์พฤติกรรมผู้ใช้',
    'ppe.lead': 'ระบบเบิกจ่ายอุปกรณ์ป้องกันส่วนบุคคลอัตโนมัติ พนักงานขอเบิกผ่านมือถือ หัวหน้าอนุมัติ คลังจองสต็อกให้ แล้วส่งมอบด้วย QR ที่ใช้ได้ครั้งเดียว',
    'ppe.problem': 'การเบิก PPE ด้วยกระดาษ ตรวจสิทธิ์ยาก ติดตามสต็อกยาก และพิสูจน์ไม่ได้ว่าใครรับของไปแล้ว',
    'ppe.built': 'แอป Flutter + Django REST API สำหรับ 5 บทบาท: พนักงาน หัวหน้างาน เจ้าหน้าที่คลัง จป. และผู้ดูแลระบบ',
    'ppe.role': '<b>Full-stack</b> — API แอปมือถือ ตรรกะสต็อก เทสต์ และ CI',
    'ppe.quality': '<b>เทสต์อัตโนมัติ 50 ตัว</b> (backend 24 + Flutter 26) บน GitHub Actions CI',
    'p.c1': 'หน้าแรก — ของพร้อมรับและคำขอที่เปิดอยู่', 'p.c2': 'แคตตาล็อก PPE พร้อมจำนวนคงเหลือ', 'p.c3': 'โควตา อายุใช้งาน และตรวจสิทธิ์อัตโนมัติ',
    'p.c4': 'ขอเบิก → อนุมัติ → พร้อมรับ → รับของ', 'p.c5': 'รหัสใช้ครั้งเดียวและมีวันหมดอายุ', 'p.c6': 'คิวอนุมัติพร้อมแจ้งเกินกำหนด (SLA)',
    'p.c7': 'สต็อก ยอดจอง และจุดสั่งซื้อ', 'p.c8': 'ภาพรวม SLA และเมนูลัด', 'p.c9': 'แจ้งเตือนสถานะ', 'p.c10': 'บันทึกการใช้งานทั้งหมด',
    'ppe.h1': '<b>ตรวจสิทธิ์อัตโนมัติ:</b> เช็กโควตาและอายุการใช้งาน ถ้าขอก่อนกำหนดหรือเกินโควตาจะเข้าสู่การอนุมัติพิเศษพร้อมเหตุผล',
    'ppe.h2': '<b>จองสต็อกแบบระบบจอง:</b> จองตามล็อตแบบ FEFO (หมดอายุก่อน จ่ายก่อน) มีจุดสั่งซื้อและแจ้งเตือนสต็อกต่ำ',
    'ppe.h3': '<b>ส่งมอบอย่างปลอดภัย:</b> QR ใช้ครั้งเดียวและหมดอายุ เจ้าหน้าที่คลังสแกนเพื่อจ่ายของ',
    'ppe.h4': '<b>ติดตาม SLA:</b> คำขอที่เกินกำหนดจะถูกแจ้งให้หัวหน้าและผู้ดูแลเห็น',
    'ppe.h5': '<b>ออกแบบเพื่อพนักงานจริง:</b> ชื่ออุปกรณ์มีทั้งไทย อังกฤษ เมียนมา และจีน และมีคิวออฟไลน์ที่ sync ภายหลัง',
    'ppe.h6': '<b>ตรวจสอบย้อนหลังได้:</b> แจ้งเตือนทุกขั้นตอน และมีบันทึกการใช้งานระบบครบถ้วน',

    'chat.kicker': '02 — แชตบอตและระบบอัตโนมัติ', 'chat.title': 'บอตที่คุยกับผู้ใช้จริง',
    'chat.sub': 'เชื่อมตรรกะและ AI เข้ากับแอปแชตที่ผู้คนใช้อยู่ทุกวัน',
    'line.title': '“Kapook” — บอต LINE เช็กคะแนน',
    'line.lead': 'บอตบน LINE Official Account นักเรียนพิมพ์รหัส แล้วได้คะแนนของตัวเองกลับมาทันที',
    'line.b1': 'ตั้งค่า Messaging API channel, webhook และข้อความต้อนรับอัตโนมัติใน LINE Developers',
    'line.b2': 'ตรวจข้อมูลที่ผู้ใช้พิมพ์ ถ้ารูปแบบผิดจะขอใหม่ และตอบ “ไม่พบข้อมูลนักเรียน” เมื่อไม่มีรหัสนั้น',
    'n8n.f1': 'ข้อความ', 'n8n.f3': 'API จัดประเภท',
    'n8n.title': 'แชตบอตและระบบอัตโนมัติด้วย n8n',
    'n8n.lead': 'ผมสร้างแชตบอตและ workflow อัตโนมัติด้วย n8n และเขียนบริการ AI ของตัวเองเสริมเมื่อ node สำเร็จรูปไม่พอ',
    'n8n.b1': 'ตัวจัดประเภทข้อความภาษาไทย (PyThaiNLP + TF-IDF + SVM) แยกข้อความเป็น To-do, Summarize หรือ Other',
    'n8n.b2': 'เปิดเป็น API ด้วย FastAPI ส่งกลับประเภทและความน่าจะเป็น พร้อมให้ n8n เรียกผ่าน HTTP node',

    'wip.kicker': '03 — กำลังพัฒนา', 'wip.title': 'เกมวาดรูปและแกลเลอรีแบบผู้เล่นหลายคนบน Roblox',
    'wip.tag': 'กำลังพัฒนา · มีแผนปล่อยเกม',
    'wip.lead': 'ผู้เล่นวาดรูป แข่งขัน และโหวต แล้วนำผลงานไปจัดแสดงในแกลเลอรีส่วนตัวที่ตกแต่งได้ ผมพัฒนาโดยใช้ AI (Claude) เป็นคู่หูเขียนโค้ด ตั้งแต่ระบบเกม สคริปต์ ไปจนถึงการทดสอบ และตั้งใจจะปล่อยเกมบน Roblox',
    'wip.m1': 'ห้องวาดแบบจับเวลาและฟรีสไตล์', 'wip.m2': 'ดวลวาดรูปแบบ 1 ต่อ 1', 'wip.m3': 'ห้องโหวต', 'wip.m4': 'แกลเลอรีส่วนตัวและของตกแต่ง',

    'skills.kicker': '04 — เครื่องมือ', 'skills.title': 'ทักษะและเครื่องมือ',
    'skills.sub': 'สิ่งที่ผมใช้พาไอเดียจากต้นแบบไปเป็นระบบที่คนใช้งานได้อย่างมั่นใจ',
    'sk.chat': 'แชตบอตและระบบอัตโนมัติ', 'sk.web': 'เว็บและ Backend', 'sk.qa': 'การทดสอบและคุณภาพ', 'sk.ai': 'พัฒนาร่วมกับ AI',

    'about.kicker': '05 — เกี่ยวกับผม', 'about.title': 'รู้จักผมมากขึ้น',
    'about.edu': 'การศึกษาและช่วงฝึกงาน', 'about.uni': 'มหาวิทยาลัย', 'about.uniVal': 'มหาวิทยาลัยอุบลราชธานี',
    'about.major': 'สาขา', 'about.grad': 'ปีที่จบ', 'about.intern': 'ฝึกงาน', 'about.internVal': 'ม.ค. – พ.ค. 2570 · On-site หรือ Hybrid (กรุงเทพฯ)',
    'about.why': 'สิ่งที่ผลักดันผม',
    'about.i1': 'ผมชอบเล่นเกมที่ได้คุยโต้ตอบกับตัวละคร AI ซึ่งทำให้ผมสนใจว่า AI จะสนทนาได้เป็นธรรมชาติและมีประโยชน์จริงได้อย่างไร',
    'about.i2': 'ผมชอบเปลี่ยนงานที่ทำด้วยมือและยุ่งยาก ให้เป็นระบบอัตโนมัติที่เรียบง่ายและช่วยประหยัดเวลา',
    'about.i3': 'ผมใส่ใจช่วงท้ายของงาน ทั้งเทสต์ เอกสาร และ UI ที่ผู้ใช้จริงเข้าใจได้',

    'contact.title': 'มาสร้างสิ่งที่มีประโยชน์ด้วยกันครับ',
    'contact.sub': 'ผมกำลังหาที่ฝึกงานสาย AI & Automation ช่วงมกราคม – พฤษภาคม 2570 ติดต่อทางอีเมลได้เร็วที่สุดครับ',
    'footer.note': 'ออกแบบและพัฒนาเอง · โฮสต์บน GitHub Pages'
  };

  /* ---------------- Language ---------------- */
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n], [data-i18n-html]'));
  var EN = {};
  nodes.forEach(function (el) {
    var k = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html');
    if (!(k in EN)) EN[k] = el.hasAttribute('data-i18n-html') ? el.innerHTML : el.textContent;
  });
  function t(key, lang) {
    if (lang === 'th' && TH[key]) return TH[key].replace(/แชตบอต/g, 'แชต⁠บอต'); // keep the word together
    return EN[key] || '';
  }
  var currentLang = 'en';
  function setLang(lang) {
    currentLang = lang === 'th' ? 'th' : 'en';
    root.lang = currentLang;
    nodes.forEach(function (el) {
      var html = el.hasAttribute('data-i18n-html');
      var k = el.getAttribute(html ? 'data-i18n-html' : 'data-i18n');
      var v = t(k, currentLang);
      if (html) el.innerHTML = v; else el.textContent = v;
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === currentLang));
    });
    try { localStorage.setItem('pm-lang', currentLang); } catch (e) {}
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });
  var savedLang = null; try { savedLang = localStorage.getItem('pm-lang'); } catch (e) {}
  setLang(savedLang === 'th' ? 'th' : 'en');

  /* ---------------- Theme ---------------- */
  var themeBtn = document.getElementById('themeBtn');
  function applyThemeLabel() {
    var dark = root.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('pm-theme', next); } catch (e) {}
    applyThemeLabel();
  });
  applyThemeLabel();

  /* ---------------- Header & mobile menu ---------------- */
  var header = document.querySelector('.header');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var nav = document.getElementById('nav'), menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); });
  });

  // Active nav link on scroll
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (l) { var s = document.querySelector(l.getAttribute('href')); if (s) spy.observe(s); });
  }

  /* ---------------- ErgoVision tabs ---------------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  function selectTab(tab) {
    tabs.forEach(function (tb) {
      var on = tb === tab;
      tb.setAttribute('aria-selected', String(on));
      tb.tabIndex = on ? 0 : -1;
      document.getElementById(tb.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (tb, i) {
    tb.addEventListener('click', function () { selectTab(tb); });
    tb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        selectTab(n); n.focus();
      }
    });
  });

  /* ---------------- ErgoVision desktop gallery ---------------- */
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('#ergoThumbs .thumb'));
  var mainImg = document.getElementById('ergoMain'), mainBtn = document.getElementById('ergoMainBtn'), cap = document.getElementById('ergoCap');
  thumbs.forEach(function (th, i) {
    th.addEventListener('click', function () {
      thumbs.forEach(function (x) { x.removeAttribute('aria-current'); });
      th.setAttribute('aria-current', 'true');
      mainImg.src = th.getAttribute('data-src');
      mainImg.alt = th.querySelector('img').alt;
      mainBtn.setAttribute('data-index', String(i));
      var k = th.getAttribute('data-cap');
      cap.setAttribute('data-i18n', k);
      if (!(k in EN)) EN[k] = th.querySelector('img').alt;
      cap.textContent = t(k, currentLang);
    });
  });
  // Seed English captions for thumbs not present in the DOM text
  var CAP_EN = {
    'cap.dash': 'Dashboard — KPIs, body-map hot spots, scores by department and monthly trends.',
    'cap.assess': 'Assessment result — RULA/REBA gauges, body map and improvement suggestions.',
    'cap.stations': 'Workstations — printable QR per station with its latest risk scores.',
    'cap.actions': 'Corrective actions — a board that tracks fixes and compares before/after scores.',
    'cap.history': 'History — search and filter by department, station, date and risk; export to CSV.',
    'cap.login': 'Login — sign in with an employee ID, or approve the session by scanning a QR on your phone.'
  };
  Object.keys(CAP_EN).forEach(function (k) { EN[k] = CAP_EN[k]; });

  /* ---------------- Lightbox ---------------- */
  var galleries = {
    'ergo-web': function () { return thumbs.map(function (th) { return { src: th.getAttribute('data-full'), alt: th.querySelector('img').alt, capKey: th.getAttribute('data-cap') }; }); }
  };
  function collect(name) {
    if (galleries[name]) return galleries[name]();
    return Array.prototype.slice.call(document.querySelectorAll('[data-gallery="' + name + '"]')).map(function (b) {
      var im = b.querySelector('img'); return { src: im.getAttribute('src'), alt: im.alt };
    });
  }
  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
  var items = [], idx = 0, lastFocus = null;
  function show(i) {
    idx = (i + items.length) % items.length;
    var it = items[idx];
    lbImg.src = it.src; lbImg.alt = it.alt;
    lbCap.textContent = (it.capKey ? t(it.capKey, currentLang) : it.alt) + '  ·  ' + (idx + 1) + ' / ' + items.length;
    var multi = items.length > 1;
    document.getElementById('lbPrev').hidden = !multi; document.getElementById('lbNext').hidden = !multi;
  }
  function open(name, i) {
    items = collect(name); if (!items.length) return;
    lastFocus = document.activeElement;
    show(i || 0);
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    if (typeof lb.close === 'function') lb.close(); else lb.removeAttribute('open');
  }
  lb.addEventListener('close', function () { document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gallery]');
    if (b) { open(b.getAttribute('data-gallery'), parseInt(b.getAttribute('data-index') || '0', 10)); }
  });
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', function () { show(idx - 1); });
  document.getElementById('lbNext').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-inner')) close(); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });

  /* ---------------- Reveal on scroll ---------------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
})();
