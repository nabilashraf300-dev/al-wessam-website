export type Locale = 'ar' | 'en';

export interface BilingualText {
  ar: string;
  en: string;
}

export const companyInfo = {
  name: {
    ar: 'شركة الوسام للمقاولات',
    en: 'Al Wessam Contracting Co.',
  },
  legalName: {
    ar: 'شركة الوسام للمقاولات (شركة شخص واحد)',
    en: 'Al Wessam Contracting Company (One Person LLC)',
  },
  acronym: 'ACC',
  establishedHijri: '1423 هـ',
  establishedGregorian: '2002 م',
  establishedLabel: {
    ar: 'تأسست عام 1423 هـ (2002 م)',
    en: 'Established 1423 AH (2002 AD)',
  },
  tagline: {
    ar: 'نبني اليوم... لنصنع المستقبل',
    en: 'Building Today, Shaping Tomorrow.',
  },
  secondaryMotto: {
    ar: 'نشيّد الجودة... ونرتقي بالتنفيذ',
    en: 'Building Quality... Elevating Execution',
  },
  heritageMotto: {
    ar: 'بناء المستقبل بروح المكان',
    en: 'Building the Future with the Spirit of Place',
  },
  phone: '+966 50 564 3337',
  phoneRaw: '966505643337',
  email: 'Alwessam7@gmail.com',
  unifiedNumber: '7012624875',
  scaMembership: '106110611',
  vatNumber: '311109963300003',
  capital: {
    ar: '1,500,000 ريال سعودي',
    en: 'SAR 1,500,000',
  },
  headquarters: {
    ar: 'شارع أبي محمد عبدالله التاجر، حي الرائد، بلجرشي 65651، منطقة الباحة، المملكة العربية السعودية',
    en: 'Abi Mohammed Abdullah Al-Tajer St., Al-Raed District, Baljurashi 65651, Al-Baha Region, Kingdom of Saudi Arabia',
  },
  regions: {
    ar: 'الرياض – أبها – الباحة',
    en: 'Riyadh – Abha – Al-Baha',
  },
  workingHours: {
    ar: 'الأحد – الخميس: 8:00 صباحاً – 5:00 مساءً',
    en: 'Sunday – Thursday: 8:00 AM – 5:00 PM',
  },
  whatsappUrl: (locale: Locale, customMessage?: string) => {
    const defaultMsg =
      locale === 'ar'
        ? 'السلام عليكم، أرغب بالتواصل مع شركة الوسام للمقاولات بخصوص مشروع / استفسار.'
        : 'Hello, I would like to contact Al Wessam Contracting Co. regarding a project inquiry.';
    return `https://wa.me/966505643337?text=${encodeURIComponent(customMessage || defaultMsg)}`;
  },
};

export const heroContent = {
  badge: {
    ar: 'خبرة تمتد منذ عام 1423 هـ • مصنفة حكومياً ومعتمدة في منصة اعتماد',
    en: 'Over Two Decades Since 1423 AH • Government Classified & Etimad Verified',
  },
  subtitle: {
    ar: 'شركة وطنية رائدة في المقاولات العامة والمباني والبنية التحتية وتطوير المواقع التراثية بالمملكة العربية السعودية، نجمع بين الدقة الهندسية والالتزام بأعلى معايير الجودة والسلامة المهنية وفق نظام ISO 9001:2015.',
    en: 'A leading Saudi national contracting company specializing in general contracting, buildings, infrastructure, and heritage site development — combining engineering precision with ISO 9001:2015 quality and occupational safety standards.',
  },
  primaryCta: {
    ar: 'استعرض مشاريعنا',
    en: 'Explore Our Projects',
  },
  secondaryCta: {
    ar: 'تواصل معنا الآن',
    en: 'Request a Consultation',
  },
};

export const companyStats = [
  {
    value: '1423',
    suffix: { ar: 'هـ', en: 'AH' },
    label: { ar: 'سنة التأسيس (أكثر من 24 عاماً)', en: 'Year Founded (24+ Years)' },
    sub: { ar: 'خبرة متواصلة في السوق السعودي', en: 'Continuous Saudi Market Experience' },
  },
  {
    value: '+70',
    suffix: { ar: '', en: '' },
    label: { ar: 'مشروع أهلي منفّذ', en: 'Private Projects Delivered' },
    sub: { ar: 'قص وحفر وإنشاء وتشطيب متكامل', en: 'Excavation, Construction & Fit-Out' },
  },
  {
    value: '+22',
    suffix: { ar: '', en: '' },
    label: { ar: 'مشروع حكومي وبلدي وتجاري', en: 'Government & Commercial Projects' },
    sub: { ar: 'لصالح الأمانات والوزارات والقطاع الخاص', en: 'Municipalities, Ministries & Private Sector' },
  },
  {
    value: '14',
    suffix: { ar: '', en: '' },
    label: { ar: 'عقد حكومي على منصة اعتماد', en: 'Verified Etimad Contracts' },
    sub: { ar: 'بقيمة إجمالية تتجاوز 17.2 مليون ريال', en: 'Totaling Over SAR 17.2 Million' },
  },
  {
    value: '0',
    suffix: { ar: '', en: '' },
    label: { ar: 'إصابات عمل ومخالفات', en: 'Safety Injuries & Violations' },
    sub: { ar: 'بشهادة التأمينات الاجتماعية ومنصة قوى', en: 'Certified by GOSI & Qiwa' },
  },
];

export const chairmanMessage = {
  title: {
    ar: 'كلمة رئيس مجلس الإدارة',
    en: "Chairman's Message",
  },
  name: {
    ar: 'محمد بن علي بن مسعود الغامدي',
    en: 'Mohammed bin Ali bin Masoud Al-Ghamdi',
  },
  role: {
    ar: 'رئيس مجلس الإدارة والمدير العام',
    en: 'Chairman & General Manager',
  },
  image: '/images/sections/chairman.jpg',
  quote: {
    ar: 'في ضوء التطورات الكبيرة والمتسارعة التي تشهدها المملكة، وتماشياً مع رؤية خادم الحرمين الشريفين الملك سلمان بن عبد العزيز آل سعود وولي عهده الأمير محمد بن سلمان آل سعود رعاهم الله، الرامية لأن تكون المملكة العربية السعودية صاحبة الرقم واحد في كل المجالات؛ فإن شركة الوسام للمقاولات تعد شريكاً استراتيجياً في ترسيخ هذه المكانة، وتسهم في تعزيز رؤية المملكة 2030 من خلال تقديم خدماتها بأعلى معايير الجودة المعتمدة والمتوافقة مع تطلعات المملكة، ونشر ثقافة التميز الهندسي وبناء شراكة مجتمعية فاعلة.',
    en: 'In light of the remarkable and rapid transformation witnessed across the Kingdom of Saudi Arabia, and in alignment with the Vision of the Custodian of the Two Holy Mosques King Salman bin Abdulaziz Al Saud and His Royal Highness Crown Prince Mohammed bin Salman — aiming to position Saudi Arabia as a global leader across every sector — Al Wessam Contracting Company stands as a strategic partner in advancing Saudi Vision 2030. We remain steadfast in delivering our projects to the highest certified standards of quality, engineering excellence, and sustainable community partnership.',
  },
};

export const aboutContent = {
  overviewTitle: {
    ar: 'من نحن — نبذة عن شركة الوسام للمقاولات',
    en: 'About Al Wessam Contracting Company',
  },
  paragraphs: [
    {
      ar: 'تأسست شركة الوسام للمقاولات عام 1423هـ (2002م)، واكتسبت منذ انطلاقتها خبرة عملية ممتدة في قطاع المقاولات العامة، مع تركيز خاص على المشاريع ذات الطابع التراثي والعمراني المميز.',
      en: 'Established in 1423 AH (2002 AD), Al Wessam Contracting Company has built over two decades of hands-on expertise in general contracting across Saudi Arabia, with a distinguished focus on architectural heritage and urban identity projects.',
    },
    {
      ar: 'بنت الشركة مسيرتها المهنية على الجمع بين الدقة الهندسية والوعي بالقيمة التاريخية والمعمارية للمواقع، بحيث لا يقتصر دورها على التنفيذ الإنشائي فحسب، بل يمتد إلى الحفاظ على الهوية العمرانية والبعد الثقافي للمكان.',
      en: 'Throughout its journey, the company has united engineering precision with a deep respect for the historical and architectural value of each site — extending beyond structural construction to preserve urban identity and cultural authenticity.',
    },
    {
      ar: 'حرصت شركة الوسام منذ تأسيسها على تطوير قدراتها الفنية والتنفيذية بما يواكب الأنظمة والمعايير المعتمدة، مع الالتزام التام باشتراطات الجهات المختصة، وقد مكّنها ذلك من تنفيذ مشاريع متنوعة لصالح جهات حكومية وأمانات وبلديات ووزارات، إضافة إلى أكثر من 70 مشروعاً أهلياً وتجارياً وفق منهجية متوازنة تحقق الجودة والاستدامة.',
      en: 'Since its inception, Al Wessam has continually advanced its technical and operational capabilities in full compliance with Saudi regulatory frameworks. This commitment has enabled the delivery of major government, municipal, and ministerial projects alongside more than 70 private residential and commercial developments.',
    },
  ],
  vision: {
    title: { ar: 'الرؤية', en: 'Our Vision' },
    text: {
      ar: 'أن تكون شركة الوسام من الشركات الوطنية الرائدة في تنفيذ مشاريع المقاولات ذات البعد العمراني والتراثي، وفق أعلى معايير الجودة والاحترافية.',
      en: 'To be among the leading national Saudi contracting companies in delivering construction projects with architectural and heritage significance to the highest standards of quality and professionalism.',
    },
  },
  mission: {
    title: { ar: 'الرسالة', en: 'Our Mission' },
    text: {
      ar: 'تقديم حلول إنشائية متكاملة تحقق متطلبات الجهات الحكومية والخاصة، مع الالتزام بالحفاظ على الهوية المعمارية، وجودة التنفيذ، والسلامة المهنية.',
      en: 'To deliver integrated construction solutions that meet the expectations of government and private clients while safeguarding architectural identity, execution quality, and occupational safety.',
    },
  },
  values: [
    {
      id: 'commitment',
      title: { ar: 'الالتزام', en: 'Commitment' },
      desc: {
        ar: 'الوفاء الكامل بالجداول الزمنية المعتمدة وبكافة بنود العقود والمواصفات الفنية.',
        en: 'Strict adherence to approved schedules, contractual obligations, and technical specifications.',
      },
    },
    {
      id: 'quality',
      title: { ar: 'الجودة', en: 'Quality' },
      desc: {
        ar: 'تطبيق نظام إدارة الجودة ISO 9001:2015 في جميع مراحل الدراسة والتنفيذ والتسليم.',
        en: 'Full implementation of ISO 9001:2015 quality management across study, execution, and handover.',
      },
    },
    {
      id: 'integrity',
      title: { ar: 'الأمانة المهنية', en: 'Professional Integrity' },
      desc: {
        ar: 'شفافية تامة وتعاملات قانونية موثقة تمنح عملاءنا الأمان والثقة المطلقة.',
        en: 'Complete transparency and documented legal compliance providing clients with confidence and trust.',
      },
    },
    {
      id: 'heritage',
      title: { ar: 'احترام الهوية العمرانية', en: 'Respect for Urban Identity' },
      desc: {
        ar: 'تنفيذ المشاريع بروح المكان وصون القيمة التاريخية والمعمارية للمواقع التراثية.',
        en: 'Building with the spirit of place while preserving the historical value of heritage sites.',
      },
    },
    {
      id: 'teamwork',
      title: { ar: 'العمل بروح الفريق', en: 'Teamwork' },
      desc: {
        ar: 'نخبة من المهندسين والفنيين والمستشارين يعملون بتكامل لتحقيق رؤية كل مشروع.',
        en: 'A multidisciplinary team of engineers, specialists, and consultants aligned to deliver every vision.',
      },
    },
  ],
};

export const whyChooseUs = {
  title: {
    ar: 'لماذا تختار شركة الوسام للمقاولات؟',
    en: 'Why Choose Al Wessam Contracting?',
  },
  subtitle: {
    ar: 'شركة مقاولات بفارق حقيقي تجمع بين الجاهزية الحكومية الموثقة والخبرة الميدانية الممتدة',
    en: 'A contracting partner with a measurable difference — verified government readiness paired with field-proven expertise',
  },
  pillars: [
    {
      icon: 'shield',
      title: { ar: 'جاهزية حكومية وتصنيف رسمي معتمد', en: 'Government Classification & Etimad Track Record' },
      desc: {
        ar: 'مصنفة من وزارة البلديات والإسكان (الدرجة الرابعة في التشغيل والصيانة والخدمات، والدرجة الخامسة في التشييد والبناء) مع 14 عقداً حكومياً موثقاً على منصة اعتماد.',
        en: 'Classified by the Ministry of Municipalities & Housing (Grade 4 in O&M & Services; Grade 5 in Construction & Building) with 14 verified government contracts on the Etimad platform.',
      },
    },
    {
      icon: 'award',
      title: { ar: 'نظام جودة ISO 9001:2015 وسجل سلامة صفري', en: 'ISO 9001:2015 Quality & Zero-Injury Safety Record' },
      desc: {
        ar: 'نطبق سياسة جودة موثقة (ACC-QMS-POL-01) مع سجل معتمد من التأمينات الاجتماعية خالٍ تماماً من إصابات العمل (0 إصابات) وصفر مخالفات في منصة قوى.',
        en: 'Operating under documented QMS policy (ACC-QMS-POL-01) with a GOSI-certified record of 0 occupational injuries and 0 active violations on Qiwa.',
      },
    },
    {
      icon: 'landmark',
      title: { ar: 'تخصص فريد في التراث والهوية العمرانية', en: 'Specialized Heritage & Urban Identity Expertise' },
      desc: {
        ar: 'خبرة ميدانية عميقة في ترميم القرى التراثية والتكسية الحجرية الطبيعية وتأهيل المواقع الجبلية والسياحية في مناطق الباحة وعسير دون الإخلال بأصالتها.',
        en: 'Proven field expertise in restoring heritage villages, natural stone cladding, and mountain tourism landmarks across Al-Baha and Asir without compromising authenticity.',
      },
    },
    {
      icon: 'users',
      title: { ar: 'فريق هندسي واستشاري متعدد التخصصات', en: 'Multidisciplinary Engineering & Advisory Team' },
      desc: {
        ar: 'يضم فريقنا احترافيين في أعمال البناء، مهندسين معماريين، متخصصين في التشطيبات والصيانة والتمديدات، ومخططين قانونيين ومستشارين يرافقون المشروع حتى التسليم.',
        en: 'Comprising construction specialists, architects, MEP and finishing experts, legal project planners, and dedicated advisors supporting your project through handover.',
      },
    },
    {
      icon: 'clock',
      title: { ar: 'تخطيط ذكي والتزام دقيق بالوقت', en: 'Smart Planning & On-Time Delivery' },
      desc: {
        ar: 'منهجية تنفيذ واضحة من 4 مراحل تشمل الدراسة والتحليل، التخطيط والتجهيز، التنفيذ والمتابعة، والجودة والتسليم ضمن الجداول الزمنية المعتمدة.',
        en: 'A structured 4-stage execution methodology — Study, Mobilization, Supervision, and Handover — delivering consistently within approved timelines.',
      },
    },
    {
      icon: 'fileCheck',
      title: { ar: 'تعاملات نظامية موثقة وتوطين بلاتيني', en: 'Full Legal Compliance & Platinum Saudization' },
      desc: {
        ar: 'تعاملات قانونية موثقة تمنح عملاءنا مساحة من الأمان والراحة، مع تصنيف نطاقات بلاتيني (33.33%) والتزام كامل بكافة الأنظمة واللوائح السعودية.',
        en: 'Documented legal governance giving clients complete peace of mind, backed by Platinum Nitaqat status (33.33% Saudization) and full Saudi regulatory compliance.',
      },
    },
  ],
};

export const methodologyStages = [
  {
    number: '01',
    title: { ar: 'الدراسة والتحليل', en: 'Study & Analysis' },
    points: {
      ar: [
        'دراسة نطاق الأعمال ومتطلبات المشروع بدقة',
        'معاينة الموقع ومراجعة المخططات والمواصفات',
        'حصر التحديات وتحليل المخاطر والاحتياجات',
      ],
      en: [
        'Detailed review of project scope and technical requirements',
        'Site inspection and blueprint/specification verification',
        'Risk analysis, site constraints, and resource assessment',
      ],
    },
  },
  {
    number: '02',
    title: { ar: 'التخطيط والتجهيز', en: 'Planning & Mobilization' },
    points: {
      ar: [
        'إعداد البرنامج الزمني وخطة التنفيذ التفصيلية',
        'تحديد الموارد والكوادر الهندسية والمعدات اللازمة',
        'اعتماد المواد وخطط الجودة والسلامة المهنية',
      ],
      en: [
        'Developing master schedules and execution plans',
        'Allocating engineering teams, skilled labor, and equipment',
        'Material approvals alongside QA/QC and HSE plans',
      ],
    },
  },
  {
    number: '03',
    title: { ar: 'التنفيذ والمتابعة', en: 'Execution & Supervision' },
    points: {
      ar: [
        'تنفيذ الأعمال وفق المواصفات القياسية المعتمدة',
        'الإشراف الميداني والمتابعة الدورية لمؤشرات الأداء',
        'التنسيق المستمر مع الجهات ذات العلاقة ومعالجة الملاحظات',
      ],
      en: [
        'Executing site works strictly to approved standards',
        'Continuous field supervision and periodic performance tracking',
        'Proactive coordination with authorities and stakeholders',
      ],
    },
  },
  {
    number: '04',
    title: { ar: 'الجودة والتسليم', en: 'Quality & Handover' },
    points: {
      ar: [
        'إجراء الفحوصات والاستلامات المرحلية والنهائية',
        'معالجة الملاحظات واستكمال الأعمال بدقة عالية',
        'التسليم النهائي والتوثيق والتشغيل عند الحاجة',
      ],
      en: [
        'Phased and final technical inspections and testing',
        'Precision snag resolution and completion verification',
        'Final handover, as-built documentation, and O&M support',
      ],
    },
  },
];

export const orgStructure = {
  ceo: { ar: 'المدير العام', en: 'General Manager' },
  departments: [
    {
      name: { ar: 'الإدارة الفنية', en: 'Technical Department' },
      sub: [{ ar: 'مدير المشاريع', en: 'Projects Manager' }],
    },
    {
      name: { ar: 'إدارة الجودة', en: 'Quality Management' },
      sub: [],
    },
    {
      name: { ar: 'إدارة التسويق والمبيعات', en: 'Marketing & Sales' },
      sub: [],
    },
    {
      name: { ar: 'الإدارة المالية والموارد البشرية', en: 'Finance & Human Resources' },
      sub: [
        { ar: 'الموارد المالية', en: 'Financial Resources' },
        { ar: 'شؤون الموظفين', en: 'Personnel Affairs' },
      ],
    },
  ],
};

export const qualityPolicy = {
  code: 'ACC-QMS-POL-01',
  issueDate: '2021/01/01',
  version: '01',
  standard: 'ISO 9001:2015',
  summary: {
    ar: 'نلتزم في شركة الوسام للمقاولات بتقديم أفضل معايير الجودة في الإنشاءات العامة للمباني السكنية والحكومية، وترميمات المباني التاريخية والتراثية والأثرية، وإنشاء الطرق والشوارع والأرصفة، وتمديدات الشبكات، والتكسية الحجرية وأعمال الديكور، وفق نظام إدارة الجودة ISO 9001:2015 وتماشياً مع استراتيجيات التحول لرؤية المملكة 2030.',
    en: 'Al Wessam Contracting Co. is committed to upholding the highest quality standards across residential and government buildings, historic and heritage restoration, roads and infrastructure, utility networks, stone cladding, and interior fit-outs — operating under an ISO 9001:2015 Quality Management System aligned with Saudi Vision 2030.',
  },
  commitments: {
    ar: [
      'اعتماد إطار عمل للخطة الاستراتيجية للشركة لتطبيق وتنفيذ ومراجعة الالتزام بسياسة إدارة الجودة.',
      'تطبيق معايير الجودة العالمية والتشريعات واللوائح السعودية المعتمدة.',
      'توثيق العمليات والمراجعة والتطوير والتحسين المستمر وفق متطلبات نظام إدارة الجودة.',
      'متابعة رضا العملاء والجهات المستفيدة وتقييم واختيار الموردين وفق معايير دقيقة.',
    ],
    en: [
      'Establishing a strategic framework to implement, monitor, and review our Quality Management Policy.',
      'Enforcing international quality standards alongside all Saudi statutory regulations.',
      'Documenting workflows for ongoing audits, development, and continuous improvement.',
      'Tracking client satisfaction and evaluating suppliers against rigorous quality benchmarks.',
    ],
  },
};
