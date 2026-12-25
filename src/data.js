// ── Content ───────────────────────────────────────────────────────
// Every string lives here as { en, ar }. Components pick with t(x, lang).

export const L = (en, ar) => ({ en, ar })

export const CONTACT = {
  // Single switch for the contact details below.
  // While false the site shows email / phone / WhatsApp as plain text (no
  // mailto: or tel: links), drops the reply-time promise, and keeps them out
  // of the CV and the assistant's answers. Set the real values, flip to true,
  // and everything comes back — no other file needs touching.
  verified: false,
  email: 'hello@miranitro.studio',
  phone: '+20 100 000 0000',
  whatsapp: '+20 100 000 0000',
  address: L('Cairo, Egypt — working worldwide', 'القاهرة، مصر — بشتغل مع العالم كله'),
  response: L('Replies within 24 hours', 'برد في أقل من ٢٤ ساعة'),
  availability: L('Open for projects from January', 'متاحة لمشاريع من يناير'),
  socials: [
    { key: 'instagram', label: 'Instagram', href: '#contact' },
    { key: 'behance', label: 'Behance', href: '#contact' },
    { key: 'linkedin', label: 'LinkedIn', href: '#contact' },
    { key: 'whatsapp', label: 'WhatsApp', href: '#contact' }
  ]
}

export const nav = [
  { id: 'home', label: L('Home', 'الرئيسية') },
  { id: 'about', label: L('About', 'نبذة عني') },
  { id: 'services', label: L('Services', 'خدماتي') },
  { id: 'clients', label: L('Clients', 'عملائي') },
  { id: 'works', label: L('Works', 'أعمالي') },
  { id: 'contact', label: L('Contact', 'تواصل معي') }
]

export const hero = {
  name: 'Mira Nitro',
  nameAr: 'ميرا نيترو',
  tagL: L('I build motion', 'بصمّم حركة'),
  tagR: L('that makes brands seen.', 'بتخلّي البراند يتشاف.'),
  status: L('Available for new projects around the clock', 'متاحة لمشاريع جديدة على مدار اليوم'),
  lead: L(
    'Reels, brand films and motion systems — edited, designed and delivered so the idea lands before anyone swipes away.',
    'ريلز وأفلام براند وأنظمة موشن — مونتاج وتصميم وتسليم بيخلّي الفكرة توصل قبل ما حد يعمل سوّيب.'
  ),
  avail: L('Open to new projects', 'متاحة لمشاريع جديدة'),
  cta1: L('Start your project', 'ابدأ مشروعك'),
  cta2: L('View my work', 'شوف أعمالي'),
  scroll: L('Scroll', 'انزل'),
  marquee: L(
    ['Motion Graphics', 'Brand Identity', 'Social Media', 'Video Editing'],
    ['موشن جرافيكس', 'هوية بصرية', 'سوشيال ميديا', 'مونتاج فيديو']
  )
}

export const about = {
  label: L('Who am I', 'مين أنا'),
  title: L('A video editor & motion designer with 6+ years in the timeline.', 'مونتيرة فيديو ومصممة موشن، وست سنين جوّه التايم لاين.'),
  badge: L('Years experience', 'سنين خبرة'),
  years: '6',
  h3a: L('Who is', 'مين هي'),
  h3b: L('Mira?', 'ميرا؟'),
  p1: L(
    'An edit is not decoration. It is the thing that decides whether the idea lands: the cut, the pacing, the type, the half second of silence before the last line.',
    'المونتاج مش زينة. هو اللي بيحدد إذا كانت الفكرة هتوصل ولا لأ: القطة، الإيقاع، الخط، ونص ثانية السكوت قبل آخر جملة.'
  ),
  p2: L(
    'I work with creators, studios and small teams who care how the final frame feels. I care about the small things — the frame you hold a beat longer, the caption that stays readable on a phone, the logo that still looks right once it moves.',
    'بشتغل مع صنّاع محتوى واستوديوهات وفرق صغيرة بتهمها إحساس آخر فريم. وبتهمني التفاصيل الصغيرة — الفريم اللي تمسكه ضربة زيادة، الكابشن اللي يفضل مقروء على الموبايل، واللوجو اللي يفضل صح وهو بيتحرك.'
  ),
  p3: L(
    'I come from a branding background, so every cut starts from the identity instead of a template. That is why the reel, the cover and the campaign all feel like the same brand.',
    'أصلي من التصميم والهوية، فكل قطة بتبدأ من شخصية البراند مش من قالب. عشان كده الريل والغلاف والحملة بيطلعوا كلهم نفس البراند.'
  ),
  p4: L(
    'I work in Premiere, After Effects and Resolve, and I use AI tools for research, variations and the first pass of an idea — never for the final frame.',
    'بشتغل على بريمير وأفتر إفكتس وريزولف، وبستخدم أدوات الذكاء الاصطناعي في البحث والتجارب وأول نسخة من الفكرة — مش في الفريم النهائي.'
  ),
  tools: L('Tools I work with', 'الأدوات اللي بشتغل بيها')
}

export const tools = [
  { abbr: 'Pr', name: 'Adobe Premiere Pro' },
  { abbr: 'Ae', name: 'Adobe After Effects' },
  { abbr: 'Ps', name: 'Adobe Photoshop' },
  { abbr: 'Ai', name: 'Adobe Illustrator' },
  { abbr: 'Dv', name: 'DaVinci Resolve' }
]

export const why = {
  label: L('Why me', 'ليه أنا'),
  title: L('Why work with me?', 'ليه تشتغل معايا؟'),
  intro: L(
    'For me, an edit is not just executing a request. It is understanding the idea and turning it into a visual answer that fits the brand.',
    'بالنسبة لي المونتاج مش تنفيذ طلب وخلاص. هو فهم الفكرة وتحويلها لإجابة بصرية على مقاس البراند.'
  ),
  items: [
    {
      n: '01',
      title: L('Different ideas', 'أفكار مختلفة'),
      desc: L(
        'I look for the idea that fits the project, not the template that fits everything.',
        'بدوّر على الفكرة اللي تناسب المشروع، مش القالب اللي يناسب كل حاجة.'
      )
    },
    {
      n: '02',
      title: L('Attention to detail', 'اهتمام بالتفاصيل'),
      desc: L(
        'I check the small frames, because that is where the quality actually lives.',
        'براجع الفريمات الصغيرة، لأن الجودة الحقيقية هناك.'
      )
    },
    {
      n: '03',
      title: L('Design that fits the identity', 'التصميم حسب الهوية'),
      desc: L(
        'Every cut, colour and type choice comes from the brand’s character, not my mood that day.',
        'كل قطة ولون وخط بيتبني من شخصية البراند، مش من مزاجي اليوم.'
      )
    },
    {
      n: '04',
      title: L('Direct communication', 'تواصل مباشر'),
      desc: L(
        'Clear, honest updates from the first call to the final export. No chasing.',
        'تحديثات واضحة وصريحة من أول كول لآخر تصدير. من غير مطاردة.'
      )
    },
    {
      n: '05',
      title: L('Flexible delivery', 'مرونة في التنفيذ'),
      desc: L(
        'Reels, long-form, vertical, square, subtitled — whatever the platform needs.',
        'ريلز، فيديو طويل، رأسي، مربع، بترجمة — اللي المنصة محتاجاه.'
      )
    }
  ],
  brands: L('Projects and brands I worked on', 'مشاريع وبراندات اشتغلت عليها')
}

export const clientsBlock = {
  label: L('Trust I’m proud of', 'ثقة بفتخر بيها'),
  title: L('Clients', 'عملائي'),
  note: L('A selection of studios and brands I have delivered for.', 'مختار من الاستوديوهات والبراندات اللي سلّمتها.')
}

// Fictional client marks — drawn in code, no real brand anywhere.
export const clients = [
  { name: 'VESPER', shape: 'crescent' },
  { name: 'AUREL', shape: 'diamond' },
  { name: 'NOCTIS', shape: 'hex' },
  { name: 'SELVA', shape: 'leaf' },
  { name: 'KAIRO', shape: 'k' },
  { name: 'LUMEN', shape: 'sun' },
  { name: 'ORBIS', shape: 'orbit' },
  { name: 'PRAXIS', shape: 'grid' },
  { name: 'HALCYON', shape: 'wave' },
  { name: 'MARROW', shape: 'dots' }
]

export const servicesBlock = {
  label: L('What I offer', 'إيه اللي بقدّمه'),
  title: L('My services', 'خدماتي'),
  more: L('See my past work', 'شوف أعمال من الخدمة'),
  items: [
    {
      key: 'editing',
      n: '01',
      word: L('EDITING', 'مونتاج'),
      title: L('Video Editing & Post', 'مونتاج وما بعد الإنتاج'),
      bullets: [
        L('Story-first cutting for films and ads', 'مونتاج بيحكي الأول لأفلام وإعلانات'),
        L('Sound design, colour and delivery', 'تصميم صوت وتصحيح ألوان وتسليم'),
        L('Every format the platform needs', 'بكل الصيغ اللي المنصة تحتاجها')
      ],
      poster: '/media/designs/service-editing.webp',
      filter: 'editing'
    },
    {
      key: 'motion',
      n: '02',
      word: L('MOTION', 'موشن'),
      title: L('Motion Graphics', 'موشن جرافيك'),
      bullets: [
        L('Logo animation and kinetic type', 'تحريك لوجو وتايبوغرافي متحرك'),
        L('Transitions and lower thirds', 'انتقالات ولووير ثيردز'),
        L('Templates your team can reuse', 'قوالب فريقك يقدر يعيد استخدامها')
      ],
      poster: '/media/designs/service-motion.webp',
      filter: 'motion'
    },
    {
      key: 'identity',
      n: '03',
      word: L('IDENTITY', 'هوية'),
      title: L('Brand Identity', 'هوية بصرية'),
      bullets: [
        L('Logo, type and palette', 'لوجو وخط وألوان'),
        L('Layout rules that hold up', 'قواعد تنسيق ماسكة نفسها'),
        L('Ready for print and screen', 'جاهزة للمطبوع والشاشة')
      ],
      poster: '/media/designs/service-identity.webp',
      filter: 'brand'
    },
    {
      key: 'social',
      n: '04',
      word: L('SOCIAL', 'سوشيال'),
      title: L('Social Media Design', 'تصميم سوشيال ميديا'),
      bullets: [
        L('Posts and campaigns that stop the scroll', 'بوستات وحملات بتوقف السكرول'),
        L('Readable at phone size, in Arabic and English', 'مقروءة على الموبايل، عربي وإنجليزي'),
        L('Templates your team can run', 'قوالب فريقك يقدر يشغّلها')
      ],
      poster: '/media/designs/service-social.webp',
      filter: 'social'
    }
  ]
}

export const stats = [
  { value: 140, suffix: '+', label: L('Projects completed', 'مشروع اتعمل'), icon: 'trophy' },
  { value: 45, suffix: '+', label: L('Happy clients', 'عميل مبسوط'), icon: 'star' },
  { value: 6, suffix: '+', label: L('Years of experience', 'سنين خبرة'), icon: 'calendar' }
]

export const worksBlock = {
  label: L('From the archive', 'من الأرشيف'),
  title: L('My work', 'أعمالي'),
  more: L('More projects', 'مشاريع أكتر'),
  less: L('Show less', 'أقل'),
  view: L('View project', 'شوف المشروع'),
  role: L('Role', 'الدور'),
  year: L('Year', 'السنة'),
  client: L('Client', 'العميل'),
  close: L('Close', 'إغلاق')
}

export const projects = [
  {
    id: 'nova',
    title: 'NOVA',
    sub: L('Brand launch film', 'فيلم إطلاق براند'),
    tags: [L('Editing', 'مونتاج'), L('Sound', 'صوت')],
    date: L('October 2026', 'أكتوبر ٢٠٢٦'),
    year: '2026',
    img: '/media/designs/work-nova.webp',
    desc: L(
      'A 90-second launch film cut from two days of set footage: cold open, product beats on the beat, and a quiet ending that lets the brand line land. Full post: edit, sound design and grade.',
      'فيلم إطلاق ٩٠ ثانية متجمّع من يومين تصوير: افتتاحية هادية، لقطات المنتج على الإيقاع، ونهاية سايبة جملة البراند توصل. المونتاج والصوت والتصحيح كله من عندي.'
    ),
    filter: 'editing',
    wide: true
  },
  {
    id: 'pulse',
    title: 'PULSE',
    sub: L('Social series — Arabic', 'سلسلة سوشيال — عربي'),
    tags: [L('Social', 'سوشيال'), L('Motion', 'موشن')],
    date: L('September 2026', 'سبتمبر ٢٠٢٦'),
    year: '2026',
    img: '/media/designs/work-pulse.webp',
    desc: L(
      'Twelve vertical episodes on one repeatable template: hook in the first second, one idea per episode, Arabic captions set in El Messiri that stay readable at any size.',
      '١٢ حلقة رأسية على قالب واحد: الهوك في أول ثانية، فكرة واحدة في كل حلقة، وكابشن عربي بخط المسيري مقروء بأي حجم.'
    ),
    filter: 'social'
  },
  {
    id: 'axiom',
    title: 'AXIOM',
    sub: L('Motion system', 'نظام موشن'),
    tags: [L('Motion', 'موشن'), L('3D', '3D')],
    date: L('August 2026', 'أغسطس ٢٠٢٦'),
    year: '2026',
    img: '/media/designs/work-axiom.webp',
    desc: L(
      'A motion toolkit for a tech brand: logo build, transitions, lower thirds and data beats, delivered as editable templates the in-house team still uses.',
      'تولكت موشن لبراند تكنولوجي: بناء اللوجو، انتقالات، لووير ثيردز، ولقطات بيانات، متسلّمة كقوالب قابلة للتعديل لسه الفريق الداخلي بيستخدمها.'
    ),
    filter: 'motion'
  },
  {
    id: 'maisondor',
    title: 'MAISON D’OR',
    sub: L('Visual identity', 'هوية بصرية'),
    tags: [L('Branding', 'هوية'), L('Print', 'مطبوعات')],
    date: L('June 2026', 'يونيو ٢٠٢٦'),
    year: '2026',
    img: '/media/designs/work-maisondor.webp',
    desc: L(
      'Identity for a small jewellery studio: a wordmark with a generous cut, warm neutrals, and stationery that photographs as well as it prints.',
      'هوية لاستوديو مجوهرات صغير: ورد مارك بقَطّة واسعة، ألوان محايدة دافئة، ومطبوعات بتتصور حلو زي ما بتتطبع.'
    ),
    filter: 'brand'
  },
  {
    id: 'sidra',
    title: 'SIDRA',
    sub: L('Packaging & identity', 'باكدجينج وهوية'),
    tags: [L('Packaging', 'باكدجينج'), L('Branding', 'هوية')],
    date: L('May 2026', 'مايو ٢٠٢٦'),
    year: '2026',
    img: '/media/designs/work-sidra.webp',
    desc: L(
      'Packaging system for a coffee house: box, cup and bag built on one grid, bilingual lockups, and a cream-on-wine palette that survives print.',
      'نظام باكدجينج لقهوة مختصة: بوكس وكوب وشيكارة على جريد واحد، لوكأب عربي وإنجليزي، وألوان كريمي على خمري بتطلع صح في المطبعة.'
    ),
    filter: 'brand'
  },
  {
    id: 'thumbnails',
    title: 'THUMBNAIL LAB',
    sub: L('Cover pack', 'باكدج أغلفة'),
    tags: [L('Covers', 'أغلفة'), L('Type', 'تايبوغرافي')],
    date: L('April 2026', 'أبريل ٢٠٢٦'),
    year: '2026',
    img: '/media/designs/work-covers.webp',
    desc: L(
      'A tested cover pack for a creator channel: one idea, one contrast hit per thumbnail, plus two variants for every upload.',
      'باكدج أغلفة متجرّب لقناة صانع محتوى: فكرة واحدة، تباين قوي في كل ثامبنيل، ونسختين لكل فيديو.'
    ),
    filter: 'social'
  },
  {
    id: 'nightdrive',
    title: 'NIGHTDRIVE',
    sub: L('Music video cut', 'مونتاج كليب'),
    tags: [L('Editing', 'مونتاج'), L('Colour', 'ألوان')],
    date: L('March 2026', 'مارس ٢٠٢٦'),
    year: '2026',
    img: '/media/designs/work-nightdrive.webp',
    desc: L(
      'A performance cut on a 128 BPM grid: every hard cut lands on a hit, with a grade that keeps the neon reading clean on phone screens.',
      'مونتاج أداء على إيقاع ١٢٨: كل قطة على الضربة، وتصحيح ألوان بيخلي النيون نضيف على شاشة الموبايل.'
    ),
    filter: 'editing'
  },
  {
    id: 'alnoor',
    title: 'AL-NOOR UNIVERSITY',
    sub: L('Logo redesign — concept', 'ريديزاين لوجو — مفهوم'),
    tags: [L('Branding', 'هوية'), L('Arabic type', 'خط عربي')],
    date: L('February 2026', 'فبراير ٢٠٢٦'),
    year: '2026',
    img: '/media/designs/work-university.webp',
    desc: L(
      'A self-initiated redesign of a university mark: an arch, an open book and a rising line held inside one geometric system, with an Arabic lockup drawn in El Messiri.',
      'ريديزاين من عندي لشعار جامعة: قوس وكتاب مفتوح وخط صاعد جوّه نظام هندسي واحد، مع لوكأب عربي مكتوب بخط المسيري.'
    ),
    filter: 'brand'
  }
]

export const conceptBlock = {
  label: L('Concept work', 'أعمال مفهوم'),
  title: L('Brand concepts', 'مفاهيم براندات'),
  note: L(
    'Self-initiated poster studies for brands I admire. Unofficial concepts — not client work, and no brand logos are reproduced.',
    'بوسترات من عندي لبراندات بحبها. مفاهيم غير رسمية — مش شغل حقيقي معاهم، ومفيش لوجوهات براندات مرسومة.'
  ),
  badge: L('Concept', 'مفهوم'),
  view: L('View poster', 'شوف البوستر')
}

export const concepts = [
  {
    id: 'nike',
    brand: 'NIKE',
    line: L('Run the dark out', 'اجري والدنيا تنوّر'),
    img: '/media/designs/concept-nike.webp',
    tags: [L('Campaign poster', 'بوستر حملة'), L('Type', 'تايبوغرافي')],
    desc: L(
      'A night-run campaign built on one line of type and a single frozen sneaker. Crimson on wine, no logo — the name carries the mark.',
      'حملة جري ليلي على سطر واحد وحذاء متجمّد في الهوا. أحمر على خمري، من غير لوجو — الاسم نفسه بيحمل العلامة.'
    )
  },
  {
    id: 'adidas',
    brand: 'ADIDAS',
    line: L('Three lines, one direction', 'تلات خطوط، اتجاه واحد'),
    img: '/media/designs/concept-adidas.webp',
    tags: [L('Campaign poster', 'بوستر حملة'), L('Layout', 'تنسيق')],
    desc: L(
      'A typographic poster that turns the brand’s stripes into a grid: three bands, three words, one direction of travel.',
      'بوستر تايبوغرافي بيحوّل خطوط البراند لجريد: تلات شرايط، تلات كلمات، واتجاه واحد.'
    )
  },
  {
    id: 'spotify',
    brand: 'SPOTIFY',
    line: L('Sound you can see', 'صوت بيتشاف'),
    img: '/media/designs/concept-spotify.webp',
    tags: [L('Key visual', 'كير فيجوال'), L('Motion', 'موشن')],
    desc: L(
      'A key visual for a late-night playlist: waveform rings behind the product, green light on near-black, one line of copy.',
      'كير فيجوال لپلاي ليست بالليل: حلقات ويففورم ورا المنتج، إضاءة خضرا على أسود، وسطر واحد.'
    )
  },
  {
    id: 'starbucks',
    brand: 'STARBUCKS',
    line: L('The slow ten minutes', 'عشر دقايق على مهلها'),
    img: '/media/designs/concept-starbucks.webp',
    tags: [L('Editorial', 'إعلان تحريري'), L('Packaging', 'باكدجينج')],
    desc: L(
      'An editorial ad about the ten minutes between orders: green stone, steam, and a headline set like a magazine opener.',
      'إعلان تحريري عن العشر دقايق بين الطلبات: حجر أخضر، بخار، وعنوان متنسّق زي افتتاحية مجلة.'
    )
  },
  {
    id: 'cocacola',
    brand: 'COCA-COLA',
    line: L('Ice cold, always', 'ساقعة على طول'),
    img: '/media/designs/concept-cocacola.webp',
    tags: [L('Product poster', 'بوستر منتج'), L('Retouch', 'ريتوش')],
    desc: L(
      'A product poster that leans on condensation and one enormous number: the temperature, not the slogan.',
      'بوستر منتج بيعتمد على التكثيف ورقم واحد ضخم: درجة الحرارة، مش الشعار.'
    )
  },
  {
    id: 'apple',
    brand: 'APPLE',
    line: L('Nothing left to remove', 'مفيش حاجة تانية تتشال'),
    img: '/media/designs/concept-apple.webp',
    tags: [L('Minimal', 'مينيمال'), L('Product', 'منتج')],
    desc: L(
      'A quiet study in restraint: one object, one shadow, and a spec line small enough to make you lean in.',
      'دراسة هادية في البساطة: جسم واحد، ظل واحد، وسطر مواصفات صغير يخليك تقرّب.'
    )
  },
  {
    id: 'netflix',
    brand: 'NETFLIX',
    line: L('Friday, 9pm, lights off', 'الجمعة، ٩ بالليل، النور مقفول'),
    img: '/media/designs/concept-netflix.webp',
    tags: [L('Campaign', 'حملة'), L('Cinema', 'سينما')],
    desc: L(
      'A campaign frame about the ritual of watching: an empty room, red spill light, and a timecode instead of a tagline.',
      'فريم حملة عن طقس المشاهدة: قاعة فاضية، إضاءة حمرا، وتايم كود بدل الشعار.'
    )
  },
  {
    id: 'redbull',
    brand: 'RED BULL',
    line: L('Fuel the next hour', 'وقّد الساعة اللي جاية'),
    img: '/media/designs/concept-redbull.webp',
    tags: [L('Sports', 'رياضة'), L('Product', 'منتج')],
    desc: L(
      'A high-speed product frame: can, splash, and a type lockup built to survive a 3-second glance.',
      'فريم منتج بسرعة عالية: علبة، رشة، ولوكأب تايبوغرافي يمسك في ٣ ثواني.'
    )
  }
]

export const reviewsBlock = {
  label: L('Client reviews', 'آراء عملائي'),
  title: L('What they say about me', 'بيقولوا عني إيه'),
  role: L('Client', 'عميل'),
  prev: L('Previous review', 'رأي سابق'),
  next: L('Next review', 'رأي تالي')
}

export const reviews = [
  {
    brand: 'NOVA',
    quote: L(
      'She took a messy two hours of footage and gave us a 40-second cut that finally sounded like us. The pacing is the whole thing.',
      'خدت ساعتين فوتاج مبعترين وطلّعت كت ٤٠ ثانية بقى شبهنا أخيرًا. الإيقاع هو كل حاجة.'
    ),
    author: L('Founder, skincare brand', 'مؤسِّسة براند سكين كير'),
    rating: '5.0'
  },
  {
    brand: 'PULSE',
    quote: L(
      'Fast, calm, and she pushes back when the idea is weak — which is exactly what you want from an editor.',
      'سريعة وهادية، وبتعترض لما الفكرة تبقى ضعيفة — وده بالظبط اللي عايزه من مونتير.'
    ),
    author: L('Content lead, creator studio', 'مسؤولة محتوى في ستوديو'),
    rating: '5.0'
  },
  {
    brand: 'MAISON D’OR',
    quote: L(
      'The identity work did not stop at a logo. We got motion, covers and rules we still use a year later.',
      'شغل الهوية ماوقفش عند لوجو. خدنا موشن وأغلفة وقواعد لسه بنستخدمها بعد سنة.'
    ),
    author: L('Creative director, jewellery studio', 'مديرة إبداعية في استوديو مجوهرات'),
    rating: '5.0'
  }
]

export const contactBlock = {
  label: L('Let’s talk', 'نتكلم'),
  title: L('Contact me', 'تواصل معي'),
  cards: {
    address: L('Address', 'العنوان'),
    email: L('Email', 'البريد'),
    phone: L('Phone', 'تليفون'),
    whatsapp: L('WhatsApp', 'واتساب'),
    response: L('Response', 'الرد'),
    whatsappCta: L('Chat now', 'تواصل الآن'),
    follow: L('Follow me', 'تابعني')
  },
  form: {
    name: L('Name', 'الاسم'),
    namePh: L('Your full name', 'اسمك بالكامل'),
    email: L('Email', 'البريد الإلكتروني'),
    emailPh: L('you@example.com', 'you@example.com'),
    whatsapp: L('WhatsApp number', 'رقم واتساب'),
    whatsappPh: L('01xxxxxxxxx', '01xxxxxxxxx'),
    phone: L('Contact number', 'رقم التواصل'),
    phonePh: L('01xxxxxxxxx', '01xxxxxxxxx'),
    brand: L('Brand / company name', 'اسم البراند / الشركة'),
    brandPh: L('Your brand or company name', 'اسم البراند أو الشركة'),
    service: L('Service needed', 'الخدمة المطلوبة'),
    budget: L('Approximate budget', 'الميزانية التقريبية'),
    timeline: L('Expected timeline', 'موعد التنفيذ'),
    message: L('Project details', 'تفاصيل المشروع'),
    messagePh: L('Tell me about your brand and your project idea…', 'احكيلي عن البراند وفكرة المشروع…'),
    send: L('Send message', 'ابعت الرسالة'),
    note: L('Opens your mail app with the brief filled in.', 'هيفتح تطبيق الإيميل بالبريف مكتوب.'),
    choose: L('Select…', 'اختر…'),
    sent: L('Your mail app is open with the brief. If it did not open, email me directly.', 'تطبيق الإيميل اتفتح بالبريف. لو مفتحش، ابعتلي على الإيميل مباشرة.')
  },
  serviceOptions: [
    L('Video editing & post', 'مونتاج وما بعد الإنتاج'),
    L('Motion graphics', 'موشن جرافيك'),
    L('Brand identity', 'هوية بصرية'),
    L('Social media design', 'تصميم سوشيال ميديا'),
    L('Full package', 'باقة متكاملة')
  ],
  budgetOptions: [
    L('Under 5,000 EGP', 'أقل من ٥٠٠٠ جنيه'),
    L('5,000 – 15,000 EGP', '٥٠٠٠ – ١٥٠٠٠ جنيه'),
    L('15,000 – 40,000 EGP', '١٥٠٠٠ – ٤٠٠٠٠ جنيه'),
    L('Over 40,000 EGP', 'أكتر من ٤٠٠٠٠ جنيه'),
    L('Not decided yet', 'لسه مش محدد')
  ],
  timelineOptions: [
    L('Within a week', 'خلال أسبوع'),
    L('Within two weeks', 'خلال أسبوعين'),
    L('Within a month', 'خلال شهر'),
    L('Not decided yet', 'لسه مش محدد')
  ]
}

export const footer = {
  ctaLabel: L('Ready to start?', 'جاهز نبدأ؟'),
  ctaTitle: L('Let’s build something different', 'خلينا نبني حاجة مختلفة'),
  ctaLead: L('Got a project, an idea, or just want to say hi? I’d love to hear from you.', 'عندك مشروع أو فكرة أو عايز تقول أهلاً؟ يسعدني أسمع منك.'),
  cta1: L('Start a project', 'ابدأ مشروع'),
  cta2: L('Say hello', 'قول أهلاً'),
  tagline: L(
    'Video editor, motion designer and brand designer — reels, films and identities that land.',
    'مونتيرة فيديو ومصممة موشن وهوية — ريلز وأفلام وهوية بصرية بتوصل.'
  ),
  browse: L('Browse', 'تصفح'),
  touch: L('Get in touch', 'تواصل'),
  top: L('Top', 'لفوق'),
  rights: L('© 2026 Mira Nitro. All rights reserved.', '© ٢٠٢٦ ميرا نيترو. كل الحقوق محفوظة.'),
  credit: L('Designed & developed by Mira Nitro', 'تصميم وتطوير ميرا نيترو')
}

export const ui = {
  lang: L('AR', 'EN'),
  themeDark: L('Dark mode', 'الوضع الغامق'),
  themeLight: L('Light mode', 'الوضع الفاتح'),
  downloadCv: L('Download CV', 'تحميل السيرة'),
  clientLogin: L('Client login', 'دخول العملاء'),
  close: L('Close', 'إغلاق'),
  menu: L('Menu', 'القائمة'),
  credits: L('Photo credits', 'مصادر الصور'),
  creditsTitle: L('About the imagery', 'عن الصور'),
  creditsNote: L(
    'Every project, packaging and concept image on this site was designed and rendered for this portfolio. The portrait is Mira’s own photo. Brand names in Concept Work are used for unofficial design studies only.',
    'كل صور المشاريع والباكدجينج والمفاهيم على الموقع اتصممت واتعملت مخصوص للبورتفوليو ده. صورة البورتريه صورتها ميرا. أسماء البراندات في «أعمال مفهوم» مستخدمة في دراسات تصميم غير رسمية بس.'
  ),
  loginTitle: L('Client area', 'منطقة العملاء'),
  loginNote: L('Project files, review links and invoices live here. Demo form — no account is created.', 'ملفات المشروع ولينكات المراجعة والفواتير هنا. فورم تجريبي — مفيش حساب بيتعمل.'),
  loginEmail: L('Email', 'البريد'),
  loginPass: L('Password', 'كلمة السر'),
  loginSubmit: L('Sign in', 'دخول'),
  loginDemo: L('This is a demo. Send your brief through the contact form instead.', 'ده شكل تجريبي. ابعت البريف من فورم التواصل.'),
  assistant: {
    name: L('Mira’s Assistant', 'مساعد ميرا'),
    online: L('Online now', 'متاح دلوقتي'),
    hi: L('Hi, I’m Mira’s assistant', 'أهلًا، أنا مساعد ميرا'),
    sub: L('Motion, brand and social design — ask me anything.', 'موشن وهوية وتصميم سوشيال — اسألني أي حاجة.'),
    open: L('Open to new projects', 'متاح لمشاريع جديدة'),
    chat: L('Start a chat', 'ابدأ شات'),
    chatSub: L('Instant answers, in your language', 'ردود فورية، بلغتك'),
    live: L('Chat live with Mira', 'كلم ميرا مباشرة'),
    liveSub: L('Talk to her directly, right now', 'اتكلم معاها مباشرة، دلوقتي'),
    chips: [
      { key: 'services', label: L('Services', 'الخدمات') },
      { key: 'pricing', label: L('Pricing', 'الأسعار') },
      { key: 'timeline', label: L('Timeline', 'مدة التنفيذ') },
      { key: 'start', label: L('Start a project', 'ابدأ مشروعك') }
    ],
    placeholder: L('Type a message…', 'اكتب رسالة…'),
    send: L('Send', 'ابعت'),
    greeting: L(
      'Hey! I’m Mira’s assistant. I can explain the services, ballpark pricing, timelines, or take your brief.',
      'أهلًا! أنا مساعد ميرا. أقدر أشرح الخدمات، وأديك أسعار تقريبية، والمدد، أو أخد بريفك.'
    ),
    replies: {
      services: L(
        'Mira works on four things: video editing & post, motion graphics, brand identity, and social media design. Most projects mix two of them — an edit with motion type, or an identity with a social kit.',
        'ميرا بتشتغل على أربع حاجات: مونتاج وما بعد الإنتاج، موشن جرافيك، هوية بصرية، وتصميم سوشيال ميديا. أغلب المشاريع بتخلط اتنين — مونتاج مع موشن تايب، أو هوية مع كيت سوشيال.'
      ),
      pricing: L(
        'Ballpark: a single reel or short edit starts around 3,000 EGP, a motion pack from 8,000, a full identity from 15,000, and a monthly social retainer from 10,000. Final quotes depend on length, revisions and delivery speed.',
        'تقريبي: الريل أو المونتاج القصير من ٣٠٠٠ جنيه، باكدج الموشن من ٨٠٠٠، الهوية الكاملة من ١٥٠٠٠، والريتينر الشهري للسوشيال من ١٠٠٠٠. السعر النهائي حسب الطول والتعديلات وسرعة التسليم.'
      ),
      timeline: L(
        'A reel takes 3–5 days. A motion pack takes 1–2 weeks. A full identity takes 3–4 weeks, including two revision rounds. Rush delivery is possible if the calendar allows.',
        'الريل بياخد ٣–٥ أيام. باكدج الموشن أسبوع لأسبوعين. الهوية الكاملة ٣–٤ أسابيع، وفيها جولتين تعديل. التسليم السريع ممكن لو الأجندة سامحة.'
      ),
      start: L(
        'Great. The fastest way is the contact form at the bottom: name, brand, service, budget and a couple of lines about the idea. Mira reads every brief herself and comes back with next steps.',
        'تمام. أسرع طريقة هي فورم التواصل تحت: الاسم، البراند، الخدمة، الميزانية، وسطرين عن الفكرة. ميرا بتقرا كل بريف بنفسها وبترجع بالخطوات الجاية.'
      ),
      contact: L(
        'Use the contact form on this page — that is where Mira reads briefs, and she answers every one herself.',
        'استخدم فورم التواصل في الصفحة دي — ميرا بتقرا البريفات هنا، وبترد على كل واحد بنفسها.'
      ),
      hello: L(
        'Hey! Tell me what you’re working on — a reel, a launch, a brand, or a whole campaign — and I’ll point you to the right service.',
        'أهلًا! قوللي بتشتغل على إيه — ريل، إطلاق، براند، أو حملة كاملة — وأنا أقولك الخدمة المناسبة.'
      ),
      fallback: L(
        'Got it. Mira reads every message herself, so the fastest route is the contact form below — or tap “Chat live with Mira”. Anything specific about services, pricing or timeline, just ask.',
        'تمام. ميرا بتقرأ كل رسالة بنفسها، فأسرع طريق هو فورم التواصل تحت — أو دوس «كلم ميرا مباشرة». أي حاجة عن الخدمات أو الأسعار أو المدة، اسألني.'
      )
    }
  }
}
