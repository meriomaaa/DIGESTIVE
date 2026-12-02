(function () {
  'use strict';

  /* ---------- i18n ---------- */
  var I18N = {
    ar: {
      title: '🩺 وحدة الجهاز الهضمي – بنك الأسئلة',
      subtitle: 'اختر مادة للبدء أو خض محاكاة الامتحان الكامل',
      wrong: 'الأسئلة الخاطئة', flash: 'البطاقات التعليمية',
      anatomy: 'التشريح', histology: 'علم الأنسجة', physiology: 'الفيزيولوجيا', biochemistry: 'الكيمياء الحيوية',
      questions: 'سؤال',
      exam: '🏆 محاكاة امتحان الوحدة الكامل',
      examCaption: '40 سؤالاً • مؤقت 60 دقيقة • تقرير مفصل + مقارنة مع محاولاتك السابقة.',
      soon: 'قريباً — المرحلة التالية'
    },
    fr: {
      title: '🩺 Unité Système Digestif – Banque de questions',
      subtitle: 'Choisissez une matière pour commencer ou passez l\'examen complet',
      wrong: 'Questions ratées', flash: 'Flashcards',
      anatomy: 'Anatomie', histology: 'Histologie', physiology: 'Physiologie', biochemistry: 'Biochimie',
      questions: 'questions',
      exam: '🏆 Simulation d\'examen de l\'unité complète',
      examCaption: '40 questions • minuteur de 60 minutes • Rapport détaillé + comparaison avec vos tentatives précédentes.',
      soon: 'Bientôt — prochaine phase'
    },
    en: {
      title: '🩺 Digestive System Unit – Question Bank',
      subtitle: 'Pick a subject to start, or take the full unit exam',
      wrong: 'Wrong Questions', flash: 'Flashcards',
      anatomy: 'Anatomy', histology: 'Histology', physiology: 'Physiology', biochemistry: 'Biochemistry',
      questions: 'questions',
      exam: '🏆 Full Unit Exam Simulation',
      examCaption: '40 questions • 60-minute timer • Detailed report + comparison with your previous attempts.',
      soon: 'Coming soon — next phase'
    }
  };

  var current = 'ar';
  try { current = localStorage.getItem('unit_lang') || 'ar'; } catch (e) {}
  if (!I18N[current]) current = 'ar';

  function setLang(lang) {
    if (!I18N[lang]) return;
    current = lang;
    try { localStorage.setItem('unit_lang', lang); } catch (e) {}
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = I18N[lang][el.getAttribute('data-i18n')];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
  }

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast'), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  /* ---------- Navigation hooks (logic comes in later phases) ---------- */
  function navigate(target) {
    document.dispatchEvent(new CustomEvent('unit:navigate', { detail: { target: target } }));
    toast(I18N[current].soon);
  }
  document.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('click', function () { navigate(c.dataset.subject); });
  });
  document.getElementById('btnWrong').addEventListener('click', function () { navigate('wrong-questions'); });
  document.getElementById('btnFlash').addEventListener('click', function () { navigate('flashcards'); });
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  /* ---------- Floating particles ---------- */
  var canvas = document.getElementById('bg'), ctx = canvas.getContext('2d');
  var particles = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var COLORS = ['20,184,166', '6,182,212', '59,130,246'];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.min(70, Math.floor(W * H / 20000));
    particles = [];
    for (var i = 0; i < n; i++) {
      particles.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 2.4 + .6,
        vx: (Math.random() - .5) * .25, vy: -(Math.random() * .3 + .08),
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        a: Math.random() * .5 + .2, p: Math.random() * Math.PI * 2
      });
    }
  }

  function frame(t) {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      var alpha = p.a * (0.6 + 0.4 * Math.sin(t / 1500 + p.p));
      var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
      g.addColorStop(0, 'rgba(' + p.c + ',' + alpha + ')');
      g.addColorStop(1, 'rgba(' + p.c + ',0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(frame);
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(frame);

  setLang(current);
})();