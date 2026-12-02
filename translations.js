/* =====================================================================
   translations.js  -  PHASE 8
   All UI strings in 3 languages (ar / fr / en).
   - Placeholders use {name}, e.g. t('answeredOf', {a: 5, n: 15})
   - Subject / lesson / question content is NOT here: it lives in the
     data-*.js files (title / titleFr / titleEn, question / questionFr ...).
   ===================================================================== */
(function (global) {
  'use strict';

  var LANGS = ['ar', 'fr', 'en'];                       // cycle order: AR -> FR -> EN -> AR
  var META = {
    ar: { code: 'AR', dir: 'rtl', locale: 'ar',    name: 'العربية' },
    fr: { code: 'FR', dir: 'ltr', locale: 'fr-FR', name: 'Français' },
    en: { code: 'EN', dir: 'ltr', locale: 'en-GB', name: 'English' }
  };

  var S = {
    /* ------------------------------ Arabic ------------------------------ */
    ar: {
      /* navbar / home */
      title: '🩺 وحدة الجهاز الهضمي – بنك الأسئلة',
      subtitle: 'اختر مادة للبدء أو خض محاكاة الامتحان الكامل',
      home: 'الصفحة الرئيسية',
      review: 'المراجعة', wrong: 'الأسئلة الخاطئة', flash: 'البطاقات التعليمية',
      offlineBtn: 'تحميل للاستخدام دون إنترنت', offlineNow: 'وضع عدم الاتصال',
      langBtn: 'تغيير اللغة', langNext: 'اللغة التالية: {name}',
      anatomy: 'التشريح', histology: 'علم الأنسجة', physiology: 'الفيزيولوجيا', biochemistry: 'الكيمياء الحيوية',
      questions: 'سؤال', questionsCount: '{n} سؤال', lessonsCount: '{n} دروس',
      exam: '🏆 محاكاة امتحان الوحدة الكامل',
      examCaption: '{n} سؤالاً • مؤقت {m} دقيقة • تقرير مفصل + مقارنة مع محاولاتك السابقة.',

      /* offline / PWA toasts */
      offlineReady: 'الموقع جاهز للعمل دون إنترنت ✓',
      offlineSaving: 'جارٍ حفظ الموقع للاستخدام دون إنترنت…',
      offlineFailed: 'تعذّر تحميل بعض الملفات. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.',
      offlineUnsupported: 'متصفحك لا يدعم العمل دون إنترنت (أو أن الصفحة لا تعمل عبر HTTPS).',
      offlineUpdate: 'تم تحديث الموقع. أعد تحميل الصفحة لاستخدام النسخة الجديدة.',
      nowOffline: 'أنت الآن دون اتصال — كل شيء يعمل من النسخة المحفوظة.',
      backOnline: 'عاد الاتصال بالإنترنت.',

      /* navigation */
      backSubjects: 'العودة إلى المواد', backLessons: 'العودة إلى الدروس', backHome: 'العودة إلى الرئيسية',
      lessons: 'الدروس', lessonN: 'الدرس {n}',
      allLessons: 'كل الدروس', allLessonsCaption: 'تدرّب على جميع أسئلة المادة ({n} سؤال) دفعة واحدة.',
      subjExam: 'امتحان المادة', subjExamCaption: '{n} سؤالاً عشوائياً • مؤقت {m} دقيقة • تقرير مفصل.',
      progressMeta: '{done} / {total} سؤال تمت الإجابة عنه',
      lessonProgress: '{done} / {total}',

      /* quiz */
      reset: 'إعادة تعيين الإجابات', prev: 'السابق', next: 'التالي', finish: 'إنهاء',
      quizCounter: '{i} / {n}',
      correct: 'إجابة صحيحة! 🎉', incorrect: 'إجابة خاطئة',
      correctAnswerIs: 'الإجابة الصحيحة: {key}',
      explanation: 'الشرح', whyWrong: 'لماذا الخيارات الأخرى خاطئة؟',
      noExplanation: 'لا يوجد شرح لهذا السؤال بعد.',
      lessonSource: 'من الدرس', showSource: '📖 اعرض المصدر في الدرس', noSource: 'لا يوجد مقطع مرتبط بهذا السؤال.',
      page: 'الصفحة {n}',
      addFlash: '🃏 حوّل إلى بطاقة', inFlash: '✓ في البطاقات', addedFlash: 'تمت الإضافة إلى البطاقات التعليمية',
      removedFlash: 'تمت الإزالة من البطاقات التعليمية',
      resetConfirmTitle: 'إعادة تعيين الإجابات؟',
      resetConfirmText: 'سيتم مسح إجاباتك في هذا الدرس. هل تريد المتابعة؟',
      reviewMode: 'وضع المراجعة المتباعدة',
      reviewDone: 'أحسنت! أنهيت جلسة المراجعة.',

      /* generic buttons */
      cancel: 'إلغاء', close: 'إغلاق', start: 'ابدأ', yes: 'نعم', no: 'لا', ok: 'حسناً',

      /* exam */
      exitExam: 'الخروج من الامتحان', submitExam: 'تسليم الامتحان',
      clearAnswer: 'مسح الإجابة', palette: 'لوحة الأسئلة',
      legAnswered: 'تمت الإجابة', legCurrent: 'الحالي', legEmpty: 'دون إجابة',
      answeredOf: '{a} / {n} تمت الإجابة',
      examIntroTitle: 'قبل أن تبدأ',
      ruleQuestions: 'عدد الأسئلة: <b>{n}</b> سؤالاً من اختيار متعدد.',
      ruleTimer: 'المدة: <b>{m} دقيقة</b> — يُسلَّم الامتحان تلقائياً عند انتهاء الوقت.',
      ruleNoFeedback: 'لن تظهر الإجابات الصحيحة أثناء الامتحان؛ تظهر في التقرير النهائي فقط.',
      ruleFree: 'يمكنك التنقل بين الأسئلة وتغيير إجاباتك قبل التسليم.',
      ruleSaved: 'تُحفظ نتيجتك وتُقارَن بمحاولاتك السابقة.',
      lastAttempts: 'آخر المحاولات', noAttempts: 'لا توجد محاولات سابقة.',
      submitConfirmTitle: 'تسليم الامتحان؟',
      submitConfirmText: 'أجبت عن {a} من {n} سؤالاً. لا يمكن تعديل الإجابات بعد التسليم.',
      submitConfirmUnanswered: 'لديك {u} سؤالاً دون إجابة. هل تريد التسليم؟',
      exitConfirmTitle: 'الخروج من الامتحان؟', exitConfirmText: 'سيتم فقدان تقدمك في هذه المحاولة.',
      submitYes: 'نعم، سلّم', keepGoing: 'متابعة الامتحان', exitYes: 'نعم، اخرج',
      timeUp: 'انتهى الوقت! تم تسليم الامتحان.',
      fullExamTitle: 'امتحان الوحدة الكامل', subjExamTitle: 'امتحان {subject}',

      /* results */
      resultTitle: 'نتيجة {name}', outOf: '/ {n}',
      verdict90: 'ممتاز! 🌟', verdict75: 'جيد جداً 👏', verdict60: 'جيد 👍', verdict50: 'مقبول — تحتاج إلى مراجعة', verdictLow: 'تحتاج إلى مزيد من المراجعة 📚',
      chipTime: 'الوقت المستغرق: {t}', chipDate: '{d}',
      chipCounts: '✔ {c} • ✘ {w} • ○ {s}',
      bySubject: 'التوزيع حسب المادة', compareTitle: 'مقارنة مع المحاولة السابقة',
      compareText: 'نتيجتك السابقة: {prev}% — الآن: {now}%',
      compareBetter: 'تحسّن بمقدار {d} نقطة', compareWorse: 'تراجع بمقدار {d} نقطة', compareSame: 'النتيجة نفسها',
      compareFirst: 'هذه أول محاولة — ستظهر المقارنة بعد المحاولة التالية.',
      compareLegendPrev: 'السابقة', compareLegendNow: 'الحالية',
      swTitle: 'نقاط القوة والضعف', strengths: '💪 نقاط القوة', weaknesses: '⚠️ نقاط الضعف',
      swNone: 'لا توجد بيانات كافية.',
      rvQByQ: 'مراجعة السؤال بسؤال', onlyWrong: 'الخاطئة فقط', showAll: 'عرض الكل',
      statusOk: 'صحيحة', statusBad: 'خاطئة', statusSkip: 'دون إجابة',
      yourAnswer: 'إجابتك', correctTag: 'الصحيحة', yourTag: 'إجابتك', noWrongQ: '🎉 لا توجد أخطاء — عمل رائع!',
      retry: 'إعادة المحاولة', retrySubj: 'إعادة امتحان المادة', retryFull: 'إعادة الامتحان الكامل',
      backToHome: 'العودة إلى الرئيسية', backToSubject: 'العودة إلى المادة',
      exportPdf: '📄 تصدير تقرير الامتحان',

      /* spaced review */
      reviewTitle: '🔁 المراجعة المتباعدة',
      reviewSub: 'الأسئلة التي أخطأت فيها تعود إليك بالفاصل الذي تختاره، حتى تجيب عنها صحيحاً مرتين متتاليتين.',
      statDue: 'مستحقة اليوم', statWrong: 'مجموع الأخطاء', statMastered: 'تم إتقانها', statsLabel: 'إحصاءات المراجعة',
      filterSubjects: 'المواد', intervalLabel: 'فاصل المراجعة',
      int24: 'كل يوم (24 ساعة)', int48: 'كل يومين (48 ساعة)', int72: 'كل 3 أيام (72 ساعة)',
      tabToday: 'مراجعة اليوم', tabAll: 'كل الأسئلة الخاطئة',
      exportMistakes: '📄 تصدير أخطائي بصيغة PDF', startReview: 'ابدأ المراجعة',
      emptyDue: 'لا توجد أسئلة مستحقة للمراجعة اليوم. 🎉',
      emptyAll: 'لم تخطئ في أي سؤال بعد — استمر!',
      dueNow: 'مستحقة الآن', dueIn: 'بعد {t}', dueInH: '{n} ساعة', dueInD: '{n} يوم',
      lastWrong: 'آخر خطأ: {d}', streakLabel: 'إجابات صحيحة متتالية: {n} / 2',
      wrongTimes: 'عدد الأخطاء: {n}',
      reviewBadge: 'مراجعة',

      /* flashcards */
      flashTitle: '🃏 البطاقات التعليمية', allSubjects: 'الكل',
      deckInfo: '{n} بطاقة في المجموعة', flipCard: 'اقلب البطاقة', tapFlip: 'اضغط للقلب',
      answer: 'الإجابة', shuffle: 'خلط', removeDeck: 'إزالة من المجموعة',
      flashEmpty: 'لا توجد بطاقات بعد. اضغط «حوّل إلى بطاقة» أثناء الإجابة عن أي سؤال.',
      flashCounter: '{i} / {n}',

      /* annotations */
      aeOpen: '✏️ تعديل وتعليق', aeTitle: 'محرر التعليقات', aeTool: 'الأداة',
      aeHighlight: 'تظليل', aePencil: 'قلم', aeHlColor: 'لون التظليل', aePenColor: 'لون القلم', aeSize: 'السماكة',
      aeClearHl: 'مسح التظليل', aeClearDraw: 'مسح الرسم',
      aeNote: 'ملاحظة شخصية', aeNotePh: 'اكتب ملاحظتك الخاصة بهذا السؤال...', aeSave: 'حفظ',
      aeSaved: 'تم حفظ التعليقات', aeNoteTitle: 'ملاحظتي',
      aeColorYellow: 'أصفر', aeColorGreen: 'أخضر', aeColorBlue: 'أزرق',

      /* PDF */
      pdfGenerating: 'جارٍ إنشاء ملف PDF…', pdfDone: 'تم إنشاء الملف ✓', pdfFailed: 'تعذّر إنشاء ملف PDF.',
      pdfOffline: 'تصدير PDF يحتاج إلى مكتبات محمّلة — افتح التطبيق مرة واحدة عبر الإنترنت أولاً.',
      pdfMistakesTitle: 'أخطائي — {date}', pdfReportTitle: 'تقرير الامتحان',
      pdfFooter: 'بنك أسئلة الجهاز الهضمي',

      /* translation fallback */
      translationUnavailable: 'الترجمة غير متوفرة',
      fallbackFrom: 'النص معروض بلغة: {name}',

      /* misc a11y */
      filterBySubject: 'تصفية حسب المادة', loading: 'جارٍ التحميل…', error: 'حدث خطأ ما.',

      /* ===== Phase 7: settings / reset ===== */
      settings: 'الإعدادات', settingsTitle: 'الإعدادات', dangerZone: 'منطقة الخطر',
      resetAll: 'إعادة تعيين كل البيانات',
      resetAllDesc: 'يمسح كل تقدمك على هذا الجهاز: الإجابات، سجل الامتحانات، الأسئلة الخاطئة، البطاقات والتعليقات. يتم الاحتفاظ باللغة المختارة.',
      resetAllConfirmTitle: 'مسح كل البيانات؟',
      resetAllConfirmText: 'سيتم حذف كل تقدمك نهائياً ولا يمكن التراجع عن هذا الإجراء. هل أنت متأكد؟',
      resetAllYes: 'نعم، امسح كل شيء', resetAllDone: 'تم مسح كل البيانات.',

      /* ===== Phase 7: stats dashboard ===== */
      dashTitle: '📊 إحصاءاتي',
      dsAnswered: 'أسئلة تمت الإجابة عنها', dsAccuracy: 'الدقة الإجمالية',
      dsBestExam: 'أفضل نتيجة في الامتحان الكامل', dsFlash: 'البطاقات التعليمية',
      dsLastExam: 'آخر امتحان وحدة كامل', dsSubject: 'المادة', dsProgress: 'المجاب عنها',
      dsAcc: 'الدقة', dsWrongLeft: 'أخطاء متبقية', dsTotal: 'المجموع',
      dsNone: 'لا يوجد بعد', dsLastExamVal: '{score} / {n} ({pct}%) • {date}',

      /* ===== Phase 7: challenge mode ===== */
      challenge: '⚔️ تحدَّ صديقاً',
      challengeCaption: 'لاعبان وجهاز واحد. تناوبا على الإجابة — وصاحب أعلى نتيجة يفوز!',
      chSetupTitle: '⚔️ تحدَّ صديقاً',
      chSetupSub: 'اللعب بالتناوب على جهاز واحد: كل لاعب يجيب عن سؤال في دوره.',
      chP1: 'اللاعب الأول', chP2: 'اللاعب الثاني', chP1Ph: 'اللاعب 1', chP2Ph: 'اللاعب 2',
      chSubject: 'المادة', chAll: 'كل المواد', chCount: 'عدد الأسئلة',
      chCountHint: 'المتاح: {max} سؤالاً • كل لاعب يجيب عن {each} أسئلة.',
      chStart: 'ابدأ التحدي', chNoQuestions: 'لا توجد أسئلة كافية لهذا الاختيار.',
      chTurn: 'دور {name}', chPass: 'مرّر الجهاز إلى {name}', chSeeResult: 'عرض النتيجة',
      chQuestionOf: '{i} / {n}', chStreak: '🔥 {n} متتالية',
      chCorrect: 'أحسنت يا {name}! +1 نقطة 🎯', chWrong: 'إجابة خاطئة يا {name}. الصحيحة: {key}',
      exitChallenge: 'الخروج من التحدي',
      chExitTitle: 'الخروج من التحدي؟', chExitText: 'ستفقد نتيجة هذه المباراة.', chExitYes: 'نعم، اخرج',
      chWinnerTitle: '🎉 {name} يفوز!', chTieTitle: '🤝 تعادل!',
      chWinnerSub: 'النتيجة النهائية {a} - {b}', chTieSub: 'مستوى متكافئ تماماً — جولة أخرى؟',
      chFinalCorrect: 'الإجابات الصحيحة', chFinalAcc: 'الدقة', chFinalStreak: 'أطول سلسلة صحيحة',
      chPlayAgain: 'العب مرة أخرى',

      /* ===== Phase 8: user uploads ===== */
      uploadCard: '📤 ارفع درسك الخاص',
      uploadCardCaption: 'استورد ملف JSON أو اكتب أسئلتك بنفسك. تعمل في كل مكان: المراجعة، البطاقات، الإحصاءات والتحديات.',
      customExam: '🏆 امتحان وحدة مخصص',
      customExamCaption: 'أسئلة الوحدة + أسئلتك المرفوعة ({n} سؤالاً) • مؤقت {m} دقيقة.',
      myUploads: '📚 دروسي المرفوعة', myUploadsShort: '📚 مرفوعاتي', mine: 'من رفعي',
      exportUploads: '📤 تصدير كل مرفوعاتي', exportUploadsDone: 'تم تصدير مرفوعاتك.',
      upLessonsCount: '{l} دروس • {q} سؤالاً', upNoUploads: 'لا توجد مرفوعات بعد.',
      editLesson: 'تعديل', deleteLesson: 'حذف',
      deleteLessonTitle: 'حذف الدرس؟', deleteLessonText: 'سيتم حذف «{title}» وكل أسئلته ({n}) نهائياً.',
      deleteLessonYes: 'نعم، احذف', lessonDeleted: 'تم حذف الدرس.',
      deleteQTitle: 'حذف السؤال؟', deleteQText: 'سيتم حذف هذا السؤال نهائياً.', questionDeleted: 'تم حذف السؤال.',
      optional: '(اختياري)',

      upTitle: 'ارفع درسك الخاص', upTabFile: 'رفع ملف JSON', upTabManual: 'إضافة سؤال يدوياً',
      upHelp: 'اختر ملف .json يتبع القالب. يتم فحص الأسئلة أولاً، ثم يمكنك معاينتها قبل الحفظ.',
      upChoose: 'اختر ملفاً', upNoFile: 'لم يتم اختيار ملف',
      upTemplate: '📥 تنزيل قالب JSON', upParse: '📤 رفع', upTemplateDone: 'تم تنزيل القالب.',
      upSizeWarn: 'حجم الملف {size} ميغابايت وهو أكبر من 5 ميغابايت. قد يبطئ التطبيق. تابع فقط إذا كنت متأكداً.',
      upReadError: 'تعذّرت قراءة الملف.', upNotJson: 'الملف ليس بصيغة JSON صالحة: {msg}',
      upErrorsTitle: 'وُجدت أخطاء — لم يتم حفظ أي شيء:', upMoreErrors: '…و{n} أخطاء أخرى',
      upPreviewTitle: 'معاينة', upSummary: '{s} مادة • {l} دروس • {q} سؤالاً',
      upSave: 'حفظ في دروسي', upSaved: 'تمت إضافة {q} سؤالاً إلى دروسك ✓',
      upStorageFull: 'مساحة التخزين ممتلئة. احذف بعض المرفوعات أو صدّرها أولاً.',

      mqSubject: 'المادة', mqNewSubject: '➕ مادة جديدة…', mqNewSubjectName: 'اسم المادة الجديدة',
      mqLesson: 'الدرس', mqNewLesson: '➕ درس جديد…', mqNewLessonName: 'عنوان الدرس الجديد',
      mqQuestion: 'السؤال', mqOptions: 'الخيارات', mqExplanation: 'الشرح',
      mqCorrect: 'الإجابة الصحيحة', mqPage: 'رقم الصفحة', mqQuote: 'مقتطف من الدرس',
      mqSave: 'حفظ السؤال', mqAnother: 'حفظ وإضافة آخر', mqSaved: 'تم حفظ السؤال ✓',
      mqUpdated: 'تم تحديث السؤال ✓', mqEditing: 'تعديل سؤال موجود',
      mqErrSubject: 'أدخل اسم المادة بالعربية.', mqErrLesson: 'أدخل عنوان الدرس بالعربية.',
      mqErrQuestion: 'نص السؤال بالعربية مطلوب.', mqErrOptions: 'أدخل الخيارات الأربعة بالعربية.',

      elTitle: 'تعديل الدرس', elLessonTitle: 'عنوان الدرس', elQuestions: 'الأسئلة',
      elAddQ: 'أضف سؤالاً إلى هذا الدرس', elErrTitle: 'عنوان الدرس بالعربية مطلوب.', elSaved: 'تم حفظ الدرس ✓'
    },

    /* ------------------------------ French ------------------------------ */
    fr: {
      title: '🩺 Unité Système Digestif – Banque de questions',
      subtitle: 'Choisissez une matière pour commencer ou passez l\'examen complet',
      home: 'Accueil',
      review: 'Révision', wrong: 'Questions ratées', flash: 'Flashcards',
      offlineBtn: 'Télécharger pour usage hors ligne', offlineNow: 'Mode hors ligne',
      langBtn: 'Changer de langue', langNext: 'Langue suivante : {name}',
      anatomy: 'Anatomie', histology: 'Histologie', physiology: 'Physiologie', biochemistry: 'Biochimie',
      questions: 'questions', questionsCount: '{n} questions', lessonsCount: '{n} leçons',
      exam: '🏆 Simulation d\'examen de l\'unité complète',
      examCaption: '{n} questions • minuteur de {m} minutes • Rapport détaillé + comparaison avec vos tentatives précédentes.',

      offlineReady: 'Le site est prêt hors ligne ✓',
      offlineSaving: 'Enregistrement du site pour l\'usage hors ligne…',
      offlineFailed: 'Certains fichiers n\'ont pas pu être téléchargés. Vérifiez votre connexion et réessayez.',
      offlineUnsupported: 'Votre navigateur ne prend pas en charge le mode hors ligne (ou la page n\'est pas servie en HTTPS).',
      offlineUpdate: 'Le site a été mis à jour. Rechargez la page pour utiliser la nouvelle version.',
      nowOffline: 'Vous êtes hors ligne — tout fonctionne depuis la copie enregistrée.',
      backOnline: 'La connexion est rétablie.',

      backSubjects: 'Retour aux matières', backLessons: 'Retour aux leçons', backHome: 'Retour à l\'accueil',
      lessons: 'Leçons', lessonN: 'Leçon {n}',
      allLessons: 'Toutes les leçons', allLessonsCaption: 'Entraînez-vous sur toutes les questions de la matière ({n}) d\'un coup.',
      subjExam: 'Examen de la matière', subjExamCaption: '{n} questions aléatoires • minuteur de {m} minutes • rapport détaillé.',
      progressMeta: '{done} / {total} questions répondues',
      lessonProgress: '{done} / {total}',

      reset: 'Réinitialiser les réponses', prev: 'Précédent', next: 'Suivant', finish: 'Terminer',
      quizCounter: '{i} / {n}',
      correct: 'Bonne réponse ! 🎉', incorrect: 'Mauvaise réponse',
      correctAnswerIs: 'Bonne réponse : {key}',
      explanation: 'Explication', whyWrong: 'Pourquoi les autres choix sont faux ?',
      noExplanation: 'Pas encore d\'explication pour cette question.',
      lessonSource: 'Extrait du cours', showSource: '📖 Voir la source dans le cours', noSource: 'Aucun extrait n\'est lié à cette question.',
      page: 'Page {n}',
      addFlash: '🃏 Convertir en flashcard', inFlash: '✓ Dans les flashcards', addedFlash: 'Ajoutée aux flashcards',
      removedFlash: 'Retirée des flashcards',
      resetConfirmTitle: 'Réinitialiser les réponses ?',
      resetConfirmText: 'Vos réponses de cette leçon seront effacées. Continuer ?',
      reviewMode: 'Mode révision espacée',
      reviewDone: 'Bravo ! Vous avez terminé la session de révision.',

      cancel: 'Annuler', close: 'Fermer', start: 'Commencer', yes: 'Oui', no: 'Non', ok: 'OK',

      exitExam: 'Quitter l\'examen', submitExam: 'Rendre l\'examen',
      clearAnswer: 'Effacer la réponse', palette: 'Palette des questions',
      legAnswered: 'Répondue', legCurrent: 'Actuelle', legEmpty: 'Sans réponse',
      answeredOf: '{a} / {n} répondues',
      examIntroTitle: 'Avant de commencer',
      ruleQuestions: 'Nombre de questions : <b>{n}</b> QCM.',
      ruleTimer: 'Durée : <b>{m} minutes</b> — l\'examen est rendu automatiquement à la fin du temps.',
      ruleNoFeedback: 'Les bonnes réponses ne sont pas affichées pendant l\'examen, seulement dans le rapport final.',
      ruleFree: 'Vous pouvez naviguer entre les questions et modifier vos réponses avant de rendre.',
      ruleSaved: 'Votre résultat est enregistré et comparé à vos tentatives précédentes.',
      lastAttempts: 'Dernières tentatives', noAttempts: 'Aucune tentative précédente.',
      submitConfirmTitle: 'Rendre l\'examen ?',
      submitConfirmText: 'Vous avez répondu à {a} questions sur {n}. Les réponses ne pourront plus être modifiées.',
      submitConfirmUnanswered: 'Il reste {u} questions sans réponse. Rendre quand même ?',
      exitConfirmTitle: 'Quitter l\'examen ?', exitConfirmText: 'Votre progression dans cette tentative sera perdue.',
      submitYes: 'Oui, rendre', keepGoing: 'Continuer l\'examen', exitYes: 'Oui, quitter',
      timeUp: 'Temps écoulé ! L\'examen a été rendu.',
      fullExamTitle: 'Examen de l\'unité complète', subjExamTitle: 'Examen de {subject}',

      resultTitle: 'Résultat : {name}', outOf: '/ {n}',
      verdict90: 'Excellent ! 🌟', verdict75: 'Très bien 👏', verdict60: 'Bien 👍', verdict50: 'Passable — à revoir', verdictLow: 'Il faut réviser davantage 📚',
      chipTime: 'Temps : {t}', chipDate: '{d}',
      chipCounts: '✔ {c} • ✘ {w} • ○ {s}',
      bySubject: 'Détail par matière', compareTitle: 'Comparaison avec la tentative précédente',
      compareText: 'Résultat précédent : {prev}% — maintenant : {now}%',
      compareBetter: 'En hausse de {d} points', compareWorse: 'En baisse de {d} points', compareSame: 'Même résultat',
      compareFirst: 'C\'est votre première tentative — la comparaison apparaîtra à la prochaine.',
      compareLegendPrev: 'Précédente', compareLegendNow: 'Actuelle',
      swTitle: 'Points forts et points faibles', strengths: '💪 Points forts', weaknesses: '⚠️ Points faibles',
      swNone: 'Pas assez de données.',
      rvQByQ: 'Correction question par question', onlyWrong: 'Seulement les fausses', showAll: 'Tout afficher',
      statusOk: 'Correcte', statusBad: 'Fausse', statusSkip: 'Sans réponse',
      yourAnswer: 'Votre réponse', correctTag: 'Correcte', yourTag: 'Votre choix', noWrongQ: '🎉 Aucune erreur — excellent travail !',
      retry: 'Réessayer', retrySubj: 'Refaire l\'examen de la matière', retryFull: 'Refaire l\'examen complet',
      backToHome: 'Retour à l\'accueil', backToSubject: 'Retour à la matière',
      exportPdf: '📄 Exporter le rapport d\'examen',

      reviewTitle: '🔁 Révision espacée',
      reviewSub: 'Les questions ratées reviennent à l\'intervalle que vous choisissez, jusqu\'à ce que vous y répondiez juste deux fois de suite.',
      statDue: 'À réviser aujourd\'hui', statWrong: 'Total des erreurs', statMastered: 'Maîtrisées', statsLabel: 'Statistiques de révision',
      filterSubjects: 'Matières', intervalLabel: 'Intervalle de révision',
      int24: 'Chaque jour (24 h)', int48: 'Tous les 2 jours (48 h)', int72: 'Tous les 3 jours (72 h)',
      tabToday: 'Révision du jour', tabAll: 'Toutes les questions ratées',
      exportMistakes: '📄 Exporter mes erreurs en PDF', startReview: 'Commencer la révision',
      emptyDue: 'Aucune question à réviser aujourd\'hui. 🎉',
      emptyAll: 'Vous n\'avez encore raté aucune question — continuez !',
      dueNow: 'À réviser maintenant', dueIn: 'Dans {t}', dueInH: '{n} h', dueInD: '{n} j',
      lastWrong: 'Dernière erreur : {d}', streakLabel: 'Bonnes réponses d\'affilée : {n} / 2',
      wrongTimes: 'Erreurs : {n}',
      reviewBadge: 'Révision',

      flashTitle: '🃏 Flashcards', allSubjects: 'Toutes',
      deckInfo: '{n} cartes dans le paquet', flipCard: 'Retourner la carte', tapFlip: 'Touchez pour retourner',
      answer: 'Réponse', shuffle: 'Mélanger', removeDeck: 'Retirer du paquet',
      flashEmpty: 'Aucune carte pour le moment. Appuyez sur « Convertir en flashcard » en répondant à une question.',
      flashCounter: '{i} / {n}',

      aeOpen: '✏️ Modifier et annoter', aeTitle: 'Éditeur d\'annotations', aeTool: 'Outil',
      aeHighlight: 'Surligner', aePencil: 'Crayon', aeHlColor: 'Couleur du surlignage', aePenColor: 'Couleur du crayon', aeSize: 'Épaisseur',
      aeClearHl: 'Effacer les surlignages', aeClearDraw: 'Effacer le dessin',
      aeNote: 'Note personnelle', aeNotePh: 'Écrivez votre propre note pour cette question...', aeSave: 'Enregistrer',
      aeSaved: 'Annotations enregistrées', aeNoteTitle: 'Ma note',
      aeColorYellow: 'Jaune', aeColorGreen: 'Vert', aeColorBlue: 'Bleu',

      pdfGenerating: 'Génération du PDF…', pdfDone: 'PDF généré ✓', pdfFailed: 'Impossible de générer le PDF.',
      pdfOffline: 'L\'export PDF nécessite des bibliothèques déjà chargées — ouvrez l\'application une fois en ligne.',
      pdfMistakesTitle: 'Mes erreurs — {date}', pdfReportTitle: 'Rapport d\'examen',
      pdfFooter: 'Banque de questions – Système digestif',

      translationUnavailable: 'Traduction indisponible',
      fallbackFrom: 'Texte affiché en : {name}',

      filterBySubject: 'Filtrer par matière', loading: 'Chargement…', error: 'Une erreur est survenue.',

      /* ===== Phase 7: settings / reset ===== */
      settings: 'Paramètres', settingsTitle: 'Paramètres', dangerZone: 'Zone de danger',
      resetAll: 'Réinitialiser toutes les données',
      resetAllDesc: 'Efface toute votre progression sur cet appareil : réponses, historique des examens, questions ratées, flashcards et annotations. Votre langue est conservée.',
      resetAllConfirmTitle: 'Effacer toutes les données ?',
      resetAllConfirmText: 'Toute votre progression sera supprimée définitivement. Cette action est irréversible. Êtes-vous sûr(e) ?',
      resetAllYes: 'Oui, tout effacer', resetAllDone: 'Toutes les données ont été effacées.',

      /* ===== Phase 7: stats dashboard ===== */
      dashTitle: '📊 Mes statistiques',
      dsAnswered: 'Questions répondues', dsAccuracy: 'Précision globale',
      dsBestExam: 'Meilleur examen de l\'unité', dsFlash: 'Flashcards',
      dsLastExam: 'Dernier examen de l\'unité', dsSubject: 'Matière', dsProgress: 'Répondues',
      dsAcc: 'Précision', dsWrongLeft: 'Erreurs restantes', dsTotal: 'Total',
      dsNone: 'Pas encore', dsLastExamVal: '{score} / {n} ({pct}%) • {date}',

      /* ===== Phase 7: challenge mode ===== */
      challenge: '⚔️ Défier un ami',
      challengeCaption: 'Deux joueurs, un seul appareil. Répondez chacun votre tour — le meilleur score gagne !',
      chSetupTitle: '⚔️ Défier un ami',
      chSetupSub: 'Pass & play sur un seul appareil : chaque joueur répond à une question à son tour.',
      chP1: 'Joueur 1', chP2: 'Joueur 2', chP1Ph: 'Joueur 1', chP2Ph: 'Joueur 2',
      chSubject: 'Matière', chAll: 'Toutes les matières', chCount: 'Nombre de questions',
      chCountHint: 'Disponible : {max} questions • chaque joueur répond à {each} questions.',
      chStart: 'Lancer le défi', chNoQuestions: 'Pas assez de questions pour ce choix.',
      chTurn: 'Au tour de {name}', chPass: 'Passez l\'appareil à {name}', chSeeResult: 'Voir le résultat',
      chQuestionOf: '{i} / {n}', chStreak: '🔥 {n} d\'affilée',
      chCorrect: 'Bravo {name} ! +1 point 🎯', chWrong: 'Raté {name}. Bonne réponse : {key}',
      exitChallenge: 'Quitter le défi',
      chExitTitle: 'Quitter le défi ?', chExitText: 'Le score de cette partie sera perdu.', chExitYes: 'Oui, quitter',
      chWinnerTitle: '🎉 {name} gagne !', chTieTitle: '🤝 Égalité !',
      chWinnerSub: 'Score final {a} - {b}', chTieSub: 'Niveau parfaitement égal — une revanche ?',
      chFinalCorrect: 'Bonnes réponses', chFinalAcc: 'Précision', chFinalStreak: 'Meilleure série',
      chPlayAgain: 'Rejouer',

      /* ===== Phase 8: user uploads ===== */
      uploadCard: '📤 Importer votre propre leçon',
      uploadCardCaption: 'Importez un fichier JSON ou saisissez vos questions. Elles fonctionnent partout : révision, flashcards, statistiques et défis.',
      customExam: '🏆 Examen d\'unité personnalisé',
      customExamCaption: 'Questions de l\'unité + vos questions importées ({n} questions) • minuteur de {m} minutes.',
      myUploads: '📚 Mes leçons importées', myUploadsShort: '📚 Mes imports', mine: 'Perso',
      exportUploads: '📤 Exporter tous mes imports', exportUploadsDone: 'Vos imports ont été exportés.',
      upLessonsCount: '{l} leçons • {q} questions', upNoUploads: 'Aucun import pour le moment.',
      editLesson: 'Modifier', deleteLesson: 'Supprimer',
      deleteLessonTitle: 'Supprimer la leçon ?', deleteLessonText: '« {title} » et ses {n} questions seront supprimées définitivement.',
      deleteLessonYes: 'Oui, supprimer', lessonDeleted: 'Leçon supprimée.',
      deleteQTitle: 'Supprimer la question ?', deleteQText: 'Cette question sera supprimée définitivement.', questionDeleted: 'Question supprimée.',
      optional: '(facultatif)',

      upTitle: 'Importer votre propre leçon', upTabFile: 'Importer un fichier JSON', upTabManual: 'Ajouter une question manuellement',
      upHelp: 'Choisissez un fichier .json conforme au modèle. Les questions sont vérifiées, puis vous pouvez les prévisualiser avant d\'enregistrer.',
      upChoose: 'Choisir un fichier', upNoFile: 'Aucun fichier choisi',
      upTemplate: '📥 Télécharger le modèle JSON', upParse: '📤 Importer', upTemplateDone: 'Modèle téléchargé.',
      upSizeWarn: 'Ce fichier fait {size} Mo, soit plus de 5 Mo. Il peut ralentir l\'application. Continuez seulement si vous êtes sûr(e).',
      upReadError: 'Impossible de lire le fichier.', upNotJson: 'Le fichier n\'est pas un JSON valide : {msg}',
      upErrorsTitle: 'Erreurs détectées — rien n\'a été enregistré :', upMoreErrors: '…et {n} autres erreurs',
      upPreviewTitle: 'Aperçu', upSummary: '{s} matière • {l} leçons • {q} questions',
      upSave: 'Enregistrer dans mes leçons', upSaved: '{q} questions ajoutées à vos leçons ✓',
      upStorageFull: 'Espace de stockage plein. Supprimez ou exportez d\'abord certains imports.',

      mqSubject: 'Matière', mqNewSubject: '➕ Nouvelle matière…', mqNewSubjectName: 'Nom de la nouvelle matière',
      mqLesson: 'Leçon', mqNewLesson: '➕ Nouvelle leçon…', mqNewLessonName: 'Titre de la nouvelle leçon',
      mqQuestion: 'Question', mqOptions: 'Choix de réponse', mqExplanation: 'Explication',
      mqCorrect: 'Bonne réponse', mqPage: 'Numéro de page', mqQuote: 'Extrait du cours',
      mqSave: 'Enregistrer la question', mqAnother: 'Enregistrer et en ajouter une autre', mqSaved: 'Question enregistrée ✓',
      mqUpdated: 'Question mise à jour ✓', mqEditing: 'Modification d\'une question existante',
      mqErrSubject: 'Saisissez le nom de la matière en arabe.', mqErrLesson: 'Saisissez le titre de la leçon en arabe.',
      mqErrQuestion: 'Le texte de la question en arabe est obligatoire.', mqErrOptions: 'Saisissez les quatre choix en arabe.',

      elTitle: 'Modifier la leçon', elLessonTitle: 'Titre de la leçon', elQuestions: 'Questions',
      elAddQ: 'Ajouter une question à cette leçon', elErrTitle: 'Le titre en arabe est obligatoire.', elSaved: 'Leçon enregistrée ✓'
    },

    /* ------------------------------ English ------------------------------ */
    en: {
      title: '🩺 Digestive System Unit – Question Bank',
      subtitle: 'Pick a subject to start, or take the full unit exam',
      home: 'Home',
      review: 'Review', wrong: 'Wrong Questions', flash: 'Flashcards',
      offlineBtn: 'Download for Offline Use', offlineNow: 'Offline mode',
      langBtn: 'Change language', langNext: 'Next language: {name}',
      anatomy: 'Anatomy', histology: 'Histology', physiology: 'Physiology', biochemistry: 'Biochemistry',
      questions: 'questions', questionsCount: '{n} questions', lessonsCount: '{n} lessons',
      exam: '🏆 Full Unit Exam Simulation',
      examCaption: '{n} questions • {m}-minute timer • Detailed report + comparison with your previous attempts.',

      offlineReady: 'Site is ready offline ✓',
      offlineSaving: 'Saving the site for offline use…',
      offlineFailed: 'Some files could not be downloaded. Check your connection and try again.',
      offlineUnsupported: 'Your browser does not support offline mode (or the page is not served over HTTPS).',
      offlineUpdate: 'The site was updated. Reload the page to use the new version.',
      nowOffline: 'You are offline — everything runs from the saved copy.',
      backOnline: 'Connection restored.',

      backSubjects: 'Back to Subjects', backLessons: 'Back to Lessons', backHome: 'Back to Home',
      lessons: 'Lessons', lessonN: 'Lesson {n}',
      allLessons: 'All lessons', allLessonsCaption: 'Practice every question in this subject ({n}) in one go.',
      subjExam: 'Subject exam', subjExamCaption: '{n} random questions • {m}-minute timer • detailed report.',
      progressMeta: '{done} / {total} questions answered',
      lessonProgress: '{done} / {total}',

      reset: 'Reset answers', prev: 'Previous', next: 'Next', finish: 'Finish',
      quizCounter: '{i} / {n}',
      correct: 'Correct! 🎉', incorrect: 'Incorrect',
      correctAnswerIs: 'Correct answer: {key}',
      explanation: 'Explanation', whyWrong: 'Why the other options are wrong',
      noExplanation: 'No explanation for this question yet.',
      lessonSource: 'From the lesson', showSource: '📖 Show source in lesson', noSource: 'No lesson excerpt is linked to this question.',
      page: 'Page {n}',
      addFlash: '🃏 Convert to flashcard', inFlash: '✓ In flashcards', addedFlash: 'Added to flashcards',
      removedFlash: 'Removed from flashcards',
      resetConfirmTitle: 'Reset answers?',
      resetConfirmText: 'Your answers in this lesson will be cleared. Continue?',
      reviewMode: 'Spaced review mode',
      reviewDone: 'Well done! You finished the review session.',

      cancel: 'Cancel', close: 'Close', start: 'Start', yes: 'Yes', no: 'No', ok: 'OK',

      exitExam: 'Exit exam', submitExam: 'Submit Exam',
      clearAnswer: 'Clear answer', palette: 'Question palette',
      legAnswered: 'Answered', legCurrent: 'Current', legEmpty: 'Unanswered',
      answeredOf: '{a} / {n} answered',
      examIntroTitle: 'Before you start',
      ruleQuestions: 'Number of questions: <b>{n}</b> multiple-choice.',
      ruleTimer: 'Duration: <b>{m} minutes</b> — the exam is submitted automatically when time runs out.',
      ruleNoFeedback: 'Correct answers are not shown during the exam, only in the final report.',
      ruleFree: 'You can move between questions and change your answers before submitting.',
      ruleSaved: 'Your result is saved and compared with your previous attempts.',
      lastAttempts: 'Last attempts', noAttempts: 'No previous attempts.',
      submitConfirmTitle: 'Submit the exam?',
      submitConfirmText: 'You answered {a} of {n} questions. Answers cannot be changed after submitting.',
      submitConfirmUnanswered: 'You have {u} unanswered questions. Submit anyway?',
      exitConfirmTitle: 'Exit the exam?', exitConfirmText: 'Your progress in this attempt will be lost.',
      submitYes: 'Yes, submit', keepGoing: 'Keep going', exitYes: 'Yes, exit',
      timeUp: 'Time is up! The exam was submitted.',
      fullExamTitle: 'Full Unit Exam', subjExamTitle: '{subject} exam',

      resultTitle: 'Result: {name}', outOf: '/ {n}',
      verdict90: 'Excellent! 🌟', verdict75: 'Very good 👏', verdict60: 'Good 👍', verdict50: 'Pass — needs review', verdictLow: 'You need more revision 📚',
      chipTime: 'Time: {t}', chipDate: '{d}',
      chipCounts: '✔ {c} • ✘ {w} • ○ {s}',
      bySubject: 'Breakdown by subject', compareTitle: 'Compare with Previous Attempt',
      compareText: 'Previous score: {prev}% — now: {now}%',
      compareBetter: 'Up {d} points', compareWorse: 'Down {d} points', compareSame: 'Same score',
      compareFirst: 'This is your first attempt — the comparison appears after the next one.',
      compareLegendPrev: 'Previous', compareLegendNow: 'Current',
      swTitle: 'Strengths & Weaknesses', strengths: '💪 Strengths', weaknesses: '⚠️ Weaknesses',
      swNone: 'Not enough data.',
      rvQByQ: 'Question-by-question review', onlyWrong: 'Show only wrong', showAll: 'Show all',
      statusOk: 'Correct', statusBad: 'Wrong', statusSkip: 'Unanswered',
      yourAnswer: 'Your answer', correctTag: 'Correct', yourTag: 'Your choice', noWrongQ: '🎉 No mistakes — great work!',
      retry: 'Try again', retrySubj: 'Retake subject exam', retryFull: 'Retake full exam',
      backToHome: 'Back to Home', backToSubject: 'Back to Subject',
      exportPdf: '📄 Export Exam Report',

      reviewTitle: '🔁 Spaced Review',
      reviewSub: 'Questions you missed come back at the interval you choose, until you answer them right twice in a row.',
      statDue: 'Due today', statWrong: 'Total wrong', statMastered: 'Mastered', statsLabel: 'Review statistics',
      filterSubjects: 'Subjects', intervalLabel: 'Review interval',
      int24: 'Every day (24h)', int48: 'Every 2 days (48h)', int72: 'Every 3 days (72h)',
      tabToday: 'Today\'s Review', tabAll: 'All wrong questions',
      exportMistakes: '📄 Export My Mistakes as PDF', startReview: 'Start review',
      emptyDue: 'Nothing is due for review today. 🎉',
      emptyAll: 'You haven\'t missed any question yet — keep going!',
      dueNow: 'Due now', dueIn: 'In {t}', dueInH: '{n} h', dueInD: '{n} d',
      lastWrong: 'Last missed: {d}', streakLabel: 'Correct in a row: {n} / 2',
      wrongTimes: 'Times wrong: {n}',
      reviewBadge: 'Review',

      flashTitle: '🃏 Flashcards', allSubjects: 'All',
      deckInfo: '{n} cards in the deck', flipCard: 'Flip card', tapFlip: 'Tap to flip',
      answer: 'Answer', shuffle: 'Shuffle', removeDeck: 'Remove from deck',
      flashEmpty: 'No cards yet. Tap "Convert to flashcard" while answering any question.',
      flashCounter: '{i} / {n}',

      aeOpen: '✏️ Edit & Annotate', aeTitle: 'Annotation editor', aeTool: 'Tool',
      aeHighlight: 'Highlight', aePencil: 'Pencil', aeHlColor: 'Highlight color', aePenColor: 'Pen color', aeSize: 'Thickness',
      aeClearHl: 'Clear highlights', aeClearDraw: 'Clear drawing',
      aeNote: 'Personal note', aeNotePh: 'Write your own note for this question...', aeSave: 'Save',
      aeSaved: 'Annotations saved', aeNoteTitle: 'My note',
      aeColorYellow: 'Yellow', aeColorGreen: 'Green', aeColorBlue: 'Blue',

      pdfGenerating: 'Generating PDF…', pdfDone: 'PDF created ✓', pdfFailed: 'Could not create the PDF.',
      pdfOffline: 'PDF export needs libraries that were already loaded — open the app once while online.',
      pdfMistakesTitle: 'My mistakes — {date}', pdfReportTitle: 'Exam report',
      pdfFooter: 'Digestive System Question Bank',

      translationUnavailable: 'Translation unavailable',
      fallbackFrom: 'Text shown in: {name}',

      filterBySubject: 'Filter by subject', loading: 'Loading…', error: 'Something went wrong.',

      /* ===== Phase 7: settings / reset ===== */
      settings: 'Settings', settingsTitle: 'Settings', dangerZone: 'Danger zone',
      resetAll: 'Reset all data',
      resetAllDesc: 'Erases all progress on this device: answers, exam history, wrong questions, flashcards and annotations. Your language choice is kept.',
      resetAllConfirmTitle: 'Erase all data?',
      resetAllConfirmText: 'All your progress will be permanently deleted. This cannot be undone. Are you sure?',
      resetAllYes: 'Yes, erase everything', resetAllDone: 'All data has been erased.',

      /* ===== Phase 7: stats dashboard ===== */
      dashTitle: '📊 My Stats',
      dsAnswered: 'Questions answered', dsAccuracy: 'Overall accuracy',
      dsBestExam: 'Best Full Unit Exam', dsFlash: 'Flashcards',
      dsLastExam: 'Last Full Unit Exam', dsSubject: 'Subject', dsProgress: 'Answered',
      dsAcc: 'Accuracy', dsWrongLeft: 'Wrong left', dsTotal: 'Total',
      dsNone: 'Not yet', dsLastExamVal: '{score} / {n} ({pct}%) • {date}',

      /* ===== Phase 7: challenge mode ===== */
      challenge: '⚔️ Challenge a Friend',
      challengeCaption: 'Two players, one device. Take turns answering — the best score wins!',
      chSetupTitle: '⚔️ Challenge a Friend',
      chSetupSub: 'Pass & play on one device: players answer in turns, one question each.',
      chP1: 'Player 1', chP2: 'Player 2', chP1Ph: 'Player 1', chP2Ph: 'Player 2',
      chSubject: 'Subject', chAll: 'All Subjects', chCount: 'Number of questions',
      chCountHint: 'Available: {max} questions • each player answers {each}.',
      chStart: 'Start Challenge', chNoQuestions: 'Not enough questions for this choice.',
      chTurn: '{name}\'s turn', chPass: 'Pass the device to {name}', chSeeResult: 'See result',
      chQuestionOf: '{i} / {n}', chStreak: '🔥 {n} in a row',
      chCorrect: 'Nice one, {name}! +1 point 🎯', chWrong: 'Wrong, {name}. Correct answer: {key}',
      exitChallenge: 'Exit challenge',
      chExitTitle: 'Exit the challenge?', chExitText: 'The score of this match will be lost.', chExitYes: 'Yes, exit',
      chWinnerTitle: '🎉 {name} wins!', chTieTitle: '🤝 It\'s a tie!',
      chWinnerSub: 'Final score {a} - {b}', chTieSub: 'Perfectly matched — rematch?',
      chFinalCorrect: 'Correct answers', chFinalAcc: 'Accuracy', chFinalStreak: 'Best streak',
      chPlayAgain: 'Play Again',

      /* ===== Phase 8: user uploads ===== */
      uploadCard: '📤 Upload Your Own Lesson',
      uploadCardCaption: 'Import a JSON file or type your own questions. They work everywhere: review, flashcards, stats and challenges.',
      customExam: '🏆 Custom Unit Exam',
      customExamCaption: 'Unit questions + your uploaded ones ({n} questions) • {m}-minute timer.',
      myUploads: '📚 My Uploaded Lessons', myUploadsShort: '📚 My uploads', mine: 'Mine',
      exportUploads: '📤 Export All My Uploads', exportUploadsDone: 'Your uploads were exported.',
      upLessonsCount: '{l} lessons • {q} questions', upNoUploads: 'No uploads yet.',
      editLesson: 'Edit', deleteLesson: 'Delete',
      deleteLessonTitle: 'Delete this lesson?', deleteLessonText: '"{title}" and its {n} questions will be permanently deleted.',
      deleteLessonYes: 'Yes, delete', lessonDeleted: 'Lesson deleted.',
      deleteQTitle: 'Delete this question?', deleteQText: 'This question will be permanently deleted.', questionDeleted: 'Question deleted.',
      optional: '(optional)',

      upTitle: 'Upload Your Own Lesson', upTabFile: 'Upload JSON File', upTabManual: 'Add Question Manually',
      upHelp: 'Choose a .json file that follows the template. Your questions are checked first, then you can preview them before saving.',
      upChoose: 'Choose file', upNoFile: 'No file chosen',
      upTemplate: '📥 Download JSON Template', upParse: '📤 Upload', upTemplateDone: 'Template downloaded.',
      upSizeWarn: 'This file is {size} MB, over 5 MB. It may slow the app down. Continue only if you are sure.',
      upReadError: 'The file could not be read.', upNotJson: 'The file is not valid JSON: {msg}',
      upErrorsTitle: 'Problems found — nothing was saved:', upMoreErrors: '…and {n} more problems',
      upPreviewTitle: 'Preview', upSummary: '{s} subject • {l} lessons • {q} questions',
      upSave: 'Save to My Lessons', upSaved: '{q} questions added to your lessons ✓',
      upStorageFull: 'Storage is full. Delete or export some uploads first.',

      mqSubject: 'Subject', mqNewSubject: '➕ New subject…', mqNewSubjectName: 'New subject name',
      mqLesson: 'Lesson', mqNewLesson: '➕ New lesson…', mqNewLessonName: 'New lesson title',
      mqQuestion: 'Question', mqOptions: 'Answer options', mqExplanation: 'Explanation',
      mqCorrect: 'Correct answer', mqPage: 'Page number', mqQuote: 'Quote from the lesson',
      mqSave: 'Save Question', mqAnother: 'Save & add another', mqSaved: 'Question saved ✓',
      mqUpdated: 'Question updated ✓', mqEditing: 'Editing an existing question',
      mqErrSubject: 'Enter the subject name in Arabic.', mqErrLesson: 'Enter the lesson title in Arabic.',
      mqErrQuestion: 'The Arabic question text is required.', mqErrOptions: 'Enter all four options in Arabic.',

      elTitle: 'Edit lesson', elLessonTitle: 'Lesson title', elQuestions: 'Questions',
      elAddQ: 'Add a question to this lesson', elErrTitle: 'The Arabic title is required.', elSaved: 'Lesson saved ✓'
    }
  };

  /* t(lang, key, vars): falls back to English, then to the key itself */
  function t(lang, key, vars) {
    var dict = S[lang] || S.en;
    var s = dict[key];
    if (s === undefined) s = S.en[key];
    if (s === undefined) s = key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? vars[k] : m; });
    return s;
  }

  /* next language in the AR -> FR -> EN -> AR cycle */
  function nextLang(lang) {
    var i = LANGS.indexOf(lang);
    return LANGS[(i + 1) % LANGS.length];
  }

  global.TRANSLATIONS = S;
  global.LANGS = LANGS;
  global.LANG_META = META;
  global.t = t;                 // t(lang, key, vars)
  global.nextLang = nextLang;
})(window);
