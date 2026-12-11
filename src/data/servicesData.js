export const SERVICE_NAV_ITEMS = [
  {
    num: '01',
    id: 'video-production',
    path: '/services/video-production',
    nameEn: 'Video Production & Professional Filming',
    nameAr: 'إنتاج الفيديو والتصوير الاحترافي',
    conceptEn: "The Director's Frame",
    conceptAr: 'إطار المخرج',
  },
  {
    num: '02',
    id: 'television-advertising',
    path: '/services/television-advertising',
    nameEn: 'Television Advertising',
    nameAr: 'الإعلان التلفزيوني',
    conceptEn: 'On Air',
    conceptAr: 'على الهواء',
  },
  {
    num: '03',
    id: 'digital-marketing',
    path: '/services/digital-marketing',
    nameEn: 'Digital Marketing',
    nameAr: 'التسويق الرقمي',
    conceptEn: 'The Attention Economy',
    conceptAr: 'اقتصاد الانتباه',
  },
  {
    num: '04',
    id: 'creative-content',
    path: '/services/creative-content',
    nameEn: 'Creative Content & Post-Production',
    nameAr: 'المحتوى الإبداعي وما بعد الإنتاج',
    conceptEn: 'The Editing Room',
    conceptAr: 'غرفة المونتاج',
  },
  {
    num: '05',
    id: 'event-media-coverage',
    path: '/services/event-media-coverage',
    nameEn: 'Event & Media Coverage',
    nameAr: 'تغطية الفعاليات والإعلام',
    conceptEn: 'Never Miss The Moment',
    conceptAr: 'لا تفوّت اللحظة',
  },
  {
    num: '06',
    id: 'brand-promotions',
    path: '/services/brand-promotions',
    nameEn: 'Brand Promotions & Sponsorships',
    nameAr: 'الترويج التجاري والرعايات',
    conceptEn: 'The Brand Spotlight',
    conceptAr: 'أضواء العلامة التجارية',
  },
];

export const sharedServiceCTA = {
  en: {
    eyebrow: 'START A CONVERSATION',
    line1: "LET'S MAKE YOUR",
    line2: 'NEXT IDEA',
    line3: 'REAL.',
    body: "Have a project in mind? Let's bring it to life.",
    button: 'DISCUSS YOUR PROJECT',
    relatedEyebrow: 'EXPLORE RELATED DISCIPLINES',
    relatedHeading: 'Continue Exploring.',
  },
  ar: {
    eyebrow: 'لنبدأ المحادثة',
    line1: 'لنجعل',
    line2: 'فكرتك القادمة',
    line3: 'حقيقة.',
    body: 'هل لديك مشروع في ذهنك؟ دعنا نحوله إلى واقع.',
    button: 'ناقش مشروعك معنا',
    relatedEyebrow: 'استكشف تخصصات ذات صلة',
    relatedHeading: 'واصل الاستكشاف.',
  },
};

export const servicePagesContent = {
  videoProduction: {
    en: {
      eyebrow: "01 // THE DIRECTOR'S FRAME",
      headlineLine1: 'GREAT STORIES',
      headlineLine2: 'DESERVE TO BE',
      headlineLine3: 'TOLD BEAUTIFULLY.',
      intro:
        'From corporate stories to commercial productions, we transform ideas into compelling visual experiences through professional filming and creative storytelling.',
      heroMeta: 'CINEMA OPTICS · LIGHTING · DIRECTION',
      heroAlt: 'Cinematographer operating a cinema camera on studio dolly rails surrounded by lighting equipment',
      sequenceLabel: 'PRODUCTION OFFERINGS',
      sequenceHeading: 'Eight Disciplines. One Lens.',
      offerings: [
        {
          code: 'VP-01',
          title: 'Corporate Videos',
          note: 'Company profiles, leadership messages, and organizational storytelling structured with clarity.',
        },
        {
          code: 'VP-02',
          title: 'Promotional Films',
          note: 'Focused brand films crafted to introduce products, campaigns, and strategic initiatives.',
        },
        {
          code: 'VP-03',
          title: 'Documentaries',
          note: 'Observational narratives capturing people, heritage, and authentic behind-the-scenes journeys.',
        },
        {
          code: 'VP-04',
          title: 'Product Videos',
          note: 'Controlled studio lighting and precision camera movement highlighting design and craftsmanship.',
        },
        {
          code: 'VP-05',
          title: 'Interviews',
          note: 'Dual-camera editorial setups with balanced acoustics for executive and talent conversations.',
        },
        {
          code: 'VP-06',
          title: 'Commercial Shoots',
          note: 'Art-directed studio and on-location sets built for brand campaigns and broadcast commercials.',
        },
        {
          code: 'VP-07',
          title: 'Professional Photography',
          note: 'Editorial portraits, campaign stills, and commercial imagery captured alongside moving picture.',
        },
        {
          code: 'VP-08',
          title: 'Post-Production Services',
          note: 'Offline and online editing, color grading, sound design, and final delivery mastering.',
        },
      ],
      btsEyebrow: 'BEHIND THE SCENES',
      btsTitle: 'Crafted On Set. Refined Frame By Frame.',
      btsBody:
        'Every production combines disciplined pre-production planning, controlled lighting, cinema camera movement, and experienced crew coordination in studio or on location across Dubai and the UAE.',
      btsFrames: [
        {
          tag: 'REEL 01 // SOUNDSTAGE RIGGING',
          caption: 'Studio dolly track & commercial tabletop lighting',
          image: '/services/vp-commercial.jpg',
          alt: 'Commercial studio setup with overhead diffuser and cinema camera on dolly track',
        },
        {
          tag: 'REEL 02 // LOCATION AUDIO & MIX',
          caption: 'Mobile production cart and synchronized boom capture',
          image: '/about/why-recording.jpg',
          alt: 'Sound mixer seated at mobile recording cart alongside boom operator on studio set',
        },
        {
          tag: 'REEL 03 // SET MOBILIZATION',
          caption: 'Full-floor crew readiness prior to camera roll',
          image: '/about/hero-backstage.jpg',
          alt: 'Production crew member backstage facing a prepared studio set build',
        },
      ],
    },
    ar: {
      eyebrow: '01 // إطار المخرج',
      headlineLine1: 'القصص العظيمة',
      headlineLine2: 'تستحق أن تُروى',
      headlineLine3: 'بجمال وإتقان.',
      intro:
        'من القصص المؤسسية إلى الإنتاجات التجارية، نحول الأفكار إلى تجارب بصرية مؤثرة عبر التصوير الاحترافي والسرد الإبداعي.',
      heroMeta: 'عدسات سينمائية · إضاءة · إخراج',
      heroAlt: 'مدير تصوير يشغّل كاميرا سينمائية على مسار متحرك وسط تجهيزات الإضاءة',
      sequenceLabel: 'تخصصات الإنتاج',
      sequenceHeading: 'ثمانية مجالات. عدسة واحدة.',
      offerings: [
        { code: 'VP-01', title: 'فيديوهات الشركات', note: 'ملفات تعريفية ورسائل قيادية وسرد مؤسسي واضح.' },
        { code: 'VP-02', title: 'أفلام ترويجية', note: 'أفلام مركزة لتقديم المنتجات والحملات والمبادرات.' },
        { code: 'VP-03', title: 'الأفلام الوثائقية', note: 'سرد واقعي يوثق الأشخاص والرحلات والقصص الحقيقية.' },
        { code: 'VP-04', title: 'فيديوهات المنتجات', note: 'إضاءة استوديو دقيقة تبرز التصميم والتفاصيل.' },
        { code: 'VP-05', title: 'المقابلات المصورة', note: 'إعدادات احترافية متعددة الكاميرات بصوت نقي متوازن.' },
        { code: 'VP-06', title: 'التصوير التجاري', note: 'مواقع تصوير مجهزة في الاستوديو وخارجه للحملات.' },
        { code: 'VP-07', title: 'التصوير الفوتوغرافي الاحترافي', note: 'صور تحريرية وتجارية عالية الدقة.' },
        { code: 'VP-08', title: 'خدمات ما بعد الإنتاج', note: 'مونتاج وتصحيح ألوان وهندسة صوت وتسليم نهائي.' },
      ],
      btsEyebrow: 'خلف الكواليس',
      btsTitle: 'يُصنع في الموقع. ويُصقل إطاراً تلو الآخر.',
      btsBody:
        'يجمع كل إنتاج بين التخطيط المسبق المنضبط والإضاءة المدروسة وحركة الكاميرا وتنسيق الطواقم في الاستوديو أو المواقع الميدانية في دبي والإمارات.',
      btsFrames: [
        {
          tag: 'لقطة 01 // تجهيز الاستوديو',
          caption: 'مسار كاميرا وإضاءة تجارية موجهة',
          image: '/services/vp-commercial.jpg',
          alt: 'تجهيز استوديو تصوير إعلاني مع موزع إضاءة وكاميرا على مسار',
        },
        {
          tag: 'لقطة 02 // الصوت الميداني',
          caption: 'وحدة صوت متنقلة ومزامنة ميكروفون بوم',
          image: '/about/why-recording.jpg',
          alt: 'مهندس صوت أمام وحدة التسجيل بجانب مشغل الميكروفون في الاستوديو',
        },
        {
          tag: 'لقطة 03 // جاهزية الموقع',
          caption: 'استعداد الطاقم الفني قبل بدء التصوير',
          image: '/about/hero-backstage.jpg',
          alt: 'أحد أفراد طاقم الإنتاج في الكواليس أمام موقع البناء المسرحي',
        },
      ],
    },
  },

  televisionAdvertising: {
    en: {
      eyebrow: '02 // ON AIR',
      headlineLine1: 'YOUR BRAND.',
      headlineLine2: 'THEIR SCREEN.',
      headlineLine3: 'EVERY OPPORTUNITY.',
      intro:
        'Reach audiences through television commercials, sponsored programming and meaningful brand integrations designed around your business objectives.',
      heroTag: 'BROADCAST STUDIO FEED // ON AIR',
      heroAlt: 'Television studio broadcast set with presenters and Dubai skyline backdrop',
      offeringsEyebrow: 'BROADCAST SOLUTIONS',
      offeringsTitle: 'Structured For Television.',
      offerings: [
        {
          num: '01',
          title: 'TV Commercials',
          detail: 'Broadcast-ready commercial spots produced and scheduled for regional and international television airplay.',
        },
        {
          num: '02',
          title: 'Sponsored Programmes',
          detail: 'Align your business with dedicated studio shows and cultural or business programming formats.',
        },
        {
          num: '03',
          title: 'Business Interviews',
          detail: 'Studio conversations and spotlight features placing founders, spokespeople, and expertise in frame.',
        },
        {
          num: '04',
          title: 'Product Placements',
          detail: 'Natural in-programme presence integrating tangible products directly into editorial segments.',
        },
        {
          num: '05',
          title: 'Brand Integration',
          detail: 'Cohesive storytelling weaving brand identity, values, and offerings into television narratives.',
        },
        {
          num: '06',
          title: 'Television Sponsorship Opportunities',
          detail: 'Title associations, bumper credits, and multi-episode sponsorship alignments tailored to objectives.',
        },
      ],
      partnerEyebrow: 'TELEVISION MEDIA PARTNERSHIP',
      partnerHeading: 'Direct Broadcast Access Through',
      partnerHighlight: 'KAY2 TV.',
      partnerParagraphs: [
        'Through YSA Media’s media partnership with KAY2 TV, businesses gain a direct bridge between production and television broadcasting.',
        'Companies can air professionally produced commercials, participate in sponsored programmes and studio interviews, or establish ongoing programme sponsorships tailored to their communication objectives — connecting products, services, and stories directly with local, regional, and international television viewers.',
      ],
      partnerPillars: [
        'Commercial Airtime Placement',
        'Studio Interviews & Features',
        'Sponsored Programme Segments',
        'Integrated Broadcast & Digital Reach',
      ],
      partnerImages: [
        {
          src: '/services/tv-control.jpg',
          alt: 'Television broadcast switcher gallery monitoring live camera angles',
          caption: 'MASTER CONTROL GALLERY // MULTI-FEED SWITCHING',
        },
        {
          src: '/services/tv-sahar.jpg',
          alt: 'Television hosts and guests filming inside the KAY2 TV studio environment',
          caption: 'STUDIO PROGRAMMING // LIVE DIALOGUE SET',
        },
      ],
    },
    ar: {
      eyebrow: '02 // على الهواء',
      headlineLine1: 'علامتك.',
      headlineLine2: 'شاشتهم.',
      headlineLine3: 'كل الفرص.',
      intro:
        'تواصل مع الجمهور من خلال الإعلانات التلفزيونية والبرامج المدعومة والدمج الهادف للعلامات التجارية بما يخدم أهداف أعمالك.',
      heroTag: 'بث استوديو مباشر // على الهواء',
      heroAlt: 'استوديو بث تلفزيوني مع مقدمي برامج وإطلالة على أفق دبي',
      offeringsEyebrow: 'حلول البث التلفزيوني',
      offeringsTitle: 'مصممة للشاشة الفضية.',
      offerings: [
        { num: '01', title: 'الإعلانات التلفزيونية', detail: 'إعلانات جاهزة للبث يتم إنتاجها وجدولتها للعرض التلفزيوني.' },
        { num: '02', title: 'البرامج برعاية', detail: 'ارتباط علامتك ببرامج استوديو متخصصة ومنصات حوارية.' },
        { num: '03', title: 'مقابلات الأعمال', detail: 'حوارات ولقاءات استوديو تسلط الضوء على القيادات والخبرات.' },
        { num: '04', title: 'إدراج المنتجات', detail: 'حضور طبيعي للمنتجات داخل الفقرات التحريرية للبرامج.' },
        { num: '05', title: 'دمج العلامة التجارية', detail: 'سرد متكامل يدمج هوية العلامة وقيمها ضمن المحتوى التلفزيوني.' },
        { num: '06', title: 'فرص الرعاية التلفزيونية', detail: 'رعايات رئيسية وفواصل إعلانية مخصصة لأهداف الحملة.' },
      ],
      partnerEyebrow: 'الشراكة الإعلامية التلفزيونية',
      partnerHeading: 'وصول بث مباشر عبر',
      partnerHighlight: 'KAY2 TV.',
      partnerParagraphs: [
        'من خلال الشراكة الإعلامية بين واي إس إيه ميديا وقناة KAY2 TV، تحصل الشركات على جسر مباشر يربط بين الإنتاج الإبداعي والبث التلفزيوني.',
        'تتيح الشراكة بث الإعلانات التجارية، والمشاركة في البرامج الحوارية والمقابلات المتخصصة، وإطلاق رعايات تلفزيونية مصممة لربط المنتجات والخدمات بالمشاهدين محلياً وإقليمياً ودولياً.',
      ],
      partnerPillars: [
        'بث الإعلانات التجارية',
        'مقابلات وتقارير الاستوديو',
        'فقرات وبرامج برعاية',
        'انتشار متكامل بين التلفزيون والمنصات الرقمية',
      ],
      partnerImages: [
        {
          src: '/services/tv-control.jpg',
          alt: 'غرفة التحكم بالبث التلفزيوني تراقب الكاميرات المباشرة',
          caption: 'غرفة التحكم الرئيسية // مراقبة البث المباشر',
        },
        {
          src: '/services/tv-sahar.jpg',
          alt: 'تصوير برنامج حواري في استوديو قناة KAY2 TV',
          caption: 'برامج الاستوديو // حوارات مباشرة',
        },
      ],
    },
  },

  digitalMarketing: {
    en: {
      eyebrow: '03 // THE ATTENTION ECONOMY',
      headlineLine1: "DON'T JUST APPEAR.",
      headlineLine2: 'MAKE AN',
      headlineLine3: 'IMPRESSION.',
      intro:
        'We help businesses build meaningful digital connections through creative content, targeted campaigns and audience-focused marketing strategies.',
      marqueeWords: [
        'STRATEGY',
        'STORYTELLING',
        'AUDIENCE FOCUS',
        'TARGETED CAMPAIGNS',
        'BRAND PRESENCE',
        'CREATIVE DIRECTION',
      ],
      heroAlt: 'Creative marketing directors reviewing campaign storyboards and visual materials on a dark studio table',
      strategyImage: '/services/dm-strategy.jpg',
      strategyAlt: 'Creative strategy team collaborating around project boards in a modern studio',
      workspaceImage: '/about/define-creative.jpg',
      workspaceAlt: 'Digital team coordinating campaign workflows and editorial visual decks',
      offeringsEyebrow: 'DIGITAL CAPABILITIES',
      offeringsTitle: 'Built For Intentional Attention.',
      offerings: [
        {
          index: '01',
          title: 'Social Media Marketing',
          summary:
            'Cohesive visual identity, consistent publishing, and brand voice designed for contemporary feeds.',
          pillar: 'CONSISTENCY & VOICE',
        },
        {
          index: '02',
          title: 'Digital Advertising Campaigns',
          summary:
            'Structured paid and organic campaign rollouts pairing persuasive creative with clear targeting.',
          pillar: 'CAMPAIGN ARCHITECTURE',
        },
        {
          index: '03',
          title: 'Content Strategies',
          summary:
            'Editorial calendars, narrative pillars, and format planning anchored to your commercial goals.',
          pillar: 'NARRATIVE ROADMAP',
        },
        {
          index: '04',
          title: 'Audience Engagement',
          summary:
            'Conversational storytelling and interactive media assets built to deepen community dialogue.',
          pillar: 'MEANINGFUL CONNECTION',
        },
        {
          index: '05',
          title: 'Online Brand Development',
          summary:
            'Unified digital presence ensuring every visual touchpoint reflects brand standards and quality.',
          pillar: 'BRAND COHESION',
        },
      ],
      editorialFeatureEyebrow: 'CAMPAIGN METHODOLOGY',
      editorialFeatureTitle: 'From Brief To Digital Presence.',
      editorialFeatureBody:
        'Effective digital marketing refuses noise. We connect research-led creative direction, studio-grade content production, and structured campaign planning so your brand stands out for the right reasons.',
      editorialPillars: [
        { label: 'ALIGN', text: 'Define audience perspective, positioning, and clear communication goals.' },
        { label: 'PRODUCE', text: 'Create sharp visual assets, reels, and campaign narratives that earn attention.' },
        { label: 'AMPLIFY', text: 'Deploy structured digital campaigns tailored around your business objectives.' },
      ],
    },
    ar: {
      eyebrow: '03 // اقتصاد الانتباه',
      headlineLine1: 'لا تكتفِ بالظهور.',
      headlineLine2: 'اصنع',
      headlineLine3: 'انطباعاً لا يُنسى.',
      intro:
        'نساعد الشركات على بناء روابط رقمية هادفة عبر المحتوى الإبداعي، الحملات الموجهة، واستراتيجيات التسويق المرتكزة على الجمهور.',
      marqueeWords: [
        'استراتيجية',
        'سرد قصصي',
        'تركيز على الجمهور',
        'حملات موجهة',
        'حضور رقمي',
        'توجيه إبداعي',
      ],
      heroAlt: 'مديرو التسويق الإبداعي يراجعون لوحات الحملات والمواد المرئية في الاستوديو',
      strategyImage: '/services/dm-strategy.jpg',
      strategyAlt: 'فريق العمل يناقش استراتيجيات الحملات الرقمية والمحتوى الإبداعي',
      workspaceImage: '/about/define-creative.jpg',
      workspaceAlt: 'فريق التسويق الرقمي ينسق تدفقات الحملات ومخرجات العرض',
      offeringsEyebrow: 'القدرات الرقمية',
      offeringsTitle: 'مصممة لجذب الانتباه الهادف.',
      offerings: [
        { index: '01', title: 'التسويق عبر منصات التواصل', summary: 'هوية مرئية متناسقة ونشر منتظم بصوت يعكس علامتك.', pillar: 'الثبات والهوية' },
        { index: '02', title: 'الحملات الإعلانية الرقمية', summary: 'إطلاق حملات مدروسة تجمع بين قوة المحتوى ودقة الاستهداف.', pillar: 'هندسة الحملات' },
        { index: '03', title: 'استراتيجيات المحتوى', summary: 'خطط تحريرية وتنسيق مرئي مرتبط مباشرة بأهداف الأعمال.', pillar: 'خارطة السرد' },
        { index: '04', title: 'تفاعل الجمهور', summary: 'محتوى حواري وتفاعلي يعمق العلاقة مع الجمهور المستهدف.', pillar: 'تواصل فعّال' },
        { index: '05', title: 'تطوير العلامة رقمياً', summary: 'حضور رقمي موحد يعكس جودة ومعايير علامتك التجارية.', pillar: 'اتساق الهوية' },
      ],
      editorialFeatureEyebrow: 'منهجية الحملات',
      editorialFeatureTitle: 'من الفكرة إلى حضور رقمي مؤثر.',
      editorialFeatureBody:
        'يرتكز التسويق الرقمي الناجح على الوضوح والتميز. نربط بين التوجيه الإبداعي وإنتاج المحتوى عالي الجودة وتخطيط الحملات المنظم.',
      editorialPillars: [
        { label: 'التوافق', text: 'فهم الجمهور وتحديد التموضع وأهداف التواصل بوضوح.' },
        { label: 'الإنتاج', text: 'ابتكار مواد بصرية ورسائل حملات تجذب الاهتمام.' },
        { label: 'الانتشار', text: 'إطلاق حملات رقمية منظمة تدعم أهداف نمو الأعمال.' },
      ],
    },
  },

  creativeContent: {
    en: {
      eyebrow: '04 // THE EDITING ROOM',
      headlineLine1: "IT'S ALL",
      headlineLine2: 'IN THE',
      headlineLine3: 'DETAILS.',
      intro:
        'Every cut, color, graphic and frame plays a part in shaping content that captures attention and communicates with purpose.',
      heroAlt: 'Multi-track nonlinear editing timeline on a studio display',
      suiteImage: '/about/define-precision.jpg',
      suiteAlt: 'Precision audio and visual calibration console inside a dark post-production suite',
      offeringsEyebrow: 'POST-PRODUCTION SUITE',
      offeringsTitle: 'Six Stages Of Visual Craft.',
      offerings: [
        {
          tc: '00:01:12:00',
          title: 'Video Editing',
          desc: 'Narrative pacing, multi-cam cutting, and structural assembly built around rhythm and clarity.',
        },
        {
          tc: '00:02:08:16',
          title: 'Motion Graphics',
          desc: 'Bespoke kinetic typography, lower thirds, visual systems, and animated titles.',
        },
        {
          tc: '00:03:04:08',
          title: 'Promotional Reels',
          desc: 'High-impact short-form edits and campaign trailers calibrated for screens vertical and wide.',
        },
        {
          tc: '00:04:19:22',
          title: 'Graphic Designing',
          desc: 'Editorial key visuals, broadcast frames, and brand identity collateral built for screen and print.',
        },
        {
          tc: '00:05:11:04',
          title: 'Social Media Content',
          desc: 'Cutdowns, visual carousels, and platform-native formats tailored to maintain brand rigor.',
        },
        {
          tc: '00:06:00:00',
          title: 'Creative Advertising Materials',
          desc: 'Cross-channel visual deliverables preparing brands for digital placements and broadcast.',
        },
      ],
      compareEyebrow: 'TRANSFORMATION BENCH',
      compareTitle: 'From Raw Capture To Finished Master.',
      compareSubtitle:
        'Drag or toggle the editorial wipe below to compare ungraded production capture against final finished mastering.',
      rawLabel: 'RAW PRODUCTION',
      rawMeta: 'CAMERA ORIGINAL · FLAT PROFILE · SET CAPTURE',
      rawImage: '/about/why-production.jpg',
      rawAlt: 'Raw camera production shoot on studio floor',
      masterLabel: 'FINISHED MASTER',
      masterMeta: 'GRADED TIMELINE · MOTION GRAPHICS · MIXED OUTPUT',
      masterImage: '/services/cc-master.jpg',
      masterAlt: 'Broadcast control and finished multi-feed calibrated visuals',
    },
    ar: {
      eyebrow: '04 // غرفة المونتاج',
      headlineLine1: 'السر كله',
      headlineLine2: 'يكمن في',
      headlineLine3: 'التفاصيل.',
      intro:
        'كل لقطة ولون وتصميم وإطار يساهم في تشكيل محتوى يجذب الانتباه ويوصل الرسالة بوضوح وهدف.',
      heroAlt: 'خط زمني احترافي للمونتاج الرقمي في غرفة ما بعد الإنتاج',
      suiteImage: '/about/define-precision.jpg',
      suiteAlt: 'وحدة معايرة الصوت والصورة داخل جناح ما بعد الإنتاج',
      offeringsEyebrow: 'جناح ما بعد الإنتاج',
      offeringsTitle: 'ست مراحل من الصياغة البصرية.',
      offerings: [
        { tc: '00:01:12:00', title: 'مونتاج الفيديو', desc: 'ضبط الإيقاع السردي وتجميع اللقطات بوضوح وانسيابية.' },
        { tc: '00:02:08:16', title: 'الموشن جرافيك', desc: 'تصاميم حركية وعناوين ديناميكية وأنظمة بصرية متقنة.' },
        { tc: '00:03:04:08', title: 'مقاطع ترويجية (Reels)', desc: 'مونتاج سريع ومؤثر مصمم للشاشات العمودية والأفقية.' },
        { tc: '00:04:19:22', title: 'التصميم الجرافيكي', desc: 'هويات بصرية ومواد إعلانية مصممة للعرض الرقمي والمرئي.' },
        { tc: '00:05:11:04', title: 'محتوى التواصل الاجتماعي', desc: 'صيغ مخصصة تحفظ جودة العلامة عبر كل منصة.' },
        { tc: '00:06:00:00', title: 'المواد الإعلانية الإبداعية', desc: 'مخرجات إبداعية متكاملة جاهزة للحملات الإعلانية.' },
      ],
      compareEyebrow: 'مقارنة المعالجة والتحول',
      compareTitle: 'من اللقطة الخام إلى النسخة النهائية.',
      compareSubtitle:
        'اسحب أو بدّل بين العرضين لمشاهدة التحول من التصوير الخام إلى المخرج النهائي المصقول.',
      rawLabel: 'التصوير الخام',
      rawMeta: 'ملف كاميرا أصلي · موقع التصوير',
      rawImage: '/about/why-production.jpg',
      rawAlt: 'تصوير خام بالكاميرا داخل الاستوديو',
      masterLabel: 'المخرج النهائي',
      masterMeta: 'ألوان مصححة · جرافيك · جاهز للبث',
      masterImage: '/services/cc-master.jpg',
      masterAlt: 'المخرجات النهائية المعايرة الجاهزة للبث والمنصات',
    },
  },

  eventMediaCoverage: {
    en: {
      eyebrow: '05 // NEVER MISS THE MOMENT',
      headlineLine1: 'THE MOMENT',
      headlineLine2: 'HAPPENS ONCE.',
      headlineLine3: 'MAKE IT LAST.',
      intro:
        'From major corporate occasions to intimate business gatherings, we capture the moments, energy and stories that deserve to be remembered.',
      heroAlt: 'Delegates and executives gathered inside a corporate auditorium conference',
      offeringsEyebrow: 'COVERAGE SCOPE',
      offeringsTitle: 'Seven Environments. Complete Readiness.',
      offerings: [
        {
          id: '01',
          name: 'Corporate Events',
          caption: 'Annual meetings, executive summits, and institutional milestones.',
        },
        {
          id: '02',
          name: 'Exhibitions',
          caption: 'Pavilion highlights, exhibitor interviews, and floor walkthroughs.',
        },
        {
          id: '03',
          name: 'Conferences',
          caption: 'Keynote multi-camera capture, panel stages, and delegate atmosphere.',
        },
        {
          id: '04',
          name: 'Product Launches',
          caption: 'Stage reveals, media arrivals, and structured launch documentation.',
        },
        {
          id: '05',
          name: 'Press Conferences',
          caption: 'Clean broadcast audio feeds, podium coverage, and press scrum photography.',
        },
        {
          id: '06',
          name: 'Interviews',
          caption: 'On-site speaker conversations captured in controlled audio and framing.',
        },
        {
          id: '07',
          name: 'Event Highlight Videos',
          caption: 'Fast-turnaround editorial recaps built to share the momentum immediately.',
        },
      ],
      documentaryEyebrow: 'DOCUMENTARY FIELD COVERAGE',
      documentaryTitle: 'Every Keynote, Floor Moment, And Backstage Cue.',
      documentaryBody:
        'We integrate into conferences, corporate forums, and exhibitions quietly and precisely — coordinating cameras, wireless audio consoles, and editing desks so every decisive moment lives well beyond the closing remarks.',
      galleryFrames: [
        {
          image: '/services/ev-console.jpg',
          caption: 'FIELD MIXING & INTERCOM // LIVE FLOOR CONTROL',
          alt: 'Digital live mixing console and crew radio beside conference auditorium seating',
        },
        {
          image: '/services/tv-control.jpg',
          caption: 'MULTI-CAMERA MONITORING // CONTINUOUS CAPTURE',
          alt: 'Broadcast monitors tracking multiple live camera feeds simultaneously',
        },
      ],
    },
    ar: {
      eyebrow: '05 // لا تفوّت اللحظة',
      headlineLine1: 'اللحظة',
      headlineLine2: 'تحدث مرة واحدة.',
      headlineLine3: 'اجعلها تدوم.',
      intro:
        'من المناسبات المؤسسية الكبرى إلى اللقاءات التنفيذية الخاصة، نوثق اللحظات والطاقة والقصص التي تستحق أن تبقى في الذاكرة.',
      heroAlt: 'حضور وقيادات أعمال داخل قاعة مؤتمرات وفعاليات شركات',
      offeringsEyebrow: 'نطاق التغطية',
      offeringsTitle: 'سبع بيئات عمل. جاهزية تامة.',
      offerings: [
        { id: '01', name: 'فعاليات الشركات', caption: 'الاجتماعات السنوية والقمم التنفيذية والمناسبات المؤسسية.' },
        { id: '02', name: 'المعارض', caption: 'تغطية الأجنحة، لقاءات العارضين، وجولات أرض المعرض.' },
        { id: '03', name: 'المؤتمرات', caption: 'تصوير الكلمات الرئيسية والجلسات الحوارية بأكثر من كاميرا.' },
        { id: '04', name: 'إطلاق المنتجات', caption: 'لحظات الكشف على المسرح وحضور الإعلام والضيوف.' },
        { id: '05', name: 'المؤتمرات الصحفية', caption: 'تغطية المنصات بنقاء صوتي وتصوير احترافي فوري.' },
        { id: '06', name: 'المقابلات الميدانية', caption: 'حوارات مباشرة مع المتحدثين في موقع الحدث.' },
        { id: '07', name: 'فيديوهات ملخص الفعالية', caption: 'ملخصات تحريرية متقنة تبرز زخم الحدث وأهم محطاته.' },
      ],
      documentaryEyebrow: 'التغطية التوثيقية الميدانية',
      documentaryTitle: 'كل كلمة رئيسية، كل تفاعل، وكل تفصيل في القاعة.',
      documentaryBody:
        'ندمج فرقنا بهدوء ودقة داخل المؤتمرات والمنتديات والمعارض — لتنسيق الكاميرات ووحدات الصوت والمونتاج الفوري بحيث يستمر أثر الحدث طويلاً بعد انتهائه.',
      galleryFrames: [
        {
          image: '/services/ev-console.jpg',
          caption: 'وحدة الصوت والتنسيق // إدارة القاعة المباشرة',
          alt: 'جهاز مزج الصوت المباشر وأجهزة الاتصال في قاعة مؤتمرات',
        },
        {
          image: '/services/tv-control.jpg',
          caption: 'المراقبة متعددة الكاميرات // توثيق مستمر',
          alt: 'شاشات بث تراقب زوايا التصوير المباشر أثناء الفعالية',
        },
      ],
    },
  },

  brandPromotions: {
    en: {
      eyebrow: '06 // THE BRAND SPOTLIGHT',
      headlineLine1: 'PUT YOUR BRAND',
      headlineLine2: 'WHERE IT',
      headlineLine3: 'BELONGS.',
      intro:
        'We create thoughtful promotional opportunities and branded media experiences that help businesses communicate their value and connect with relevant audiences.',
      heroAlt: 'Bespoke corporate campaign sketches, studio lens, and visual lookbook arranged on black marble in an illuminated venue',
      offeringsEyebrow: 'CAMPAIGN ARCHITECTURE',
      offeringsTitle: 'Five Pillars Of Brand Presence.',
      offerings: [
        {
          num: 'I',
          title: 'Business Profiling',
          description:
            'Structured editorial storytelling that positions your company mission, heritage, leadership, and capabilities clearly for stakeholders.',
        },
        {
          num: 'II',
          title: 'Branded Content',
          description:
            'Value-driven films, editorial features, and digital series crafted to carry your brand message authentically across screens.',
        },
        {
          num: 'III',
          title: 'Sponsorship Campaigns',
          description:
            'Curated television, event, and media sponsorship alignments connecting your brand with relevant cultural and business moments.',
        },
        {
          num: 'IV',
          title: 'Product Showcases',
          description:
            'Art-directed launches, tabletop productions, and broadcast showcases presenting flagship offerings in refined detail.',
        },
        {
          num: 'V',
          title: 'Customized Promotional Packages',
          description:
            'Tailored combinations spanning filming, KAY2 TV opportunities, and digital distribution structured around your exact objectives.',
        },
      ],
      spotlightEyebrow: 'THE EDITORIAL CAMPAIGN APPROACH',
      spotlightTitle: 'Meaningful Visibility, Designed Around Substance.',
      spotlightBody:
        'Brand elevation is built on clarity and presentation. Every promotional showcase combines thoughtful creative direction, broadcast and digital positioning, and cohesive visual standards worthy of the business behind it.',
      spotlightImages: [
        {
          image: '/services/bp-campaign.jpg',
          label: 'PARTNERSHIP ALIGNMENT',
          caption: 'Tailored campaign planning in Dubai',
          alt: 'Media producer and client aligning a customized promotional roadmap in a sunlit Dubai studio',
        },
        {
          image: '/services/vp-commercial.jpg',
          label: 'PRODUCT SPOTLIGHT',
          caption: 'Art-directed studio lighting & presentation',
          alt: 'Art-directed product commercial shoot in studio lighting',
        },
      ],
    },
    ar: {
      eyebrow: '06 // أضواء العلامة التجارية',
      headlineLine1: 'ضع علامتك',
      headlineLine2: 'حيث',
      headlineLine3: 'تستحق أن تكون.',
      intro:
        'نصمم فرصاً ترويجية مدروسة وتجارب إعلامية متخصصة تساعد الشركات على إيصال قيمتها والتواصل مع الجمهور المناسب.',
      heroAlt: 'مخططات حملة مؤسسية وعدسة تصوير وكتيبات عرض بصرية في قاعة مضاءة',
      offeringsEyebrow: 'هيكلة الحملات',
      offeringsTitle: 'خمس ركائز لحضور العلامة التجارية.',
      offerings: [
        { num: 'I', title: 'ملفات الأعمال التعريفية', description: 'سرد تحريري منظم يبرز رؤية الشركة وقدراتها وقيادتها بوضوح.' },
        { num: 'II', title: 'المحتوى المدعوم بالعلامة', description: 'أفلام وتقارير وسلاسل رقمية تنقل رسالة علامتك بأسلوب أصيل.' },
        { num: 'III', title: 'حملات الرعاية', description: 'شراكات رعاية تلفزيونية وإعلامية تربط علامتك بالفعاليات والجمهور.' },
        { num: 'IV', title: 'عروض المنتجات', description: 'إطلاقات وعروض استوديو مصممة لإبراز المنتجات بأدق تفاصيلها.' },
        { num: 'V', title: 'باقات ترويجية مخصصة', description: 'حزم متكاملة تجمع بين الإنتاج والظهور على KAY2 TV والتسويق الرقمي.' },
      ],
      spotlightEyebrow: 'منهجية الحملات الراقية',
      spotlightTitle: 'ظهور هادف، مصمم على أساس الجوهر والاحترافية.',
      spotlightBody:
        'ترتقي مكانة العلامة عبر وضوح الرسالة وجودة التقديم. يجمع كل ظهور ترويجي بين التوجيه الإبداعي والانتشار المدروس عبر الشاشات.',
      spotlightImages: [
        {
          image: '/services/bp-campaign.jpg',
          label: 'تخطيط الشراكة',
          caption: 'تصميم حملات ترويجية مخصصة في دبي',
          alt: 'اجتماع تخطيط حملة ترويجية مخصصة في استوديو بدبي',
        },
        {
          image: '/services/vp-commercial.jpg',
          label: 'تسليط الضوء على المنتج',
          caption: 'إضاءة استوديو احترافية لعرض المنتجات',
          alt: 'تصوير منتج في استوديو بإضاءة تحريرية موجهة',
        },
      ],
    },
  },
};
