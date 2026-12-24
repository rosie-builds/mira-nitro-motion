// ── Editable content ─────────────────────────────────────────────
// Every string on the page lives here. CONTACT holds the details shown in the
// contact cards, the footer and the social rail.

export const CONTACT = {
  email: 'hello@miranitro.dev',
  location: { en: 'Cairo, Egypt — working worldwide', ar: 'القاهرة، مصر — بشتغل مع العالم كله' },
  response: { en: 'Replies within 24 hours', ar: 'برد في أقل من ٢٤ ساعة' },
  availability: { en: 'Open for projects from January', ar: 'متاحة لمشاريع من يناير' },
  // Fill these with Mira's real profiles. Until then the rail icons point at
  // the contact block instead of a wrong account.
  socials: [
    { key: 'instagram', label: 'Instagram', href: '#contact' },
    { key: 'behance', label: 'Behance', href: '#contact' },
    { key: 'linkedin', label: 'LinkedIn', href: '#contact' },
    { key: 'whatsapp', label: 'WhatsApp', href: '#contact' }
  ]
}

export const content = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.clients': 'Clients',
    'nav.works': 'Works',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.start': 'Start a project',

    'hero.status': 'Available for new projects around the clock',
    'hero.h1a': 'I cut stories that',
    'hero.h1b': 'make people stop',
    'hero.h1c': 'scrolling.',
    'hero.lead': 'Reels, brand films and motion systems — edited, designed and delivered so the idea lands before anyone swipes away.',
    'hero.cta1': 'Start a project',
    'hero.cta2': 'View my work',
    'hero.scroll': 'Scroll',
    'hero.photo': 'Mira Nitro',
    'hero.years': 'Years experience',

    'marquee': ['Video Editing', 'Motion Graphics', 'Brand Identity', 'Thumbnails', 'Short-Form'],

    'about.label': 'Who I am',
    'about.title': 'A video editor and motion designer with six years in the timeline.',
    'about.badge': 'Years experience',
    'about.h3a': 'Who is',
    'about.h3b': 'Mira?',
    'about.p1': 'An edit is not decoration. It is the thing that decides whether the idea lands: the cut, the pacing, the type, the half second of silence before the last line.',
    'about.p2': 'I work with creators, studios and small teams who care how the final frame feels. I care about the small things — the frame you hold a beat longer, the caption that stays readable on a phone, the logo that still looks right once it moves.',
    'about.p3': 'I come from a branding background, so every cut starts from the identity instead of a template. That is why the reel, the cover and the campaign all feel like the same brand.',
    'about.p4': 'I work in Premiere, After Effects and Resolve, and I use AI tools for research, variations and the first pass of an idea — never for the final frame.',
    'about.tools': 'Tools I work with',

    'why.label': 'Why me',
    'why.title': 'Why work with me?',
    'why.intro': 'For me, an edit is not just executing a request. It is understanding the idea and turning it into a visual answer that fits the brand.',
    'why.1.title': 'Different ideas',
    'why.1.desc': 'I look for the idea that fits the project, not the template that fits everything.',
    'why.2.title': 'Attention to detail',
    'why.2.desc': 'I check the small frames, because that is where the quality actually lives.',
    'why.3.title': 'Built around the identity',
    'why.3.desc': 'Every cut, colour and type choice comes from the brand’s character, not my mood that day.',
    'why.4.title': 'Direct communication',
    'why.4.desc': 'Clear, honest updates from the first call to the final export. No chasing.',
    'why.5.title': 'Flexible delivery',
    'why.5.desc': 'Reels, long-form, vertical, square, subtitled — whatever the platform needs.',
    'why.brands': 'Projects and brands I worked on',

    'services.label': 'What I offer',
    'services.title': 'My services',
    'services.s1.title': 'Editing & Post',
    'services.s1.b1': 'Story-first cutting for films and ads',
    'services.s1.b2': 'Sound design, colour and delivery',
    'services.s1.b3': 'Every format the platform needs',
    'services.s2.title': 'Motion Graphics',
    'services.s2.b1': 'Logo animation and kinetic type',
    'services.s2.b2': 'Transitions and lower thirds',
    'services.s2.b3': 'Templates your team can reuse',
    'services.s3.title': 'Brand Identity',
    'services.s3.b1': 'Logo, type and palette',
    'services.s3.b2': 'Layout rules that hold up',
    'services.s3.b3': 'Ready for print and screen',
    'services.s4.title': 'Thumbnails & Covers',
    'services.s4.b1': 'Covers built to earn the click',
    'services.s4.b2': 'Readable at phone size',
    'services.s4.b3': 'Two variants for every upload',
    'services.more': 'See my past work',

    'clients.label': 'Trust I’m proud of',
    'clients.title': 'Clients',

    'stats.s1': 'Projects completed',
    'stats.s2': 'Brands and creators',
    'stats.s3': 'Years of experience',

    'works.label': 'From the archive',
    'works.title': 'My work',
    'works.more': 'More projects',
    'works.less': 'Show less',
    'works.view': 'View project',
    'works.role': 'Role',
    'works.year': 'Year',
    'works.close': 'Close',

    'testimonials.label': 'Client reviews',
    'testimonials.title': 'What they say about me',
    'testimonials.role': 'Client',
    'testimonials.prev': 'Previous review',
    'testimonials.next': 'Next review',
    'testimonials.q1': 'She took a messy two hours of footage and gave us a 40-second cut that finally sounded like us. The pacing is the whole thing.',
    'testimonials.a1': 'Founder, skincare brand',
    'testimonials.q2': 'Fast, calm, and she pushes back when the idea is weak — which is exactly what you want from an editor.',
    'testimonials.a2': 'Content lead, creator studio',
    'testimonials.q3': 'The identity work did not stop at a logo. We got motion, covers and rules we still use a year later.',
    'testimonials.a3': 'Creative director, jewellery studio',

    'contact.label': 'Let’s talk',
    'contact.title': 'Contact me',
    'contact.card.address': 'Address',
    'contact.card.email': 'Email',
    'contact.card.response': 'Response',
    'contact.card.availability': 'Availability',
    'contact.card.follow': 'Follow me',
    'contact.form.name': 'Name',
    'contact.form.namePh': 'Your full name',
    'contact.form.email': 'Email',
    'contact.form.emailPh': 'you@example.com',
    'contact.form.whatsapp': 'WhatsApp number',
    'contact.form.whatsappPh': '01xxxxxxxxx',
    'contact.form.phone': 'Contact number',
    'contact.form.phonePh': '01xxxxxxxxx',
    'contact.form.brand': 'Brand / company name',
    'contact.form.brandPh': 'Your brand or company name',
    'contact.form.service': 'Service needed',
    'contact.form.budget': 'Approximate budget',
    'contact.form.timeline': 'Expected timeline',
    'contact.form.message': 'Project details',
    'contact.form.messagePh': 'Format, length, deadline and what it has to do.',
    'contact.form.send': 'Send message',
    'contact.form.note': 'Opens your mail app with the brief filled in.',
    'contact.form.choose': 'Select…',
    'contact.service.1': 'Editing & post',
    'contact.service.2': 'Motion graphics',
    'contact.service.3': 'Brand identity',
    'contact.service.4': 'Thumbnails & covers',
    'contact.service.5': 'Full package',
    'contact.budget.1': 'Under 5,000 EGP',
    'contact.budget.2': '5,000 – 15,000 EGP',
    'contact.budget.3': '15,000 – 40,000 EGP',
    'contact.budget.4': 'Over 40,000 EGP',
    'contact.budget.5': 'Not decided yet',
    'contact.timeline.1': 'Within a week',
    'contact.timeline.2': 'Within two weeks',
    'contact.timeline.3': 'Within a month',
    'contact.timeline.4': 'Not decided yet',

    'footer.cta.label': 'Ready to start?',
    'footer.cta.title': 'Let’s build something different',
    'footer.cta.lead': 'Got a project, an idea, or just want to say hi? I’d love to hear from you.',
    'footer.cta.b1': 'Start a project',
    'footer.cta.b2': 'Say hello',
    'footer.tagline': 'Video editor, motion designer and brand designer — reels, films and identities that land.',
    'footer.browse': 'Browse',
    'footer.touch': 'Get in touch',
    'footer.top': 'Top',
    'footer.rights': '© 2026 Mira Nitro. All rights reserved.',
    'footer.credit': 'Designed & developed by Mira Nitro',
    'credits.title': 'Photo credits',
    'credits.note': 'Project imagery is licensed stock photography from Pexels, used under the Pexels licence (free for commercial use, no attribution required). The portrait was supplied by Mira Nitro.',
    'credits.close': 'Close'
  },

  ar: {
    'nav.home': 'الرئيسية',
    'nav.about': 'نبذة عني',
    'nav.services': 'خدماتي',
    'nav.clients': 'عملائي',
    'nav.works': 'أعمالي',
    'nav.contact': 'تواصل معي',
    'nav.menu': 'القائمة',
    'nav.close': 'إغلاق',
    'nav.start': 'ابدأ مشروع',

    'hero.status': 'متاحة لمشاريع جديدة على مدار اليوم',
    'hero.h1a': 'بقطّع حكايات',
    'hero.h1b': 'بتخلّي الناس',
    'hero.h1c': 'تبطّل سكرول.',
    'hero.lead': 'ريلز وأفلام براند وأنظمة موشن — مونتاج وتصميم وتسليم بيخلّي الفكرة توصل قبل ما حد يعمل سوّيب.',
    'hero.cta1': 'ابدأ مشروع',
    'hero.cta2': 'شوف أعمالي',
    'hero.scroll': 'انزل',
    'hero.photo': 'ميرا نيترو',
    'hero.years': 'سنين خبرة',

    'marquee': ['مونتاج فيديو', 'موشن جرافيك', 'هوية بصرية', 'ثامبنيل', 'ريلز'],

    'about.label': 'مين أنا',
    'about.title': 'مونتيرة فيديو ومصممة موشن، وست سنين جوّه التايم لاين.',
    'about.badge': 'سنين خبرة',
    'about.h3a': 'مين هي',
    'about.h3b': 'ميرا؟',
    'about.p1': 'المونتاج مش زينة. هو اللي بيحدد إذا كانت الفكرة هتوصل ولا لأ: القطة، الإيقاع، الخط، ونص ثانية السكوت قبل آخر جملة.',
    'about.p2': 'بشتغل مع صنّاع محتوى واستوديوهات وفرق صغيرة بتهمها إحساس آخر فريم. وبتهمني التفاصيل الصغيرة — الفريم اللي تمسكه ضربة زيادة، الكابشن اللي يفضل مقروء على الموبايل، واللوجو اللي يفضل صح وهو بيتحرك.',
    'about.p3': 'أصلي من التصميم والهوية، فكل قطة بتبدأ من شخصية البراند مش من قالب. عشان كده الريل والغلاف والحملة بيطلعوا كلهم نفس البراند.',
    'about.p4': 'بشتغل على بريمير وأفتر إفكتس وريزولف، وبستخدم أدوات الذكاء الاصطناعي في البحث والتجارب وأول نسخة من الفكرة — مش في الفريم النهائي.',
    'about.tools': 'الأدوات اللي بشتغل بيها',

    'why.label': 'ليه أنا',
    'why.title': 'ليه تشتغل معايا؟',
    'why.intro': 'بالنسبة لي المونتاج مش تنفيذ طلب وخلاص. هو فهم الفكرة وتحويلها لإجابة بصرية على مقاس البراند.',
    'why.1.title': 'أفكار مختلفة',
    'why.1.desc': 'بدوّر على الفكرة اللي تناسب المشروع، مش القالب اللي يناسب كل حاجة.',
    'why.2.title': 'اهتمام بالتفاصيل',
    'why.2.desc': 'براجع الفريمات الصغيرة، لأن الجودة الحقيقية هناك.',
    'why.3.title': 'التصميم حسب الهوية',
    'why.3.desc': 'كل قطة ولون وخط بيتبني من شخصية البراند، مش من مزاجي اليوم.',
    'why.4.title': 'تواصل مباشر',
    'why.4.desc': 'تحديثات واضحة وصريحة من أول كول لآخر تصدير. من غير مطاردة.',
    'why.5.title': 'مرونة في التنفيذ',
    'why.5.desc': 'ريلز، فيديو طويل، رأسي، مربع، بترجمة — اللي المنصة محتاجاه.',
    'why.brands': 'مشاريع وبراندات اشتغلت عليها',

    'services.label': 'إيه اللي بقدّمه',
    'services.title': 'خدماتي',
    'services.s1.title': 'مونتاج وما بعد الإنتاج',
    'services.s1.b1': 'مونتاج بيحكي الأول لأفلام وإعلانات',
    'services.s1.b2': 'تصميم صوت وتصحيح ألوان وتسليم',
    'services.s1.b3': 'بكل الصيغ اللي المنصة تحتاجها',
    'services.s2.title': 'موشن جرافيك',
    'services.s2.b1': 'تحريك لوجو وتايبوغرافي متحرك',
    'services.s2.b2': 'انتقالات ولووير ثيردز',
    'services.s2.b3': 'قوالب فريقك يقدر يعيد استخدامها',
    'services.s3.title': 'هوية بصرية',
    'services.s3.b1': 'لوجو وخط وألوان',
    'services.s3.b2': 'قواعد تنسيق ماسكة نفسها',
    'services.s3.b3': 'جاهزة للمطبوع والشاشة',
    'services.s4.title': 'ثامبنيل وأغلفة',
    'services.s4.b1': 'أغلفة بتجيب الكليك',
    'services.s4.b2': 'مقروءة على حجم الموبايل',
    'services.s4.b3': 'نسختين لكل فيديو',
    'services.more': 'شوف أعمال من الخدمة',

    'clients.label': 'ثقة بفتخر بيها',
    'clients.title': 'عملائي',

    'stats.s1': 'مشروع اتعمل',
    'stats.s2': 'براند وصانع محتوى',
    'stats.s3': 'سنين خبرة',

    'works.label': 'من الأرشيف',
    'works.title': 'أعمالي',
    'works.more': 'مشاريع أكتر',
    'works.less': 'أقل',
    'works.view': 'شوف المشروع',
    'works.role': 'الدور',
    'works.year': 'السنة',
    'works.close': 'إغلاق',

    'testimonials.label': 'آراء عملائي',
    'testimonials.title': 'ماذا يقولون عني',
    'testimonials.role': 'عميل',
    'testimonials.prev': 'رأي سابق',
    'testimonials.next': 'رأي تالي',
    'testimonials.q1': 'خدت ساعتين فوتاج مبعترين وطلّعت كت ٤٠ ثانية بقى شبهنا أخيرًا. الإيقاع هو كل حاجة.',
    'testimonials.a1': 'مؤسِّسة براند سكين كير',
    'testimonials.q2': 'سريعة وهادية، وبتعترض لما الفكرة تبقى ضعيفة — وده بالظبط اللي عايزه من مونتير.',
    'testimonials.a2': 'مسؤولة محتوى في ستوديو',
    'testimonials.q3': 'شغل الهوية ماوقفش عند لوجو. خدنا موشن وأغلفة وقواعد لسه بنستخدمها بعد سنة.',
    'testimonials.a3': 'مديرة إبداعية في استوديو مجوهرات',

    'contact.label': 'نتكلم',
    'contact.title': 'تواصل معي',
    'contact.card.address': 'العنوان',
    'contact.card.email': 'البريد',
    'contact.card.response': 'الرد',
    'contact.card.availability': 'المتاح',
    'contact.card.follow': 'تابعني',
    'contact.form.name': 'الاسم',
    'contact.form.namePh': 'اسمك بالكامل',
    'contact.form.email': 'البريد الإلكتروني',
    'contact.form.emailPh': 'you@example.com',
    'contact.form.whatsapp': 'رقم واتساب',
    'contact.form.whatsappPh': '01xxxxxxxxx',
    'contact.form.phone': 'رقم التواصل',
    'contact.form.phonePh': '01xxxxxxxxx',
    'contact.form.brand': 'اسم البراند / الشركة',
    'contact.form.brandPh': 'اسم البراند أو الشركة',
    'contact.form.service': 'الخدمة المطلوبة',
    'contact.form.budget': 'الميزانية التقريبية',
    'contact.form.timeline': 'موعد التنفيذ',
    'contact.form.message': 'تفاصيل المشروع',
    'contact.form.messagePh': 'الصيغة، المدة، الموعد، والمطلوب منه.',
    'contact.form.send': 'ابعت الرسالة',
    'contact.form.note': 'هيفتح تطبيق الإيميل بالبريف مكتوب.',
    'contact.form.choose': 'اختر…',
    'contact.service.1': 'مونتاج وما بعد الإنتاج',
    'contact.service.2': 'موشن جرافيك',
    'contact.service.3': 'هوية بصرية',
    'contact.service.4': 'ثامبنيل وأغلفة',
    'contact.service.5': 'باقة متكاملة',
    'contact.budget.1': 'أقل من ٥٠٠٠ جنيه',
    'contact.budget.2': '٥٠٠٠ – ١٥٠٠٠ جنيه',
    'contact.budget.3': '١٥٠٠٠ – ٤٠٠٠٠ جنيه',
    'contact.budget.4': 'أكثر من ٤٠٠٠٠ جنيه',
    'contact.budget.5': 'لسه مش محدد',
    'contact.timeline.1': 'خلال أسبوع',
    'contact.timeline.2': 'خلال أسبوعين',
    'contact.timeline.3': 'خلال شهر',
    'contact.timeline.4': 'لسه مش محدد',

    'footer.cta.label': 'جاهز نبدأ؟',
    'footer.cta.title': 'خلينا نبني حاجة مختلفة',
    'footer.cta.lead': 'عندك مشروع أو فكرة أو عايز تقول أهلاً؟ يسعدني أسمع منك.',
    'footer.cta.b1': 'ابدأ مشروع',
    'footer.cta.b2': 'قول أهلاً',
    'footer.tagline': 'مونتيرة فيديو ومصممة موشن وهوية — ريلز وأفلام وهوية بصرية بتوصل.',
    'footer.browse': 'تصفح',
    'footer.touch': 'تواصل',
    'footer.top': 'لفوق',
    'footer.rights': '© ٢٠٢٦ ميرا نيترو. كل الحقوق محفوظة.',
    'footer.credit': 'تصميم وتطوير ميرا نيترو',
    'credits.title': 'مصادر الصور',
    'credits.note': 'صور الأعمال صور مرخّصة من Pexels تحت رخصة Pexels (مسموح للاستخدام التجاري، مفيش إلزام بالإشارة). صورة البورتريه مقدمة من ميرا نيترو.',
    'credits.close': 'إغلاق'
  }
}

export const projects = [
  {
    id: 'nova',
    title: { en: 'NOVA Energy', ar: 'نوفا إنرجي' },
    sub: { en: 'Brand launch film', ar: 'فيلم إطلاق براند' },
    tags: { en: ['Editing', 'Sound'], ar: ['مونتاج', 'صوت'] },
    date: { en: 'October 2026', ar: 'أكتوبر ٢٠٢٦' },
    year: '2026',
    img: '/media/p3.webp',
    featured: true,
    desc: {
      en: 'A 90-second launch film cut from two days of set footage: cold open, product beats on the beat, and a quiet ending that lets the brand line land.',
      ar: 'فيلم إطلاق ٩٠ ثانية متجمّع من يومين تصوير: افتتاحية هادية، لقطات المنتج على الإيقاع، ونهاية سايبة جملة البراند توصل.'
    }
  },
  {
    id: 'pulse',
    title: { en: 'PULSE', ar: 'بَلس' },
    sub: { en: 'Short-form series', ar: 'سلسلة ريلز' },
    tags: { en: ['Editing', 'Motion'], ar: ['مونتاج', 'موشن'] },
    date: { en: 'September 2026', ar: 'سبتمبر ٢٠٢٦' },
    year: '2026',
    img: '/media/p2.webp',
    featured: true,
    desc: {
      en: 'Twelve vertical episodes built on one repeatable motion template — hook in the first second, one idea per episode, captions that stay readable at any size.',
      ar: '١٢ حلقة رأسية على قالب موشن واحد: الهوك في أول ثانية، فكرة واحدة في كل حلقة، وكابشن مقروء بأي حجم.'
    }
  },
  {
    id: 'axiom',
    title: { en: 'AXIOM', ar: 'أكسيوم' },
    sub: { en: 'Motion system', ar: 'نظام موشن' },
    tags: { en: ['Motion', '3D'], ar: ['موشن', '3D'] },
    date: { en: 'August 2026', ar: 'أغسطس ٢٠٢٦' },
    year: '2026',
    img: '/media/p6.webp',
    featured: true,
    desc: {
      en: 'A motion toolkit for a tech brand: logo build, transitions, lower thirds and data beats, delivered as editable templates the in-house team still uses.',
      ar: 'تولكت موشن لبراند تكنولوجي: بناء اللوجو، انتقالات، لووير ثيردز، ولقطات بيانات، متسلّمة كقوالب قابلة للتعديل لسه الفريق الداخلي بيستخدمها.'
    }
  },
  {
    id: 'maisondor',
    title: { en: 'Maison d’Or', ar: 'ميزون دور' },
    sub: { en: 'Visual identity', ar: 'هوية بصرية' },
    tags: { en: ['Branding', 'Print'], ar: ['هوية', 'مطبوعات'] },
    date: { en: 'June 2026', ar: 'يونيو ٢٠٢٦' },
    year: '2026',
    img: '/media/p4.webp',
    featured: false,
    desc: {
      en: 'Identity for a small jewellery studio: a wordmark with a generous cut, warm neutrals, and stationery that photographs as well as it prints.',
      ar: 'هوية لاستوديو مجوهرات صغير: ورد مارك بقَطّة واسعة، ألوان محايدة دافئة، ومطبوعات بتتصور حلو زي ما بتتطبع.'
    }
  },
  {
    id: 'thumbnails',
    title: { en: 'Thumbnail Lab', ar: 'معمل الثامبنيل' },
    sub: { en: 'Cover pack', ar: 'باكدج أغلفة' },
    tags: { en: ['Thumbnails'], ar: ['ثامبنيل'] },
    date: { en: 'May 2026', ar: 'مايو ٢٠٢٦' },
    year: '2026',
    img: '/media/p7.webp',
    featured: false,
    desc: {
      en: 'A tested cover pack for a creator channel: one idea, one contrast hit per thumbnail, plus two variants for every upload.',
      ar: 'باكدج أغلفة متجرّب لقناة صانع محتوى: فكرة واحدة، تباين قوي في كل ثامبنيل، ونسختين لكل فيديو.'
    }
  },
  {
    id: 'halo',
    title: { en: 'HALO', ar: 'هالو' },
    sub: { en: 'Product film', ar: 'فيلم منتج' },
    tags: { en: ['Editing', 'Motion'], ar: ['مونتاج', 'موشن'] },
    date: { en: 'March 2026', ar: 'مارس ٢٠٢٦' },
    year: '2026',
    img: '/media/p8.webp',
    featured: false,
    desc: {
      en: 'A 30-second product film built from renders and macro shots, with motion type that tracks the object instead of sitting on top of it.',
      ar: 'فيلم منتج ٣٠ ثانية من ريندرات ولقطات ماكرو، بتايبوغرافي متحرك بيمشي مع الجسم بدل ما يقعد فوقه.'
    }
  },
  {
    id: 'sidra',
    title: { en: 'SIDRA', ar: 'سِدرة' },
    sub: { en: 'Identity refresh', ar: 'تجديد هوية' },
    tags: { en: ['Branding'], ar: ['هوية'] },
    date: { en: 'December 2025', ar: 'ديسمبر ٢٠٢٥' },
    year: '2025',
    img: '/media/about-workspace.webp',
    featured: false,
    desc: {
      en: 'A refresh for a clinic group: quieter type, a calmer palette and a card system that works across five branches without a redesign.',
      ar: 'تجديد لمجموعة عيادات: خطوط أهدى، ألوان أهدى، ونظام كروت بيشتغل في خمس فروع من غير إعادة تصميم.'
    }
  },
  {
    id: 'nightdrive',
    title: { en: 'NIGHTDRIVE', ar: 'نايت درايف' },
    sub: { en: 'Music video cut', ar: 'مونتاج كليب' },
    tags: { en: ['Editing', 'Colour'], ar: ['مونتاج', 'ألوان'] },
    date: { en: 'November 2025', ar: 'نوفمبر ٢٠٢٥' },
    year: '2025',
    img: '/media/reel.webp',
    featured: false,
    desc: {
      en: 'A performance cut on a 128 BPM grid: every hard cut lands on a hit, with a grade that keeps the neon reading clean on phone screens.',
      ar: 'مونتاج أداء على إيقاع ١٢٨: كل قطة على الضربة، وتصحيح ألوان بيخلي النيون نضيف على شاشة الموبايل.'
    }
  }
]

export const services = [
  { key: 's1', n: '01', word: { en: 'Editing', ar: 'مونتاج' }, img: '/media/p1.webp' },
  { key: 's2', n: '02', word: { en: 'Motion', ar: 'موشن' }, img: '/media/p3.webp' },
  { key: 's3', n: '03', word: { en: 'Identity', ar: 'هوية' }, img: '/media/p4.webp' },
  { key: 's4', n: '04', word: { en: 'Covers', ar: 'أغلفة' }, img: '/media/p7.webp' }
]

export const tools = [
  { abbr: 'Pr', name: 'Premiere Pro' },
  { abbr: 'Ae', name: 'After Effects' },
  { abbr: 'Ps', name: 'Photoshop' },
  { abbr: 'Ai', name: 'Illustrator' },
  { abbr: 'Dv', name: 'DaVinci Resolve' }
]

export const stats = [
  { value: 140, suffix: '+', key: 'stats.s1', icon: 'trophy' },
  { value: 45, suffix: '+', key: 'stats.s2', icon: 'star' },
  { value: 6, suffix: '+', key: 'stats.s3', icon: 'calendar' }
]

export const clients = ['NOVA', 'PULSE', 'AXIOM', 'MAISON D’OR', 'HALO', 'SIDRA', 'NIGHTDRIVE', 'THUMBNAIL LAB']

export const reviews = [
  { brand: 'NOVA', quote: 'testimonials.q1', author: 'testimonials.a1', rating: '5.0' },
  { brand: 'PULSE', quote: 'testimonials.q2', author: 'testimonials.a2', rating: '5.0' },
  { brand: 'MAISON D’OR', quote: 'testimonials.q3', author: 'testimonials.a3', rating: '5.0' }
]

export const credits = [
  { file: 'reel.webp', title: 'Editing timeline', url: 'https://www.pexels.com/photo/8774464/' },
  { file: 'p1.webp', title: 'Film set with lighting crew', url: 'https://www.pexels.com/photo/8089662/' },
  { file: 'p2.webp', title: 'Neon light installation', url: 'https://www.pexels.com/photo/7317292/' },
  { file: 'p3.webp', title: 'Neon pyramid render', url: 'https://www.pexels.com/photo/29751267/' },
  { file: 'p4.webp', title: 'Brand stationery mockup', url: 'https://www.pexels.com/photo/7598007/' },
  { file: 'p6.webp', title: 'Geometric 3D render', url: 'https://www.pexels.com/photo/28812448/' },
  { file: 'p7.webp', title: 'Business card mockup', url: 'https://www.pexels.com/photo/6373839/' },
  { file: 'p8.webp', title: 'Light painting in motion', url: 'https://www.pexels.com/photo/29597290/' },
  { file: 'about-workspace.webp', title: 'Editing workspace', url: 'https://www.pexels.com/' }
]
