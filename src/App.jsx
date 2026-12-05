import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// بيانات دروس الوحدة الأولى
const MODULE_1_LESSONS = [
  {
    id: 'lesson1',
    number: 'الدرس 01',
    icon: '🤖',
    title: 'ما هي البرمجة؟',
    subtitle: 'ثلاثة ألغاز متدرجة: وجّه الروبوت وتجنب الحوائط للوصول إلى النجمة ⭐'
  },
  {
    id: 'lesson2',
    number: 'الدرس 02',
    icon: '💻',
    title: 'التعرف على بيئة Scratch',
    subtitle: 'نفهم بيئة Scratch أولًا، ثم نحل الألغاز ونشاهد تمثيل الأوامر 🧩'
  },
  {
    id: 'lesson3',
    number: 'الدرس 03',
    icon: '🐱',
    title: 'أنشئ أول برنامج خاص بك',
    subtitle: 'ثلاثة أنشطة تطبيقية: ابدأ البرنامج، أصلح الخطأ، وصمّم مشهدك الأول 🚀'
  }
];

// بيانات دروس الوحدة الثانية
const MODULE_2_LESSONS = [
  {
    id: 'm2_lesson1',
    number: 'الدرس 01',
    icon: '🐾',
    title: 'تحريك الشخصية وتوجيهها',
    subtitle: 'لغز تمهيدي يبرر الدرس، ثم شرح الدرس، ثم نشاط تطبيقي واحد 🧭'
  },
  {
    id: 'm2_lesson2',
    number: 'الدرس 02',
    icon: '🎭',
    title: 'تغيير المظاهر والتعبيرات',
    subtitle: 'لعبة مرآة المشاعر التمهيدية، ثم شرح الدرس، ثم 3 أنشطة تطبيقية متنوعة ✨'
  },
  {
    id: 'm2_lesson3',
    number: 'الدرس 03',
    icon: '💬',
    title: 'تفاعل الشخصية بالصوت والكلام',
    subtitle: 'لعبة موازنة الصوت والكلام، ثم شرح الدرس، ثم 3 أنشطة تطبيقية دقيقة 🎙️'
  }
];

// بيانات دروس الوحدة الثالثة: فكّر كمبرمج
const MODULE_3_LESSONS = [
  {
    id: 'm3_lesson1',
    number: 'الدرس 01',
    icon: '🔍',
    title: 'اكتشاف الأنماط والتسلسل الذكي',
    subtitle: 'لعبة مختبر الأنماط التمهيدية، ثم شرح الدرس، ثم أنشطة تطبيقية لاكتشاف القاعدة 💡'
  },
  {
    id: 'm3_lesson2',
    number: 'الدرس 02',
    icon: '⚖️',
    title: 'الشروط واتخاذ القرار',
    subtitle: 'لعبة فحص الطقس والقرار، ثم شرح الدرس، ثم أنشطة تطبيقية للشروط والقرارات 🌤️'
  },
  {
    id: 'm3_lesson3',
    number: 'الدرس 03',
    icon: '🔁',
    title: 'التكرار الذكي وتصحيح المنطق',
    subtitle: 'لعبة مصنع الأوامر المكررة، ثم شرح الدرس، ثم أنشطة تطبيقية للتكرار وإصلاح المنطق ⚙️'
  }
];

// بيانات دروس الوحدة الرابعة: اصنع مشروعك
const MODULE_4_LESSONS = [
  {
    id: 'm4_lesson1',
    number: 'الدرس 01',
    icon: '🗺️',
    title: 'تخطيط المشروع وتصميم الفكرة',
    subtitle: 'لعبة لوحة التخطيط التمهيدية، ثم شرح الدرس، ثم أنشطة تطبيقية لبناء خطة المشروع 📐'
  },
  {
    id: 'm4_lesson2',
    number: 'الدرس 02',
    icon: '🎯',
    title: 'بناء المشهد التفاعلي والحدث',
    subtitle: 'لعبة ربط الحدث بالفعل، ثم شرح الدرس، ثم أنشطة تطبيقية لتنفيذ مشهد تفاعلي ⚡'
  },
  {
    id: 'm4_lesson3',
    number: 'الدرس 03',
    icon: '🚀',
    title: 'اختبار المشروع النهائي ونشره',
    subtitle: 'لعبة فاحص الجاهزية، ثم شرح الدرس، ثم أنشطة تطبيقية لاختبار المشروع وإطلاقه 🏆'
  }
];

const ALL_CURRICULUM_LESSONS = [
  ...MODULE_1_LESSONS,
  ...MODULE_2_LESSONS,
  ...MODULE_3_LESSONS,
  ...MODULE_4_LESSONS
];

// ==========================================
// بيانات الامتحانات والتطبيقات العملية
// ==========================================
const EXAMS_BANK = [
  {
    id: 'exam_m1',
    badge: 'اختبار الوحدة الأولى 🌐',
    title: 'اختبار أساسيات البرمجة وبيئة Scratch',
    description: '3 أسئلة تفاعلية لقياس فهمك لمفهوم البرمجة ومكونات Scratch والتسلسل المنطقي.',
    accentColor: '#38BDF8',
    questions: [
      {
        q: '1. أين تظهر الخلفيات والشخصيات وهي تتحرك أثناء تشغيل المشروع في Scratch؟',
        options: [
          { id: 'a', text: 'المنصة (Stage)', correct: true },
          { id: 'b', text: 'سلة المحذوفات', correct: false },
          { id: 'c', text: 'قائمة الأصوات فقط', correct: false }
        ],
        explanation: 'المنصة (Stage) هي مساحة العرض الرئيسية التي يظهر عليها المشهد والشخصيات أثناء التنفيذ.'
      },
      {
        q: '2. ما اللبنة الأساسية التي نضعها في بداية البرنامج ليبدأ التنفيذ عند التشغيل؟',
        options: [
          { id: 'a', text: 'لبنة إنهاء الصوت', correct: false },
          { id: 'b', text: 'زر تشغيل البرنامج (العلم الأخضر) 🟢', correct: true },
          { id: 'c', text: 'تغيير لون الخلفية فقط', correct: false }
        ],
        explanation: 'زر تشغيل البرنامج (العلم الأخضر) هو إشارة البدء التي تطلق تنفيذ اللبنات المرتبة أسفله.'
      },
      {
        q: '3. كيف ينفذ الحاسوب الأوامر البرمجية؟',
        options: [
          { id: 'a', text: 'عشوائيًا دون ترتيب', correct: false },
          { id: 'b', text: 'من الأسفل إلى الأعلى دائمًا', correct: false },
          { id: 'c', text: 'خطوة بخطوة وفق التسلسل المحدد', correct: true }
        ],
        explanation: 'الحاسوب ينفذ التعليمات بترتيب منطقي متسلسل خطوة تلو الأخرى.'
      }
    ]
  },
  {
    id: 'exam_m2',
    badge: 'اختبار الوحدة الثانية 🐱',
    title: 'اختبار التحريك والمظاهر والصوت والكلام',
    description: '3 أسئلة لقياس قدرتك على توجيه الشخصية وتبديل مظاهرها وتنسيق الصوت والكلام.',
    accentColor: '#FDE047',
    questions: [
      {
        q: '1. عندما نريد أن تعبّر القطة عن الفرح دون إضافة شخصية جديدة، ماذا نغيّر؟',
        options: [
          { id: 'a', text: 'نغيّر مظهر الشخصية (Costume) إلى مظهر الفرح 🥳', correct: true },
          { id: 'b', text: 'نحذف الشخصية من المشروع', correct: false },
          { id: 'c', text: 'نغلق المتصفح', correct: false }
        ],
        explanation: 'الشخصية الواحدة في Scratch يمكن أن تمتلك عدة مظاهر (Costumes) للتعبير عن حالات ومواقف مختلفة.'
      },
      {
        q: '2. ما الفرق بين المؤثر الصوتي (Sound) وعبارة الكلام (Say)؟',
        options: [
          { id: 'a', text: 'لا يوجد أي فرق بينهما', correct: false },
          { id: 'b', text: 'الصوت يعطي نغمة أو تنبيهًا سريعًا، بينما الكلام يوضح رسالة مفهومة للجمهور', correct: true },
          { id: 'c', text: 'الكلام يحرك الشخصية فقط دون نص', correct: false }
        ],
        explanation: 'نستخدم المؤثرات الصوتية للتنبيه والتفاعل السريع، ونستخدم الكلام لإيصال جملة أو فكرة واضحة.'
      },
      {
        q: '3. التبديل المتتالي بين مظهرين أو أكثر للشخصية يساعدنا على صناعة:',
        options: [
          { id: 'a', text: 'تأثير الرسوم المتحركة والحركة الحيوية', correct: true },
          { id: 'b', text: 'إيقاف البرنامج نهائيًا', correct: false },
          { id: 'c', text: 'حذف جميع اللبنات', correct: false }
        ],
        explanation: 'تبديل المظاهر المتتالي يعطي إحساسًا بالحركة والتحول البصري للشخصية.'
      }
    ]
  },
  {
    id: 'exam_m3',
    badge: 'اختبار الوحدة الثالثة 🧠',
    title: 'اختبار التفكير المنطقي والأنماط والشروط',
    description: '3 أسئلة لاختبار قدرتك على اكتشاف الأنماط واتخاذ القرار وتصحيح الأخطاء.',
    accentColor: '#10B981',
    questions: [
      {
        q: '1. في النمط المتكرر [🔴 🔵 🟡 🔴 🔵 ...] ما العنصر التالي؟',
        options: [
          { id: 'a', text: 'الأحمر 🔴', correct: false },
          { id: 'b', text: 'الأصفر 🟡', correct: true },
          { id: 'c', text: 'الأزرق 🔵', correct: false }
        ],
        explanation: 'النمط يتكرر بقاعدة ثابتة كل 3 عناصر (أحمر، أزرق، أصفر)، لذا العنصر التالي هو الأصفر 🟡.'
      },
      {
        q: '2. متى نستخدم «الشرط» في البرمجة؟',
        options: [
          { id: 'a', text: 'عندما نريد اتخاذ قرار مختلف حسب حالة معينة (مثل: إذا وصلت للنجمة احتفل)', correct: true },
          { id: 'b', text: 'عندما نريد تجاهل جميع الأحداث', correct: false },
          { id: 'c', text: 'لتغيير اسم الملف فقط', correct: false }
        ],
        explanation: 'الشرط يختبر حالة محددة وبناءً على نتيجتها يختار البرنامج التصرف المناسب.'
      },
      {
        q: '3. ماذا نسمّي عملية مراجعة الكود واكتشاف سبب الخلل وإصلاحه؟',
        options: [
          { id: 'a', text: 'تصحيح الأخطاء (Debugging)', correct: true },
          { id: 'b', text: 'تكرار عشوائي', correct: false },
          { id: 'c', text: 'إخفاء المنصة', correct: false }
        ],
        explanation: 'تصحيح الأخطاء (Debugging) هو تتبع الخطوات لمعرفة الخلل وتعديله حتى يعمل البرنامج بدقة.'
      }
    ]
  },
  {
    id: 'exam_m4',
    badge: 'الاختبار النهائي 🏆',
    title: 'الاختبار الشامل: تخطيط وبناء المشروع التفاعلي',
    description: '3 أسئلة ختامية تغطي مراحل تخطيط المشروع وربط الأحداث واختبار الجاهزية.',
    accentColor: '#F97316',
    questions: [
      {
        q: '1. ما أول خطوة ذكية قبل تركيب أي لبنات برمجية لمشروع جديد؟',
        options: [
          { id: 'a', text: 'تخطيط الفكرة وتحديد الهدف وبداية المشهد ونهايته', correct: true },
          { id: 'b', text: 'وضع لبنات عشوائية دون هدف', correct: false },
          { id: 'c', text: 'نشر المشروع قبل تجربته', correct: false }
        ],
        explanation: 'التخطيط المسبق يوضّح خطوات المشروع ويمنع التخبط أثناء التنفيذ.'
      },
      {
        q: '2. في المشهد التفاعلي، ما العلاقة بين «الحدث» و«الاستجابة»؟',
        options: [
          { id: 'a', text: 'الاستجابة تسبق الحدث دائمًا', correct: false },
          { id: 'b', text: 'عندما يقع الحدث (مثل زر التشغيل) تنطلق الاستجابة المرتبطة به', correct: true },
          { id: 'c', text: 'لا توجد علاقة بينهما', correct: false }
        ],
        explanation: 'الحدث هو الإشارة التي تبدأ عندها سلسلة الأفعال والاستجابات في البرنامج.'
      },
      {
        q: '3. ماذا يجب أن نفعل قبل عرض المشروع النهائي ومشاركته مع الآخرين؟',
        options: [
          { id: 'a', text: 'اختبار المشروع من البداية والتأكد من عمل كل خطوة دون أخطاء', correct: true },
          { id: 'b', text: 'حذف لبنة البداية', correct: false },
          { id: 'c', text: 'إزالة الخاتمة والرسائل', correct: false }
        ],
        explanation: 'اختبار المشروع يضمن جاهزيته وسلامة تسلسل أوامره قبل النشر.'
      }
    ]
  }
];

const PRACTICAL_CHALLENGES = [
  {
    id: 'prac_1',
    title: 'تطبيق عملي 1: حرّك الشخصية وتفاعل معها 🐱',
    badge: 'تدريب تطبيقي على المنصة',
    goal: 'ركّب برنامجًا يبدأ بزر التشغيل 🟢، ثم يحرّك القطة خطوتين للأمام، ثم يجعلها ترحب أو تصدر صوتًا.',
    hint: 'تلميح: زر التشغيل 🟢 ← «🐾 تحرك خطوة للأمام» مرتين ← «💬 قل: مستعد للتحدي!» أو «🔊 أصدر صوت مياو».',
    initialSeq: [],
    isFixMode: false,
    blocks: [
      { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
      { id: 'move', label: '🐾 تحرك خطوة للأمام' },
      { id: 'meow', label: '🔊 أصدر صوت مياو' },
      { id: 'say_challenge', label: '💬 قل: مستعد للتحدي!' }
    ],
    validate: (seq) =>
      seq[0] === 'flag' &&
      seq.filter(x => x === 'move').length >= 2 &&
      ['meow', 'say_challenge'].some(id => comesBefore(seq, 'move', id)),
    successMsg: 'رائع! نفّذت التطبيق العملي الأول بنجاح وتحركت الشخصية وتفاعلت بدقة 🏆🐾'
  },
  {
    id: 'prac_2',
    title: 'تطبيق عملي 2: مصلح الأكواد البرمجية 🛠️',
    badge: 'تحدّي اكتشاف الأخطاء (Debugging)',
    goal: 'البرنامج الحالي يبدأ بـ [🥳 احتفال بالنجاح] قبل أي حركة! حاول حل البرنامج بالخطوات الصحيحة.',
    hint: 'تلميح: احذف أو أعد ترتيب اللبنات لتصبح: زر التشغيل 🟢 ← «🐾 تحرك خطوة للأمام» ← «🥳 احتفال بالنجاح».',
    initialSeq: ['celebrate'],
    isFixMode: true,
    blocks: [
      { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
      { id: 'move', label: '🐾 تحرك خطوة للأمام' },
      { id: 'celebrate', label: '🥳 احتفال بالنجاح' }
    ],
    validate: (seq) =>
      seq[0] === 'flag' && comesBefore(seq, 'move', 'celebrate'),
    successMsg: 'ممتاز يا مبرمج! أصلحت تسلسل الكود وأصبح الاحتفال بعد الحركة وبداية التشغيل 🛠️✨'
  }
];

// ==========================================
// مكون التقدم الدائري (SVG Progress Ring)
// ==========================================
function CircularProgressRing({ completed, total, label, accentColor, trackColor, badgeText, items }) {
  const safeTotal = Math.max(1, total);
  const completedCount = Array.isArray(items) ? items.length : completed;
  const percentage = Math.min(100, Math.round((completedCount / safeTotal) * 100));

  const radius = 52;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div
      style={{
        backgroundColor: '#F8FAFC',
        border: '2px solid #E2E8F0',
        borderRadius: '18px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '14px'
      }}
    >
      <span
        style={{
          backgroundColor: '#0F172A',
          color: '#FDE047',
          padding: '4px 12px',
          borderRadius: '999px',
          fontSize: '12px',
          fontWeight: '800'
        }}
      >
        {badgeText}
      </span>

      <h3 style={{ margin: 0, color: '#0F172A', fontSize: '18px', fontWeight: '900', textAlign: 'center' }}>
        {label}
      </h3>

      <div style={{ position: 'relative', width: '132px', height: '132px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="132" height="132" viewBox="0 0 132 132" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx="66"
            cy="66"
            r={radius}
            fill="none"
            stroke={trackColor}
            strokeWidth={strokeWidth}
          />
          <circle
            cx="66"
            cy="66"
            r={radius}
            fill="none"
            stroke={accentColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.55s ease' }}
          />
        </svg>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center'
          }}
        >
          <span style={{ fontSize: '22px', fontWeight: '900', color: '#0F172A', lineHeight: 1.1 }}>
            {percentage}%
          </span>
          <span style={{ fontSize: '11px', fontWeight: '800', color: '#475569', marginTop: '2px' }}>
            {completedCount} / {safeTotal}
          </span>
        </div>
      </div>

      <div
        style={{
          width: '100%',
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '12px',
          padding: '12px'
        }}
      >
        {completedCount > 0 ? (
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '7px'
            }}
          >
            {items.map((entry, idx) => (
              <li
                key={idx}
                style={{
                  backgroundColor: '#F8FAFC',
                  borderRight: `4px solid ${accentColor}`,
                  borderRadius: '8px',
                  padding: '7px 10px',
                  fontSize: '13px',
                  fontWeight: '700',
                  color: '#0F172A',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span style={{ color: '#16A34A', fontWeight: '900' }}>✓</span>
                <span>{entry}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ margin: 0, textAlign: 'center', fontSize: '13px', color: '#64748B', fontWeight: '600' }}>
            لم يتم إكمال أي عنصر بعد؛ ابدأ لتكتمل النسبة!
          </p>
        )}
      </div>
    </div>
  );
}

// ==========================================
// صفحة حسابي المحدثة
// ==========================================
function ProfilePageSection({ studentProfile, onLogout }) {
  const completedLessons = Array.isArray(studentProfile.completedLessons)
    ? studentProfile.completedLessons
    : [];
  const passedExams = Array.isArray(studentProfile.passedExams)
    ? studentProfile.passedExams
    : [];

  const totalLessonsCount = Math.max(ALL_CURRICULUM_LESSONS.length, completedLessons.length);
  const totalExamsCount = EXAMS_BANK.length + PRACTICAL_CHALLENGES.length;

  return (
    <div className="page-card">
      <div
        style={{
          backgroundColor: '#F8FAFC',
          border: '2px solid #E2E8F0',
          borderRadius: '18px',
          padding: '20px',
          marginBottom: '22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          gap: '18px',
          flexWrap: 'wrap'
        }}
      >
        <div
          className="avatar-circle"
          style={{
            backgroundColor: '#0F172A',
            color: '#FDE047',
            fontWeight: '900',
            margin: 0,
            flexShrink: 0
          }}
        >
          {studentProfile.name?.charAt(0) || 'ط'}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'right' }}>
          <h2
            style={{
              color: '#0F172A',
              fontSize: '26px',
              fontWeight: '900',
              margin: '0 0 6px 0'
            }}
          >
            {studentProfile.name}
          </h2>
          <p style={{ color: '#334155', fontWeight: '700', margin: '0 0 10px 0' }}>
            البريد الإلكتروني: {studentProfile.email}
          </p>
          <span className="badge">{studentProfile.level}</span>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: '18px',
          marginBottom: '22px'
        }}
      >
        <CircularProgressRing
          badgeText="تقدم الدروس 📚"
          label="إنجاز الدروس"
          items={completedLessons}
          total={totalLessonsCount}
          accentColor="#0F172A"
          trackColor="#E2E8F0"
        />

        <CircularProgressRing
          badgeText="تقدم الامتحانات والتطبيقات 🏆"
          label="إنجاز الامتحانات"
          items={passedExams}
          total={totalExamsCount}
          accentColor="#F59E0B"
          trackColor="#FEF3C7"
        />
      </div>

      <button onClick={onLogout} className="logout-btn">
        تسجيل الخروج
      </button>
    </div>
  );
}

// عنوان الدرس في مربع أصفر في المنتصف
function LessonBannerHeader({ title }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '12px 0' }}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#FACC15',
          color: '#0F172A',
          padding: '10px 28px',
          borderRadius: '14px',
          fontWeight: '900',
          fontSize: '24px',
          lineHeight: '1.35',
          boxShadow: '0 4px 12px rgba(250, 204, 21, 0.35)',
          textAlign: 'center'
        }}
      >
        {title}
      </div>
    </div>
  );
}

// توليد صوت قطة صغير/حيوي عبر Web Audio API عند التنفيذ فقط
function playMeowSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.12);
    osc.frequency.exponentialRampToValueAtTime(510, now + 0.42);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1250, now);
    filter.Q.setValueAtTime(2.4, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.46);

    osc.onended = () => {
      ctx.close().catch(() => {});
    };
  } catch {
    // تجاهل أي قيود صوتية من المتصفح
  }
}

// توليد نغمة تنبيه قصيرة عند التنفيذ فقط
function playBroadcastChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.setValueAtTime(783.99, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.38);

    osc.onended = () => {
      ctx.close().catch(() => {});
    };
  } catch {
    // تجاهل أي قيود صوتية
  }
}

// نغمة صوتية ناطقة واضحة للجملة عند عدم توفر صوت عربي في speechSynthesis
function playSpeechCueTone(sentence) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const cleanWords = String(sentence || 'مستعد للتحدي')
      .replace(/[^\u0600-\u06FF\s]/g, '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    const syllableCount = Math.max(4, Math.min(cleanWords.length * 2 + 1, 8));
    const baseNotes = [523.25, 587.33, 659.25, 783.99, 587.33, 659.25, 783.99, 880.0];
    let cursor = ctx.currentTime + 0.03;

    for (let i = 0; i < syllableCount; i += 1) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const freq = baseNotes[i % baseNotes.length];
      const dur = i === syllableCount - 1 ? 0.25 : 0.14;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, cursor);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.06, cursor + dur * 0.65);

      gain.gain.setValueAtTime(0.001, cursor);
      gain.gain.linearRampToValueAtTime(0.22, cursor + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, cursor + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(cursor);
      osc.stop(cursor + dur + 0.02);

      if (i === 3) {
        cursor += 0.16;
      }

      if (i === syllableCount - 1) {
        osc.onended = () => {
          ctx.close().catch(() => {});
        };
      }

      cursor += dur + 0.04;
    }
  } catch {
    // تجاهل أي قيود صوتية
  }
}

// نطق الجملة العربية القصيرة بوضوح مع ضمان نطق «مستعد» ثم «للتحدي» كاملة
function speakTeenOrChildArabic(sentence) {
  let fallbackTriggered = false;
  let fallbackTimer = null;

  const triggerFallbackSound = () => {
    if (fallbackTriggered) return;
    fallbackTriggered = true;
    playSpeechCueTone(sentence);
  };

  try {
    if (!sentence || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      triggerFallbackSound();
      return;
    }

    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) {
      synth.cancel();
    }

    const raw = sentence.trim();
    const isShortChallenge = /(?:أنا\s+)?مستعد للتحدي/.test(raw);
    const parts = isShortChallenge
      ? ['مستعد', 'للتحدي']
      : [raw];

    const voices = synth.getVoices ? synth.getVoices() : [];
    const arabicVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('ar'));
    const preferredVoice =
      arabicVoices.find(v => /ar-eg|egypt|salma|hoda|tariq|naeem|laila|zeina|natural|neural/i.test(`${v.lang} ${v.name}`)) ||
      arabicVoices[0];

    const buildUtterance = (textChunk, isLastChunk) => {
      const u = new SpeechSynthesisUtterance(textChunk);
      u.lang = preferredVoice?.lang || 'ar-EG';
      u.rate = 0.85;
      u.pitch = 1.06;
      u.volume = 1.0;
      if (preferredVoice) {
        u.voice = preferredVoice;
      }
      u.onstart = () => {
        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
      };
      u.onerror = () => {
        if (isLastChunk) {
          if (fallbackTimer) {
            clearTimeout(fallbackTimer);
            fallbackTimer = null;
          }
          triggerFallbackSound();
        }
      };
      return u;
    };

    const speakParts = () => {
      try {
        if (synth.paused) synth.resume();
        parts.forEach((chunk, index) => {
          const utterance = buildUtterance(chunk, index === parts.length - 1);
          if (index === 0) {
            synth.speak(utterance);
          } else {
            setTimeout(() => {
              try {
                if (synth.paused) synth.resume();
                synth.speak(utterance);
              } catch {
                // تجاهل خطأ الجزء الإضافي
              }
            }, 380);
          }
        });

        fallbackTimer = setTimeout(() => {
          if (!synth.speaking) {
            triggerFallbackSound();
          }
        }, 550);
      } catch {
        triggerFallbackSound();
      }
    };

    if (voices.length === 0 && typeof synth.addEventListener === 'function') {
      const handleVoicesChanged = () => {
        synth.removeEventListener('voiceschanged', handleVoicesChanged);
        speakParts();
      };
      synth.addEventListener('voiceschanged', handleVoicesChanged);
      setTimeout(() => {
        synth.removeEventListener('voiceschanged', handleVoicesChanged);
        speakParts();
      }, 180);
    } else {
      speakParts();
    }
  } catch {
    triggerFallbackSound();
  }
}

function stopArabicSpeech() {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // تجاهل أي خطأ
  }
}

function comesBefore(seq, firstId, secondId) {
  const firstIdx = seq.indexOf(firstId);
  const secondIdx = seq.indexOf(secondId);
  return firstIdx !== -1 && secondIdx !== -1 && firstIdx < secondIdx;
}

// ==========================================
// ألغاز الدرس الأول (الوحدة الأولى - 3 ألغاز متدرجة)
// ==========================================
const LESSON_1_PUZZLES = [
  {
    id: 1,
    title: 'اللغز الأول: الخطوات الأولى',
    goalText: 'النجمة قريبة! اختر الأسهم التي توصل الروبوت إلى النجمة ⭐.',
    hint: 'تلميح: تحرك خطوتين إلى الأعلى (⬆️) وثلاث خطوات إلى اليمين (➡️).',
    start: { row: 4, col: 0 },
    target: { row: 2, col: 3 },
    walls: []
  },
  {
    id: 2,
    title: 'اللغز الثاني: تخطّي الحائط 🧱',
    goalText: 'انتبه! يوجد حائط 🧱 في الطريق. التفّ من حوله واصِل إلى النجمة ⭐.',
    hint: 'تلميح: تحرك إلى اليمين (➡️) من أسفل الحائط أو اتجه إلى الأعلى (⬆️) والتفّ من حوله.',
    start: { row: 4, col: 0 },
    target: { row: 1, col: 3 },
    walls: ['3-1', '2-1', '2-2']
  },
  {
    id: 3,
    title: 'اللغز الثالث: متاهة المبرمج الذكي 🧠',
    goalText: 'تحدّي الأبطال! تخطّى الحوائط واصل إلى النجمة في الزاوية ⭐.',
    hint: 'تلميح: اتجه إلى الأعلى وإلى اليمين عبر الممر المفتوح للوصول إلى النجمة في الموقع (0, 4).',
    start: { row: 4, col: 0 },
    target: { row: 0, col: 4 },
    walls: ['3-0', '3-1', '1-2', '1-3', '1-4']
  }
];

// ==========================================
// ألغاز الدرس الثاني (الوحدة الأولى): التعرف على بيئة Scratch
// ==========================================
const LESSON_2_PUZZLES = [
  {
    id: 1,
    title: 'اللغز الأول: مساحة العرض',
    question: 'في برنامج Scratch، أين يظهر المشهد والخلفيات والشخصيات وهي تتحرك؟',
    type: 'choice',
    options: [
      { id: 'stage', label: 'المنصة (Stage)', correct: true },
      { id: 'sound', label: 'قائمة الأصوات', correct: false },
      { id: 'trash', label: 'سلة الحذف', correct: false }
    ],
    justification:
      'لأن المنصة هي مساحة العرض الرئيسية في Scratch التي يرى عليها المستخدم القصة أو اللعبة والخلفيات والشخصيات أثناء التنفيذ.',
    simType: 'stage'
  },
  {
    id: 2,
    title: 'اللغز الثاني: البطل والأوامر',
    question: 'ما الذي يمثل البطل الذي يتحرك على المنصة، وما الذي يمثل الأوامر الملونة التي توجّهه؟',
    type: 'choice',
    options: [
      { id: 'sprite_blocks', label: 'الشخصية هي البطل، واللبنات البرمجية هي الأوامر الملونة', correct: true },
      { id: 'bg_only', label: 'الخلفية هي التي تكتب الأوامر وتنفذها', correct: false },
      { id: 'keyboard', label: 'إغلاق البرنامج هو الذي يحرك الشخصية', correct: false }
    ],
    justification:
      'لأن الشخصية هي الكائن الذي يظهر وينفذ الحركات والاستجابات، بينما اللبنات البرمجية هي الأوامر الملونة التي نركبها لنحدد ما سيفعله.',
    simType: 'sprite'
  },
  {
    id: 3,
    title: 'اللغز الثالث: التسلسل المنطقي للبنات',
    question: 'رتّب اللبنات التالية بالترتيب المنطقي لتشغيل حركة ثم إظهار رسالة:',
    type: 'sequence',
    blocksPool: [
      { id: 'say', label: 'قل «أهلاً!»' },
      { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
      { id: 'move', label: 'تحرك 10 خطوات' }
    ],
    correctOrder: ['flag', 'move', 'say'],
    justification:
      'الحاسوب والبرنامج لا ينفذان الأوامر عشوائيًا، بل يتبعان تسلسلًا منطقيًا يبدأ خطوة بخطوة؛ فلا يمكن للشخصية أن تتحرك أو تتحدث قبل أن يصلها أمر البدء الذي يشغّل البرنامج. لذلك نبدأ أولًا بزر تشغيل البرنامج، ثم ننفّذ أمر الحركة (تحرك 10 خطوات)، وبعدها تظهر الرسالة (قل «أهلاً!»).',
    simType: 'sequence'
  }
];

// ==========================================
// أنشطة الدرس الثالث (الوحدة الأولى): أنشئ أول برنامج خاص بك
// ==========================================
const LESSON_3_PUZZLES = [
  {
    id: 1,
    title: 'النشاط الأول: زر البداية والحركة 🟢',
    question: 'تنتظر القطة إشارة البدء لتتحرك خطوتين إلى الأمام (ناحية اليسار). ركّب لبنة البداية أولًا، ثم أضف أمر الحركة مرتين، واضغط تشغيل.',
    hint: 'تلميح: اختر «زر تشغيل البرنامج (العلم الأخضر) 🟢» في البداية، ثم اختر «🐾 تحرك خطوة للأمام» مرتين.',
    availableBlocks: [
      { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
      { id: 'move', label: '🐾 تحرك خطوة للأمام' },
      { id: 'meow', label: '🔊 أصدر صوت مياو' }
    ],
    validate: (seq) =>
      Array.isArray(seq) &&
      seq[0] === 'flag' &&
      seq.filter((item) => item === 'move').length >= 2,
    successMsg: 'أحسنت! استجابت القطة لزر البداية وتحركت خطوتين للأمام ناحية اليسار بنجاح 🐱🐾'
  },
  {
    id: 2,
    title: 'النشاط الثاني: اكتشاف الأخطاء وإصلاحها (Debugging) 🔍',
    question: 'يحتوي البرنامج الحالي على [🐾 تحرك خطوة للأمام، 💬 قل: أهلًا بك] ولكنه لا يبدأ عند الضغط على زر التشغيل! ما اللبنة الناقصة في البداية؟',
    hint: 'تلميح: يحتاج كل برنامج في Scratch إلى «زر تشغيل البرنامج (العلم الأخضر) 🟢» في المقدمة ليبدأ التنفيذ.',
    initialSeq: ['move', 'say_hello'],
    availableBlocks: [
      { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢 (في البداية)' },
      { id: 'move', label: '🐾 تحرك خطوة للأمام' },
      { id: 'say_hello', label: '💬 قل: أهلًا بك' }
    ],
    isFixMode: true,
    validate: (seq) =>
      Array.isArray(seq) &&
      seq[0] === 'flag' &&
      comesBefore(seq, 'move', 'say_hello'),
    successMsg: 'عمل رائع! اكتشفت الخطأ وأضفت زر البداية ليعمل البرنامج بسلاسة 🛠️✨'
  },
  {
    id: 3,
    title: 'النشاط الثالث: أنشئ أول برنامج خاص بك 🎬',
    question: 'صمّم برنامجك الأول على المنصة: ابدأ بزر تشغيل البرنامج 🟢 ثم اختر الحركة ثم الصوت أو العبارة الترحيبية من اللبنات المختلطة أدناه.',
    hint: 'تلميح: ابدأ بـ «زر تشغيل البرنامج (العلم الأخضر) 🟢» ثم أضف «🐾 تحرك خطوة للأمام» متبوعة بصوت أو عبارة ترحيبية.',
    isCreativeStudio: true,
    availableBlocks: [
      { id: 'say_code', label: '💬 قل: أتعلم البرمجة خطوة بخطوة!' },
      { id: 'move', label: '🐾 تحرك خطوة للأمام' },
      { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
      { id: 'meow', label: '🔊 أصدر صوت مياو' },
      { id: 'say_hello', label: '💬 قل: أهلًا بكم في برنامجي الأول!' }
    ],
    validate: (seq) => {
      if (!Array.isArray(seq) || seq[0] !== 'flag') return false;
      const responseIds = ['meow', 'say_hello', 'say_code'];
      return responseIds.some(resId => comesBefore(seq, 'move', resId));
    },
    successMsg: 'مبارك يا مبرمج! لقد أنشأت أول برنامج خاص بك بنجاح على المنصة 🏆🎉'
  }
];

// ==========================================
// أنشطة الوحدة الثانية
// ==========================================
const MODULE_2_ACTIVITIES = {
  m2_lesson1: [
    {
      id: 1,
      title: 'النشاط التطبيقي: توجيه الحركة والقفزة معًا 🧭',
      question: 'ابدأ بزر تشغيل البرنامج 🟢 ثم حرّك القطة خطوتين للأمام ثم نفّذ قفزة خفيفة للأعلى لتكوين حركة مترابطة.',
      hint: 'تلميح: ابدأ بزر التشغيل 🟢، ثم أضف «🐾 تحرك خطوة للأمام» مرتين، ثم «⬆️ قفزة خفيفة للأعلى».',
      blocks: [
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'move', label: '🐾 تحرك خطوة للأمام' },
        { id: 'hop', label: '⬆️ قفزة خفيفة للأعلى' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' &&
        seq.filter(x => x === 'move').length >= 2 &&
        comesBefore(seq, 'move', 'hop'),
      successMsg: 'ممتاز! أتممت النشاط التطبيقي للدرس الأول بنجاح 🐱🐾'
    }
  ],
  m2_lesson2: [
    {
      id: 1,
      title: 'النشاط الأول: مطابقة المظهر لموقف المسرح 🎭',
      sceneBadge: 'المشهد: القطة نجحت في حل أصعب لغز وحصلت على الميدالية الذهبية 🥇',
      question: 'اقرأ موقف المسرح أعلاه، ثم ابدأ بزر التشغيل 🟢 واختر المظهر الذي يعبّر عن شعور القطة في هذا الموقف.',
      hint: 'تلميح: الفوز بالميدالية الذهبية يناسبه «🥳 مظهر الاحتفال والفرح» بعد زر التشغيل 🟢.',
      blocks: [
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'costume_party', label: '🥳 مظهر الاحتفال والفرح' },
        { id: 'costume_sleepy', label: '😴 مظهر النعاس' },
        { id: 'costume_scared', label: '😱 مظهر الخوف' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' &&
        seq.includes('costume_party') &&
        !seq.includes('costume_sleepy') &&
        !seq.includes('costume_scared'),
      successMsg: 'أحسنت! طابقت المظهر البصري للشخصية مع موقف الفرح على المسرح بدقة 🥳✨'
    },
    {
      id: 2,
      title: 'النشاط الثاني: استوديو التحوّل والرسوم المتحركة 🎞️',
      sceneBadge: 'المشهد: القطة تفكّر في فكرة ثم تلمع في ذهنها الإجابة 💡',
      question: 'نصنع في Scratch تأثير الرسوم المتحركة عبر تبديل مظهرين متتاليين! ابدأ بزر التشغيل 🟢 ثم ركّب «🤔 مظهر التفكير» أولًا، وبعده «💡 مظهر اكتشاف الفكرة».',
      hint: 'تلميح: الترتيب هو: زر التشغيل 🟢 ← «🤔 مظهر التفكير» ← «💡 مظهر اكتشاف الفكرة».',
      blocks: [
        { id: 'costume_idea', label: '💡 مظهر اكتشاف الفكرة' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'costume_think', label: '🤔 مظهر التفكير' }
      ],
      validate: (seq) => seq[0] === 'flag' && comesBefore(seq, 'costume_think', 'costume_idea'),
      successMsg: 'مدهش! صنعت تحوّلًا بصريًا متسلسلًا يوضّح انتقال الشخصية من التفكير إلى الإبداع 💡🎞️'
    },
    {
      id: 3,
      title: 'النشاط الثالث: مصحّح المظهر الدرامي 🔍',
      sceneBadge: 'المشهد: القطة تستقبل أصدقاءها في حفلة ترحيب دافئة 🎈',
      question: 'يحتوي البرنامج الحالي على [😡 مظهر الغضب] أثناء استقبال الأصدقاء! أضف زر التشغيل 🟢 في البداية واستبدل التعبير الخاطئ بمظهر يناسب الترحيب.',
      hint: 'تلميح: احذف «😡 مظهر الغضب»، وضع زر التشغيل 🟢 أولًا ثم «🤗 مظهر الترحيب الودود».',
      initialSeq: ['costume_angry'],
      isFixMode: true,
      blocks: [
        { id: 'costume_welcome', label: '🤗 مظهر الترحيب الودود' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'costume_angry', label: '😡 مظهر الغضب' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' &&
        seq.includes('costume_welcome') &&
        !seq.includes('costume_angry'),
      successMsg: 'عمل رائع! أصلحت المظهر غير المناسب وأصبحت تعبيرات الشخصية متوافقة مع الحفلة 🤗🎉'
    }
  ],
  m2_lesson3: [
    {
      id: 1,
      title: 'النشاط الأول: ربط الحدث بالاستجابة المناسبة 📢',
      sceneBadge: 'الحدث: ارتفعت الستارة وبدأ عرض «خطوة كود» أمام الجمهور!',
      question: 'ابدأ بزر التشغيل 🟢 ثم أطلق نغمة الافتتاح لتنبيه الجمهور ببدء العرض في اللحظة المناسبة.',
      hint: 'تلميح: ضع زر التشغيل 🟢 أولًا، ثم أضف «🔔 نغمة افتتاح المسرح».',
      blocks: [
        { id: 'say_world', label: '💬 قل: أهلا بكم في رحلتي البرمجية!' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'chime', label: '🔔 نغمة افتتاح المسرح' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' && seq.includes('chime') && !seq.includes('say_world'),
      successMsg: 'ممتاز! اخترت نغمة التنبيه المناسبة لبدء العرض بعد زر التشغيل 🟢 📢✨'
    },
    {
      id: 2,
      title: 'النشاط الثاني: تتابع الكلام ثم الردّ الصوتي 🎙️',
      sceneBadge: 'المشهد: القطة ترحب بالجمهور أولًا ثم تضيف صوت «مياو» كاستجابة ثانية!',
      question: 'ركّب برنامجًا يبدأ بزر التشغيل 🟢، ثم يجعل القطة تنطق التحية أولًا، وبعدها تصدر صوت «مياو» كاستجابة ثانية.',
      hint: 'تلميح: الترتيب هو: زر التشغيل 🟢 ← «💬 قل: أهلا بكم في رحلتي البرمجية!» ← «🔊 أصدر صوت مياو».',
      blocks: [
        { id: 'meow', label: '🔊 أصدر صوت مياو' },
        { id: 'say_world', label: '💬 قل: أهلا بكم في رحلتي البرمجية!' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' }
      ],
      validate: (seq) => seq[0] === 'flag' && comesBefore(seq, 'say_world', 'meow'),
      successMsg: 'رائع! نسّقت تسلسل الكلام ثم الصوت بحيث تظهر كل استجابة في دورها الصحيح 🎙️🔊'
    },
    {
      id: 3,
      title: 'النشاط الثالث: تكامل الصوت والكلام في فقرة تفاعلية 🎬',
      sceneBadge: 'المشهد: الفقرة الختامية للقطة المذيعة على المسرح!',
      question: 'ابدأ بزر التشغيل 🟢، ثم اجمع بين عبارة كلامية وصوت أو نغمة بحيث يظهر التفاعل الصوتي والكلامي معًا.',
      hint: 'تلميح: ابدأ بزر التشغيل 🟢، ثم أضف لبنة كلام (مثل «💬 قل: مستعد للتحدي!» أو «💬 قل: أهلا بكم في رحلتي البرمجية!») متبوعة بصوت أو نغمة.',
      blocks: [
        { id: 'say_ready', label: '💬 قل: مستعد للتحدي!' },
        { id: 'chime', label: '🔔 نغمة افتتاح المسرح' },
        { id: 'meow', label: '🔊 أصدر صوت مياو' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'say_world', label: '💬 قل: أهلا بكم في رحلتي البرمجية!' }
      ],
      validate: (seq) => {
        if (!Array.isArray(seq) || seq[0] !== 'flag') return false;
        const speechIds = ['say_ready', 'say_world'];
        const soundIds = ['meow', 'chime'];
        return speechIds.some(sp =>
          soundIds.some(sd => comesBefore(seq, sp, sd) || comesBefore(seq, sd, sp))
        );
      },
      successMsg: 'مبارك! جمعت بين الصوت والكلام بترتيب واضح يخدم تفاعل الشخصية مع الجمهور 🏆🎙️'
    }
  ]
};

// ==========================================
// أنشطة الوحدة الثالثة: فكّر كمبرمج
// ==========================================
const MODULE_3_ACTIVITIES = {
  m3_lesson1: [
    {
      id: 1,
      title: 'النشاط الأول: إكمال سلسلة الأوامر النمطية 🔍',
      sceneBadge: 'النمط: [زر التشغيل 🟢] ← [🐾 خطوة للأمام] ← [🔔 نغمة] ← [🐾 خطوة للأمام] ← [🔔 نغمة]',
      question: 'لاحظ تكرار الخطوات في النمط أعلاه: ابدأ بزر التشغيل 🟢 ثم ركّب حركة متبوعة بنغمة مرتين لتكوين النمط كاملًا.',
      hint: 'تلميح: ضع زر التشغيل 🟢 ثم «🐾 تحرك خطوة للأمام» ثم «🔔 نغمة افتتاح المسرح» مرتين بنفس التتابع.',
      blocks: [
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'move', label: '🐾 تحرك خطوة للأمام' },
        { id: 'chime', label: '🔔 نغمة افتتاح المسرح' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' &&
        seq.filter(x => x === 'move').length >= 2 &&
        seq.filter(x => x === 'chime').length >= 2 &&
        comesBefore(seq, 'move', 'chime'),
      successMsg: 'ممتاز! اكتشفت النمط المتكرر وطبّقته بتتابع منتظم 🔍✨'
    },
    {
      id: 2,
      title: 'النشاط الثاني: توقّع خطوة النهاية المنطقية 🧩',
      sceneBadge: 'المشهد: تبدأ الشخصية بزر التشغيل 🟢، وتتحرك للأمام، ثم تعلن اكتمال النمط!',
      question: 'ركّب برنامجًا يبدأ بزر التشغيل 🟢، ثم خطوة للأمام، ثم يختتم بجملة «💬 قل: اكتمل النمط بنجاح!».',
      hint: 'تلميح: الترتيب هو: زر التشغيل 🟢 ← «🐾 تحرك خطوة للأمام» ← «💬 قل: اكتمل النمط بنجاح!».',
      blocks: [
        { id: 'say_pattern', label: '💬 قل: اكتمل النمط بنجاح!' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'move', label: '🐾 تحرك خطوة للأمام' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' && comesBefore(seq, 'move', 'say_pattern'),
      successMsg: 'رائع! ربطت التسلسل المنطقي بخاتمة واضحة ومفهومة 🧩🎉'
    }
  ],
  m3_lesson2: [
    {
      id: 1,
      title: 'النشاط الأول: إذا تحقق الشرط ← اتخذ القرار ⚖️',
      sceneBadge: 'الشرط المتحقق: القطة وصلت إلى النجمة ⭐!',
      question: 'ابدأ بزر التشغيل 🟢، ثم اختر قرار الاحتفال عند تحقق شرط العثور على النجمة.',
      hint: 'تلميح: ضع زر التشغيل 🟢 أولًا، ثم أضف «🥳 احتفال بالنجاح».',
      blocks: [
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'celebrate', label: '🥳 احتفال بالنجاح' },
        { id: 'say_alt', label: '💬 قل: سأختار مسارًا بديلًا!' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' && seq.includes('celebrate') && !seq.includes('say_alt'),
      successMsg: 'أحسنت! حددت القرار الصحيح المناسب لتحقق شرط الوصول للنجمة ⚖️✨'
    },
    {
      id: 2,
      title: 'النشاط الثاني: شرط العائق والبحث عن مسار 🚧',
      sceneBadge: 'الشرط: ظهر عائق في الطريق أمام القطة!',
      question: 'ركّب برنامجًا يبدأ بزر التشغيل 🟢، ثم «🤔 مظهر التفكير»، ثم «💬 قل: سأختار مسارًا بديلًا!».',
      hint: 'تلميح: الترتيب هو: زر التشغيل 🟢 ← «🤔 مظهر التفكير» ← «💬 قل: سأختار مسارًا بديلًا!».',
      blocks: [
        { id: 'say_alt', label: '💬 قل: سأختار مسارًا بديلًا!' },
        { id: 'think', label: '🤔 مظهر التفكير' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' && comesBefore(seq, 'think', 'say_alt'),
      successMsg: 'مدهش! اتخذت قرارًا منطقيًا بعد التفكير في شرط ظهور العائق 🚧💡'
    }
  ],
  m3_lesson3: [
    {
      id: 1,
      title: 'النشاط الأول: إصلاح الخلل المنطقي (Logic Bug) 🛠️',
      sceneBadge: 'الخلل المنطقي: يبدأ البرنامج بـ [💬 قل: وصلت للنهاية!] قبل أي حركة أو زر تشغيل!',
      question: 'أضف زر التشغيل 🟢 في البداية، ثم ضع «🐾 تحرك خطوة للأمام» قبل جملة «💬 قل: وصلت للنهاية!».',
      initialSeq: ['say_end'],
      isFixMode: true,
      blocks: [
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'move', label: '🐾 تحرك خطوة للأمام' },
        { id: 'say_end', label: '💬 قل: وصلت للنهاية!' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' && comesBefore(seq, 'move', 'say_end'),
      successMsg: 'عمل رائع! أصلحت التسلسل المنطقي ليصبح البرنامج مترابطًا 🛠️🏆'
    },
    {
      id: 2,
      title: 'النشاط الثاني: تحدّي المبرمج المنطقي المتكامل 🧠',
      sceneBadge: 'التحدّي الختامي: اجمع زر البداية، الحركة، والقرار/الختام بترتيب منطقي!',
      question: 'ابدأ بزر التشغيل 🟢، ثم أضف حركة «🐾 تحرك خطوة للأمام» متبوعة بـ «🥳 احتفال بالنجاح» أو «💬 قل: اكتمل النمط بنجاح!».',
      hint: 'تلميح: زر التشغيل 🟢 ← «🐾 تحرك خطوة للأمام» ← «🥳 احتفال بالنجاح» أو «💬 قل: اكتمل النمط بنجاح!».',
      blocks: [
        { id: 'celebrate', label: '🥳 احتفال بالنجاح' },
        { id: 'move', label: '🐾 تحرك خطوة للأمام' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'say_pattern', label: '💬 قل: اكتمل النمط بنجاح!' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' &&
        ['celebrate', 'say_pattern'].some(endId => comesBefore(seq, 'move', endId)),
      successMsg: 'مبارك! أتممت تحديات الموديول الثالث بتفكير منطقي مميز 🏆🧠'
    }
  ]
};

// ==========================================
// أنشطة الوحدة الرابعة: اصنع مشروعك
// ==========================================
const MODULE_4_ACTIVITIES = {
  m4_lesson1: [
    {
      id: 1,
      title: 'النشاط الأول: تركيب خطة مشهد القصة 🗺️',
      question: '',
      blocks: [
        { id: 'say_story', label: '💬 قل: أهلًا بكم في قصتي التفاعلية!' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'move', label: '🐾 تحرك خطوة للأمام' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' && comesBefore(seq, 'move', 'say_story'),
      successMsg: 'ممتاز! صمّمت خطة مشهد متماسكة تبدأ بالحدث وتنتهي برسالة واضحة 🗺️✨'
    },
    {
      id: 2,
      title: 'النشاط الثاني: تخطيط لعبة الوصول للهدف 🎯',
      question: 'خطّط خطوات لعبة الوصول للهدف بحيث يمشي خطوتين بترتيب منطقي يبدأ بتشغيل البرنامج ويصل إلى نتيجة الفوز بنجاح.',
      hint: 'تلميح: زر التشغيل 🟢 ← حركتان للأمام «🐾 تحرك خطوة للأمام» ← «🥳 احتفال بالنجاح».',
      blocks: [
        { id: 'celebrate', label: '🥳 احتفال بالنجاح' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'move', label: '🐾 تحرك خطوة للأمام' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' &&
        seq.filter(x => x === 'move').length >= 2 &&
        comesBefore(seq, 'move', 'celebrate'),
      successMsg: 'رائع! وضعت خطة واضحة لهدف اللعبة وخطوات الوصول إليه 🎯🏆'
    }
  ],
  m4_lesson2: [
    {
      id: 1,
      title: 'النشاط الأول: ربط زر البداية بالافتتاح التفاعلي 🔔',
      question: '',
      hint: 'تلميح: الترتيب هو: زر التشغيل 🟢 ← «🔔 نغمة افتتاح المسرح» ← «💬 قل: أهلًا بكم في قصتي التفاعلية!».',
      blocks: [
        { id: 'say_story', label: '💬 قل: أهلًا بكم في قصتي التفاعلية!' },
        { id: 'chime', label: '🔔 نغمة افتتاح المسرح' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' && comesBefore(seq, 'chime', 'say_story'),
      successMsg: 'أحسنت! ربطت الحدث بصوت افتتاحي متناسق مع رسالة الترحيب 🔔💬'
    },
    {
      id: 2,
      title: 'النشاط الثاني: تفاعل الحركة مع الاستجابة الصوتية 🐾🔊',
      question: 'ابدأ بزر التشغيل 🟢، ثم أضف «🐾 تحرك خطوة للأمام» ثم «🔊 أصدر صوت مياو».',
      hint: 'تلميح: زر التشغيل 🟢 ← «🐾 تحرك خطوة للأمام» ← «🔊 أصدر صوت مياو».',
      blocks: [
        { id: 'meow', label: '🔊 أصدر صوت مياو' },
        { id: 'move', label: '🐾 تحرك خطوة للأمام' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' && comesBefore(seq, 'move', 'meow'),
      successMsg: 'ممتاز! جعلت الاستجابة الصوتية مرتبطة مباشرة بإتمام خطوة الحركة 🐾🔊'
    }
  ],
  m4_lesson3: [
    {
      id: 1,
      title: 'النشاط الأول: إصلاح مشروع غير مكتمل قبل العرض 🛠️',
      question: 'أضف زر التشغيل 🟢 في البداية، وتأكد من وجود حركة «🐾 تحرك خطوة للأمام» متبوعة بـ «🥳 احتفال بالنجاح».',
      initialSeq: ['move'],
      isFixMode: true,
      blocks: [
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'move', label: '🐾 تحرك خطوة للأمام' },
        { id: 'celebrate', label: '🥳 احتفال بالنجاح' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' && comesBefore(seq, 'move', 'celebrate'),
      successMsg: 'عمل رائع! أصلحت بداية المشروع ونهايته ليصبح جاهزًا للعرض 🛠️🚀'
    },
    {
      id: 2,
      title: 'النشاط الثاني: بناء وإطلاق المشروع النهائي المتكامل 🏆',
      question: 'ركّب مشروعًا يبدأ بزر التشغيل 🟢، ثم «🐾 تحرك خطوة للأمام»، ثم «💬 قل: مشروعي جاهز للعرض!» أو «🥳 احتفال بالنجاح».',
      hint: 'تلميح: زر التشغيل 🟢 ← «🐾 تحرك خطوة للأمام» ← «💬 قل: مشروعي جاهز للعرض!» أو «🥳 احتفال بالنجاح».',
      blocks: [
        { id: 'say_launch', label: '💬 قل: مشروعي جاهز للعرض!' },
        { id: 'move', label: '🐾 تحرك خطوة للأمام' },
        { id: 'flag', label: 'زر تشغيل البرنامج (العلم الأخضر) 🟢' },
        { id: 'celebrate', label: '🥳 احتفال بالنجاح' }
      ],
      validate: (seq) =>
        seq[0] === 'flag' &&
        ['say_launch', 'celebrate'].some(endId => comesBefore(seq, 'move', endId)),
      successMsg: 'مبارك! اختبرت مشروعك وأطلقته بنجاح تام في ختام رحلتك مع خطوة كود 🏆🎉'
    }
  ]
};

// ==========================================
// مكون الدرس الأول: 3 ألغاز متدرجة للروبوت والحوائط
// ==========================================
function LessonOnePuzzles({ onComplete, onBack }) {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [commands, setCommands] = useState([]);
  const [robot, setRobot] = useState(LESSON_1_PUZZLES[0].start);
  const [visited, setVisited] = useState([`${LESSON_1_PUZZLES[0].start.row}-${LESSON_1_PUZZLES[0].start.col}`]);
  const [activeStep, setActiveStep] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [passedCurrent, setPassedCurrent] = useState(false);

  const timerRef = useRef(null);
  const autoNextRef = useRef(null);
  const puzzle = LESSON_1_PUZZLES[puzzleIdx] || LESSON_1_PUZZLES[0];
  const allPuzzlesCompleted = puzzleIdx === LESSON_1_PUZZLES.length - 1 && passedCurrent;

  const directions = [
    { id: 'up', label: '⬆️ أعلى', row: -1, col: 0 },
    { id: 'down', label: '⬇️ أسفل', row: 1, col: 0 },
    { id: 'right', label: '➡️ يمين', row: 0, col: 1 },
    { id: 'left', label: '⬅️ يسار', row: 0, col: -1 }
  ];

  const clearTimers = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (autoNextRef.current) {
      clearTimeout(autoNextRef.current);
      autoNextRef.current = null;
    }
  };

  useEffect(() => () => clearTimers(), []);

  const loadPuzzle = (idx) => {
    clearTimers();
    const safeIdx = Math.max(0, Math.min(idx, LESSON_1_PUZZLES.length - 1));
    const p = LESSON_1_PUZZLES[safeIdx];
    setPuzzleIdx(safeIdx);
    setCommands([]);
    setRobot({ ...p.start });
    setVisited([`${p.start.row}-${p.start.col}`]);
    setActiveStep(null);
    setIsRunning(false);
    setMessage('');
    setShowHint(false);
    setPassedCurrent(false);
  };

  const addCmd = (id) => {
    if (isRunning || passedCurrent) return;
    setCommands(prev => [...prev, id]);
    setMessage('');
  };

  const removeCmd = (i) => {
    if (isRunning || passedCurrent) return;
    setCommands(prev => prev.filter((_, idx) => idx !== i));
    setMessage('');
  };

  const resetPuzzle = () => {
    clearTimers();
    setCommands([]);
    setRobot({ ...puzzle.start });
    setVisited([`${puzzle.start.row}-${puzzle.start.col}`]);
    setActiveStep(null);
    setIsRunning(false);
    setMessage('');
    setPassedCurrent(false);
  };

  const runPuzzle = () => {
    if (isRunning || passedCurrent) return;
    if (commands.length === 0) {
      setMessage('اختر لبنات الأسهم أولًا ثم اضغط على «شغّل الأوامر ▶️».');
      return;
    }

    clearTimers();
    setIsRunning(true);
    setMessage('ينفذ الروبوت أوامرك خطوة بخطوة...');

    let r = puzzle.start.row;
    let c = puzzle.start.col;
    let step = 0;
    const trail = [`${r}-${c}`];

    setRobot({ row: r, col: c });
    setVisited([...trail]);

    timerRef.current = setInterval(() => {
      if (step >= commands.length) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setIsRunning(false);
        setActiveStep(null);
        setMessage('اقتربت من الوصول! اضغط على «إعادة المحاولة» وأضف خطوات للوصول إلى النجمة.');
        return;
      }

      setActiveStep(step);
      const dir = directions.find(d => d.id === commands[step]);
      const nr = r + (dir ? dir.row : 0);
      const nc = c + (dir ? dir.col : 0);

      if (nr < 0 || nr > 4 || nc < 0 || nc > 4) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setIsRunning(false);
        setActiveStep(null);
        setRobot({ ...puzzle.start });
        setVisited([`${puzzle.start.row}-${puzzle.start.col}`]);
        setMessage('وصل الروبوت إلى حافة الشبكة! اضغط على «إعادة المحاولة» وجرّب اتجاهًا آخر.');
        return;
      }

      if (puzzle.walls.includes(`${nr}-${nc}`)) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setIsRunning(false);
        setActiveStep(null);
        setRobot({ ...puzzle.start });
        setVisited([`${puzzle.start.row}-${puzzle.start.col}`]);
        setMessage('اصطدم الروبوت بحائط 🧱! اضغط على «إعادة المحاولة» واختر مسارًا مفتوحًا.');
        return;
      }

      r = nr;
      c = nc;
      trail.push(`${r}-${c}`);
      setRobot({ row: r, col: c });
      setVisited([...trail]);

      if (r === puzzle.target.row && c === puzzle.target.col) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setIsRunning(false);
        setActiveStep(null);
        setPassedCurrent(true);

        if (puzzleIdx < LESSON_1_PUZZLES.length - 1) {
          setMessage(`رائع! حللت ${puzzle.title} بنجاح ⭐ يجري الانتقال إلى اللغز التالي...`);
          autoNextRef.current = setTimeout(() => {
            loadPuzzle(puzzleIdx + 1);
          }, 1300);
        } else {
          setMessage('ممتاز! أتممت جميع ألغاز الدرس بنجاح ⭐ يمكنك الآن إنهاء الدرس والعودة إلى الوحدة.');
        }
        return;
      }

      step += 1;
    }, 360);
  };

  return (
    <div className="robot-game">
      <button className="back-link" onClick={() => { clearTimers(); onBack(); }}>
        ← العودة إلى الوحدة
      </button>

      <div className="lesson-heading">
        <div style={{ marginTop: '6px' }}>
          <span className="lesson-number">الدرس 01</span>
        </div>
        <LessonBannerHeader title="🤖 ما هي البرمجة؟" />
        <p style={{ marginTop: '8px', textAlign: 'center' }}>
          تعلّم معنى الأوامر البرمجية وحل المشكلات من خلال ثلاثة ألغاز متدرجة.
        </p>
      </div>

      <div className="game-instruction">
        <div className="level-header-row">
          <strong>{puzzle.title}</strong>
          <button type="button" className="hint-toggle-btn" onClick={() => setShowHint(h => !h)}>
            {showHint ? 'إخفاء التلميح 💡' : 'هل تحتاج إلى تلميح؟ 💡'}
          </button>
        </div>
        <p>{puzzle.goalText}</p>
        {showHint && <p className="hint-box-text">{puzzle.hint}</p>}
      </div>

      <div className="robot-board">
        {Array.from({ length: 25 }, (_, index) => {
          const row = Math.floor(index / 5);
          const col = index % 5;
          const isRobot = robot.row === row && robot.col === col;
          const isTarget = row === puzzle.target.row && col === puzzle.target.col;
          const isWall = puzzle.walls.includes(`${row}-${col}`);
          const isVisited = visited.includes(`${row}-${col}`);

          return (
            <div
              key={index}
              className={`robot-cell ${isVisited ? 'visited-cell' : ''} ${isRobot ? 'active-robot-cell' : ''}`}
              style={isWall ? { backgroundColor: '#CBD5E1' } : undefined}
            >
              {isRobot ? '🤖' : isTarget ? '⭐' : isWall ? '🧱' : ''}
            </div>
          );
        })}
      </div>

      <h3 className="game-subtitle">لبنات الحركة:</h3>
      <div className="direction-buttons">
        {directions.map(d => (
          <button key={d.id} onClick={() => addCmd(d.id)} disabled={isRunning || passedCurrent}>
            {d.label}
          </button>
        ))}
      </div>

      <div className="commands-box">
        <strong>مساحة الأوامر (اضغط على الأمر لحذفه):</strong>
        {commands.length === 0 ? (
          <p>اختر الأسهم من الأعلى لبناء مسار الروبوت.</p>
        ) : (
          <div className="command-list">
            {commands.map((cmd, i) => {
              const d = directions.find(item => item.id === cmd);
              return (
                <button
                  key={`${cmd}-${i}`}
                  type="button"
                  className={activeStep === i ? 'current-command-step' : ''}
                  onClick={() => removeCmd(i)}
                  disabled={isRunning || passedCurrent}
                >
                  {i + 1}. {d ? d.label : cmd} ✕
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="game-actions">
        <button className="run-game-btn" onClick={runPuzzle} disabled={isRunning || passedCurrent}>
          {isRunning ? 'ينفذ الأوامر... 🚶' : 'شغّل الأوامر ▶️'}
        </button>
        <button className="reset-game-btn" onClick={resetPuzzle}>
          إعادة المحاولة ↻
        </button>
      </div>

      {message && (
        <div className={`game-message ${passedCurrent ? 'success-message' : ''}`}>
          {message}
        </div>
      )}

      <div className="lesson-explanation">
        <h3>💡 ماذا تعلمنا من الألغاز؟</h3>
        <p>
          البرمجة هي إعطاء الحاسوب أوامر مرتبة خطوة بخطوة لحل مشكلة أو الوصول إلى هدف، وإذا ظهر عائق نفكّر في مسار بديل ونعدّل خطواتنا.
        </p>
        {allPuzzlesCompleted && (
          <button className="complete-lesson-btn" onClick={() => { clearTimers(); onComplete(); }}>
            أنهيت الدرس الأول، العودة إلى الوحدة ←
          </button>
        )}
      </div>
    </div>
  );
}

// ==========================================
// لعبة تمثيل اللبنات التي حلها الطالب في اللغز الثالث
// ==========================================
function LessonThreeSequenceStageGame({ solvedBlocks }) {
  const orderedIds = Array.isArray(solvedBlocks) && solvedBlocks.length > 0
    ? solvedBlocks
    : ['flag', 'move', 'say'];

  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(true);
  }, [solvedBlocks]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % orderedIds.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [isPlaying, orderedIds.length]);

  const blockLabels = {
    flag: 'زر تشغيل البرنامج (العلم الأخضر) 🟢',
    move: 'تحرك 10 خطوات 🐾',
    say: 'قل «أهلاً!» 💬'
  };

  const getStageStateAtStep = (stepIdx) => {
    let offsetX = 0;
    let status = 'انطلقت إشارة البداية';
    let bubble = 'بدأ التشغيل! 🟢';

    for (let i = 0; i <= stepIdx; i += 1) {
      const id = orderedIds[i];
      if (id === 'flag') {
        status = '1. انطلقت إشارة البداية';
        bubble = 'بدأ التشغيل! 🟢';
      } else if (id === 'move') {
        offsetX = Math.max(offsetX - 42, -126);
        status = '2. تتحرك الشخصية 10 خطوات إلى الأمام (ناحية اليسار)';
        bubble = 'تحركت 10 خطوات! 🐾';
      } else if (id === 'say') {
        status = '3. تظهر رسالة الترحيب';
        bubble = 'أهلاً! 💬';
      }
    }

    return { offsetX, status, bubble };
  };

  const stageState = getStageStateAtStep(currentStep);

  return (
    <div
      style={{
        marginTop: '14px',
        backgroundColor: '#F8FAFC',
        border: '2px solid #0F172A',
        borderRadius: '14px',
        padding: '14px'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '12px'
        }}
      >
        <strong>لعبة تمثيل اللبنات التي رتّبتها</strong>
        <button
          type="button"
          className="hint-toggle-btn"
          onClick={() => {
            setCurrentStep(0);
            setIsPlaying(true);
          }}
        >
          إعادة تشغيل التمثيل ↻
        </button>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '12px'
        }}
      >
        {orderedIds.map((id, idx) => {
          const isCurrent = idx === currentStep;
          return (
            <button
              key={`${id}-${idx}`}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setCurrentStep(idx);
              }}
              style={{
                backgroundColor: isCurrent ? '#FACC15' : '#FEF9C3',
                color: '#0F172A',
                border: isCurrent ? '2px solid #0F172A' : '1px solid #EAB308',
                borderRadius: '10px',
                padding: '6px 12px',
                fontWeight: '800',
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              {idx + 1}. {blockLabels[id] || id}
            </button>
          );
        })}
      </div>

      <div
        style={{
          backgroundColor: '#FEF9C3',
          borderRadius: '12px',
          padding: '16px',
          minHeight: '105px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '10px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: '800', color: '#0F172A' }}>{stageState.status}</span>
          <span
            style={{
              backgroundColor: '#0F172A',
              color: '#FDE047',
              padding: '3px 10px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: '800'
            }}
          >
            الخطوة {currentStep + 1} من {orderedIds.length}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', minHeight: '52px' }}>
          <div
            style={{
              transform: `translateX(${stageState.offsetX}px)`,
              transition: 'transform 0.35s ease',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <span style={{ fontSize: '36px' }}>🐱</span>
            <span
              style={{
                backgroundColor: '#FFFFFF',
                color: '#0F172A',
                border: '2px solid #0F172A',
                borderRadius: '12px',
                padding: '4px 12px',
                fontWeight: '800',
                fontSize: '13px',
                whiteSpace: 'nowrap'
              }}
            >
              {stageState.bubble}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// لعبة تمثيل الأوامر بعد حل اللغز في الدرس الثاني
// ==========================================
function LessonTwoCommandGame({ simType, solvedSequence }) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    setStepIndex(0);
    const interval = setInterval(() => {
      setStepIndex(prev => (prev + 1) % 3);
    }, 950);
    return () => clearInterval(interval);
  }, [simType]);

  if (simType === 'sequence') {
    return <LessonThreeSequenceStageGame solvedBlocks={solvedSequence} />;
  }

  const stages = {
    stage: [
      { text: 'تم تجهيز المنصة (Stage)', badge: 'المنصة جاهزة' },
      { text: 'ظهرت الخلفية على المنصة', badge: 'خلفية العرض' },
      { text: 'يعمل المشهد بوضوح على المنصة', badge: 'عرض مباشر' }
    ],
    sprite: [
      { text: 'تم اختيار الشخصية (Sprite)', badge: 'الشخصية' },
      { text: 'تم تركيب اللبنة البرمجية', badge: 'الأمر البرمجي' },
      { text: 'نفّذت الشخصية الأمر على المنصة', badge: 'تنفيذ ناجح' }
    ]
  };

  const currentFrames = stages[simType] || stages.stage;
  const activeFrame = currentFrames[stepIndex] || currentFrames[0];

  return (
    <div
      style={{
        marginTop: '14px',
        backgroundColor: '#F8FAFC',
        border: '2px solid #0F172A',
        borderRadius: '14px',
        padding: '14px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <strong>لعبة تمثيل الأوامر</strong>
        <span
          style={{
            backgroundColor: '#FDE047',
            color: '#0F172A',
            padding: '2px 10px',
            borderRadius: '999px',
            fontSize: '12px',
            fontWeight: '800'
          }}
        >
          {activeFrame.badge}
        </span>
      </div>

      <div
        style={{
          backgroundColor: '#FEF9C3',
          borderRadius: '10px',
          padding: '14px',
          minHeight: '84px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <span style={{ fontWeight: '700', color: '#0F172A' }}>{activeFrame.text}</span>
        <span
          style={{
            fontSize: '36px',
            transform: `translateX(${-stepIndex * 18}px)`,
            transition: 'transform 0.3s ease'
          }}
        >
          🐱
        </span>
      </div>
    </div>
  );
}

// ==========================================
// مكون الدرس الثاني: فهم Scratch أولًا، ثم الألغاز، وشرح المعنى بعد الحل فقط
// ==========================================
function LessonTwoPuzzles({ onComplete, onBack }) {
  const [phase, setPhase] = useState('intro');
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [selectedBlocks, setSelectedBlocks] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);

  const autoAdvanceRef = useRef(null);
  const puzzle = LESSON_2_PUZZLES[puzzleIdx] || LESSON_2_PUZZLES[0];
  const allPuzzlesCompleted = puzzleIdx === LESSON_2_PUZZLES.length - 1 && isCorrect;

  const clearAutoAdvance = () => {
    if (autoAdvanceRef.current) {
      clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
  };

  useEffect(() => () => clearAutoAdvance(), []);

  const switchPuzzle = (idx) => {
    clearAutoAdvance();
    const safeIdx = Math.max(0, Math.min(idx, LESSON_2_PUZZLES.length - 1));
    setPuzzleIdx(safeIdx);
    setSelectedBlocks([]);
    setFeedback('');
    setIsCorrect(false);
  };

  const scheduleNextIfAny = (currentIdx) => {
    clearAutoAdvance();
    if (currentIdx < LESSON_2_PUZZLES.length - 1) {
      autoAdvanceRef.current = setTimeout(() => {
        switchPuzzle(currentIdx + 1);
      }, 2800);
    }
  };

  const handleChoice = (opt) => {
    if (isCorrect) return;
    if (opt && opt.correct) {
      setIsCorrect(true);
      setFeedback('إجابة صحيحة! أحسنت.');
      scheduleNextIfAny(puzzleIdx);
    } else {
      setIsCorrect(false);
      setFeedback('ليست هذه الإجابة الصحيحة، جرّب اختيارًا آخر.');
    }
  };

  const addSequenceBlock = (id) => {
    if (isCorrect || selectedBlocks.includes(id)) return;
    setSelectedBlocks(prev => [...prev, id]);
    setFeedback('');
  };

  const checkSequence = () => {
    if (isCorrect) return;
    const ok =
      selectedBlocks.length === puzzle.correctOrder.length &&
      selectedBlocks.every((val, i) => val === puzzle.correctOrder[i]);

    if (ok) {
      setIsCorrect(true);
      setFeedback('ترتيب صحيح! ممتاز.');
      scheduleNextIfAny(puzzleIdx);
    } else {
      setIsCorrect(false);
      setFeedback('الترتيب غير مكتمل أو غير صحيح، أعد المحاولة.');
    }
  };

  return (
    <div className="page-card">
      <button className="back-link" onClick={() => { clearAutoAdvance(); onBack(); }}>
        ← العودة إلى الوحدة
      </button>

      <div className="lesson-heading">
        <div style={{ marginTop: '6px' }}>
          <span className="lesson-number">الدرس 02</span>
        </div>
        <LessonBannerHeader title="💻 التعرف على بيئة Scratch" />
        <p style={{ marginTop: '8px', textAlign: 'center' }}>
          نفهم بيئة Scratch أولًا، ثم نحل الألغاز ونشاهد تمثيل الأوامر.
        </p>
      </div>

      {phase === 'intro' && (
        <div className="lesson-explanation">
          <h3>ما هو برنامج Scratch؟</h3>
          <p>
            Scratch هو بيئة برمجية بصرية مبسطة تساعدنا على إنشاء قصص وألعاب وحركات دون كتابة أكواد نصية معقدة، وذلك عبر تركيب أوامر جاهزة على شكل لبنات مترابطة.
          </p>

          <h4>العناصر الأساسية في بيئة Scratch:</h4>
          <ul>
            <li><strong>المنصة (Stage):</strong> المساحة التي تظهر عليها الخلفيات والشخصيات وتتحرك فيها أثناء تشغيل المشروع.</li>
            <li><strong>الشخصية (Sprite):</strong> العنصر أو البطل الذي يظهر على المنصة وينفذ الأوامر البرمجية.</li>
            <li><strong>اللبنات البرمجية (Blocks):</strong> أوامر مرتبة ومصنفة نركّبها معًا لتحديد سلوك الشخصية وخطوات عملها.</li>
          </ul>

          <button
            type="button"
            className="start-btn-primary"
            onClick={() => {
              setPhase('puzzles');
              switchPuzzle(0);
            }}
          >
            فهمت الفكرة، ابدأ الألغاز ←
          </button>
        </div>
      )}

      {phase === 'puzzles' && (
        <div>
          <div style={{ marginBottom: '14px' }}>
            <button
              type="button"
              className="hint-toggle-btn"
              onClick={() => { clearAutoAdvance(); setPhase('intro'); }}
            >
              العودة إلى شرح Scratch
            </button>
          </div>

          <div className="game-instruction">
            <strong>{puzzle.title}</strong>
            <p style={{ fontWeight: '700', marginTop: '6px' }}>{puzzle.question}</p>
          </div>

          {puzzle.type === 'choice' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
              {puzzle.options.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  className="start-btn"
                  style={{ textAlign: 'right', backgroundColor: '#F8FAFC', color: '#0F172A', border: '2px solid #CBD5E1' }}
                  onClick={() => handleChoice(opt)}
                  disabled={isCorrect}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          ) : (
            <div>
              <h3 className="game-subtitle">اختر اللبنات لترتيبها:</h3>
              <div className="direction-buttons">
                {puzzle.blocksPool.map(blk => (
                  <button
                    key={blk.id}
                    type="button"
                    onClick={() => addSequenceBlock(blk.id)}
                    disabled={selectedBlocks.includes(blk.id) || isCorrect}
                  >
                    {blk.label}
                  </button>
                ))}
              </div>

              <div className="commands-box">
                <strong>الترتيب المختار:</strong>
                {selectedBlocks.length === 0 ? (
                  <p>لم تختر أي لبنات بعد.</p>
                ) : (
                  <div className="command-list">
                    {selectedBlocks.map((id, idx) => {
                      const found = puzzle.blocksPool.find(b => b.id === id);
                      return (
                        <button
                          key={`${id}-${idx}`}
                          type="button"
                          disabled={isCorrect}
                          onClick={() => !isCorrect && setSelectedBlocks(prev => prev.filter((_, i) => i !== idx))}
                        >
                          {idx + 1}. {found ? found.label : id} ✕
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="game-actions">
                <button type="button" className="run-game-btn" onClick={checkSequence} disabled={isCorrect}>
                  تحقق من الحل
                </button>
                <button
                  type="button"
                  className="reset-game-btn"
                  onClick={() => { clearAutoAdvance(); setSelectedBlocks([]); setFeedback(''); setIsCorrect(false); }}
                >
                  إعادة المحاولة
                </button>
              </div>
            </div>
          )}

          {feedback && (
            <div className={`game-message ${isCorrect ? 'success-message' : ''}`}>
              {feedback}
            </div>
          )}

          {isCorrect && (
            <div className="lesson-explanation" style={{ marginTop: '16px' }}>
              <h4>لماذا هذا الحل صحيح؟</h4>
              <p>{puzzle.justification}</p>

              <LessonTwoCommandGame simType={puzzle.simType} solvedSequence={selectedBlocks} />

              {puzzleIdx < LESSON_2_PUZZLES.length - 1 ? (
                <p style={{ marginTop: '10px', fontWeight: '700', color: '#0F172A' }}>
                  سيتم الانتقال إلى اللغز التالي تلقائيًا...
                </p>
              ) : (
                <p style={{ marginTop: '10px', fontWeight: '700', color: '#0F172A' }}>
                  أحسنت! أتممت جميع ألغاز الدرس.
                </p>
              )}
            </div>
          )}

          {allPuzzlesCompleted && (
            <div style={{ marginTop: '20px' }}>
              <button className="complete-lesson-btn" onClick={() => { clearAutoAdvance(); onComplete(); }}>
                أنهيت الدرس الثاني، العودة إلى الوحدة ←
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ==========================================
// مكون الدرس الثالث (الوحدة الأولى)
// ==========================================
function LessonThreePuzzles({ onComplete, onBack }) {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [seq, setSeq] = useState([]);
  const [catX, setCatX] = useState(0);
  const [catSpeech, setCatSpeech] = useState('');
  const [activeBlockIdx, setActiveBlockIdx] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const execTimerRef = useRef(null);
  const autoNextRef = useRef(null);
  const puzzle = LESSON_3_PUZZLES[puzzleIdx] || LESSON_3_PUZZLES[0];
  const allPuzzlesCompleted = puzzleIdx === LESSON_3_PUZZLES.length - 1 && isCorrect;

  const clearAllTimers = () => {
    stopArabicSpeech();
    if (execTimerRef.current) {
      clearInterval(execTimerRef.current);
      execTimerRef.current = null;
    }
    if (autoNextRef.current) {
      clearTimeout(autoNextRef.current);
      autoNextRef.current = null;
    }
  };

  useEffect(() => () => clearAllTimers(), []);

  const loadChallenge = (idx, showResetNotice = false) => {
    clearAllTimers();
    const safeIdx = Math.max(0, Math.min(idx, LESSON_3_PUZZLES.length - 1));
    const p = LESSON_3_PUZZLES[safeIdx];
    setPuzzleIdx(safeIdx);
    setSeq(Array.isArray(p.initialSeq) ? [...p.initialSeq] : []);
    setCatX(0);
    setCatSpeech('');
    setActiveBlockIdx(null);
    setIsExecuting(false);
    setFeedback(showResetNotice ? 'تمت إعادة ضبط النشاط، يمكنك البدء من جديد.' : '');
    setIsCorrect(false);
    setShowHint(false);
  };

  const addBlock = (id) => {
    if (isCorrect || isExecuting) return;
    if (puzzle.isFixMode && id === 'flag') {
      setSeq(prev => ['flag', ...prev.filter(x => x !== 'flag')]);
    } else {
      setSeq(prev => [...prev, id]);
    }
    setFeedback('');
  };

  const runChallenge = () => {
    if (isExecuting || isCorrect) return;

    if (seq.length === 0) {
      setFeedback('اختر بعض اللبنات أولًا ثم اضغط على «تشغيل البرنامج 🟢».');
      return;
    }

    if (seq[0] !== 'flag') {
      setCatX(0);
      setCatSpeech('أين زر البداية؟ 🟢');
      setFeedback('لم يبدأ البرنامج لأن اللبنة الأولى ليست «زر تشغيل البرنامج (العلم الأخضر) 🟢». أضف لبنة البداية في أول البرنامج ثم شغّل.');
      setIsCorrect(false);
      return;
    }

    clearAllTimers();
    setIsExecuting(true);
    setCatX(0);
    setCatSpeech('');
    setActiveBlockIdx(0);
    setFeedback('ينفّذ البرنامج اللبنات خطوة بخطوة من الأعلى إلى الأسفل...');

    let step = 0;
    let currentX = 0;

    const executeSingleBlock = (blockId, idx) => {
      setActiveBlockIdx(idx);
      if (blockId === 'flag') {
        setCatSpeech('بدأ التشغيل! 🟢');
      } else if (blockId === 'move') {
        currentX = Math.max(currentX - 42, -168);
        setCatX(currentX);
        setCatSpeech('تحركت خطوة للأمام! 🐾');
      } else if (blockId === 'meow') {
        playMeowSound();
        setCatSpeech('مياو! 🔊');
      } else if (blockId === 'say_hello') {
        const text = 'أهلًا بكم في برنامجي الأول!';
        setCatSpeech(`${text} 💬`);
        speakTeenOrChildArabic(text);
      } else if (blockId === 'say_code') {
        const text = 'أتعلم البرمجة خطوة بخطوة!';
        setCatSpeech(`${text} 💬`);
        speakTeenOrChildArabic(text);
      }
    };

    executeSingleBlock(seq[0], 0);
    step = 1;

    execTimerRef.current = setInterval(() => {
      if (step >= seq.length) {
        if (execTimerRef.current) {
          clearInterval(execTimerRef.current);
          execTimerRef.current = null;
        }
        setActiveBlockIdx(null);
        setIsExecuting(false);

        if (puzzle.validate(seq)) {
          setIsCorrect(true);
          if (puzzleIdx < LESSON_3_PUZZLES.length - 1) {
            setFeedback(`${puzzle.successMsg} يجري الانتقال إلى النشاط التالي...`);
            autoNextRef.current = setTimeout(() => {
              loadChallenge(puzzleIdx + 1, false);
            }, 1900);
          } else {
            setFeedback(puzzle.successMsg);
          }
        } else {
          setIsCorrect(false);
          setFeedback('نُفّذ الكود الحالي، لكنه يحتاج إلى إكمال اللبنات أو ترتيبها المطلوب في هذا النشاط. راجع التلميح وحاول مرة أخرى.');
        }
        return;
      }

      executeSingleBlock(seq[step], step);
      step += 1;
    }, 950);
  };

  return (
    <div className="page-card">
      <button className="back-link" onClick={() => { clearAllTimers(); onBack(); }}>
        ← العودة إلى الوحدة
      </button>

      <div className="lesson-heading">
        <div style={{ marginTop: '6px' }}>
          <span className="lesson-number">الدرس 03</span>
        </div>
        <LessonBannerHeader title="🐱 أنشئ أول برنامج خاص بك" />
        <p style={{ marginTop: '8px', textAlign: 'center' }}>
          طبّق بنفسك: ابدأ البرنامج، اكتشف الأخطاء وأصلحها، وصمّم مشهدك الأول على المنصة.
        </p>
      </div>

      <div className="game-instruction">
        <div className="level-header-row">
          <strong>{puzzle.title}</strong>
          <button type="button" className="hint-toggle-btn" onClick={() => setShowHint(h => !h)}>
            {showHint ? 'إخفاء التلميح 💡' : 'هل تحتاج إلى تلميح؟ 💡'}
          </button>
        </div>
        <p style={{ fontWeight: '700' }}>{puzzle.question}</p>
        {showHint && <p className="hint-box-text">{puzzle.hint}</p>}
      </div>

      <div
        style={{
          backgroundColor: '#FEF9C3',
          border: '2px solid #CBD5E1',
          borderRadius: '16px',
          minHeight: '125px',
          padding: '18px',
          marginBottom: '16px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div
          style={{
            transform: `translateX(${catX}px)`,
            transition: 'transform 0.35s ease',
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          {catSpeech && (
            <span
              style={{
                background: '#0F172A',
                color: '#FDE047',
                padding: '4px 12px',
                borderRadius: '999px',
                fontSize: '13px',
                fontWeight: '800',
                marginBottom: '6px',
                whiteSpace: 'nowrap'
              }}
            >
              {catSpeech}
            </span>
          )}
          <span style={{ fontSize: '44px' }}>🐱</span>
        </div>
      </div>

      <h3 className="game-subtitle">صندوق اللبنات البرمجية:</h3>
      <div className="direction-buttons">
        {puzzle.availableBlocks.map(blk => (
          <button
            key={blk.id}
            type="button"
            onClick={() => addBlock(blk.id)}
            disabled={isCorrect || isExecuting}
          >
            {blk.label}
          </button>
        ))}
      </div>

      <div className="commands-box">
        <strong>البرنامج الحالي (اضغط على أي لبنة لحذفها):</strong>
        {seq.length === 0 ? (
          <p>اضغط على اللبنات أعلاه لتركيب برنامجك خطوة بخطوة.</p>
        ) : (
          <div className="command-list">
            {seq.map((id, i) => {
              const found = puzzle.availableBlocks.find(b => b.id === id);
              return (
                <button
                  key={`${id}-${i}`}
                  type="button"
                  className={activeBlockIdx === i ? 'current-command-step' : ''}
                  disabled={isCorrect || isExecuting}
                  onClick={() => !isCorrect && !isExecuting && setSeq(prev => prev.filter((_, idx) => idx !== i))}
                >
                  {i + 1}. {found ? found.label : id} ✕
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="game-actions">
        <button type="button" className="run-game-btn" onClick={runChallenge} disabled={isCorrect || isExecuting}>
          {isExecuting ? 'ينفّذ البرنامج... ⏳' : 'تشغيل البرنامج 🟢'}
        </button>
        <button type="button" className="reset-game-btn" onClick={() => loadChallenge(puzzleIdx, true)}>
          إعادة المحاولة ↻
        </button>
      </div>

      {feedback && (
        <div className={`game-message ${isCorrect ? 'success-message' : ''}`}>
          {feedback}
        </div>
      )}

      <div className="lesson-explanation">
        <h3>🚀 خلاصة الدرس الثالث</h3>
        <p>
          كل برنامج تفاعلي يبدأ بزر البداية الذي يطلق التنفيذ، ثم تتبعه أوامر مرتبة للحركة والصوت والكلام؛ وعندما لا يعمل البرنامج كما نريد نراجع الخطوات ونصلّح الخلل حتى نحصل على النتيجة المطلوبة.
        </p>
        {allPuzzlesCompleted && (
          <button className="complete-lesson-btn" onClick={() => { clearAllTimers(); onComplete(); }}>
            أنهيت الدرس الثالث، العودة إلى الوحدة ←
          </button>
        )}
      </div>
    </div>
  );
}

// ==========================================
// لغز تمهيدي للدرس الأول من الوحدة الثانية
// ==========================================
function ModuleTwoLessonOneIntroPuzzle({ onShowExplanation }) {
  const START_RIGHT = 24;
  const STEP_PX = 48;
  const STAR_RIGHT = START_RIGHT + STEP_PX * 2;

  const [plan, setPlan] = useState([]);
  const [catRight, setCatRight] = useState(START_RIGHT);
  const [catY, setCatY] = useState(0);
  const [statusBubble, setStatusBubble] = useState('');
  const [feedback, setFeedback] = useState('');
  const [solvedPuzzle, setSolvedPuzzle] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const timerRef = useRef(null);
  const hopRef = useRef(null);

  const clearTimers = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (hopRef.current) {
      clearTimeout(hopRef.current);
      hopRef.current = null;
    }
  };

  useEffect(() => () => clearTimers(), []);

  const choices = [
    { id: 'move', label: '🐾 تحرك خطوة للأمام' },
    { id: 'hop', label: '⬆️ قفزة خفيفة للأعلى' }
  ];

  const addChoice = (id) => {
    if (isRunning || solvedPuzzle) return;
    setPlan(prev => [...prev, id]);
    setFeedback('');
  };

  const resetPuzzle = () => {
    clearTimers();
    setPlan([]);
    setCatRight(START_RIGHT);
    setCatY(0);
    setStatusBubble('');
    setFeedback('');
    setSolvedPuzzle(false);
    setIsRunning(false);
  };

  const testPuzzle = () => {
    if (isRunning) return;
    if (plan.length === 0) {
      setFeedback('اختر خطوة أو أكثر لتجربة الوصول إلى النجمة ⭐ ثم اضغط «جرّب المسار».');
      return;
    }

    clearTimers();
    setIsRunning(true);
    setCatRight(START_RIGHT);
    setCatY(0);
    setStatusBubble('');
    setFeedback('نختبر خطتك على المنصة...');

    let step = 0;
    let currentRight = START_RIGHT;
    let moveCount = 0;
    let hopped = false;

    const runStep = (id) => {
      if (id === 'move') {
        moveCount += 1;
        currentRight = Math.min(currentRight + STEP_PX, START_RIGHT + STEP_PX * 5);
        setCatRight(currentRight);
        setStatusBubble(`خطوة ${moveCount} للأمام 🐾`);
      } else if (id === 'hop') {
        hopped = true;
        setCatY(-20);
        setStatusBubble('قفزة خفيفة ⬆️');
        if (hopRef.current) clearTimeout(hopRef.current);
        hopRef.current = setTimeout(() => setCatY(0), 350);
      }
    };

    runStep(plan[0]);
    step = 1;

    timerRef.current = setInterval(() => {
      if (step >= plan.length) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setIsRunning(false);

        const exactOnStar = currentRight === STAR_RIGHT;
        const moveBeforeHop = comesBefore(plan, 'move', 'hop');

        if (exactOnStar && hopped && moveBeforeHop) {
          setSolvedPuzzle(true);
          setFeedback(
            'ممتاز! تحركت القطة خطوتين للأمام ووصلت فوق النجمة ⭐ بالضبط ثم قفزت لتجاوز العتبة. لهذا السبب ندرس في هذا الدرس كيف نوجّه الشخصية ونرتّب حركتها!'
          );
        } else if (currentRight < STAR_RIGHT) {
          setFeedback(
            'لم تصل القطة إلى النجمة ⭐ بعد! أضف خطوة أخرى للأمام لتصل إلى النجمة.'
          );
        } else if (currentRight > STAR_RIGHT) {
          setFeedback(
            'تجاوزت القطة النجمة ⭐! اضغط «إعادة المحاولة» واضبط عدد الخطوات لتقف عند النجمة بالضبط.'
          );
        } else if (!moveBeforeHop) {
          setFeedback(
            'قفزت القطة قبل أن تصل إلى مكان النجمة! جرّب أن تتحرك للأمام أولًا ثم تنفّذ القفزة.'
          );
        } else {
          setFeedback(
            'وصلت القطة فوق النجمة ⭐، لكننا نحتاج أيضًا إلى «⬆️ قفزة خفيفة للأعلى» لتجاوز العتبة.'
          );
        }
        return;
      }

      runStep(plan[step]);
      step += 1;
    }, 800);
  };

  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>🧩 لغز يبرر الدرس: لماذا نحتاج توجيه الحركة وترتيبها؟</h3>
      <p style={{ fontWeight: '700' }}>
        تقف القطة على المنصة وتريد الوصول إلى النجمة ⭐ القريبة عبر عتبة صغيرة. جرّب بنفسك كيف توجّه القطة لتصل إلى النجمة بترتيب صحيح:
      </p>

      <div
        style={{
          position: 'relative',
          backgroundColor: '#FEF9C3',
          border: '2px solid #0F172A',
          borderRadius: '14px',
          minHeight: '124px',
          padding: '16px 24px',
          margin: '12px 0',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: `${catRight}px`,
            top: '28px',
            transform: `translateY(${catY}px)`,
            transition: 'right 0.35s ease, transform 0.35s ease',
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 2
          }}
        >
          {statusBubble && (
            <span
              style={{
                backgroundColor: '#0F172A',
                color: '#FDE047',
                padding: '3px 10px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: '800',
                marginBottom: '4px',
                whiteSpace: 'nowrap'
              }}
            >
              {statusBubble}
            </span>
          )}
          <span style={{ fontSize: '40px' }}>🐱</span>
        </div>

        <div
          style={{
            position: 'absolute',
            right: `${STAR_RIGHT}px`,
            bottom: '14px',
            width: '40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          <span style={{ fontSize: '26px' }}>⭐</span>
          <span
            style={{
              width: '34px',
              height: '8px',
              backgroundColor: '#94A3B8',
              borderRadius: '4px',
              marginTop: '2px'
            }}
          />
        </div>
      </div>

      <div className="direction-buttons">
        {choices.map(ch => (
          <button key={ch.id} type="button" onClick={() => addChoice(ch.id)} disabled={isRunning || solvedPuzzle}>
            {ch.label}
          </button>
        ))}
      </div>

      <div className="commands-box">
        <strong>خطتك الحالية:</strong>
        {plan.length === 0 ? (
          <p>اختر خطوات من الأعلى لاختبار المسار.</p>
        ) : (
          <div className="command-list">
            {plan.map((id, i) => {
              const item = choices.find(c => c.id === id);
              return (
                <button
                  key={`${id}-${i}`}
                  type="button"
                  disabled={isRunning || solvedPuzzle}
                  onClick={() => !isRunning && !solvedPuzzle && setPlan(prev => prev.filter((_, idx) => idx !== i))}
                >
                  {i + 1}. {item ? item.label : id} ✕
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="game-actions">
        <button type="button" className="run-game-btn" onClick={testPuzzle} disabled={isRunning || solvedPuzzle}>
          {isRunning ? 'يختبر المسار... ⏳' : 'جرّب المسار ▶️'}
        </button>
        <button type="button" className="reset-game-btn" onClick={resetPuzzle}>
          إعادة المحاولة ↻
        </button>
      </div>

      {feedback && (
        <div className={`game-message ${solvedPuzzle ? 'success-message' : ''}`}>
          {feedback}
        </div>
      )}

      {solvedPuzzle && (
        <div style={{ marginTop: '14px' }}>
          <button type="button" className="start-btn-primary" onClick={() => { clearTimers(); onShowExplanation(); }}>
            انتقل إلى شرح الدرس ←
          </button>
        </div>
      )}
    </div>
  );
}

// ==========================================
// شرح الدرس الأول من الوحدة الثانية
// ==========================================
function ModuleTwoLessonOneExplanation({ onStartActivity, onBackToPuzzle }) {
  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>📖 شرح الدرس: تحريك الشخصية وتوجيهها</h3>
      <p>
        بعد أن حللنا اللغز ولاحظنا كيف تؤثر خطوات التقدم والقفز على وصول القطة إلى النجمة، نتعرف الآن على عناصر تحريك الشخصية وتوجيهها على المنصة:
      </p>
      <ul>
        <li>
          <strong>التوجيه بخطوات متتالية للأمام:</strong> كل خطوة للأمام تقرّب الشخصية مسافة واضحة على المنصة، وتكرارها أو ترتيبها يبني مسارًا منتظمًا.
        </li>
        <li>
          <strong>دمج قفزة خفيفة في مكانها الصحيح:</strong> القفزة ترفع الشخصية للأعلى لحظة قصيرة، ووضعها بعد الخطوات المناسبة يجعل الحركة مترابطة وطبيعية.
        </li>
        <li>
          <strong>أهمية التسلسل:</strong> تبديل الخطوات يغيّر نتيجة الحركة على المنصة، لذلك نختبر حركتنا ونعدّلها حتى تصبح دقيقة.
        </li>
      </ul>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
        <button type="button" className="start-btn-primary" onClick={onStartActivity}>
          فهمت الشرح، ابدأ النشاط التطبيقي ←
        </button>
        <button type="button" className="hint-toggle-btn" onClick={onBackToPuzzle}>
          العودة إلى اللغز التمهيدي
        </button>
      </div>
    </div>
  );
}

// ==========================================
// لعبة تمهيدية للدرس الثاني (الوحدة الثانية): مرآة المشاعر 🪞
// ==========================================
function ModuleTwoLessonTwoIntroGame({ onShowExplanation }) {
  const SCENES = [
    {
      id: 'win',
      title: 'اللقطة 1: فوز بالمركز الأول 🏆',
      story: 'أعلنت المدرسة فوز القطة بالمركز الأول في مسابقة البرمجة!',
      requiredCostume: 'party'
    },
    {
      id: 'surprise',
      title: 'اللقطة 2: مفاجأة غير متوقعة 🎁',
      story: 'فتحت القطة صندوق الهدايا فخرجت منه بالونات ملونة فجأة!',
      requiredCostume: 'amazed'
    },
    {
      id: 'goodbye',
      title: 'اللقطة 3: نهاية الحفل وتوديع الأصدقاء 👋',
      story: 'انتهى اليوم الجميل والقطة تودّع أصدقاءها بابتسامة هادئة.',
      requiredCostume: 'gentle'
    }
  ];

  const COSTUME_WARDROBE = [
    { id: 'party', emoji: '🥳', label: 'مظهر الفرح والاحتفال', bg: '#FEF08A' },
    { id: 'amazed', emoji: '😲', label: 'مظهر الدهشة والمفاجأة', bg: '#BAE6FD' },
    { id: 'gentle', emoji: '😺', label: 'مظهر الابتسامة الهادئة', bg: '#BBF7D0' }
  ];

  const [selectedCostumes, setSelectedCostumes] = useState({
    win: null,
    surprise: null,
    goodbye: null
  });
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlayingStory, setIsPlayingStory] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [solved, setSolved] = useState(false);

  const storyTimerRef = useRef(null);

  const clearStoryTimer = () => {
    if (storyTimerRef.current) {
      clearInterval(storyTimerRef.current);
      storyTimerRef.current = null;
    }
  };

  useEffect(() => () => clearStoryTimer(), []);

  const assignCostume = (sceneId, costumeId) => {
    if (isPlayingStory || solved) return;
    setSelectedCostumes(prev => ({
      ...prev,
      [sceneId]: costumeId
    }));
    setFeedback('');
  };

  const resetGame = () => {
    clearStoryTimer();
    setSelectedCostumes({ win: null, surprise: null, goodbye: null });
    setActiveSceneIndex(0);
    setIsPlayingStory(false);
    setFeedback('');
    setSolved(false);
  };

  const playStoryPreview = () => {
    if (isPlayingStory) return;

    const allChosen = SCENES.every(s => Boolean(selectedCostumes[s.id]));
    if (!allChosen) {
      setFeedback('اختر مظهرًا مناسبًا لكل لقطة من اللقطات الثلاث أولًا، ثم اضغط «اعرض القصة 🎬».');
      return;
    }

    clearStoryTimer();
    setIsPlayingStory(true);
    setActiveSceneIndex(0);
    setFeedback('يُعرض المشهد الآن لقطة بلقطة على المسرح...');

    let idx = 0;
    storyTimerRef.current = setInterval(() => {
      idx += 1;
      if (idx >= SCENES.length) {
        clearStoryTimer();
        setIsPlayingStory(false);

        const allMatch = SCENES.every(s => selectedCostumes[s.id] === s.requiredCostume);
        if (allMatch) {
          setSolved(true);
          setFeedback(
            'رائع! عندما تغيّر مظهر القطة في كل لقطة أصبحت القصة واضحة ومعبّرة دون أن نغيّر الشخصية نفسها. هذا هو سر «تغيير المظاهر والتعبيرات» في Scratch!'
          );
        } else {
          setFeedback(
            'أحد المظاهر لا يطابق شعور القطة في اللقطة! راجع كل موقف واختر التعبير الأنسب له ثم أعد العرض.'
          );
        }
        return;
      }
      setActiveSceneIndex(idx);
    }, 1050);
  };

  const currentScene = SCENES[activeSceneIndex] || SCENES[0];
  const currentCostumeObj = COSTUME_WARDROBE.find(c => c.id === selectedCostumes[currentScene.id]);

  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>🪞 لعبة تمهيدية تبرر الدرس: مرآة المشاعر</h3>
      <p style={{ fontWeight: '700' }}>
        تمر القطة بثلاث لقطات في قصتها، لكن وجهها ثابت بلا تعبير! افتح خزانة المظاهر واختر لكل لقطة المظهر الذي يعبّر عن شعورها:
      </p>

      <div
        style={{
          backgroundColor: currentCostumeObj ? currentCostumeObj.bg : '#F8FAFC',
          border: '2px solid #0F172A',
          borderRadius: '16px',
          padding: '16px',
          margin: '12px 0',
          transition: 'background-color 0.35s ease'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
          <span
            style={{
              backgroundColor: '#0F172A',
              color: '#FDE047',
              padding: '3px 12px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: '800'
            }}
          >
            {currentScene.title}
          </span>
          <span style={{ fontSize: '12px', fontWeight: '800', color: '#334155' }}>
            المظهر المعروض: {currentCostumeObj ? currentCostumeObj.label : 'بدون تعبير (ثابت)'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div
            style={{
              width: '74px',
              height: '74px',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              border: '2px solid #0F172A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '42px',
              flexShrink: 0
            }}
          >
            {currentCostumeObj ? currentCostumeObj.emoji : '🐱'}
          </div>
          <p style={{ margin: 0, fontWeight: '800', color: '#0F172A', fontSize: '15px' }}>
            {currentScene.story}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '14px' }}>
        {SCENES.map((sc, idx) => (
          <div
            key={sc.id}
            style={{
              backgroundColor: activeSceneIndex === idx ? '#FEF9C3' : '#FFFFFF',
              border: activeSceneIndex === idx ? '2px solid #0F172A' : '1px solid #CBD5E1',
              borderRadius: '12px',
              padding: '10px 12px'
            }}
          >
            <div style={{ fontWeight: '800', color: '#0F172A', marginBottom: '6px', fontSize: '14px' }}>
              {sc.title} — <span style={{ fontWeight: '600', color: '#475569' }}>{sc.story}</span>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {COSTUME_WARDROBE.map(costume => {
                const isSelected = selectedCostumes[sc.id] === costume.id;
                return (
                  <button
                    key={costume.id}
                    type="button"
                    disabled={isPlayingStory || solved}
                    onClick={() => {
                      setActiveSceneIndex(idx);
                      assignCostume(sc.id, costume.id);
                    }}
                    style={{
                      backgroundColor: isSelected ? '#FACC15' : '#F1F5F9',
                      color: '#0F172A',
                      border: isSelected ? '2px solid #0F172A' : '1px solid #CBD5E1',
                      borderRadius: '10px',
                      padding: '6px 12px',
                      fontWeight: '800',
                      fontSize: '13px',
                      cursor: 'pointer'
                    }}
                  >
                    {costume.emoji} {costume.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="game-actions">
        <button type="button" className="run-game-btn" onClick={playStoryPreview} disabled={isPlayingStory || solved}>
          {isPlayingStory ? 'يعرض القصة... 🎬' : 'اعرض القصة 🎬'}
        </button>
        <button type="button" className="reset-game-btn" onClick={resetGame}>
          إعادة ضبط المظاهر ↻
        </button>
      </div>

      {feedback && (
        <div className={`game-message ${solved ? 'success-message' : ''}`}>
          {feedback}
        </div>
      )}

      {solved && (
        <div style={{ marginTop: '14px' }}>
          <button type="button" className="start-btn-primary" onClick={() => { clearStoryTimer(); onShowExplanation(); }}>
            انتقل إلى شرح الدرس ←
          </button>
        </div>
      )}
    </div>
  );
}

// ==========================================
// شرح الدرس الثاني من الوحدة الثانية
// ==========================================
function ModuleTwoLessonTwoExplanation({ onStartActivities, onBackToGame }) {
  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>📖 شرح الدرس: تغيير المظاهر والتعبيرات (Costumes)</h3>
      <p>
        بعد أن لاحظنا في لعبة «مرآة المشاعر» كيف تتغير القصة بمجرد تبديل تعبير القطة، نتعلم كيف يتعامل Scratch مع المظاهر:
      </p>
      <ul>
        <li>
          <strong>الشخصية واحدة والمظاهر متعددة:</strong> في Scratch، يمكن أن تمتلك الشخصية الواحدة (Sprite) عدة أشكال وتعبيرات تُسمّى <strong>المظاهر (Costumes)</strong> دون الحاجة لإضافة شخصية جديدة في كل مرة.
        </li>
        <li>
          <strong>التعبير عن الحالة والموقف:</strong> نستخدم لبنات «غيّر المظهر إلى...» لإظهار الفرح أو التفكير أو الدهشة في اللحظة المناسبة من القصة أو اللعبة.
        </li>
        <li>
          <strong>صناعة الرسوم المتحركة:</strong> التبديل المتتالي بين مظهرين أو أكثر يعطي المشاهد إحساسًا بالحركة الحيوية والتحوّل البصري.
        </li>
      </ul>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
        <button type="button" className="start-btn-primary" onClick={onStartActivities}>
          فهمت الشرح، ابدأ الأنشطة التطبيقية ←
        </button>
        <button type="button" className="hint-toggle-btn" onClick={onBackToGame}>
          العودة إلى اللعبة التمهيدية
        </button>
      </div>
    </div>
  );
}

// ==========================================
// لعبة تمهيدية للدرس الثالث (الوحدة الثانية): موازنة الصوت والكلام على المسرح 🎙️
// ==========================================
function ModuleTwoLessonThreeIntroGame({ onShowExplanation }) {
  const SEGMENTS = [
    {
      id: 'cue',
      title: 'الموقف 1: لفت الانتباه قبل البداية 🔔',
      prompt: 'نحتاج مؤثرًا صوتيًا سريعًا لجذب انتباه الجمهور قبل بدء الحديث.',
      expectedType: 'sound'
    },
    {
      id: 'announce',
      title: 'الموقف 2: إيصال رسالة ترحيبية واضحة 🎙️',
      prompt: 'نحتاج عبارة كلامية تنطق وتظهر ليسمع الجمهور ويفهم التحية بوضوح.',
      expectedType: 'speech'
    }
  ];

  const RESPONSE_CHOICES = [
    {
      id: 'sound',
      badge: 'مؤثر صوتي 🔊',
      label: 'إطلاق نغمة تنبيه على المسرح',
      sampleText: 'تنبيه صوتي للمسرح! 🔔',
      runAudio: () => playBroadcastChime()
    },
    {
      id: 'speech',
      badge: 'عبارة كلامية 💬',
      label: 'نطق عبارة: أهلا بكم في رحلتي البرمجية!',
      sampleText: 'أهلا بكم في رحلتي البرمجية!',
      runAudio: () => speakTeenOrChildArabic('أهلا بكم في رحلتي البرمجية!')
    }
  ];

  const [mapping, setMapping] = useState({ cue: null, announce: null });
  const [liveStatus, setLiveStatus] = useState('اختر استجابة لكل موقف ثم جرّب التشغيل');
  const [activeWave, setActiveWave] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [solved, setSolved] = useState(false);

  const waveTimeoutRef = useRef(null);

  useEffect(() => () => {
    stopArabicSpeech();
    if (waveTimeoutRef.current) clearTimeout(waveTimeoutRef.current);
  }, []);

  const chooseResponse = (segId, choiceId) => {
    if (solved) return;
    setMapping(prev => ({ ...prev, [segId]: choiceId }));
    setFeedback('');
  };

  const resetRadio = () => {
    stopArabicSpeech();
    if (waveTimeoutRef.current) clearTimeout(waveTimeoutRef.current);
    setMapping({ cue: null, announce: null });
    setLiveStatus('اختر استجابة لكل موقف ثم جرّب التشغيل');
    setActiveWave(false);
    setFeedback('');
    setSolved(false);
  };

  const testBroadcast = () => {
    if (!mapping.cue || !mapping.announce) {
      setFeedback('اختر استجابة للموقف الأول والموقف الثاني أولًا، ثم اضغط «تشغيل المشهد 🎙️».');
      return;
    }

    stopArabicSpeech();
    setActiveWave(true);

    const firstChoice = RESPONSE_CHOICES.find(c => c.id === mapping.cue);
    const secondChoice = RESPONSE_CHOICES.find(c => c.id === mapping.announce);

    setLiveStatus(`الموقف 1: ${firstChoice.sampleText}`);
    firstChoice.runAudio();

    if (waveTimeoutRef.current) clearTimeout(waveTimeoutRef.current);
    waveTimeoutRef.current = setTimeout(() => {
      setLiveStatus(`الموقف 2: ${secondChoice.sampleText}`);
      secondChoice.runAudio();

      waveTimeoutRef.current = setTimeout(() => {
        setActiveWave(false);
        const ok = mapping.cue === 'sound' && mapping.announce === 'speech';
        if (ok) {
          setSolved(true);
          setFeedback(
            'ممتاز! اخترت الصوت (🔊) للتنبيه أولًا ثم الكلام (💬) لإيصال الرسالة بوضوح. هذا يوضح كيف نختار بين الصوت والكلام في Scratch!'
          );
        } else {
          setFeedback(
            'راجع وظيفة كل موقف: نستخدم المؤثر الصوتي (🔊) للتنبيه السريع، والكلام (💬) لإيصال رسالة واضحة ومفهومة.'
          );
        }
      }, 1500);
    }, 1100);
  };

  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>🎙️ لعبة تمهيدية تبرر الدرس: موازنة الصوت والكلام على المسرح</h3>
      <p style={{ fontWeight: '700' }}>
        حدد نوع الاستجابة الأنسب لكل موقف (صوت 🔊 أم كلام 💬) لتوضيح الفرق بينهما في تفاعل الشخصية:
      </p>

      <div
        style={{
          backgroundColor: '#0F172A',
          color: '#F8FAFC',
          borderRadius: '14px',
          padding: '14px 16px',
          margin: '12px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '30px' }}>🐱</span>
          <div>
            <div style={{ fontSize: '11px', color: '#FDE047', fontWeight: '800' }}>
              {activeWave ? '● جاري التنفيذ' : '○ جاهز للتجربة'}
            </div>
            <div style={{ fontSize: '14px', fontWeight: '700' }}>{liveStatus}</div>
          </div>
        </div>
        <span style={{ fontSize: '22px' }}>{activeWave ? '🔊💬' : '🎙️'}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '14px' }}>
        {SEGMENTS.map(seg => (
          <div
            key={seg.id}
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #CBD5E1',
              borderRadius: '12px',
              padding: '10px 12px'
            }}
          >
            <div style={{ fontWeight: '800', color: '#0F172A', marginBottom: '4px' }}>{seg.title}</div>
            <div style={{ fontSize: '13px', color: '#475569', marginBottom: '8px' }}>{seg.prompt}</div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {RESPONSE_CHOICES.map(ch => {
                const picked = mapping[seg.id] === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={solved}
                    onClick={() => chooseResponse(seg.id, ch.id)}
                    style={{
                      backgroundColor: picked ? '#FACC15' : '#F1F5F9',
                      color: '#0F172A',
                      border: picked ? '2px solid #0F172A' : '1px solid #CBD5E1',
                      borderRadius: '10px',
                      padding: '6px 12px',
                      fontWeight: '800',
                      fontSize: '13px',
                      cursor: 'pointer'
                    }}
                  >
                    {ch.badge} — {ch.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="game-actions">
        <button type="button" className="run-game-btn" onClick={testBroadcast} disabled={solved}>
          تشغيل المشهد 🎙️
        </button>
        <button type="button" className="reset-game-btn" onClick={resetRadio}>
          إعادة الضبط ↻
        </button>
      </div>

      {feedback && (
        <div className={`game-message ${solved ? 'success-message' : ''}`}>
          {feedback}
        </div>
      )}

      {solved && (
        <div style={{ marginTop: '14px' }}>
          <button
            type="button"
            className="start-btn-primary"
            onClick={() => {
              stopArabicSpeech();
              onShowExplanation();
            }}
          >
            انتقل إلى شرح الدرس ←
          </button>
        </div>
      )}
    </div>
  );
}

// ==========================================
// شرح الدرس الثالث من الوحدة الثانية
// ==========================================
function ModuleTwoLessonThreeExplanation({ onStartActivities, onBackToGame }) {
  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>📖 شرح الدرس: تفاعل الشخصية بالصوت والكلام</h3>
      <p>
        بعد أن جرّبنا كيف نختار بين المؤثر الصوتي والعبارة الكلامية، نتعلم كيف ننسّق الصوت والكلام في برامجنا:
      </p>
      <ul>
        <li>
          <strong>لبنات الكلام (Say):</strong> تُظهر رسالة واضحة للشخصية وتنطق العبارة لتوصيل فكرة أو تحية أو معلومة للجمهور.
        </li>
        <li>
          <strong>لبنات الصوت والنغمات (Sound):</strong> تضيف مؤثرًا صوتيًا مثل صوت «مياو» أو نغمة تنبيه لجذب الانتباه في اللحظة المناسبة.
        </li>
        <li>
          <strong>أهمية الترتيب والتوقيت:</strong> وضع الصوت أو الكلام بعد لبنة البداية وبالترتيب الصحيح يجعل التفاعل طبيعيًا ومفهومًا للمشاهد.
        </li>
      </ul>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
        <button type="button" className="start-btn-primary" onClick={onStartActivities}>
          فهمت الشرح، ابدأ الأنشطة التطبيقية ←
        </button>
        <button type="button" className="hint-toggle-btn" onClick={onBackToGame}>
          العودة إلى اللعبة التمهيدية
        </button>
      </div>
    </div>
  );
}

// ==========================================
// مكون دروس الوحدة الثانية التفاعلية
// ==========================================
function ModuleTwoLessonRunner({ lesson, onBack, onComplete }) {
  const hasIntroFlow =
    lesson.id === 'm2_lesson1' || lesson.id === 'm2_lesson2' || lesson.id === 'm2_lesson3';
  const STEP_PX = 48;

  const [stageMode, setStageMode] = useState(hasIntroFlow ? 'puzzle' : 'activities');

  const activities = MODULE_2_ACTIVITIES[lesson.id] || MODULE_2_ACTIVITIES.m2_lesson1;
  const [actIdx, setActIdx] = useState(0);
  const [seq, setSeq] = useState(() =>
    Array.isArray(activities[0]?.initialSeq) ? [...activities[0].initialSeq] : []
  );
  const [catX, setCatX] = useState(0);
  const [catY, setCatY] = useState(0);
  const [avatarEmoji, setAvatarEmoji] = useState('🐱');
  const [stageTint, setStageTint] = useState('#FEF9C3');
  const [bubbleText, setBubbleText] = useState('');
  const [activeIdx, setActiveIdx] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [isSolved, setIsSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const timerRef = useRef(null);
  const hopTimeoutRef = useRef(null);
  const nextRef = useRef(null);
  const currentAct = activities[actIdx] || activities[0];
  const allActivitiesCompleted = actIdx === activities.length - 1 && isSolved;

  const clearAllTimers = () => {
    stopArabicSpeech();
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (hopTimeoutRef.current) {
      clearTimeout(hopTimeoutRef.current);
      hopTimeoutRef.current = null;
    }
    if (nextRef.current) {
      clearTimeout(nextRef.current);
      nextRef.current = null;
    }
  };

  useEffect(() => () => clearAllTimers(), []);

  const loadActivity = (idx, resetMsg = false) => {
    clearAllTimers();
    const safeIdx = Math.max(0, Math.min(idx, activities.length - 1));
    const targetAct = activities[safeIdx];
    setActIdx(safeIdx);
    setSeq(Array.isArray(targetAct.initialSeq) ? [...targetAct.initialSeq] : []);
    setCatX(0);
    setCatY(0);
    setAvatarEmoji('🐱');
    setStageTint('#FEF9C3');
    setBubbleText('');
    setActiveIdx(null);
    setIsRunning(false);
    setFeedback(resetMsg ? 'تمت إعادة ضبط النشاط، يمكنك البدء من جديد.' : '');
    setIsSolved(false);
    setShowHint(false);
  };

  const handleAddBlock = (id) => {
    if (isRunning || isSolved) return;
    if (currentAct.isFixMode && id === 'flag') {
      setSeq(prev => ['flag', ...prev.filter(item => item !== 'flag')]);
    } else {
      setSeq(prev => [...prev, id]);
    }
    setFeedback('');
  };

  const runProgram = () => {
    if (isRunning || isSolved) return;
    if (seq.length === 0) {
      setFeedback('اختر بعض اللبنات أولًا ثم اضغط على «تشغيل البرنامج 🟢».');
      return;
    }
    if (seq[0] !== 'flag') {
      setBubbleText('أين زر البداية؟ 🟢');
      setFeedback('لم يبدأ البرنامج لأن اللبنة الأولى ليست «زر تشغيل البرنامج (العلم الأخضر) 🟢». أضف لبنة البداية في البداية.');
      return;
    }

    clearAllTimers();
    setIsRunning(true);
    setCatX(0);
    setCatY(0);
    setAvatarEmoji('🐱');
    setStageTint('#FEF9C3');
    setBubbleText('');
    setActiveIdx(0);
    setFeedback('ينفّذ البرنامج اللبنات خطوة بخطوة من الأعلى إلى الأسفل...');

    let step = 0;
    let x = 0;
    let moveCounter = 0;

    const executeBlock = (blockId, index) => {
      setActiveIdx(index);
      if (blockId === 'flag') {
        setBubbleText('بدأ التشغيل! 🟢');
      } else if (blockId === 'move') {
        moveCounter += 1;
        x = Math.max(x - STEP_PX, -(STEP_PX * 6));
        setCatX(x);
        setBubbleText(`خطوة ${moveCounter} للأمام 🐾`);
      } else if (blockId === 'hop') {
        setCatY(-18);
        setBubbleText('قفزة خفيفة للأعلى! ⬆️');
        if (hopTimeoutRef.current) clearTimeout(hopTimeoutRef.current);
        hopTimeoutRef.current = setTimeout(() => setCatY(0), 350);
      } else if (blockId === 'costume_party') {
        setAvatarEmoji('🥳');
        setStageTint('#FEF08A');
        setBubbleText('مظهر الاحتفال والفرح 🥳');
      } else if (blockId === 'costume_sleepy') {
        setAvatarEmoji('😴');
        setStageTint('#E2E8F0');
        setBubbleText('مظهر النعاس 😴');
      } else if (blockId === 'costume_scared') {
        setAvatarEmoji('😱');
        setStageTint('#E0F2FE');
        setBubbleText('مظهر الخوف 😱');
      } else if (blockId === 'costume_think') {
        setAvatarEmoji('🤔');
        setStageTint('#EDE9FE');
        setBubbleText('مرحلة التفكير... 🤔');
      } else if (blockId === 'costume_idea') {
        setAvatarEmoji('🤩');
        setStageTint('#FEF08A');
        setBubbleText('وجدت الفكرة! 💡');
      } else if (blockId === 'costume_welcome') {
        setAvatarEmoji('🤗');
        setStageTint('#DCFCE7');
        setBubbleText('أهلاً بأصدقائي! 🤗');
      } else if (blockId === 'costume_angry') {
        setAvatarEmoji('😡');
        setStageTint('#FEE2E2');
        setBubbleText('مظهر غاضب 😡');
      } else if (blockId === 'chime') {
        playBroadcastChime();
        setStageTint('#E0F2FE');
        setBubbleText('نغمة افتتاح المسرح! 🔔');
      } else if (blockId === 'meow') {
        playMeowSound();
        setBubbleText('مياو! 🔊');
      } else if (blockId === 'say_world') {
        const text = 'أهلا بكم في رحلتي البرمجية!';
        setBubbleText(`${text} 💬`);
        speakTeenOrChildArabic(text);
      } else if (blockId === 'say_ready') {
        const text = 'مستعد للتحدي!';
        setBubbleText(`${text} 💬`);
        speakTeenOrChildArabic(text);
      }
    };

    executeBlock(seq[0], 0);
    step = 1;

    timerRef.current = setInterval(() => {
      if (step >= seq.length) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setActiveIdx(null);
        setIsRunning(false);

        if (currentAct.validate(seq)) {
          setIsSolved(true);
          if (actIdx < activities.length - 1) {
            setFeedback(`${currentAct.successMsg} يجري الانتقال إلى النشاط التالي...`);
            nextRef.current = setTimeout(() => loadActivity(actIdx + 1, false), 1800);
          } else {
            setFeedback(`${currentAct.successMsg} يمكنك الآن إنهاء الدرس والعودة إلى الوحدة 🎉`);
          }
        } else {
          setFeedback('نُفّذ الكود الحالي، لكنه يحتاج إلى إكمال اللبنات أو ترتيبها المطلوب في هذا النشاط. راجع التلميح وحاول مرة أخرى.');
        }
        return;
      }

      executeBlock(seq[step], step);
      step += 1;
    }, 1150);
  };

  const introTabLabel =
    lesson.id === 'm2_lesson2'
      ? 'اللعبة التمهيدية 🪞'
      : lesson.id === 'm2_lesson3'
        ? 'لعبة الصوت والكلام 🎙️'
        : 'اللغز التمهيدي';

  return (
    <div className="page-card">
      <button type="button" className="back-link" onClick={() => { clearAllTimers(); onBack(); }}>
        ← العودة إلى الوحدة
      </button>

      <div className="lesson-heading">
        <div style={{ marginTop: '6px' }}>
          <span className="lesson-number">{lesson.number}</span>
        </div>
        <LessonBannerHeader title={`${lesson.icon} ${lesson.title}`} />
        <p style={{ marginTop: '8px', textAlign: 'center' }}>
          {lesson.subtitle}
        </p>
      </div>

      {lesson.id === 'm2_lesson1' && stageMode === 'puzzle' && (
        <ModuleTwoLessonOneIntroPuzzle
          onShowExplanation={() => setStageMode('explanation')}
        />
      )}

      {lesson.id === 'm2_lesson1' && stageMode === 'explanation' && (
        <ModuleTwoLessonOneExplanation
          onStartActivity={() => {
            setStageMode('activities');
            loadActivity(0, false);
          }}
          onBackToPuzzle={() => setStageMode('puzzle')}
        />
      )}

      {lesson.id === 'm2_lesson2' && stageMode === 'puzzle' && (
        <ModuleTwoLessonTwoIntroGame
          onShowExplanation={() => setStageMode('explanation')}
        />
      )}

      {lesson.id === 'm2_lesson2' && stageMode === 'explanation' && (
        <ModuleTwoLessonTwoExplanation
          onStartActivities={() => {
            setStageMode('activities');
            loadActivity(0, false);
          }}
          onBackToGame={() => setStageMode('puzzle')}
        />
      )}

      {lesson.id === 'm2_lesson3' && stageMode === 'puzzle' && (
        <ModuleTwoLessonThreeIntroGame
          onShowExplanation={() => setStageMode('explanation')}
        />
      )}

      {lesson.id === 'm2_lesson3' && stageMode === 'explanation' && (
        <ModuleTwoLessonThreeExplanation
          onStartActivities={() => {
            setStageMode('activities');
            loadActivity(0, false);
          }}
          onBackToGame={() => setStageMode('puzzle')}
        />
      )}

      {stageMode === 'activities' && (
        <div>
          {hasIntroFlow && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
              <button
                type="button"
                className="hint-toggle-btn"
                onClick={() => { clearAllTimers(); setStageMode('puzzle'); }}
              >
                {introTabLabel}
              </button>
              <button
                type="button"
                className="hint-toggle-btn"
                onClick={() => { clearAllTimers(); setStageMode('explanation'); }}
              >
                شرح الدرس 📖
              </button>
            </div>
          )}

          <div className="game-instruction">
            <div className="level-header-row">
              <strong>{currentAct.title}</strong>
              <button type="button" className="hint-toggle-btn" onClick={() => setShowHint(h => !h)}>
                {showHint ? 'إخفاء التلميح 💡' : 'هل تحتاج إلى تلميح؟ 💡'}
              </button>
            </div>
            {currentAct.sceneBadge && (
              <div
                style={{
                  backgroundColor: '#0F172A',
                  color: '#FDE047',
                  padding: '6px 12px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: '800',
                  margin: '8px 0'
                }}
              >
                {currentAct.sceneBadge}
              </div>
            )}
            <p style={{ fontWeight: '700' }}>{currentAct.question}</p>
            {showHint && <p className="hint-box-text">{currentAct.hint}</p>}
          </div>

          {lesson.id === 'm2_lesson2' ? (
            <div
              style={{
                backgroundColor: stageTint,
                border: '2px solid #0F172A',
                borderRadius: '16px',
                minHeight: '145px',
                padding: '18px',
                marginBottom: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background-color 0.35s ease'
              }}
            >
              {bubbleText && (
                <span
                  style={{
                    background: '#0F172A',
                    color: '#FDE047',
                    padding: '4px 14px',
                    borderRadius: '999px',
                    fontSize: '13px',
                    fontWeight: '800',
                    marginBottom: '8px'
                  }}
                >
                  {bubbleText}
                </span>
              )}
              <div
                style={{
                  width: '84px',
                  height: '84px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  border: '3px solid #0F172A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '48px',
                  boxShadow: '0 6px 16px rgba(15, 23, 42, 0.14)'
                }}
              >
                {avatarEmoji}
              </div>
            </div>
          ) : lesson.id === 'm2_lesson3' ? (
            <div
              style={{
                backgroundColor: stageTint,
                border: '2px solid #0F172A',
                borderRadius: '16px',
                minHeight: '135px',
                padding: '18px',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                flexWrap: 'wrap',
                transition: 'background-color 0.35s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '46px' }}>{avatarEmoji}</span>
                <span style={{ fontSize: '26px' }}>🎙️</span>
              </div>
              <div
                style={{
                  backgroundColor: bubbleText ? '#0F172A' : '#FFFFFF',
                  color: bubbleText ? '#FDE047' : '#64748B',
                  border: '2px solid #0F172A',
                  borderRadius: '14px',
                  padding: '8px 16px',
                  fontWeight: '800',
                  fontSize: '14px'
                }}
              >
                {bubbleText || 'بانتظار تشغيل البرنامج لعرض الصوت أو الكلام...'}
              </div>
            </div>
          ) : (
            <div
              style={{
                backgroundColor: '#FEF9C3',
                border: '2px solid #CBD5E1',
                borderRadius: '16px',
                minHeight: '130px',
                padding: '18px',
                marginBottom: '16px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <div
                style={{
                  transform: `translate(${catX}px, ${catY}px)`,
                  transition: 'transform 0.35s ease',
                  display: 'inline-flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}
              >
                {bubbleText && (
                  <span
                    style={{
                      background: '#0F172A',
                      color: '#FDE047',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      fontSize: '13px',
                      fontWeight: '800',
                      marginBottom: '6px',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {bubbleText}
                  </span>
                )}
                <span style={{ fontSize: '44px' }}>{avatarEmoji}</span>
              </div>
            </div>
          )}

          <h3 className="game-subtitle">صندوق اللبنات البرمجية:</h3>
          <div className="direction-buttons">
            {currentAct.blocks.map(blk => (
              <button
                key={blk.id}
                type="button"
                onClick={() => handleAddBlock(blk.id)}
                disabled={isRunning || isSolved}
              >
                {blk.label}
              </button>
            ))}
          </div>

          <div className="commands-box">
            <strong>البرنامج الحالي (اضغط على أي لبنة لحذفها):</strong>
            {seq.length === 0 ? (
              <p>اختر اللبنات أعلاه لتركيب برنامجك خطوة بخطوة.</p>
            ) : (
              <div className="command-list">
                {seq.map((id, idx) => {
                  const found = currentAct.blocks.find(b => b.id === id);
                  return (
                    <button
                      key={`${id}-${idx}`}
                      type="button"
                      className={activeIdx === idx ? 'current-command-step' : ''}
                      disabled={isRunning || isSolved}
                      onClick={() => !isRunning && !isSolved && setSeq(prev => prev.filter((_, i) => i !== idx))}
                    >
                      {idx + 1}. {found ? found.label : id} ✕
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="game-actions">
            <button type="button" className="run-game-btn" onClick={runProgram} disabled={isRunning || isSolved}>
              {isRunning ? 'ينفّذ البرنامج... ⏳' : 'تشغيل البرنامج 🟢'}
            </button>
            <button type="button" className="reset-game-btn" onClick={() => loadActivity(actIdx, true)}>
              إعادة المحاولة ↻
            </button>
          </div>

          {feedback && (
            <div className={`game-message ${isSolved ? 'success-message' : ''}`}>
              {feedback}
            </div>
          )}

          <div className="lesson-explanation">
            <h3>💡 خلاصة النشاط</h3>
            <p>
              التحكم في الشخصية يجمع بين الحركة المنظمة وتغيير المظهر والصوت والكلام وفق ترتيب واضح يبدأ بزر التشغيل.
            </p>
            {allActivitiesCompleted && (
              <button
                type="button"
                className="complete-lesson-btn"
                onClick={() => { clearAllTimers(); onComplete(lesson.title); }}
              >
                أنهيت {lesson.number}، العودة إلى الوحدة ←
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// ألعاب تمهيدية وشرح الموديول الثالث (فكّر كمبرمج)
// ==========================================
function ModuleThreeLessonOneIntroGame({ onShowExplanation }) {
  const PATTERN = ['🔴', '🔵', '🟡', '🔴', '🔵'];
  const [picked, setPicked] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [solved, setSolved] = useState(false);

  const options = [
    { id: 'yellow', symbol: '🟡', label: 'أصفر 🟡' },
    { id: 'red', symbol: '🔴', label: 'أحمر 🔴' },
    { id: 'blue', symbol: '🔵', label: 'أزرق 🔵' }
  ];

  const handlePick = (opt) => {
    if (solved) return;
    setPicked(opt.id);
    if (opt.id === 'yellow') {
      setSolved(true);
      setFeedback('ممتاز! النمط يتكرر كل 3 ألوان (🔴 🔵 🟡)، واللون التالي هو الأصفر 🟡. اكتشاف الأنماط يساعدنا على التنبؤ وتبسيط الكود!');
    } else {
      setFeedback('راقب ترتيب الألوان الثلاثة الأولى (🔴 ← 🔵 ← 🟡) ثم أعد المحاولة.');
    }
  };

  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>💡 لعبة تمهيدية تبرر الدرس: مختبر الأنماط الضوئية</h3>
      <p style={{ fontWeight: '700' }}>
        تومض أضواء المنصة في نمط متكرر، ما اللون الذي يكمل السلسلة التالية؟
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          flexWrap: 'wrap',
          backgroundColor: '#0F172A',
          padding: '16px',
          borderRadius: '14px',
          margin: '12px 0'
        }}
      >
        {PATTERN.map((sym, i) => (
          <span
            key={i}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              backgroundColor: '#1E293B',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}
          >
            {sym}
          </span>
        ))}
        <span
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: '#FACC15',
            color: '#0F172A',
            fontWeight: '900',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px'
          }}
        >
          {solved ? '🟡' : '؟'}
        </span>
      </div>

      <div className="direction-buttons">
        {options.map(opt => (
          <button
            key={opt.id}
            type="button"
            disabled={solved}
            onClick={() => handlePick(opt)}
            style={picked === opt.id ? { border: '2px solid #0F172A' } : undefined}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {feedback && (
        <div className={`game-message ${solved ? 'success-message' : ''}`}>
          {feedback}
        </div>
      )}

      {solved && (
        <div style={{ marginTop: '14px' }}>
          <button type="button" className="start-btn-primary" onClick={onShowExplanation}>
            انتقل إلى شرح الدرس ←
          </button>
        </div>
      )}
    </div>
  );
}

function ModuleThreeLessonOneExplanation({ onStartActivities, onBackToGame }) {
  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>📖 شرح الدرس: اكتشاف الأنماط والتسلسل الذكي</h3>
      <ul>
        <li>
          <strong>ما هو النمط البرمجي؟</strong> تكرار منظم لعناصر أو خطوات وفق قاعدة واضحة يمكن ملاحظتها والتنبؤ بما يليها.
        </li>
        <li>
          <strong>لماذا نهتم بالأنماط؟</strong> لأن اكتشاف النمط يختصر الجهد، ويوضّح خطوات الحل، ويساعدنا على تنظيم اللبنات دون عشوائية.
        </li>
      </ul>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
        <button type="button" className="start-btn-primary" onClick={onStartActivities}>
          فهمت الشرح، ابدأ الأنشطة التطبيقية ←
        </button>
        <button type="button" className="hint-toggle-btn" onClick={onBackToGame}>
          العودة إلى اللعبة التمهيدية
        </button>
      </div>
    </div>
  );
}

function ModuleThreeLessonTwoIntroGame({ onShowExplanation }) {
  const [weather, setWeather] = useState('sunny');
  const [checkedSunny, setCheckedSunny] = useState(false);
  const [checkedRainy, setCheckedRainy] = useState(false);

  const selectWeather = (mode) => {
    setWeather(mode);
    if (mode === 'sunny') setCheckedSunny(true);
    else setCheckedRainy(true);
  };

  const isSunny = weather === 'sunny';
  const solved = checkedSunny && checkedRainy;

  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>🌤️ لعبة تمهيدية تبرر الدرس: فحص الطقس واتخاذ القرار</h3>
      <p style={{ fontWeight: '700' }}>
        تريد الشخصية معرفة ماذا تفعل: <strong>إذا كان الجو مشمسًا ☀️</strong> تخرج إلى المسرح، <strong>وإلا (إذا كان ممطرًا 🌧️)</strong> تبقى داخل الغرفة. جرّب الحالتين معًا لتفهم فكرة الشرط:
      </p>

      <div
        style={{
          backgroundColor: isSunny ? '#FEF9C3' : '#E0F2FE',
          border: '2px solid #0F172A',
          borderRadius: '14px',
          padding: '16px',
          margin: '12px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <div style={{ fontSize: '13px', fontWeight: '800', color: '#334155' }}>
            الطقس الآن: {isSunny ? 'مشمس وجميل ☀️' : 'ممطر 🌧️'}
          </div>
          <div style={{ fontSize: '16px', fontWeight: '900', color: '#0F172A', marginTop: '4px' }}>
            {isSunny
              ? 'القرار: نخرج إلى المسرح ونبدأ العرض! 🎭☀️'
              : 'القرار: نبقى داخل الغرفة ونلعب بالمظلة والألعاب! ☂️🌧️'}
          </div>
        </div>
        <span style={{ fontSize: '40px' }}>{isSunny ? '😺☀️' : '🐱☂️'}</span>
      </div>

      <div className="direction-buttons">
        <button type="button" onClick={() => selectWeather('sunny')}>
          جرّب الطقس المشمس ☀️
        </button>
        <button type="button" onClick={() => selectWeather('rainy')}>
          جرّب الطقس الممطر 🌧️
        </button>
      </div>

      <div className="game-message" style={{ marginTop: '10px' }}>
        اختبار الطقس المشمس ☀️: {checkedSunny ? 'تم ✓' : 'لم يُختبر بعد'} | اختبار الطقس الممطر 🌧️: {checkedRainy ? 'تم ✓' : 'لم يُختبر بعد'}
      </div>

      {solved && (
        <>
          <div className="game-message success-message">
            رائع! عندما تغيّر الطقس تغيّر القرار تلقائيًا؛ هذا هو معنى «الشرط» في البرمجة: نختبر حالة معينة ثم ننفّذ القرار المناسب لها.
          </div>
          <div style={{ marginTop: '14px' }}>
            <button type="button" className="start-btn-primary" onClick={onShowExplanation}>
              انتقل إلى شرح الدرس ←
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function ModuleThreeLessonTwoExplanation({ onStartActivities, onBackToGame }) {
  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>📖 شرح الدرس: الشروط واتخاذ القرار</h3>
      <ul>
        <li>
          <strong>ما هو الشرط؟</strong> سؤال أو حالة نختبرها أثناء تشغيل البرنامج (مثل: هل لمس الكائن الهدف؟).
        </li>
        <li>
          <strong>اتخاذ القرار:</strong> بناءً على نتيجة الشرط يختار البرنامج التصرف المناسب بدلًا من تنفيذ أمر واحد في كل الظروف.
        </li>
      </ul>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
        <button type="button" className="start-btn-primary" onClick={onStartActivities}>
          فهمت الشرح، ابدأ الأنشطة التطبيقية ←
        </button>
        <button type="button" className="hint-toggle-btn" onClick={onBackToGame}>
          العودة إلى اللعبة التمهيدية
        </button>
      </div>
    </div>
  );
}

function ModuleThreeLessonThreeIntroGame({ onShowExplanation }) {
  const [chosenShortcut, setChosenShortcut] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [solved, setSolved] = useState(false);

  const handleChoice = (id) => {
    if (solved) return;
    setChosenShortcut(id);
    if (id === 'repeat3') {
      setSolved(true);
      setFeedback('أحسنت! استخدام التكرار (كرّر 3 مرات: تحرك خطوة للأمام) يعطي نفس النتيجة بأسلوب أنظف وأوضح من كتابة الأمر مكررًا عشوائيًا.');
    } else {
      setFeedback('جرّب الاختصار المنطقي الذي يعبّر عن تكرار الخطوة 3 مرات بوضوح.');
    }
  };

  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>⚙️ لعبة تمهيدية تبرر الدرس: مصنع الأوامر المكررة</h3>
      <p style={{ fontWeight: '700' }}>
        نريد من الشخصية أن تتقدم 3 خطوات متتالية للأمام. أي صياغة منطقية تمثّل التكرار المنظم بشكل أفضل؟
      </p>

      <div className="direction-buttons">
        <button
          type="button"
          disabled={solved}
          onClick={() => handleChoice('repeat3')}
          style={chosenShortcut === 'repeat3' ? { border: '2px solid #0F172A' } : undefined}
        >
          🔁 كرّر (3 مرات): 🐾 تحرك خطوة للأمام
        </button>
        <button
          type="button"
          disabled={solved}
          onClick={() => handleChoice('stop')}
          style={chosenShortcut === 'stop' ? { border: '2px solid #0F172A' } : undefined}
        >
          ⏹️ توقف دون أي حركة
        </button>
      </div>

      {feedback && (
        <div className={`game-message ${solved ? 'success-message' : ''}`}>
          {feedback}
        </div>
      )}

      {solved && (
        <div style={{ marginTop: '14px' }}>
          <button type="button" className="start-btn-primary" onClick={onShowExplanation}>
            انتقل إلى شرح الدرس ←
          </button>
        </div>
      )}
    </div>
  );
}

function ModuleThreeLessonThreeExplanation({ onStartActivities, onBackToGame }) {
  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>📖 شرح الدرس: التكرار الذكي وتصحيح المنطق</h3>
      <ul>
        <li>
          <strong>التكرار المنظم:</strong> يساعدنا على تنفيذ خطوات متشابهة بانتظام دون ملل أو تكرار عشوائي.
        </li>
        <li>
          <strong>تصحيح المنطق (Debugging):</strong> عندما تكون النتيجة غير متوقعة، نراجع ترتيب الخطوات والشروط ونصحّح الخلل خطوة بخطوة.
        </li>
      </ul>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
        <button type="button" className="start-btn-primary" onClick={onStartActivities}>
          فهمت الشرح، ابدأ الأنشطة التطبيقية ←
        </button>
        <button type="button" className="hint-toggle-btn" onClick={onBackToGame}>
          العودة إلى اللعبة التمهيدية
        </button>
      </div>
    </div>
  );
}

// ==========================================
// مكون دروس الوحدة الثالثة التفاعلية
// ==========================================
function ModuleThreeLessonRunner({ lesson, onBack, onComplete }) {
  const STEP_PX = 44;
  const [stageMode, setStageMode] = useState('puzzle');

  const activities = MODULE_3_ACTIVITIES[lesson.id] || MODULE_3_ACTIVITIES.m3_lesson1;
  const [actIdx, setActIdx] = useState(0);
  const [seq, setSeq] = useState(() =>
    Array.isArray(activities[0]?.initialSeq) ? [...activities[0].initialSeq] : []
  );
  const [catX, setCatX] = useState(0);
  const [avatarEmoji, setAvatarEmoji] = useState('🐱');
  const [bubbleText, setBubbleText] = useState('');
  const [activeIdx, setActiveIdx] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [isSolved, setIsSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const timerRef = useRef(null);
  const nextRef = useRef(null);
  const currentAct = activities[actIdx] || activities[0];
  const allActivitiesCompleted = actIdx === activities.length - 1 && isSolved;

  const clearAllTimers = () => {
    stopArabicSpeech();
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (nextRef.current) {
      clearTimeout(nextRef.current);
      nextRef.current = null;
    }
  };

  useEffect(() => () => clearAllTimers(), []);

  const loadActivity = (idx, resetMsg = false) => {
    clearAllTimers();
    const safeIdx = Math.max(0, Math.min(idx, activities.length - 1));
    const targetAct = activities[safeIdx];
    setActIdx(safeIdx);
    setSeq(Array.isArray(targetAct.initialSeq) ? [...targetAct.initialSeq] : []);
    setCatX(0);
    setAvatarEmoji('🐱');
    setBubbleText('');
    setActiveIdx(null);
    setIsRunning(false);
    setFeedback(resetMsg ? 'تمت إعادة ضبط النشاط، يمكنك البدء من جديد.' : '');
    setIsSolved(false);
    setShowHint(false);
  };

  const handleAddBlock = (id) => {
    if (isRunning || isSolved) return;
    if (currentAct.isFixMode && id === 'flag') {
      setSeq(prev => ['flag', ...prev.filter(item => item !== 'flag')]);
    } else {
      setSeq(prev => [...prev, id]);
    }
    setFeedback('');
  };

  const runProgram = () => {
    if (isRunning || isSolved) return;
    if (seq.length === 0) {
      setFeedback('اختر بعض اللبنات أولًا ثم اضغط على «تشغيل البرنامج 🟢».');
      return;
    }
    if (seq[0] !== 'flag') {
      setBubbleText('أين زر البداية؟ 🟢');
      setFeedback('لم يبدأ البرنامج لأن اللبنة الأولى ليست «زر تشغيل البرنامج (العلم الأخضر) 🟢».');
      return;
    }

    clearAllTimers();
    setIsRunning(true);
    setCatX(0);
    setAvatarEmoji('🐱');
    setBubbleText('');
    setActiveIdx(0);
    setFeedback('ينفّذ البرنامج اللبنات خطوة بخطوة...');

    let step = 0;
    let x = 0;

    const executeBlock = (blockId, index) => {
      setActiveIdx(index);
      if (blockId === 'flag') {
        setBubbleText('بدأ التشغيل! 🟢');
      } else if (blockId === 'move') {
        x = Math.max(x - STEP_PX, -(STEP_PX * 6));
        setCatX(x);
        setBubbleText('تحركت خطوة للأمام 🐾');
      } else if (blockId === 'chime') {
        playBroadcastChime();
        setBubbleText('نغمة منطقية 🔔');
      } else if (blockId === 'think') {
        setAvatarEmoji('🤔');
        setBubbleText('أفكر في الشرط... 🤔');
      } else if (blockId === 'celebrate') {
        setAvatarEmoji('🥳');
        setBubbleText('احتفال بالنجاح! 🥳');
      } else if (blockId === 'say_pattern') {
        const text = 'اكتمل النمط بنجاح!';
        setBubbleText(`${text} 💬`);
        speakTeenOrChildArabic(text);
      } else if (blockId === 'say_alt') {
        const text = 'سأختار مسارًا بديلًا!';
        setBubbleText(`${text} 💬`);
        speakTeenOrChildArabic(text);
      } else if (blockId === 'say_end') {
        const text = 'وصلت للنهاية!';
        setBubbleText(`${text} 💬`);
        speakTeenOrChildArabic(text);
      }
    };

    executeBlock(seq[0], 0);
    step = 1;

    timerRef.current = setInterval(() => {
      if (step >= seq.length) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setActiveIdx(null);
        setIsRunning(false);

        if (currentAct.validate(seq)) {
          setIsSolved(true);
          if (actIdx < activities.length - 1) {
            setFeedback(`${currentAct.successMsg} يجري الانتقال إلى النشاط التالي...`);
            nextRef.current = setTimeout(() => loadActivity(actIdx + 1, false), 1800);
          } else {
            setFeedback(`${currentAct.successMsg} يمكنك الآن إنهاء الدرس والعودة إلى الوحدة 🎉`);
          }
        } else {
          setFeedback('نُفّذ الكود الحالي، لكنه يحتاج إلى إكمال اللبنات أو ترتيبها المطلوب في هذا النشاط. راجع التلميح وحاول مرة أخرى.');
        }
        return;
      }

      executeBlock(seq[step], step);
      step += 1;
    }, 1150);
  };

  return (
    <div className="page-card">
      <button type="button" className="back-link" onClick={() => { clearAllTimers(); onBack(); }}>
        ← العودة إلى الوحدة
      </button>

      <div className="lesson-heading">
        <div style={{ marginTop: '6px' }}>
          <span className="lesson-number">{lesson.number}</span>
        </div>
        <LessonBannerHeader title={`${lesson.icon} ${lesson.title}`} />
        <p style={{ marginTop: '8px', textAlign: 'center' }}>
          {lesson.subtitle}
        </p>
      </div>

      {lesson.id === 'm3_lesson1' && stageMode === 'puzzle' && (
        <ModuleThreeLessonOneIntroGame onShowExplanation={() => setStageMode('explanation')} />
      )}
      {lesson.id === 'm3_lesson1' && stageMode === 'explanation' && (
        <ModuleThreeLessonOneExplanation
          onStartActivities={() => { setStageMode('activities'); loadActivity(0, false); }}
          onBackToGame={() => setStageMode('puzzle')}
        />
      )}

      {lesson.id === 'm3_lesson2' && stageMode === 'puzzle' && (
        <ModuleThreeLessonTwoIntroGame onShowExplanation={() => setStageMode('explanation')} />
      )}
      {lesson.id === 'm3_lesson2' && stageMode === 'explanation' && (
        <ModuleThreeLessonTwoExplanation
          onStartActivities={() => { setStageMode('activities'); loadActivity(0, false); }}
          onBackToGame={() => setStageMode('puzzle')}
        />
      )}

      {lesson.id === 'm3_lesson3' && stageMode === 'puzzle' && (
        <ModuleThreeLessonThreeIntroGame onShowExplanation={() => setStageMode('explanation')} />
      )}
      {lesson.id === 'm3_lesson3' && stageMode === 'explanation' && (
        <ModuleThreeLessonThreeExplanation
          onStartActivities={() => { setStageMode('activities'); loadActivity(0, false); }}
          onBackToGame={() => setStageMode('puzzle')}
        />
      )}

      {stageMode === 'activities' && (
        <div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
            <button
              type="button"
              className="hint-toggle-btn"
              onClick={() => { clearAllTimers(); setStageMode('puzzle'); }}
            >
              اللعبة التمهيدية
            </button>
            <button
              type="button"
              className="hint-toggle-btn"
              onClick={() => { clearAllTimers(); setStageMode('explanation'); }}
            >
              شرح الدرس 📖
            </button>
          </div>

          <div className="game-instruction">
            <div className="level-header-row">
              <strong>{currentAct.title}</strong>
              {currentAct.hint && (
                <button type="button" className="hint-toggle-btn" onClick={() => setShowHint(h => !h)}>
                  {showHint ? 'إخفاء التلميح 💡' : 'هل تحتاج إلى تلميح؟ 💡'}
                </button>
              )}
            </div>
            {currentAct.sceneBadge && (
              <div
                style={{
                  backgroundColor: '#0F172A',
                  color: '#FDE047',
                  padding: '6px 12px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: '800',
                  margin: '8px 0'
                }}
              >
                {currentAct.sceneBadge}
              </div>
            )}
            {currentAct.question && <p style={{ fontWeight: '700' }}>{currentAct.question}</p>}
            {showHint && currentAct.hint && <p className="hint-box-text">{currentAct.hint}</p>}
          </div>

          <div
            style={{
              backgroundColor: '#FEF9C3',
              border: '2px solid #CBD5E1',
              borderRadius: '16px',
              minHeight: '130px',
              padding: '18px',
              marginBottom: '16px',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <div
              style={{
                transform: `translateX(${catX}px)`,
                transition: 'transform 0.35s ease',
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
            >
              {bubbleText && (
                <span
                  style={{
                    background: '#0F172A',
                    color: '#FDE047',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    fontSize: '13px',
                    fontWeight: '800',
                    marginBottom: '6px',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {bubbleText}
                </span>
              )}
              <span style={{ fontSize: '44px' }}>{avatarEmoji}</span>
            </div>
          </div>

          <h3 className="game-subtitle">صندوق اللبنات البرمجية:</h3>
          <div className="direction-buttons">
            {currentAct.blocks.map(blk => (
              <button
                key={blk.id}
                type="button"
                onClick={() => handleAddBlock(blk.id)}
                disabled={isRunning || isSolved}
              >
                {blk.label}
              </button>
            ))}
          </div>

          <div className="commands-box">
            <strong>البرنامج الحالي (اضغط على أي لبنة لحذفها):</strong>
            {seq.length === 0 ? (
              <p>اختر اللبنات أعلاه لتركيب برنامجك خطوة بخطوة.</p>
            ) : (
              <div className="command-list">
                {seq.map((id, idx) => {
                  const found = currentAct.blocks.find(b => b.id === id);
                  return (
                    <button
                      key={`${id}-${idx}`}
                      type="button"
                      className={activeIdx === idx ? 'current-command-step' : ''}
                      disabled={isRunning || isSolved}
                      onClick={() => !isRunning && !isSolved && setSeq(prev => prev.filter((_, i) => i !== idx))}
                    >
                      {idx + 1}. {found ? found.label : id} ✕
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="game-actions">
            <button type="button" className="run-game-btn" onClick={runProgram} disabled={isRunning || isSolved}>
              {isRunning ? 'ينفّذ البرنامج... ⏳' : 'تشغيل البرنامج 🟢'}
            </button>
            <button type="button" className="reset-game-btn" onClick={() => loadActivity(actIdx, true)}>
              إعادة المحاولة ↻
            </button>
          </div>

          {feedback && (
            <div className={`game-message ${isSolved ? 'success-message' : ''}`}>
              {feedback}
            </div>
          )}

          <div className="lesson-explanation">
            <h3>💡 خلاصة النشاط</h3>
            <p>
              التفكير المنطقي يعتمد على ملاحظة الأنماط، واختبار الشروط، ومراجعة التسلسل حتى يعمل البرنامج بدقة.
            </p>
            {allActivitiesCompleted && (
              <button
                type="button"
                className="complete-lesson-btn"
                onClick={() => { clearAllTimers(); onComplete(lesson.title); }}
              >
                أنهيت {lesson.number}، العودة إلى الوحدة ←
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// ألعاب تمهيدية وشرح الموديول الرابع (اصنع مشروعك)
// ==========================================
function ModuleFourLessonOneIntroGame({ onShowExplanation }) {
  const [pickedGoal, setPickedGoal] = useState(null);
  const [pickedStart, setPickedStart] = useState(null);
  const [pickedAction, setPickedAction] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [solved, setSolved] = useState(false);

  const checkPlan = () => {
    if (!pickedGoal || !pickedStart || !pickedAction) {
      setFeedback('اختر عناصر الخطة الثلاثة (الهدف، نقطة البداية، والخطوة التفاعلية) ثم اضغط «تحقق من الخطة».');
      return;
    }

    if (pickedGoal === 'story' && pickedStart === 'flag' && pickedAction === 'move_say') {
      setSolved(true);
      setFeedback('رائع! خطتك واضحة: تبدأ بزر التشغيل 🟢، وتحدد هدف قصة تفاعلية، وتجمع بين الحركة والكلام. التخطيط قبل الكود يوفّر الوقت ويمنع التخبط!');
    } else {
      setFeedback('راجع ربط العناصر: اختر «قصة تفاعلية قصيرة»، و«زر التشغيل 🟢»، و«حركة متبوعة برسالة» لتكوين خطة متكاملة.');
    }
  };

  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>🗺️ لعبة تمهيدية تبرر الدرس: لوحة تخطيط المشروع</h3>
      <p style={{ fontWeight: '700' }}>
        قبل أن نركّب أي لبنات، نرسم خريطة بسيطة للمشروع: اختر (هدف المشروع) + (بداية التشغيل) + (سير الأحداث):
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', margin: '12px 0' }}>
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: '12px', padding: '10px 12px' }}>
          <strong style={{ display: 'block', marginBottom: '6px' }}>1. هدف المشروع:</strong>
          <div className="direction-buttons" style={{ marginBottom: 0 }}>
            <button type="button" disabled={solved} onClick={() => setPickedGoal('story')} style={pickedGoal === 'story' ? { border: '2px solid #0F172A' } : undefined}>
              📖 قصة تفاعلية قصيرة
            </button>
            <button type="button" disabled={solved} onClick={() => setPickedGoal('random')} style={pickedGoal === 'random' ? { border: '2px solid #0F172A' } : undefined}>
              🎲 أزرار عشوائية بلا هدف
            </button>
          </div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: '12px', padding: '10px 12px' }}>
          <strong style={{ display: 'block', marginBottom: '6px' }}>2. متى يبدأ المشروع؟</strong>
          <div className="direction-buttons" style={{ marginBottom: 0 }}>
            <button type="button" disabled={solved} onClick={() => setPickedStart('flag')} style={pickedStart === 'flag' ? { border: '2px solid #0F172A' } : undefined}>
              🟢 عند الضغط على زر التشغيل
            </button>
            <button type="button" disabled={solved} onClick={() => setPickedStart('none')} style={pickedStart === 'none' ? { border: '2px solid #0F172A' } : undefined}>
              ⏸️ دون تحديد أي بداية
            </button>
          </div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: '12px', padding: '10px 12px' }}>
          <strong style={{ display: 'block', marginBottom: '6px' }}>3. ماذا تفعل الشخصية؟</strong>
          <div className="direction-buttons" style={{ marginBottom: 0 }}>
            <button type="button" disabled={solved} onClick={() => setPickedAction('move_say')} style={pickedAction === 'move_say' ? { border: '2px solid #0F172A' } : undefined}>
              🐾 تتحرك للأمام ثم ترحّب 💬
            </button>
            <button type="button" disabled={solved} onClick={() => setPickedAction('silent')} style={pickedAction === 'silent' ? { border: '2px solid #0F172A' } : undefined}>
              😶 تبقى ساكنة تمامًا
            </button>
          </div>
        </div>
      </div>

      <div className="game-actions">
        <button type="button" className="run-game-btn" onClick={checkPlan} disabled={solved}>
          تحقق من الخطة ✓
        </button>
      </div>

      {feedback && (
        <div className={`game-message ${solved ? 'success-message' : ''}`}>
          {feedback}
        </div>
      )}

      {solved && (
        <div style={{ marginTop: '14px' }}>
          <button type="button" className="start-btn-primary" onClick={onShowExplanation}>
            انتقل إلى شرح الدرس ←
          </button>
        </div>
      )}
    </div>
  );
}

function ModuleFourLessonOneExplanation({ onStartActivities, onBackToGame }) {
  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>📖 شرح الدرس: تخطيط المشروع وتصميم الفكرة</h3>
      <ul>
        <li>
          <strong>تحديد الفكرة والهدف:</strong> نسأل أنفسنا أولًا: ماذا يصنع المشروع؟ قصة أم لعبة أم عرضًا تفاعليًا؟
        </li>
        <li>
          <strong>تقسيم المشهد إلى خطوات:</strong> نحدد البداية، ثم الحركة أو التغيير، ثم النتيجة أو الخاتمة قبل تركيب اللبنات.
        </li>
      </ul>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
        <button type="button" className="start-btn-primary" onClick={onStartActivities}>
          فهمت الشرح، ابدأ الأنشطة التطبيقية ←
        </button>
        <button type="button" className="hint-toggle-btn" onClick={onBackToGame}>
          العودة إلى اللعبة التمهيدية
        </button>
      </div>
    </div>
  );
}

function ModuleFourLessonTwoIntroGame({ onShowExplanation }) {
  const [eventChoice, setEventChoice] = useState(null);
  const [responseChoice, setResponseChoice] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [solved, setSolved] = useState(false);

  const testEvent = () => {
    if (!eventChoice || !responseChoice) {
      setFeedback('اختر الحدث والاستجابة المناسبة له ثم اضغط «جرّب التفاعل».');
      return;
    }

    if (eventChoice === 'green_flag' && responseChoice === 'chime_greet') {
      playBroadcastChime();
      setSolved(true);
      setFeedback('ممتاز! ربطت حدث «الضغط على زر التشغيل 🟢» باستجابة واضحة (نغمة افتتاح + رسالة ترحيب). في البرمجة التفاعلية، كل حدث يطلق سلسلة من الأفعال المرتبطة به.');
    } else {
      setFeedback('اختر «الضغط على زر التشغيل 🟢» كحدث، و«نغمة افتتاح + رسالة ترحيب» كاستجابة منطقية.');
    }
  };

  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>🎯 لعبة تمهيدية تبرر الدرس: مختبر ربط الحدث بالفعل</h3>
      <p style={{ fontWeight: '700' }}>
        في المشهد التفاعلي، عندما يقع «الحدث» تنطلق «الاستجابة». اختر الحدث الصحيح ثم الاستجابة المناسبة له:
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', margin: '12px 0' }}>
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: '12px', padding: '10px 12px' }}>
          <strong style={{ display: 'block', marginBottom: '6px' }}>الحدث (Event):</strong>
          <div className="direction-buttons" style={{ marginBottom: 0 }}>
            <button type="button" disabled={solved} onClick={() => setEventChoice('green_flag')} style={eventChoice === 'green_flag' ? { border: '2px solid #0F172A' } : undefined}>
              🟢 الضغط على زر التشغيل
            </button>
            <button type="button" disabled={solved} onClick={() => setEventChoice('no_event')} style={eventChoice === 'no_event' ? { border: '2px solid #0F172A' } : undefined}>
              💤 عدم وقوع أي حدث
            </button>
          </div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: '12px', padding: '10px 12px' }}>
          <strong style={{ display: 'block', marginBottom: '6px' }}>الاستجابة (Action):</strong>
          <div className="direction-buttons" style={{ marginBottom: 0 }}>
            <button type="button" disabled={solved} onClick={() => setResponseChoice('chime_greet')} style={responseChoice === 'chime_greet' ? { border: '2px solid #0F172A' } : undefined}>
              🔔 نغمة افتتاح + 💬 رسالة ترحيب
            </button>
            <button type="button" disabled={solved} onClick={() => setResponseChoice('wrong_action')} style={responseChoice === 'wrong_action' ? { border: '2px solid #0F172A' } : undefined}>
              ❌ إنهاء البرنامج فورًا دون عرض أي شيء
            </button>
          </div>
        </div>
      </div>

      <div className="game-actions">
        <button type="button" className="run-game-btn" onClick={testEvent} disabled={solved}>
          جرّب التفاعل ▶️
        </button>
      </div>

      {feedback && (
        <div className={`game-message ${solved ? 'success-message' : ''}`}>
          {feedback}
        </div>
      )}

      {solved && (
        <div style={{ marginTop: '14px' }}>
          <button type="button" className="start-btn-primary" onClick={onShowExplanation}>
            انتقل إلى شرح الدرس ←
          </button>
        </div>
      )}
    </div>
  );
}

function ModuleFourLessonTwoExplanation({ onStartActivities, onBackToGame }) {
  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>📖 شرح الدرس: بناء المشهد التفاعلي والحدث</h3>
      <ul>
        <li>
          <strong>ما هو الحدث؟</strong> إشارة أو لحظة تبدأ عندها الاستجابة (مثل الضغط على زر التشغيل).
        </li>
        <li>
          <strong>تنسيق المشهد التفاعلي:</strong> نجمع بين الحركة والصوت والكلام بحيث يستجيب المشهد بشكل واضح ومفهوم للمستخدم.
        </li>
      </ul>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
        <button type="button" className="start-btn-primary" onClick={onStartActivities}>
          فهمت الشرح، ابدأ الأنشطة التطبيقية ←
        </button>
        <button type="button" className="hint-toggle-btn" onClick={onBackToGame}>
          العودة إلى اللعبة التمهيدية
        </button>
      </div>
    </div>
  );
}

function ModuleFourLessonThreeIntroGame({ onShowExplanation }) {
  const [hasStart, setHasStart] = useState(true);
  const [hasMovement, setHasMovement] = useState(false);
  const [hasEnding, setHasEnding] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [solved, setSolved] = useState(false);

  const runReadinessCheck = () => {
    if (hasStart && hasMovement && hasEnding) {
      setSolved(true);
      setFeedback('ممتاز! اكتملت عناصر جاهزية المشروع (بداية واضحة + حركة/حدث + خاتمة أو نتيجة). الآن المشروع جاهز للعرض والمشاركة بثقة!');
    } else {
      const missing = [];
      if (!hasStart) missing.push('لبنة البداية 🟢');
      if (!hasMovement) missing.push('خطوة حركة أو تفاعل 🐾');
      if (!hasEnding) missing.push('نتيجة أو خاتمة واضحة 🏆');
      setFeedback(`المشروع غير مكتمل بعد؛ فعّل العناصر الناقصة: ${missing.join(' و ')}.`);
    }
  };

  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>🚀 لعبة تمهيدية تبرر الدرس: فاحص جاهزية المشروع</h3>
      <p style={{ fontWeight: '700' }}>
        قبل نشر أي مشروع، نتحقق من عناصره الأساسية. فعّل العناصر الناقصة ثم اضغط «فحص الجاهزية»:
      </p>

      <div className="direction-buttons">
        <button type="button" disabled={solved} onClick={() => setHasStart(v => !v)} style={hasStart ? { border: '2px solid #0F172A' } : undefined}>
          {hasStart ? '✓ لبنة البداية 🟢' : '+ أضف لبنة البداية 🟢'}
        </button>
        <button type="button" disabled={solved} onClick={() => setHasMovement(v => !v)} style={hasMovement ? { border: '2px solid #0F172A' } : undefined}>
          {hasMovement ? '✓ حركة / تفاعل 🐾' : '+ أضف حركة / تفاعل 🐾'}
        </button>
        <button type="button" disabled={solved} onClick={() => setHasEnding(v => !v)} style={hasEnding ? { border: '2px solid #0F172A' } : undefined}>
          {hasEnding ? '✓ خاتمة أو نتيجة 🏆' : '+ أضف خاتمة أو نتيجة 🏆'}
        </button>
      </div>

      <div className="game-actions">
        <button type="button" className="run-game-btn" onClick={runReadinessCheck} disabled={solved}>
          فحص الجاهزية 🔍
        </button>
      </div>

      {feedback && (
        <div className={`game-message ${solved ? 'success-message' : ''}`}>
          {feedback}
        </div>
      )}

      {solved && (
        <div style={{ marginTop: '14px' }}>
          <button type="button" className="start-btn-primary" onClick={onShowExplanation}>
            انتقل إلى شرح الدرس ←
          </button>
        </div>
      )}
    </div>
  );
}

function ModuleFourLessonThreeExplanation({ onStartActivities, onBackToGame }) {
  return (
    <div className="lesson-explanation" style={{ marginBottom: '18px' }}>
      <h3>📖 شرح الدرس: اختبار المشروع النهائي ونشره</h3>
      <ul>
        <li>
          <strong>اختبار المشروع (Testing):</strong> نشغّل المشروع من البداية ونتحقق من أن كل خطوة تعمل كما خُطّط لها دون أخطاء.
        </li>
        <li>
          <strong>نشر المشروع ومشاركته:</strong> بعد التأكد من وضوح الفكرة وسلامة التنفيذ يصبح مشروعك جاهزًا لعرضه ومشاركته مع الآخرين.
        </li>
      </ul>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
        <button type="button" className="start-btn-primary" onClick={onStartActivities}>
          فهمت الشرح، ابدأ الأنشطة التطبيقية ←
        </button>
        <button type="button" className="hint-toggle-btn" onClick={onBackToGame}>
          العودة إلى اللعبة التمهيدية
        </button>
      </div>
    </div>
  );
}

// ==========================================
// مكون دروس الوحدة الرابعة التفاعلية
// ==========================================
function ModuleFourLessonRunner({ lesson, onBack, onComplete }) {
  const STEP_PX = 44;
  const [stageMode, setStageMode] = useState('puzzle');

  const activities = MODULE_4_ACTIVITIES[lesson.id] || MODULE_4_ACTIVITIES.m4_lesson1;
  const [actIdx, setActIdx] = useState(0);
  const [seq, setSeq] = useState(() =>
    Array.isArray(activities[0]?.initialSeq) ? [...activities[0].initialSeq] : []
  );
  const [catX, setCatX] = useState(0);
  const [avatarEmoji, setAvatarEmoji] = useState('🐱');
  const [bubbleText, setBubbleText] = useState('');
  const [activeIdx, setActiveIdx] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [isSolved, setIsSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const timerRef = useRef(null);
  const nextRef = useRef(null);
  const currentAct = activities[actIdx] || activities[0];
  const allActivitiesCompleted = actIdx === activities.length - 1 && isSolved;

  const clearAllTimers = () => {
    stopArabicSpeech();
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (nextRef.current) {
      clearTimeout(nextRef.current);
      nextRef.current = null;
    }
  };

  useEffect(() => () => clearAllTimers(), []);

  const loadActivity = (idx, resetMsg = false) => {
    clearAllTimers();
    const safeIdx = Math.max(0, Math.min(idx, activities.length - 1));
    const targetAct = activities[safeIdx];
    setActIdx(safeIdx);
    setSeq(Array.isArray(targetAct.initialSeq) ? [...targetAct.initialSeq] : []);
    setCatX(0);
    setAvatarEmoji('🐱');
    setBubbleText('');
    setActiveIdx(null);
    setIsRunning(false);
    setFeedback(resetMsg ? 'تمت إعادة ضبط النشاط، يمكنك البدء من جديد.' : '');
    setIsSolved(false);
    setShowHint(false);
  };

  const handleAddBlock = (id) => {
    if (isRunning || isSolved) return;
    if (currentAct.isFixMode && id === 'flag') {
      setSeq(prev => ['flag', ...prev.filter(item => item !== 'flag')]);
    } else {
      setSeq(prev => [...prev, id]);
    }
    setFeedback('');
  };

  const runProgram = () => {
    if (isRunning || isSolved) return;
    if (seq.length === 0) {
      setFeedback('اختر بعض اللبنات أولًا ثم اضغط على «تشغيل البرنامج 🟢».');
      return;
    }
    if (seq[0] !== 'flag') {
      setBubbleText('أين زر البداية؟ 🟢');
      setFeedback('لم يبدأ البرنامج لأن اللبنة الأولى ليست «زر تشغيل البرنامج (العلم الأخضر) 🟢».');
      return;
    }

    clearAllTimers();
    setIsRunning(true);
    setCatX(0);
    setAvatarEmoji('🐱');
    setBubbleText('');
    setActiveIdx(0);
    setFeedback('ينفّذ المشروع اللبنات خطوة بخطوة...');

    let step = 0;
    let x = 0;

    const executeBlock = (blockId, index) => {
      setActiveIdx(index);
      if (blockId === 'flag') {
        setBubbleText('بدأ التشغيل! 🟢');
      } else if (blockId === 'move') {
        x = Math.max(x - STEP_PX, -(STEP_PX * 6));
        setCatX(x);
        setBubbleText('تحركت خطوة للأمام 🐾');
      } else if (blockId === 'chime') {
        playBroadcastChime();
        setBubbleText('نغمة افتتاح المشهد 🔔');
      } else if (blockId === 'meow') {
        playMeowSound();
        setBubbleText('مياو! 🔊');
      } else if (blockId === 'celebrate') {
        setAvatarEmoji('🥳');
        setBubbleText('احتفال بالنجاح! 🥳');
      } else if (blockId === 'say_story') {
        const text = 'أهلًا بكم في قصتي التفاعلية!';
        setBubbleText(`${text} 💬`);
        speakTeenOrChildArabic(text);
      } else if (blockId === 'say_launch') {
        const text = 'مشروعي جاهز للعرض!';
        setBubbleText(`${text} 💬`);
        speakTeenOrChildArabic(text);
      }
    };

    executeBlock(seq[0], 0);
    step = 1;

    timerRef.current = setInterval(() => {
      if (step >= seq.length) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setActiveIdx(null);
        setIsRunning(false);

        if (currentAct.validate(seq)) {
          setIsSolved(true);
          if (actIdx < activities.length - 1) {
            setFeedback(`${currentAct.successMsg} يجري الانتقال إلى النشاط التالي...`);
            nextRef.current = setTimeout(() => loadActivity(actIdx + 1, false), 1800);
          } else {
            setFeedback(`${currentAct.successMsg} يمكنك الآن إنهاء الدرس والعودة إلى الوحدة 🎉`);
          }
        } else {
          setFeedback('نُفّذ الكود الحالي، لكنه يحتاج إلى إكمال اللبنات أو ترتيبها المطلوب في هذا النشاط. راجع التلميح وحاول مرة أخرى.');
        }
        return;
      }

      executeBlock(seq[step], step);
      step += 1;
    }, 1500);
  };

  return (
    <div className="page-card">
      <button type="button" className="back-link" onClick={() => { clearAllTimers(); onBack(); }}>
        ← العودة إلى الوحدة
      </button>

      <div className="lesson-heading">
        <div style={{ marginTop: '6px' }}>
          <span className="lesson-number">{lesson.number}</span>
        </div>
        <LessonBannerHeader title={`${lesson.icon} ${lesson.title}`} />
        <p style={{ marginTop: '8px', textAlign: 'center' }}>
          {lesson.subtitle}
        </p>
      </div>

      {lesson.id === 'm4_lesson1' && stageMode === 'puzzle' && (
        <ModuleFourLessonOneIntroGame onShowExplanation={() => setStageMode('explanation')} />
      )}
      {lesson.id === 'm4_lesson1' && stageMode === 'explanation' && (
        <ModuleFourLessonOneExplanation
          onStartActivities={() => { setStageMode('activities'); loadActivity(0, false); }}
          onBackToGame={() => setStageMode('puzzle')}
        />
      )}

      {lesson.id === 'm4_lesson2' && stageMode === 'puzzle' && (
        <ModuleFourLessonTwoIntroGame onShowExplanation={() => setStageMode('explanation')} />
      )}
      {lesson.id === 'm4_lesson2' && stageMode === 'explanation' && (
        <ModuleFourLessonTwoExplanation
          onStartActivities={() => { setStageMode('activities'); loadActivity(0, false); }}
          onBackToGame={() => setStageMode('puzzle')}
        />
      )}

      {lesson.id === 'm4_lesson3' && stageMode === 'puzzle' && (
        <ModuleFourLessonThreeIntroGame onShowExplanation={() => setStageMode('explanation')} />
      )}
      {lesson.id === 'm4_lesson3' && stageMode === 'explanation' && (
        <ModuleFourLessonThreeExplanation
          onStartActivities={() => { setStageMode('activities'); loadActivity(0, false); }}
          onBackToGame={() => setStageMode('puzzle')}
        />
      )}

      {stageMode === 'activities' && (
        <div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
            <button
              type="button"
              className="hint-toggle-btn"
              onClick={() => { clearAllTimers(); setStageMode('puzzle'); }}
            >
              اللعبة التمهيدية
            </button>
            <button
              type="button"
              className="hint-toggle-btn"
              onClick={() => { clearAllTimers(); setStageMode('explanation'); }}
            >
              شرح الدرس 📖
            </button>
          </div>

          <div className="game-instruction">
            <div className="level-header-row">
              <strong>{currentAct.title}</strong>
              {currentAct.hint && (
                <button type="button" className="hint-toggle-btn" onClick={() => setShowHint(h => !h)}>
                  {showHint ? 'إخفاء التلميح 💡' : 'هل تحتاج إلى تلميح؟ 💡'}
                </button>
              )}
            </div>
            {currentAct.sceneBadge && (
              <div
                style={{
                  backgroundColor: '#0F172A',
                  color: '#FDE047',
                  padding: '6px 12px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: '800',
                  margin: '8px 0'
                }}
              >
                {currentAct.sceneBadge}
              </div>
            )}
            {currentAct.question && <p style={{ fontWeight: '700' }}>{currentAct.question}</p>}
            {showHint && currentAct.hint && <p className="hint-box-text">{currentAct.hint}</p>}
          </div>

          <div
            style={{
              backgroundColor: '#FEF9C3',
              border: '2px solid #CBD5E1',
              borderRadius: '16px',
              minHeight: '130px',
              padding: '18px',
              marginBottom: '16px',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <div
              style={{
                transform: `translateX(${catX}px)`,
                transition: 'transform 0.35s ease',
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
            >
              {bubbleText && (
                <span
                  style={{
                    background: '#0F172A',
                    color: '#FDE047',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    fontSize: '13px',
                    fontWeight: '800',
                    marginBottom: '6px',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {bubbleText}
                </span>
              )}
              <span style={{ fontSize: '44px' }}>{avatarEmoji}</span>
            </div>
          </div>

          <h3 className="game-subtitle">صندوق اللبنات البرمجية:</h3>
          <div className="direction-buttons">
            {currentAct.blocks.map(blk => (
              <button
                key={blk.id}
                type="button"
                onClick={() => handleAddBlock(blk.id)}
                disabled={isRunning || isSolved}
              >
                {blk.label}
              </button>
            ))}
          </div>

          <div className="commands-box">
            <strong>البرنامج الحالي (اضغط على أي لبنة لحذفها):</strong>
            {seq.length === 0 ? (
              <p>اختر اللبنات أعلاه لتركيب برنامجك خطوة بخطوة.</p>
            ) : (
              <div className="command-list">
                {seq.map((id, idx) => {
                  const found = currentAct.blocks.find(b => b.id === id);
                  return (
                    <button
                      key={`${id}-${idx}`}
                      type="button"
                      className={activeIdx === idx ? 'current-command-step' : ''}
                      disabled={isRunning || isSolved}
                      onClick={() => !isRunning && !isSolved && setSeq(prev => prev.filter((_, i) => i !== idx))}
                    >
                      {idx + 1}. {found ? found.label : id} ✕
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="game-actions">
            <button type="button" className="run-game-btn" onClick={runProgram} disabled={isRunning || isSolved}>
              {isRunning ? 'ينفّذ المشروع... ⏳' : 'تشغيل البرنامج 🟢'}
            </button>
            <button type="button" className="reset-game-btn" onClick={() => loadActivity(actIdx, true)}>
              إعادة المحاولة ↻
            </button>
          </div>

          {feedback && (
            <div className={`game-message ${isSolved ? 'success-message' : ''}`}>
              {feedback}
            </div>
          )}

          <div className="lesson-explanation">
            <h3>💡 خلاصة النشاط</h3>
            <p>
              المشروع الناجح يبدأ بخطة واضحة، ويربط الأحداث بالاستجابات المنطقية، ويُختبر قبل عرضه.
            </p>
            {allActivitiesCompleted && (
              <button
                type="button"
                className="complete-lesson-btn"
                onClick={() => { clearAllTimers(); onComplete(lesson.title); }}
              >
                أنهيت {lesson.number}، العودة إلى الوحدة ←
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// مكون قسم التطبيقات والامتحانات التفاعلية
// ==========================================
function ExamsAndPracticeSection({ isLoggedIn, onRequireAuth, passedExams, onPassExam }) {
  const [activeTab, setActiveTab] = useState('exams');
  const [selectedExamId, setSelectedExamId] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [pickedOptId, setPickedOptId] = useState(null);
  const [score, setScore] = useState(0);
  const [examFinished, setExamFinished] = useState(false);

  const [selectedPracId, setSelectedPracId] = useState(null);
  const [pracSeq, setPracSeq] = useState([]);
  const [pracCatX, setPracCatX] = useState(0);
  const [pracAvatar, setPracAvatar] = useState('🐱');
  const [pracBubble, setPracBubble] = useState('');
  const [pracVoiceStatus, setPracVoiceStatus] = useState('');
  const [pracActiveIdx, setPracActiveIdx] = useState(null);
  const [pracRunning, setPracRunning] = useState(false);
  const [pracFeedback, setPracFeedback] = useState('');
  const [pracSolved, setPracSolved] = useState(false);
  const [pracShowHint, setPracShowHint] = useState(false);

  const pracTimerRef = useRef(null);

  const clearPracTimer = () => {
    stopArabicSpeech();
    if (pracTimerRef.current) {
      clearInterval(pracTimerRef.current);
      pracTimerRef.current = null;
    }
  };

  useEffect(() => () => clearPracTimer(), []);

  const openExam = (examId) => {
    if (!isLoggedIn) {
      onRequireAuth('exams');
      return;
    }
    setSelectedExamId(examId);
    setQIndex(0);
    setPickedOptId(null);
    setScore(0);
    setExamFinished(false);
  };

  const openPractical = (prac) => {
    if (!isLoggedIn) {
      onRequireAuth('exams');
      return;
    }
    clearPracTimer();
    setSelectedPracId(prac.id);
    setPracSeq(Array.isArray(prac.initialSeq) ? [...prac.initialSeq] : []);
    setPracCatX(0);
    setPracAvatar('🐱');
    setPracBubble('');
    setPracVoiceStatus('');
    setPracActiveIdx(null);
    setPracRunning(false);
    setPracFeedback('');
    setPracSolved(false);
    setPracShowHint(false);
  };

  const selectedExam = EXAMS_BANK.find(e => e.id === selectedExamId);
  const selectedPrac = PRACTICAL_CHALLENGES.find(p => p.id === selectedPracId);

  const handleSelectOption = (opt) => {
    if (pickedOptId !== null || !selectedExam) return;
    setPickedOptId(opt.id);
    if (opt.correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (!selectedExam) return;
    if (qIndex < selectedExam.questions.length - 1) {
      setQIndex(prev => prev + 1);
      setPickedOptId(null);
    } else {
      setExamFinished(true);
      if (score >= 2) {
        onPassExam(selectedExam.title);
      }
    }
  };

  const handleAddPracBlock = (id) => {
    if (pracRunning || pracSolved || !selectedPrac) return;
    if (selectedPrac.isFixMode && id === 'flag') {
      setPracSeq(prev => ['flag', ...prev.filter(item => item !== 'flag')]);
    } else {
      setPracSeq(prev => [...prev, id]);
    }
    setPracFeedback('');
  };

  const runPracticalProgram = () => {
    if (!selectedPrac || pracRunning || pracSolved) return;
    if (pracSeq.length === 0) {
      setPracFeedback('اختر بعض اللبنات أولًا ثم اضغط على «تشغيل البرنامج 🟢».');
      return;
    }
    if (pracSeq[0] !== 'flag') {
      setPracBubble('أين زر البداية؟ 🟢');
      setPracFeedback('لم يبدأ البرنامج لأن اللبنة الأولى ليست «زر تشغيل البرنامج (العلم الأخضر) 🟢».');
      return;
    }

    clearPracTimer();
    setPracRunning(true);
    setPracCatX(0);
    setPracAvatar('🐱');
    setPracBubble('');
    setPracVoiceStatus('');
    setPracActiveIdx(0);
    setPracFeedback('ينفّذ البرنامج اللبنات خطوة بخطوة...');

    let step = 0;
    let x = 0;

    const execStep = (blockId, idx) => {
      setPracActiveIdx(idx);
      if (blockId === 'flag') {
        setPracBubble('بدأ التشغيل! 🟢');
        setPracVoiceStatus('');
      } else if (blockId === 'move') {
        x = Math.max(x - 46, -230);
        setPracCatX(x);
        setPracBubble('تحركت خطوة للأمام 🐾');
      } else if (blockId === 'meow') {
        playMeowSound();
        setPracBubble('مياو! 🔊');
        setPracVoiceStatus('🔊 صوت مياو');
      } else if (blockId === 'celebrate') {
        setPracAvatar('🥳');
        setPracBubble('احتفال بالنجاح! 🥳');
      } else if (blockId === 'say_challenge') {
        const text = 'مستعد للتحدي!';
        setPracBubble(`💬 ${text}`);
        setPracVoiceStatus(`🔊 جاري نطق: ${text}`);
        speakTeenOrChildArabic(text);
      }
    };

    execStep(pracSeq[0], 0);
    step = 1;

    pracTimerRef.current = setInterval(() => {
      if (step >= pracSeq.length) {
        clearPracTimer();
        setPracActiveIdx(null);
        setPracRunning(false);

        if (selectedPrac.validate(pracSeq)) {
          setPracSolved(true);
          setPracFeedback(selectedPrac.successMsg);
          onPassExam(selectedPrac.title);
        } else {
          setPracFeedback('نُفّذ البرنامج الحالي، لكنه يحتاج إلى إكمال المطلوب أو تعديل الترتيب. راجع التلميح وحاول مرة أخرى.');
        }
        return;
      }

      execStep(pracSeq[step], step);
      step += 1;
    }, 1250);
  };

  if (selectedExam) {
    const currentQ = selectedExam.questions[qIndex];
    const pickedObj = currentQ.options.find(o => o.id === pickedOptId);
    const passed = score >= 2;

    return (
      <div className="page-card">
        <button
          type="button"
          className="back-link"
          onClick={() => setSelectedExamId(null)}
        >
          ← العودة إلى التطبيقات والامتحانات
        </button>

        <div className="lesson-heading">
          <div style={{ marginTop: '6px' }}>
            <span className="lesson-number">{selectedExam.badge}</span>
          </div>
          <LessonBannerHeader title={selectedExam.title} />
        </div>

        {!examFinished ? (
          <div>
            <div className="game-instruction">
              <div className="level-header-row">
                <strong>السؤال {qIndex + 1} من {selectedExam.questions.length}</strong>
                <span style={{ fontWeight: '800', color: '#0F172A' }}>النقاط الحالية: {score}</span>
              </div>
              <p style={{ fontWeight: '800', fontSize: '16px', marginTop: '8px' }}>{currentQ.q}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
              {currentQ.options.map(opt => {
                let bg = '#F8FAFC';
                let border = '2px solid #CBD5E1';
                if (pickedOptId !== null) {
                  if (opt.correct) {
                    bg = '#DCFCE7';
                    border = '2px solid #16A34A';
                  } else if (opt.id === pickedOptId) {
                    bg = '#FEE2E2';
                    border = '2px solid #DC2626';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={pickedOptId !== null}
                    onClick={() => handleSelectOption(opt)}
                    style={{
                      textAlign: 'right',
                      backgroundColor: bg,
                      color: '#0F172A',
                      border,
                      borderRadius: '12px',
                      padding: '12px 16px',
                      fontWeight: '700',
                      fontSize: '15px',
                      cursor: pickedOptId !== null ? 'default' : 'pointer'
                    }}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>

            {pickedOptId !== null && (
              <div className="lesson-explanation">
                <h4>{pickedObj?.correct ? 'إجابة صحيحة! أحسنت 🌟' : 'إجابة غير صحيحة 💡'}</h4>
                <p>{currentQ.explanation}</p>
                <button
                  type="button"
                  className="start-btn-primary"
                  style={{ marginTop: '10px' }}
                  onClick={handleNextQuestion}
                >
                  {qIndex < selectedExam.questions.length - 1 ? 'السؤال التالي ←' : 'عرض النتيجة النهائية 🏆'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="lesson-explanation" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '46px', marginBottom: '8px' }}>{passed ? '🏆🎉' : '💪📘'}</div>
            <h3>{passed ? 'مبارك! اجتزت الاختبار بنجاح' : 'محاولة جيدة! راجع الدروس وحاول مجددًا'}</h3>
            <p style={{ fontSize: '18px', fontWeight: '900', color: '#0F172A' }}>
              نتيجتك: {score} من {selectedExam.questions.length}
            </p>
            {passed && (
              <p style={{ color: '#15803D', fontWeight: '800' }}>
                ✓ تم تسجيل هذا الاختبار ضمن إنجازاتك في صفحة «حسابي».
              </p>
            )}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
              <button
                type="button"
                className="run-game-btn"
                onClick={() => openExam(selectedExam.id)}
              >
                إعادة الاختبار ↻
              </button>
              <button
                type="button"
                className="reset-game-btn"
                onClick={() => setSelectedExamId(null)}
              >
                العودة لقائمة الامتحانات
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (selectedPrac) {
    return (
      <div className="page-card">
        <button
          type="button"
          className="back-link"
          onClick={() => { clearPracTimer(); setSelectedPracId(null); }}
        >
          ← العودة إلى التطبيقات والامتحانات
        </button>

        <div className="lesson-heading">
          <div style={{ marginTop: '6px' }}>
            <span className="lesson-number">{selectedPrac.badge}</span>
          </div>
          <LessonBannerHeader title={selectedPrac.title} />
        </div>

        <div className="game-instruction">
          <div className="level-header-row">
            <strong>المطلوب تنفيذه:</strong>
            <button type="button" className="hint-toggle-btn" onClick={() => setPracShowHint(h => !h)}>
              {pracShowHint ? 'إخفاء التلميح 💡' : 'هل تحتاج إلى تلميح؟ 💡'}
            </button>
          </div>
          <p style={{ fontWeight: '700' }}>{selectedPrac.goal}</p>
          {pracShowHint && <p className="hint-box-text">{selectedPrac.hint}</p>}
        </div>

        <div
          style={{
            backgroundColor: '#FEF9C3',
            border: '2px solid #CBD5E1',
            borderRadius: '16px',
            minHeight: '130px',
            padding: '18px',
            marginBottom: '16px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap'
          }}
        >
          <div
            style={{
              transform: `translateX(${pracCatX}px)`,
              transition: 'transform 0.35s ease',
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            {pracBubble && (
              <span
                style={{
                  background: '#0F172A',
                  color: '#FDE047',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '13px',
                  fontWeight: '800',
                  marginBottom: '6px',
                  whiteSpace: 'nowrap'
                }}
              >
                {pracBubble}
              </span>
            )}
            <span style={{ fontSize: '44px' }}>{pracAvatar}</span>
          </div>

          {pracVoiceStatus && (
            <div
              style={{
                backgroundColor: '#0F172A',
                color: '#FDE047',
                padding: '6px 14px',
                borderRadius: '12px',
                fontSize: '13px',
                fontWeight: '800'
              }}
            >
              {pracVoiceStatus}
            </div>
          )}
        </div>

        <h3 className="game-subtitle">صندوق اللبنات البرمجية:</h3>
        <div className="direction-buttons">
          {selectedPrac.blocks.map(blk => (
            <button
              key={blk.id}
              type="button"
              onClick={() => handleAddPracBlock(blk.id)}
              disabled={pracRunning || pracSolved}
            >
              {blk.label}
            </button>
          ))}
        </div>

        <div className="commands-box">
          <strong>البرنامج الحالي (اضغط على أي لبنة لحذفها):</strong>
          {pracSeq.length === 0 ? (
            <p>اختر اللبنات أعلاه لتركيب برنامجك خطوة بخطوة.</p>
          ) : (
            <div className="command-list">
              {pracSeq.map((id, idx) => {
                const found = selectedPrac.blocks.find(b => b.id === id);
                return (
                  <button
                    key={`${id}-${idx}`}
                    type="button"
                    className={pracActiveIdx === idx ? 'current-command-step' : ''}
                    disabled={pracRunning || pracSolved}
                    onClick={() => !pracRunning && !pracSolved && setPracSeq(prev => prev.filter((_, i) => i !== idx))}
                  >
                    {idx + 1}. {found ? found.label : id} ✕
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="game-actions">
          <button type="button" className="run-game-btn" onClick={runPracticalProgram} disabled={pracRunning || pracSolved}>
            {pracRunning ? 'ينفّذ البرنامج... ⏳' : 'تشغيل البرنامج 🟢'}
          </button>
          <button type="button" className="reset-game-btn" onClick={() => openPractical(selectedPrac)}>
            إعادة المحاولة ↻
          </button>
        </div>

        {pracFeedback && (
          <div className={`game-message ${pracSolved ? 'success-message' : ''}`}>
            {pracFeedback}
          </div>
        )}

        {pracSolved && (
          <div style={{ marginTop: '14px' }}>
            <button
              type="button"
              className="complete-lesson-btn"
              onClick={() => { clearPracTimer(); setSelectedPracId(null); }}
            >
              أتممت التطبيق العملي، العودة للقائمة ←
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="page-card">
      <div className="modules-intro">
        <h2>التطبيقات والامتحانات التفاعلية 📝</h2>
        <p>اختبر فهمك في كل وحدة وطبّق ما تعلمته عمليًا بأسلوب ممتع ومباشر.</p>
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <button
          type="button"
          className="start-btn"
          style={{
            backgroundColor: activeTab === 'exams' ? '#0F172A' : '#F1F5F9',
            color: activeTab === 'exams' ? '#FDE047' : '#0F172A'
          }}
          onClick={() => setActiveTab('exams')}
        >
          الامتحانات التفاعلية ({EXAMS_BANK.length}) 🏆
        </button>

        <button
          type="button"
          className="start-btn"
          style={{
            backgroundColor: activeTab === 'practical' ? '#0F172A' : '#F1F5F9',
            color: activeTab === 'practical' ? '#FDE047' : '#0F172A'
          }}
          onClick={() => setActiveTab('practical')}
        >
          التطبيقات العملية ({PRACTICAL_CHALLENGES.length}) 🎮
        </button>
      </div>

      {activeTab === 'exams' && (
        <div className="grid-cards">
          {EXAMS_BANK.map(exam => {
            const isPassed = passedExams?.includes(exam.title);
            return (
              <div
                key={exam.id}
                className="card-item"
                style={{ borderRightColor: exam.accentColor }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    backgroundColor: '#F1F5F9',
                    color: '#0F172A',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: '800',
                    marginBottom: '8px'
                  }}
                >
                  {exam.badge} {isPassed ? '• مجتاز ✓' : ''}
                </span>
                <h3>{exam.title}</h3>
                <p>{exam.description}</p>
                <br />
                <button
                  type="button"
                  className="start-btn"
                  onClick={() => openExam(exam.id)}
                >
                  {isPassed ? 'أعد الاختبار' : 'ابدأ الاختبار'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'practical' && (
        <div className="grid-cards">
          {PRACTICAL_CHALLENGES.map(prac => {
            const isDone = passedExams?.includes(prac.title);
            return (
              <div
                key={prac.id}
                className="card-item"
                style={{ borderRightColor: '#38BDF8' }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    backgroundColor: '#E0F2FE',
                    color: '#0F172A',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: '800',
                    marginBottom: '8px'
                  }}
                >
                  {prac.badge} {isDone ? '• مكتمل ✓' : ''}
                </span>
                <h3>{prac.title}</h3>
                <br />
                <button
                  type="button"
                  className="start-btn"
                  style={{ backgroundColor: '#38BDF8', color: '#0F172A' }}
                  onClick={() => openPractical(prac)}
                >
                  {isDone ? 'أعد التطبيق العملي' : 'افتح التحدي'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ==========================================
// التطبيق الرئيسي App
// ==========================================
function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [pendingPage, setPendingPage] = useState('');
  const [statusNotice, setStatusNotice] = useState('');

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    try {
      return localStorage.getItem('khotwet_logged_in') === 'true';
    } catch {
      return false;
    }
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [studentProfile, setStudentProfile] = useState(() => {
    const defaultProfile = {
      name: '',
      email: '',
      level: 'مبرمج مبتدئ بكل خطوة',
      completedLessons: [
        'مقدمة في لغة Scratch والألوان',
        'تعرف على الواجهة البرمجية'
      ],
      passedExams: ['اختبار الأساسيات البرمجية البصرية']
    };

    try {
      const savedData = localStorage.getItem('khotwet_student_data');
      if (savedData) {
        const parsed = JSON.parse(savedData);
        if (parsed && typeof parsed === 'object') {
          return {
            ...defaultProfile,
            ...parsed,
            completedLessons: Array.isArray(parsed.completedLessons)
              ? parsed.completedLessons
              : defaultProfile.completedLessons,
            passedExams: Array.isArray(parsed.passedExams)
              ? parsed.passedExams
              : defaultProfile.passedExams
          };
        }
      }
    } catch {
      // تجاهل أي خطأ في التخزين المحلي
    }

    return defaultProfile;
  });

  useEffect(() => {
    try {
      if (isLoggedIn) {
        localStorage.setItem('khotwet_logged_in', 'true');
        localStorage.setItem('khotwet_student_data', JSON.stringify(studentProfile));
      } else {
        localStorage.removeItem('khotwet_logged_in');
        localStorage.removeItem('khotwet_student_data');
      }
    } catch {
      // تجاهل أي خطأ في التخزين المحلي
    }
  }, [isLoggedIn, studentProfile]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();

    if (formData.name && formData.email && formData.password) {
      const updatedProfile = {
        ...studentProfile,
        name: formData.name,
        email: formData.email
      };

      setStudentProfile(updatedProfile);
      setIsLoggedIn(true);
      setShowLoginPrompt(false);
      setStatusNotice('');
      setCurrentPage(pendingPage || 'profile');
      setPendingPage('');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setFormData({ name: '', email: '', password: '' });
    setStatusNotice('');
    setCurrentPage('home');
    setPendingPage('');
  };

  const handleActionRequireAuth = (actionType, destination = '') => {
    if (!isLoggedIn) {
      setPendingPage(destination);
      setShowLoginPrompt(true);
    } else if (destination) {
      setStatusNotice('');
      setCurrentPage(destination);
    } else {
      setStatusNotice(`قسم «${actionType}» قيد التجهيز حاليًا.`);
    }
  };

  const completeLesson = (lessonTitle, returnPage = 'module1') => {
    setStudentProfile(prev => {
      const lessons = Array.isArray(prev.completedLessons)
        ? prev.completedLessons
        : [];

      return {
        ...prev,
        completedLessons: lessons.includes(lessonTitle)
          ? lessons
          : [...lessons, lessonTitle]
      };
    });

    setStatusNotice('');
    setCurrentPage(returnPage);
  };

  const recordPassedExam = (examTitle) => {
    setStudentProfile(prev => {
      const exams = Array.isArray(prev.passedExams) ? prev.passedExams : [];
      return {
        ...prev,
        passedExams: exams.includes(examTitle) ? exams : [...exams, examTitle]
      };
    });
  };

  const activeModuleTwoLesson = MODULE_2_LESSONS.find(item => item.id === currentPage);
  const activeModuleThreeLesson = MODULE_3_LESSONS.find(item => item.id === currentPage);
  const activeModuleFourLesson = MODULE_4_LESSONS.find(item => item.id === currentPage);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand-wrapper">
          <div className="cube-icon-box">
            <svg viewBox="0 0 100 100" width="100%" height="100%">
              <polygon points="30,35 50,25 50,50 30,60" fill="#38BDF8" stroke="#0F172A" strokeWidth="4"/>
              <polygon points="10,45 30,35 30,60 10,70" fill="#0284C7" stroke="#0F172A" strokeWidth="4"/>
              <polygon points="30,20 50,25 30,35 10,30" fill="#7DD3FC" stroke="#0F172A" strokeWidth="4"/>
              <polygon points="50,65 70,55 70,80 50,90" fill="#FDE047" stroke="#0F172A" strokeWidth="4"/>
              <polygon points="30,75 50,65 50,90 30,100" fill="#CA8A04" stroke="#0F172A" strokeWidth="4"/>
              <polygon points="50,50 70,55 50,65 30,60" fill="#FEF08A" stroke="#0F172A" strokeWidth="4"/>
              <polygon points="70,15 90,5 90,30 70,40" fill="#F97316" stroke="#0F172A" strokeWidth="4"/>
              <polygon points="50,25 70,15 70,40 50,50" fill="#EA580C" stroke="#0F172A" strokeWidth="4"/>
              <polygon points="70,0 90,5 70,15 50,10" fill="#FB923C" stroke="#0F172A" strokeWidth="4"/>
            </svg>
          </div>

          <div className="logo-container">
            <h1>خطوة كود <span className="english-title">| Khotwet Code</span></h1>
            <p>كل فكرة تبدأ بخطوة، وكل خطوة تبني مبرمجًا ✨</p>
          </div>
        </div>

        <div className="nav-links">
          <button
            className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => {
              setCurrentPage('home');
              setShowLoginPrompt(false);
              setStatusNotice('');
            }}
          >
            الرئيسية
          </button>

          <button
            className={`nav-btn ${
              [
                'modules',
                'module1', 'lesson1', 'lesson2', 'lesson3',
                'module2', 'm2_lesson1', 'm2_lesson2', 'm2_lesson3',
                'module3', 'm3_lesson1', 'm3_lesson2', 'm3_lesson3',
                'module4', 'm4_lesson1', 'm4_lesson2', 'm4_lesson3'
              ].includes(currentPage)
                ? 'active'
                : ''
            }`}
            onClick={() => {
              setCurrentPage('modules');
              setShowLoginPrompt(false);
              setStatusNotice('');
            }}
          >
            الموديولات
          </button>

          <button
            className={`nav-btn ${currentPage === 'exams' ? 'active' : ''}`}
            onClick={() => {
              setCurrentPage('exams');
              setShowLoginPrompt(false);
              setStatusNotice('');
            }}
          >
            التطبيقات والامتحانات
          </button>

          <button
            className={`nav-btn ${currentPage === 'profile' ? 'active' : ''}`}
            onClick={() => {
              setCurrentPage('profile');
              setShowLoginPrompt(false);
              setStatusNotice('');
              setPendingPage('profile');
            }}
          >
            حسابي
          </button>
        </div>
      </nav>

      <div className="main-container">
        {showLoginPrompt && !isLoggedIn && (
          <div className="login-card">
            <h2 style={{ color: 'var(--primary-navy)', marginBottom: '8px' }}>
              تسجيل دخول الطالب 🔒
            </h2>

            <p style={{ color: '#64748B', fontSize: '14px', marginBottom: '20px' }}>
              أدخل بياناتك لتتمكن من دخول الدروس وحفظ تقدمك في حسابك.
            </p>

            <form onSubmit={handleLoginSubmit}>
              <div className="login-group">
                <label>الاسم الكامل:</label>
                <input
                  type="text"
                  name="name"
                  placeholder="أدخل اسمك..."
                  value={formData.name}
                  onChange={handleInputChange}
                  className="login-input"
                  required
                />
              </div>

              <div className="login-group">
                <label>البريد الإلكتروني:</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@mail.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="login-input"
                  required
                />
              </div>

              <div className="login-group">
                <label>كلمة المرور:</label>
                <input
                  type="password"
                  name="password"
                  placeholder="********"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="login-input"
                  required
                />
              </div>

              <button type="submit" className="start-btn-primary login-submit">
                تسجيل الدخول ومتابعة 🚀
              </button>

              <button
                type="button"
                className="cancel-login-btn"
                onClick={() => {
                  setShowLoginPrompt(false);
                  setPendingPage('');
                }}
              >
                إلغاء
              </button>
            </form>
          </div>
        )}

        {!showLoginPrompt && currentPage === 'home' && (
          <div>
            <div className="hero-section-new">
              <h2 className="hero-title">أنت لا تتعلم كودًا فحسب… بل تصنع المستقبل!</h2>
              <p className="hero-description">
                ابدأ رحلتك في عالم البرمجة، فكّر، جرّب، واجعل أفكارك تتحول إلى واقع.
              </p>

              <div className="interactive-graphic-box">
                <div style={{ fontSize: '28px' }}>💻 🤖 🧩</div>
                <p style={{ fontSize: '13px', color: '#FDE047', fontWeight: 'bold' }}>
                  أهلًا بك في عالم خطوة كود - كل فكرة تبدأ بخطوة
                </p>
              </div>

              <button className="start-btn-primary" onClick={() => setCurrentPage('modules')}>
                ابدأ رحلتك ←
              </button>
            </div>

            <div className="page-card">
              <h3 className="features-heading">لماذا تتعلم مع خطوة كود؟</h3>

              <div className="features-grid">
                <div className="feature-card-item card-blue">
                  <div className="feature-title-row">
                    <h3>فكّر</h3>
                    <span className="feature-icon-circle">🧠</span>
                  </div>
                  <p>تعلّم التفكير المنطقي.</p>
                </div>

                <div className="feature-card-item card-pink">
                  <div className="feature-title-row">
                    <h3>حلّ</h3>
                    <span className="feature-icon-circle">🪜</span>
                  </div>
                  <p>خطوات صغيرة وسهلة.</p>
                </div>

                <div className="feature-card-item card-yellow">
                  <div className="feature-title-row">
                    <h3>تعلّم</h3>
                    <span className="feature-icon-circle">🎮</span>
                  </div>
                  <p>تطبيقات وألعاب تفاعلية.</p>
                </div>

                <div className="feature-card-item card-green">
                  <div className="feature-title-row">
                    <h3>ابتكر</h3>
                    <span className="feature-icon-circle">🚀</span>
                  </div>
                  <p>مشروعات تساعدك على بدء طريقك في البرمجة.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {!showLoginPrompt && currentPage === 'modules' && (
          <div className="page-card">
            <div className="modules-intro">
              <h2>كل خطوة تتعلمها تفتح لك عالمًا جديدًا من الإمكانيات.</h2>
              <p>ابدأ رحلتك، اكتشف قدراتك، وحوّل أفكارك إلى واقع.</p>
            </div>

            {statusNotice && (
              <div className="game-message" style={{ marginBottom: '16px' }}>
                {statusNotice}
              </div>
            )}

            <div className="grid-cards">
              <div className="card-item" style={{ borderRightColor: '#38BDF8' }}>
                <h3>الموديول الأول: اكتشف عالم البرمجة 🌐</h3>
                <p>مقدمة مبسطة وممتعة للتعرف على مفهوم البرمجة وبيئة Scratch.</p>
                <br />
                <button
                  className="start-btn"
                  onClick={() => handleActionRequireAuth('الموديول الأول', 'module1')}
                >
                  ابدأ الموديول
                </button>
              </div>

              <div className="card-item" style={{ borderRightColor: '#FDE047' }}>
                <h3>الموديول الثاني: تحكم في شخصياتك 🐱</h3>
                <p>تعلّم تحريك الشخصيات وتغيير مظهرها وجعلها تتفاعل.</p>
                <br />
                <button
                  className="start-btn"
                  onClick={() => handleActionRequireAuth('الموديول الثاني', 'module2')}
                >
                  ابدأ الموديول
                </button>
              </div>

              <div className="card-item" style={{ borderRightColor: '#10B981' }}>
                <h3>الموديول الثالث: فكّر كمبرمج 🧠</h3>
                <p>تعلّم الأنماط والشروط واتخاذ القرار والتفكير المنطقي.</p>
                <br />
                <button
                  className="start-btn"
                  onClick={() => handleActionRequireAuth('الموديول الثالث', 'module3')}
                >
                  ابدأ الموديول
                </button>
              </div>

              <div className="card-item" style={{ borderRightColor: '#F97316' }}>
                <h3>الموديول الرابع: اصنع مشروعك 🎮</h3>
                <p>اجمع ما تعلمته وصمّم أول لعبة أو قصة تفاعلية.</p>
                <br />
                <button
                  className="start-btn"
                  onClick={() => handleActionRequireAuth('الموديول الرابع', 'module4')}
                >
                  ابدأ الموديول
                </button>
              </div>
            </div>
          </div>
        )}

        {!showLoginPrompt && currentPage === 'module1' && (
          <div className="page-card module-intro">
            <button className="back-link" onClick={() => setCurrentPage('modules')}>
              ← العودة إلى الموديولات
            </button>

            <div className="module-cover">
              <span>الوحدة الأولى</span>
              <h2>اكتشف عالم البرمجة 🚀</h2>
              <p>بدأ كل مبرمج بخطوة، واليوم دورك لتبدأ!</p>
              <div className="module-emoji">🤖 💻 🧩</div>
            </div>

            <section className="module-goals">
              <h3>🎯 أهداف الوحدة التعليمية</h3>
              <p>بنهاية هذه الوحدة، يُتوقع أن يكون الطالب قادرًا على أن:</p>

              <ul>
                <li>يُعرّف مفهوم البرمجة بأسلوب مبسط.</li>
                <li>يوضح أهمية البرمجة في تنفيذ المهام وحل المشكلات.</li>
                <li>يُدرك أن الحاسوب ينفذ الأوامر وفقًا لترتيب محدد.</li>
                <li>يتعرف على بيئة برنامج Scratch ومكوناتها الأساسية.</li>
                <li>يميز بين المنصة والشخصيات ولبنات البرمجة في Scratch.</li>
                <li>ينشئ برنامجًا بسيطًا باستخدام الأوامر البرمجية.</li>
                <li>يرتب الأوامر البرمجية ترتيبًا صحيحًا للوصول إلى النتيجة المطلوبة.</li>
                <li>يطبق ما تعلمه من خلال أنشطة وتدريبات تفاعلية.</li>
              </ul>
            </section>

            <section className="module-lessons">
              <h3>🧩 دروس الوحدة</h3>
              <p>يتكون كل درس من ألغاز وتحديات صغيرة متدرجة.</p>

              {MODULE_1_LESSONS.map((lesson) => {
                const isDone = studentProfile.completedLessons?.includes(lesson.title);

                return (
                  <div className="lesson-card" key={lesson.id}>
                    <span className="lesson-card-icon">{lesson.icon}</span>
                    <div className="lesson-card-content">
                      <span className="lesson-card-number">
                        {lesson.number} {isDone ? '• مكتمل ✓' : ''}
                      </span>
                      <h4>{lesson.title}</h4>
                      <p>{lesson.subtitle}</p>
                      <button className="start-btn" onClick={() => setCurrentPage(lesson.id)}>
                        {isDone ? 'أعد ممارسة الدرس' : 'ابدأ التحدي'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          </div>
        )}

        {!showLoginPrompt && currentPage === 'module2' && (
          <div className="page-card module-intro">
            <button className="back-link" onClick={() => setCurrentPage('modules')}>
              ← العودة إلى الموديولات
            </button>

            <div className="module-cover">
              <span>الوحدة الثانية</span>
              <h2>تحكم في شخصياتك 🐱</h2>
              <p>حرّك شخصيتك، بدّل مظهرها، واجعلها تتفاعل معك خطوة بخطوة!</p>
              <div className="module-emoji">🐾 🎭 💬</div>
            </div>

            <section className="module-goals">
              <h3>🎯 أهداف الوحدة التعليمية</h3>
              <p>بنهاية هذه الوحدة، يُتوقع أن يكون الطالب قادرًا على أن:</p>

              <ul>
                <li>يوجّه الشخصية بخطوات متتالية للأمام على المنصة ويدمج معها قفزة خفيفة لتكوين حركة مترابطة.</li>
                <li>يميّز بين بقاء الشخصية نفسها وتغيير مظهرها أو تعبيرها البصري حسب سياق المشهد.</li>
                <li>يختار المظهر الأنسب للموقف (سعيد، ترحيبي، متحمس) ليوضّح حالة الشخصية للجمهور.</li>
                <li>يراجع البرنامج عند ظهور خلل في البداية أو المظهر أو الحركة ويصلّحه ليعمل بشكل سليم.</li>
                <li>يربط بين حركة الشخصية وتفاعلها الصوتي أو الكلامي بحيث تظهر الاستجابة في وقتها الصحيح.</li>
                <li>يبتكر مشهدًا تفاعليًا متكاملًا يجمع بين التحريك والمظهر والصوت والكلام.</li>
              </ul>
            </section>

            <section className="module-lessons">
              <h3>🧩 دروس الوحدة</h3>
              <p>يتكون كل درس من أنشطة وتحديات صغيرة متدرجة.</p>

              {MODULE_2_LESSONS.map((lesson) => {
                const isDone = studentProfile.completedLessons?.includes(lesson.title);

                return (
                  <div className="lesson-card" key={lesson.id}>
                    <span className="lesson-card-icon">{lesson.icon}</span>
                    <div className="lesson-card-content">
                      <span className="lesson-card-number">
                        {lesson.number} {isDone ? '• مكتمل ✓' : ''}
                      </span>
                      <h4>{lesson.title}</h4>
                      <p>{lesson.subtitle}</p>
                      <button className="start-btn" onClick={() => setCurrentPage(lesson.id)}>
                        {isDone ? 'أعد ممارسة الدرس' : 'ابدأ التحدي'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          </div>
        )}

        {!showLoginPrompt && currentPage === 'module3' && (
          <div className="page-card module-intro">
            <button className="back-link" onClick={() => setCurrentPage('modules')}>
              ← العودة إلى الموديولات
            </button>

            <div className="module-cover">
              <span>الوحدة الثالثة</span>
              <h2>فكّر كمبرمج 🧠</h2>
              <p>اكتشف الأنماط، اختبر الشروط واتخذ القرارات، وحسّن منطق برامجك خطوة بخطوة!</p>
              <div className="module-emoji">🔍 ⚖️ 🔁</div>
            </div>

            <section className="module-goals">
              <h3>🎯 أهداف الوحدة التعليمية</h3>
              <p>بنهاية هذه الوحدة، يُتوقع أن يكون الطالب قادرًا على أن:</p>

              <ul>
                <li>يكتشف الأنماط المتكررة في التسلسل البرمجي ويتنبأ بالخطوة التالية وفق قاعدة واضحة.</li>
                <li>يفهم معنى الشرط وكيف يحدّد قرار الشخصية واستجابتها للمواقف المختلفة.</li>
                <li>يميز بين تنفيذ الأوامر عند تحقق الشرط وعند عدم تحققه.</li>
                <li>يستثمر التكرار المنظم لتبسيط الخطوات المتشابهة بوضوح.</li>
                <li>يكتشف الخلل المنطقي في تسلسل الأوامر ويصلّحه ليصل إلى النتيجة الصحيحة.</li>
              </ul>
            </section>

            <section className="module-lessons">
              <h3>🧩 دروس الوحدة</h3>
              <p>يتكون كل درس من لعبة تمهيدية وشرح وأنشطة تطبيقية متدرجة.</p>

              {MODULE_3_LESSONS.map((lesson) => {
                const isDone = studentProfile.completedLessons?.includes(lesson.title);

                return (
                  <div className="lesson-card" key={lesson.id}>
                    <span className="lesson-card-icon">{lesson.icon}</span>
                    <div className="lesson-card-content">
                      <span className="lesson-card-number">
                        {lesson.number} {isDone ? '• مكتمل ✓' : ''}
                      </span>
                      <h4>{lesson.title}</h4>
                      <p>{lesson.subtitle}</p>
                      <button className="start-btn" onClick={() => setCurrentPage(lesson.id)}>
                        {isDone ? 'أعد ممارسة الدرس' : 'ابدأ التحدي'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          </div>
        )}

        {!showLoginPrompt && currentPage === 'module4' && (
          <div className="page-card module-intro">
            <button className="back-link" onClick={() => setCurrentPage('modules')}>
              ← العودة إلى الموديولات
            </button>

            <div className="module-cover">
              <span>الوحدة الرابعة</span>
              <h2>اصنع مشروعك 🎮</h2>
              <p>خطّط لمشروعك، ابنِ مشهده التفاعلي، واختبره ثم أطلقه بثقة!</p>
              <div className="module-emoji">🗺️ 🎯 🚀</div>
            </div>

            <section className="module-goals">
              <h3>🎯 أهداف الوحدة التعليمية</h3>
              <p>بنهاية هذه الوحدة، يُتوقع أن يكون الطالب قادرًا على أن:</p>

              <ul>
                <li>يخطط لفكرة مشروع برمجي بسيط ويحدّد هدفه وخطواته قبل التنفيذ.</li>
                <li>يربط بين الأحداث (مثل زر التشغيل) والاستجابات التفاعلية داخل المشهد.</li>
                <li>يجمع بين الحركة والصوت والكلام لبناء مشهد متماسك ومفهوم.</li>
                <li>يختبر مشروعه ويصلّح أي خلل قبل عرضه أو مشاركته.</li>
              </ul>
            </section>

            <section className="module-lessons">
              <h3>🧩 دروس الوحدة</h3>
              <p>يتكون كل درس من لعبة تمهيدية وشرح وأنشطة تطبيقية متدرجة.</p>

              {MODULE_4_LESSONS.map((lesson) => {
                const isDone = studentProfile.completedLessons?.includes(lesson.title);

                return (
                  <div className="lesson-card" key={lesson.id}>
                    <span className="lesson-card-icon">{lesson.icon}</span>
                    <div className="lesson-card-content">
                      <span className="lesson-card-number">
                        {lesson.number} {isDone ? '• مكتمل ✓' : ''}
                      </span>
                      <h4>{lesson.title}</h4>
                      <p>{lesson.subtitle}</p>
                      <button className="start-btn" onClick={() => setCurrentPage(lesson.id)}>
                        {isDone ? 'أعد ممارسة الدرس' : 'ابدأ التحدي'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          </div>
        )}

        {!showLoginPrompt && currentPage === 'lesson1' && (
          <LessonOnePuzzles
            onBack={() => setCurrentPage('module1')}
            onComplete={() => completeLesson('ما هي البرمجة؟', 'module1')}
          />
        )}

        {!showLoginPrompt && currentPage === 'lesson2' && (
          <LessonTwoPuzzles
            onBack={() => setCurrentPage('module1')}
            onComplete={() => completeLesson('التعرف على بيئة Scratch', 'module1')}
          />
        )}

        {!showLoginPrompt && currentPage === 'lesson3' && (
          <LessonThreePuzzles
            onBack={() => setCurrentPage('module1')}
            onComplete={() => completeLesson('أنشئ أول برنامج خاص بك', 'module1')}
          />
        )}

        {!showLoginPrompt && activeModuleTwoLesson && (
          <ModuleTwoLessonRunner
            key={activeModuleTwoLesson.id}
            lesson={activeModuleTwoLesson}
            onBack={() => setCurrentPage('module2')}
            onComplete={(lessonTitle) => completeLesson(lessonTitle, 'module2')}
          />
        )}

        {!showLoginPrompt && activeModuleThreeLesson && (
          <ModuleThreeLessonRunner
            key={activeModuleThreeLesson.id}
            lesson={activeModuleThreeLesson}
            onBack={() => setCurrentPage('module3')}
            onComplete={(lessonTitle) => completeLesson(lessonTitle, 'module3')}
          />
        )}

        {!showLoginPrompt && activeModuleFourLesson && (
          <ModuleFourLessonRunner
            key={activeModuleFourLesson.id}
            lesson={activeModuleFourLesson}
            onBack={() => setCurrentPage('module4')}
            onComplete={(lessonTitle) => completeLesson(lessonTitle, 'module4')}
          />
        )}

        {!showLoginPrompt && currentPage === 'exams' && (
          <ExamsAndPracticeSection
            isLoggedIn={isLoggedIn}
            onRequireAuth={(actionLabel, dest) => handleActionRequireAuth(actionLabel, dest)}
            passedExams={studentProfile.passedExams}
            onPassExam={recordPassedExam}
          />
        )}

        {!showLoginPrompt && currentPage === 'profile' && (
          <>
            {isLoggedIn ? (
              <ProfilePageSection
                studentProfile={studentProfile}
                onLogout={handleLogout}
              />
            ) : (
              <div className="login-card">
                <h2 style={{ color: 'var(--primary-navy)', marginBottom: '8px' }}>
                  تسجيل دخول الطالب 🔒
                </h2>
                <p style={{ color: '#64748B', fontSize: '14px', marginBottom: '20px' }}>
                  أدخل بياناتك لعرض ملفك الشخصي ومتابعة تقدمك في الدروس والامتحانات.
                </p>
                <form onSubmit={handleLoginSubmit}>
                  <div className="login-group">
                    <label>الاسم الكامل:</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="أدخل اسمك..."
                      value={formData.name}
                      onChange={handleInputChange}
                      className="login-input"
                      required
                    />
                  </div>
                  <div className="login-group">
                    <label>البريد الإلكتروني:</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="example@mail.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="login-input"
                      required
                    />
                  </div>
                  <div className="login-group">
                    <label>كلمة المرور:</label>
                    <input
                      type="password"
                      name="password"
                      placeholder="********"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="login-input"
                      required
                    />
                  </div>
                  <button type="submit" className="start-btn-primary login-submit">
                    تسجيل الدخول ومتابعة 🚀
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;