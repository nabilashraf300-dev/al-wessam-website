import { BilingualText } from './company';

export type ProjectCategory =
  | 'ongoing'
  | 'heritage'
  | 'buildings'
  | 'parks'
  | 'infrastructure'
  | 'beautification';

export interface ProjectItem {
  slug: string;
  code: string;
  title: BilingualText;
  location: BilingualText;
  client: BilingualText;
  category: ProjectCategory;
  categoryLabel: BilingualText;
  status: 'in-progress' | 'executed';
  completion: number; // 98, 40 for ongoing; 100 for executed
  purpose?: BilingualText;
  summary: BilingualText;
  scope: { ar: string[]; en: string[] };
  images: string[]; // empty for ongoing projects without supplied site photos (no fake photos!)
  featured?: boolean;
  milestones?: {
    label: BilingualText;
    done: boolean;
  }[];
}

export interface EtimadContract {
  no: number;
  title: BilingualText;
  contractNumber: string;
  startDateHijri: string;
  valueSar: string;
  status: BilingualText;
}

// =====================================================================
// 1. ONGOING FEATURED PROJECTS (Explicitly required — In Progress only!)
// =====================================================================
export const ongoingProjects: ProjectItem[] = [
  {
    slug: 'bani-hilal-hotel',
    code: 'ON-01',
    title: {
      ar: 'مشروع إنشاء فندق بني هلال',
      en: 'Bani Hilal Hotel Construction Project',
    },
    location: {
      ar: 'مدينة بني هلال، المملكة العربية السعودية',
      en: 'Bani Hilal City, Saudi Arabia',
    },
    client: {
      ar: 'قطاع الضيافة والسياحة',
      en: 'Hospitality & Tourism Sector',
    },
    category: 'ongoing',
    categoryLabel: {
      ar: 'قيد التنفيذ • مشاريع فندقية',
      en: 'In Progress • Hospitality',
    },
    status: 'in-progress',
    completion: 98,
    purpose: {
      ar: 'إنشاء فندق متكامل يخدم المسافرين والسياح بأعلى معايير الضيافة والراحة في مدينة بني هلال.',
      en: 'A modern hotel dedicated to serving travelers and tourists in Bani Hilal City with high hospitality standards.',
    },
    summary: {
      ar: 'مشروع فندقي متكامل في مدينة بني هلال يهدف إلى خدمة المسافرين والسياح وتدعيم البنية السياحية في المنطقة. وصل المشروع إلى مراحل التسليم النهائية بنسبة إنجاز 98% مع استكمال التشطيبات الدقيقة والاختبارات التشغيلية.',
      en: 'An integrated hospitality development in Bani Hilal City designed to serve travelers and tourists. Currently at 98% completion, the project is in final architectural commissioning and pre-handover quality inspection.',
    },
    scope: {
      ar: [
        'تنفيذ الهيكل الإنشائي والأعمال المعمارية الكاملة للفندق',
        'أعمال التمديدات الكهروميكانيكية والأنظمة الفندقية والسلامة',
        'التشطيبات الداخلية والواجهات الخارجية وفق معايير الضيافة',
        'اختبارات الجودة النهائية والتجهيز للتسليم والتشغيل (جاري الاستكمال)',
      ],
      en: [
        'Complete structural construction and architectural building envelope',
        'Integrated MEP, fire safety, and hospitality utility systems',
        'Interior fit-out and facade finishing tailored for travelers and guests',
        'Final QA/QC commissioning and handover preparation (currently underway)',
      ],
    },
    images: [],
    featured: true,
    milestones: [
      { label: { ar: 'الأعمال الإنشائية والهيكل', en: 'Structural & Core Works' }, done: true },
      { label: { ar: 'التمديدات الكهروميكانيكية', en: 'MEP & Safety Systems' }, done: true },
      { label: { ar: 'التشطيبات المعمارية والواجهات', en: 'Architectural & Facade Finishes' }, done: true },
      { label: { ar: 'الاختبارات النهائية والتسليم (2% متبقية)', en: 'Final Commissioning & Handover (2% remaining)' }, done: false },
    ],
  },
  {
    slug: 'square-al-khayaliyah-al-mindak',
    code: 'ON-02',
    title: {
      ar: 'مشروع سكوير الخيالية – المندق',
      en: 'Square Al Khayaliyah Project – Al Mindak',
    },
    location: {
      ar: 'محافظة المندق، منطقة الباحة',
      en: 'Al Mindak Governorate, Al-Baha Region',
    },
    client: {
      ar: 'مشروع تطوير تجاري وعمراني',
      en: 'Commercial & Urban Development',
    },
    category: 'ongoing',
    categoryLabel: {
      ar: 'قيد التنفيذ • تطوير عمراني وتجاري',
      en: 'In Progress • Commercial Square',
    },
    status: 'in-progress',
    completion: 40,
    purpose: {
      ar: 'تطوير وجهة عمرانية وتجارية عصرية في محافظة المندق تواكب النمو السياحي والخدمي في منطقة الباحة.',
      en: 'A contemporary commercial and urban destination in Al Mindak supporting tourism and community growth in Al-Baha.',
    },
    summary: {
      ar: 'أحد أبرز المشاريع الجارية لشركة الوسام للمقاولات في محافظة المندق، يُنفّذ وفق منهجية الجودة والجدول الزمني المعتمد، وقد بلغت نسبة الإنجاز الفعلية 40% مع تواصل الأعمال الإنشائية الميدانية بوتيرة منتظمة.',
      en: 'One of Al Wessam Contracting Company’s flagship active developments in Al Mindak. Executed under strict QA/QC controls and schedule governance, the project stands at 40% completion with active structural works progressing on site.',
    },
    scope: {
      ar: [
        'تجهيز الموقع وأعمال الحفر والأساسات الإنشائية',
        'تنفيذ الهياكل الخرسانية والمباني التجارية للسكوير (قيد التنفيذ)',
        'تأسيس البنية التحتية والشبكات والخدمات المساندة',
        'أعمال الواجهات والساحات الخارجية والمواقف في المراحل القادمة',
      ],
      en: [
        'Site preparation, excavation, and foundational engineering',
        'Primary concrete structures and commercial pavilions (in progress)',
        'Site utility networks and supporting civil infrastructure',
        'Upcoming architectural facades, public plazas, and landscaping phases',
      ],
    },
    images: [],
    featured: true,
    milestones: [
      { label: { ar: 'تجهيز الموقع والأساسات', en: 'Site Mobilization & Foundations' }, done: true },
      { label: { ar: 'الأعمال الإنشائية والهيكل (جارية)', en: 'Structural Framing (Active)' }, done: false },
      { label: { ar: 'التمديدات والتشطيبات', en: 'MEP & Architectural Finishes' }, done: false },
      { label: { ar: 'التسليم النهائي', en: 'Final Handover' }, done: false },
    ],
  },
];

// =====================================================================
// 2. OFFICIAL EXECUTED PROJECTS FROM COMPANY PROFILE PDF (REAL PHOTOS!)
// =====================================================================
export const executedProjects: ProjectItem[] = [
  {
    slug: 'al-hidn-heritage-village-asir',
    code: '01',
    title: {
      ar: 'مشروع صيانة وتطوير قرية الحضن التراثية',
      en: 'Al-Hidn Heritage Village Development & Restoration',
    },
    location: { ar: 'منطقة عسير', en: 'Asir Region' },
    client: { ar: 'أمانة منطقة عسير', en: 'Asir Region Municipality' },
    category: 'heritage',
    categoryLabel: { ar: 'تطوير مواقع تراثية', en: 'Heritage Development' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'أعمال صيانة وتطوير ومعالجة إنشائية للمسارات والواجهات والعناصر التراثية في قرية الحضن بما يحافظ على الهوية العمرانية الأصيلة للموقع وفق اشتراطات الجهات المختصة.',
      en: 'Comprehensive restoration and structural preservation of pathways, stone facades, and historic architectural elements in Al-Hidn Village while safeguarding its authentic Asiri urban heritage.',
    },
    scope: {
      ar: [
        'ترميم الواجهات الحجرية والطينية التقليدية',
        'تأهيل الممرات الحجرية والمدرجات والسلالم التراثية',
        'معالجة إنشائية تحافظ على العناصر المعمارية الأصيلة',
      ],
      en: [
        'Restoration of traditional stone and whitewashed facades',
        'Rehabilitation of natural stone pathways and heritage staircases',
        'Structural consolidation complying with heritage authority standards',
      ],
    },
    images: ['/images/projects/01-al-hidn-1.jpg', '/images/projects/01-al-hidn-2.jpg'],
    featured: true,
  },
  {
    slug: 'al-sahab-overlook-albaha',
    code: '02',
    title: {
      ar: 'مشروع تحسين وتطوير مطل السحاب بالباحة',
      en: 'Al-Sahab Overlook Beautification & Development',
    },
    location: { ar: 'منطقة الباحة', en: 'Al-Baha Region' },
    client: { ar: 'أمانة منطقة الباحة', en: 'Al-Baha Region Municipality' },
    category: 'parks',
    categoryLabel: { ar: 'حدائق ومطلات سياحية', en: 'Parks & Overlooks' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'تحسين المشهد البصري وتطوير المسارات الجبلية والمدرجات الحجرية وعناصر الجلسات والإنارة المعمارية في مطل السحاب السياحي بالباحة.',
      en: 'Enhancing the scenic overlook with terraced stone retaining walls, pedestrian trails, landscaped seating zones, and architectural night lighting in Al-Baha.',
    },
    scope: {
      ar: [
        'تطوير المسارات والمدرجات الجبلية الحجرية',
        'تجهيز الجلسات العائلية والمسطحات الخضراء',
        'توريد وتركيب أنظمة الإنارة الليلية التجميلية',
      ],
      en: [
        'Terraced highland stone retaining walls and walkways',
        'Landscaped greenery and family seating areas',
        'Architectural pathway and wall illumination systems',
      ],
    },
    images: ['/images/projects/02-al-sahab-1.jpg', '/images/projects/02-al-sahab-2.jpg'],
    featured: true,
  },
  {
    slug: 'stone-cladding-parks-albaha',
    code: '03',
    title: {
      ar: 'مشروع تكسية حجرية بالحدائق والمنتزهات',
      en: 'Natural Stone Cladding in Parks & Recreation Sites',
    },
    location: { ar: 'منطقة الباحة', en: 'Al-Baha Region' },
    client: { ar: 'أمانة منطقة الباحة', en: 'Al-Baha Region Municipality' },
    category: 'heritage',
    categoryLabel: { ar: 'تكسية حجرية وتراث', en: 'Stone Cladding' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'تنفيذ أعمال التكسية الحجرية الطبيعية للجدران والأقواس والعناصر التجميلية في حدائق ومنتزهات منطقة الباحة لتعزيز الجودة البصرية والمتانة العمرانية.',
      en: 'Crafted natural stone masonry cladding for park walls, architectural arches, and structural columns across Al-Baha’s public parks for lasting visual elegance.',
    },
    scope: {
      ar: [
        'أعمال بناء وتكسية بالحجر الطبيعي المحلي',
        'إنشاء الأقواس والمداخل الحجرية التراثية',
        'معالجة الفواصل والأسطح لمقاومة العوامل الجوية',
      ],
      en: [
        'Local natural stone masonry and facade cladding',
        'Traditional stone archway construction',
        'Weather-resistant pointing and structural finishing',
      ],
    },
    images: ['/images/projects/03-stone-cladding-1.jpg', '/images/projects/03-stone-cladding-2.jpg'],
    featured: true,
  },
  {
    slug: 'othaim-mall-baljurashi',
    code: '10',
    title: {
      ar: 'مشروع مجمع تجاري ببلجرشي – العثيم مول',
      en: 'Baljurashi Commercial Complex – Othaim Mall',
    },
    location: { ar: 'محافظة بلجرشي، منطقة الباحة', en: 'Baljurashi, Al-Baha Region' },
    client: { ar: 'القطاع الخاص / أسواق العثيم', en: 'Private Sector / Othaim Commercial' },
    category: 'buildings',
    categoryLabel: { ar: 'مباني ومجمعات تجارية', en: 'Commercial Buildings' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'تنفيذ مجمع تجاري حديث في محافظة بلجرشي يضم متاجر كبرى ومرافق متكاملة وواجهات معمارية وتشطيبات عالية الجودة ومواقف مجهزة.',
      en: 'Delivery of a modern retail and commercial complex in Baljurashi featuring major retail anchors, contemporary facades, high-grade finishes, and organized parking infrastructure.',
    },
    scope: {
      ar: [
        'الأعمال الإنشائية والمعمارية للمجمع التجاري',
        'تنفيذ الواجهات الحديثة وأعمال الكلادينج والزجاج',
        'تهيئة المواقف والساحات والخدمات المساندة',
      ],
      en: [
        'Structural and architectural building construction',
        'Contemporary cladding, glazing, and commercial storefronts',
        'Parking lots, exterior lighting, and site utilities',
      ],
    },
    images: ['/images/projects/10-othaim-mall-1.jpg', '/images/projects/10-othaim-mall-2.jpg'],
    featured: true,
  },
  {
    slug: 'baljurashi-hotel-fuel-station',
    code: '13',
    title: {
      ar: 'مشروع إنشاء فندق ومحطة محروقات ببلجرشي',
      en: 'Hotel & Integrated Fuel Station Project – Baljurashi',
    },
    location: { ar: 'محافظة بلجرشي، منطقة الباحة', en: 'Baljurashi, Al-Baha Region' },
    client: { ar: 'القطاع الاستثماري الخاص', en: 'Private Investment Sector' },
    category: 'buildings',
    categoryLabel: { ar: 'مباني فندقية وتجارية', en: 'Hospitality & Retail' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'تنفيذ مشروع استثماري متكامل بمحافظة بلجرشي يضم مبنى فندقياً متعدد الأدوار ومحطة محروقات ومرافق خدمية وفق المواصفات الهندسية ومعايير السلامة.',
      en: 'Construction of an integrated hospitality and roadside investment complex in Baljurashi incorporating a multi-story hotel building, fuel station infrastructure, and service facilities.',
    },
    scope: {
      ar: [
        'تنفيذ الهيكل الخرساني متعدد الأدوار وأعمال الخزانات والأساسات',
        'تجهيز البنية التحتية لمحطة المحروقات وفق اشتراطات السلامة',
        'المرافق الخدمية والمداخل والتمديدات الرئيسية',
      ],
      en: [
        'Multi-story concrete structure, retaining walls, and heavy foundations',
        'Fuel station civil infrastructure built to regulatory safety standards',
        'Supporting utility rooms and service facilities',
      ],
    },
    images: ['/images/projects/13-baljurashi-hotel-1.jpg', '/images/projects/13-baljurashi-hotel-2.jpg'],
    featured: true,
  },
  {
    slug: 'altazaj-restaurant-baljurashi',
    code: '16',
    title: {
      ar: 'مشروع إنشاء مطعم الطازج بمحافظة بلجرشي',
      en: 'Al-Tazaj Restaurant Construction – Baljurashi',
    },
    location: { ar: 'محافظة بلجرشي، منطقة الباحة', en: 'Baljurashi, Al-Baha Region' },
    client: { ar: 'سلسلة مطاعم الطازج', en: 'Al-Tazaj Restaurants' },
    category: 'buildings',
    categoryLabel: { ar: 'مباني ومطاعم تجارية', en: 'Commercial Buildings' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'تنفيذ مبنى مطعم الطازج بهوية معمارية عصرية في محافظة بلجرشي شاملاً الأعمال الإنشائية والواجهات الزجاجية والديكورات الداخلية والخارجية.',
      en: 'Turnkey construction of the Al-Tazaj restaurant branch in Baljurashi, encompassing structural works, full-height glazing, brand-compliant interior fit-out, and exterior site works.',
    },
    scope: {
      ar: [
        'الأعمال الإنشائية والواجهات الزجاجية العصرية',
        'أعمال الديكور والتشطيبات الداخلية لصالات الطعام والمطابخ',
        'أنظمة التكييف والإنارة والتمديدات الصحية والكهربائية',
      ],
      en: [
        'Structural build and modern double-height glass facade',
        'Brand-aligned dining hall interior fit-out and commercial kitchen prep',
        'Full HVAC, electrical, lighting, and plumbing systems',
      ],
    },
    images: ['/images/projects/16-altazaj-1.jpg', '/images/projects/16-altazaj-2.jpg'],
    featured: true,
  },
  {
    slug: 'al-amer-park-bani-hassan',
    code: '04',
    title: {
      ar: 'صيانة وتطوير حديقة العامر – محافظة بني حسن',
      en: 'Al-Amer Park Maintenance & Rehabilitation – Bani Hassan',
    },
    location: { ar: 'محافظة بني حسن، منطقة الباحة', en: 'Bani Hassan, Al-Baha Region' },
    client: { ar: 'بلدية محافظة بني حسن', en: 'Bani Hassan Municipality' },
    category: 'parks',
    categoryLabel: { ar: 'حدائق ومنتزهات', en: 'Parks & Landscaping' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'رفع كفاءة المرافق والمسارات والفراغات المفتوحة وتحسين عناصر الترفيه والجلسات والتشجير في حديقة العامر بمحافظة بني حسن.',
      en: 'Upgrading civic amenities, open turf areas, shaded family seating, children’s play zones, and landscape plantings at Al-Amer Park.',
    },
    scope: {
      ar: ['صيانة وتطوير المرافق والممرات', 'تجهيز مناطق الألعاب والجلسات المظللة', 'تحسين المسطحات الخضراء والإنارة'],
      en: ['Rehabilitation of walkways and seating structures', 'Shaded seating and playground enhancement', 'Turf and landscape restoration'],
    },
    images: ['/images/projects/04-al-amer-park.jpg'],
  },
  {
    slug: 'eradah-mental-health-park',
    code: '05',
    title: {
      ar: 'مشروع استحداث حديقة لمجمع إرادة للصحة النفسية',
      en: 'Therapeutic Park Development – Eradah Mental Health Complex',
    },
    location: { ar: 'منطقة الباحة', en: 'Al-Baha Region' },
    client: { ar: 'وزارة الصحة', en: 'Ministry of Health' },
    category: 'parks',
    categoryLabel: { ar: 'حدائق ومرافق صحية', en: 'Parks & Healthcare' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'إنشاء حديقة علاجية وترفيهية متكاملة بممرات إنترلوك حديثة ومساحات خضراء داعمة للبيئة الصحية وجودة الحياة داخل مجمع إرادة للصحة النفسية.',
      en: 'Construction of a restorative therapeutic garden featuring decorative interlock walkways, accessible pathways, and greenery supporting patient wellbeing at Eradah Mental Health Complex.',
    },
    scope: {
      ar: ['تنفيذ ممرات المشاة بالإنترلوك الحديث', 'تجهيز مناطق الجلوس والترفيه والتشجير', 'تهيئة البيئة الخارجية الآمنة'],
      en: ['Patterned interlock pedestrian promenades', 'Accessible recreational zones and greenery', 'Safe outdoor therapeutic environment'],
    },
    images: ['/images/projects/05-eradah-park-1.jpg', '/images/projects/05-eradah-park-2.jpg'],
  },
  {
    slug: 'million-trees-parks-asir',
    code: '06',
    title: {
      ar: 'مشروع صيانة الحدائق والتجميل والأشجار – خطة المليون',
      en: 'Parks Maintenance & Million Trees Initiative – Asir',
    },
    location: { ar: 'منطقة عسير', en: 'Asir Region' },
    client: { ar: 'أمانة منطقة عسير', en: 'Asir Region Municipality' },
    category: 'parks',
    categoryLabel: { ar: 'تشجير ومنتزهات', en: 'Parks & Landscaping' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'أعمال صيانة وتشجير وتأمين زهور وتجميل للمسطحات الخضراء والمشاتل والإنارة والمسارات ضمن مبادرة خطة المليون بأمانة منطقة عسير.',
      en: 'Large-scale landscaping, nursery cultivation, seasonal floral supply, green-space upkeep, and pathway lighting delivered under Asir Municipality’s Million Trees Initiative.',
    },
    scope: {
      ar: ['تأمين وزراعة الزهور والشتلات في المشاتل والميادين', 'صيانة المسطحات الخضراء وشبكات الري', 'تطوير المسارات وعناصر الإنارة التجميلية'],
      en: ['Greenhouse propagation and seasonal floral installation', 'Green-space and irrigation system maintenance', 'Walkway enhancement and landscape lighting'],
    },
    images: ['/images/projects/06-million-trees-1.jpg', '/images/projects/06-million-trees-2.jpg'],
  },
  {
    slug: 'visual-distortion-albaha',
    code: '07',
    title: {
      ar: 'مشروع معالجة الكتابة المشوهة – مبادرة معالجة التشوه البصري',
      en: 'Visual Distortion & Urban Mural Rehabilitation – Al-Baha',
    },
    location: { ar: 'منطقة الباحة', en: 'Al-Baha Region' },
    client: { ar: 'أمانة منطقة الباحة', en: 'Al-Baha Region Municipality' },
    category: 'beautification',
    categoryLabel: { ar: 'معالجة التشوه البصري', en: 'Urban Beautification' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'معالجة التشوهات البصرية وإزالة الكتابات العشوائية وإعادة تأهيل الجدران والواجهات بتصاميم هندسية ملونة تعزز الهوية الحضرية في منطقة الباحة.',
      en: 'Eliminating visual clutter and rehabilitating roadside retaining walls with vibrant geometric architectural murals across Al-Baha.',
    },
    scope: {
      ar: ['إزالة التشوهات البصرية ومعالجة الأسطح الخرسانية', 'تنفيذ الدهانات والجداريات الهندسية العصرية', 'تحسين المشهد الحضري للطرق الرئيسية'],
      en: ['Concrete surface preparation and restoration', 'Contemporary geometric mural painting', 'Main corridor streetscape beautification'],
    },
    images: ['/images/projects/07-visual-distortion-1.jpg', '/images/projects/07-visual-distortion-2.jpg'],
  },
  {
    slug: 'al-makhwah-entrances-beautification',
    code: '08',
    title: {
      ar: 'مشروع تحسين وتجميل المداخل للأمانة والبلديات – المخواة',
      en: 'Al-Makhwah Entrances & Promenade Beautification',
    },
    location: { ar: 'محافظة المخواة، منطقة الباحة', en: 'Al-Makhwah, Al-Baha Region' },
    client: { ar: 'بلدية محافظة المخواة', en: 'Al-Makhwah Municipality' },
    category: 'beautification',
    categoryLabel: { ar: 'تجميل وتحسين المداخل', en: 'Urban Beautification' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'تأهيل مداخل محافظة المخواة والطرق المحيطة وتطوير ممرات المشاة وأعمدة الإنارة وأحواض التشجير لتحسين الهوية البصرية.',
      en: 'Comprehensive upgrade of Al-Makhwah city entrances, paved pedestrian boulevards, street furniture, decorative planters, and modern LED street lighting.',
    },
    scope: {
      ar: ['تطوير الأرصفة وممرات المشاة بالإنترلوك', 'تركيب الجلسات الحضرية وأحواض الزراعة', 'تحسين الإنارة والهوية البصرية لمداخل المدينة'],
      en: ['Interlock sidewalks and pedestrian promenades', 'Urban seating and landscaped planters', 'City gateway streetscape and lighting upgrades'],
    },
    images: ['/images/projects/08-al-makhwah-1.jpg', '/images/projects/08-al-makhwah-2.jpg'],
  },
  {
    slug: 'mawa-association-construction',
    code: '09',
    title: {
      ar: 'مشروع إنشاءات مع جمعية مأوى للخدمات الاجتماعية',
      en: "Structural Construction Works – Ma'wa Association",
    },
    location: { ar: 'منطقة الباحة', en: 'Al-Baha Region' },
    client: { ar: 'جمعية مأوى', en: "Ma'wa Charitable Association" },
    category: 'buildings',
    categoryLabel: { ar: 'إنشاءات عامة', en: 'Buildings & Construction' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'تنفيذ أعمال إنشائية وتأسيسية وهياكل خرسانية مسلحة لمرافق جمعية مأوى وفق أعلى متطلبات الجودة والسلامة الإنشائية.',
      en: "Execution of structural foundations, reinforced concrete framing, and building works for Ma'wa Association facilities in full adherence to engineering safety codes.",
    },
    scope: {
      ar: ['أعمال الحفر وتجهيز القواعد والأساسات المسلحة', 'صب الأعمدة والهياكل الخرسانية', 'الالتزام الكامل باشتراطات الكود السعودي للبناء'],
      en: ['Excavation and reinforced concrete footings', 'Structural columns, slabs, and formwork', 'Full Saudi Building Code compliance'],
    },
    images: ['/images/projects/09-mawa-1.jpg', '/images/projects/09-mawa-2.jpg'],
  },
  {
    slug: 'al-shukran-park-baljurashi',
    code: '11',
    title: {
      ar: 'مشروع تشغيل وصيانة منتزه الشكران بمحافظة بلجرشي',
      en: 'Al-Shukran National Park Operation & Maintenance',
    },
    location: { ar: 'محافظة بلجرشي، منطقة الباحة', en: 'Baljurashi, Al-Baha Region' },
    client: { ar: 'وزارة البيئة والمياه والزراعة', en: 'Ministry of Environment, Water & Agriculture' },
    category: 'parks',
    categoryLabel: { ar: 'تشغيل وصيانة منتزهات', en: 'Parks O&M' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'تشغيل وصيانة منتزه الشكران الوطني ببلجرشي ورفع كفاءة المرافق العامة والمعالم الحجرية التراثية والمسارات والمناطق الترفيهية.',
      en: 'Full operation, preventive maintenance, and heritage monument upkeep for Al-Shukran Park in Baljurashi, serving thousands of visitors year-round.',
    },
    scope: {
      ar: ['صيانة وتشغيل المرافق العامة والإنارة والمداخل', 'الحفاظ على المعالم الحجرية التراثية بالمنتزه', 'رفع كفاءة المسارات والمساحات الترفيهية'],
      en: ['Park utility, lighting, and entrance maintenance', 'Preservation of traditional stone watchtowers and gates', 'Ongoing upkeep of visitor trails and amenities'],
    },
    images: ['/images/projects/11-shukran-park-1.jpg', '/images/projects/11-shukran-park-2.jpg'],
  },
  {
    slug: 'albaha-community-mosque',
    code: '12',
    title: {
      ar: 'مشروع مسجد أهالي منطقة الباحة – مساجد الطرق',
      en: 'Al-Baha Community Mosque – Roadside Mosques Care',
    },
    location: { ar: 'منطقة الباحة', en: 'Al-Baha Region' },
    client: { ar: 'جمعية العناية بمساجد الطرق', en: 'Roadside Mosques Care Association (Masajidona)' },
    category: 'buildings',
    categoryLabel: { ar: 'مباني ومساجد', en: 'Mosques & Civic Buildings' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'تنفيذ مشروع مسجد متكامل وتهيئة مرافقه ومواضئه بتصميم معماري هادئ ومتميز ضمن شراكة مجتمعية ومؤسسية فاعلة مع جمعية العناية بمساجد الطرق.',
      en: 'Construction and architectural finishing of a landmark community roadside mosque and its supporting ablution and parking facilities in partnership with the Roadside Mosques Care Association.',
    },
    scope: {
      ar: ['البناء الكامل للمسجد والمئذنة والواجهات الحجرية', 'تجهيز دورات المياه والمواضئ والمرافق الخدمية', 'التشطيبات الداخلية وأنظمة الصوت والتكييف'],
      en: ['Complete mosque structure, minaret, and stone facade', 'Ablution facilities and accessible visitor amenities', 'Interior finishing, acoustics, and HVAC systems'],
    },
    images: ['/images/projects/12-albaha-mosque.jpg'],
  },
  {
    slug: 'ekram-elderly-restoration-baljurashi',
    code: '14',
    title: {
      ar: 'مشروع أعمال ترميم بمبنى إكرام المسنين ببلجرشي',
      en: 'Heritage & Structural Restoration – Ekram Elderly Care Building',
    },
    location: { ar: 'محافظة بلجرشي، منطقة الباحة', en: 'Baljurashi, Al-Baha Region' },
    client: { ar: 'جمعية إكرام المسنين ببلجرشي', en: 'Ekram Elderly Care Association' },
    category: 'heritage',
    categoryLabel: { ar: 'ترميم وتأهيل مباني', en: 'Restoration & Heritage' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'أعمال تنفيذ ومعالجة إنشائية وترميم لمبنى إكرام المسنين ببلجرشي مع الحفاظ على العناصر المعمارية والتراثية الخشبية والأصلية وفق اشتراطات الجهات المختصة.',
      en: 'Structural rehabilitation and architectural restoration of the Ekram Elderly Care facility in Baljurashi, seamlessly blending modern service spaces with preserved traditional wooden doors and heritage ceilings.',
    },
    scope: {
      ar: ['ترميم ومعالجة العناصر المعمارية الداخلية والخارجية', 'صون الأبواب والأسقف التراثية الأصيلة', 'رفع جاهزية المبنى لخدمة المستفيدين'],
      en: ['Interior and facade structural restoration', 'Preservation of traditional timber doors and ceilings', 'Facility modernization for elderly care operations'],
    },
    images: ['/images/projects/14-ekram-restoration-1.jpg', '/images/projects/14-ekram-restoration-2.jpg'],
  },
  {
    slug: 'vegetation-cover-research-center',
    code: '15',
    title: {
      ar: 'مشروع إعادة تأهيل مركز الأبحاث لتنمية الغطاء النباتي',
      en: 'National Center for Vegetation Cover Research Facility Rehabilitation',
    },
    location: { ar: 'محافظة بلجرشي، منطقة الباحة', en: 'Baljurashi, Al-Baha Region' },
    client: { ar: 'المركز الوطني لتنمية الغطاء النباتي ومكافحة التصحر', en: 'National Center for Vegetation Cover (NCVC)' },
    category: 'buildings',
    categoryLabel: { ar: 'تأهيل مباني حكومية', en: 'Government Buildings' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'إعادة تأهيل مبنى مركز أبحاث الغابات وتنمية الغطاء النباتي والبنية المساندة وخزانات المياه ورفع الجاهزية التشغيلية بالكامل.',
      en: 'Comprehensive rehabilitation of the forestry research building, interior laboratories and halls, water storage tanks, and utility infrastructure for the National Center for Vegetation Cover.',
    },
    scope: {
      ar: ['إعادة تأهيل القاعات والمختبرات والأسقف والإنارة', 'توريد وتركيب الخزانات والبنية المساندة', 'رفع الكفاءة التشغيلية وفق متطلبات المركز الوطني'],
      en: ['Interior renovation of research halls, ceilings, and lighting', 'Water tank installation and utility upgrades', 'Full operational readiness handover'],
    },
    images: ['/images/projects/15-vegetation-center-1.jpg', '/images/projects/15-vegetation-center-2.jpg'],
  },
  {
    slug: 'aldawaa-pharmacies-baljurashi-qilwah',
    code: '17',
    title: {
      ar: 'مشروع صيدليات الدواء ببلجرشي وقلوة',
      en: 'Al-Dawaa Pharmacies Construction – Baljurashi & Qilwah',
    },
    location: { ar: 'بلجرشي وقلوة، منطقة الباحة', en: 'Baljurashi & Qilwah, Al-Baha Region' },
    client: { ar: 'شركة الدواء للخدمات الطبية', en: 'Al-Dawaa Medical Services Co.' },
    category: 'buildings',
    categoryLabel: { ar: 'مباني تجارية وطبية', en: 'Commercial Retail' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'تنفيذ أعمال الإنشاء والواجهات والتجهيز لفروع صيدليات الدواء في محافظتي بلجرشي وقلوة وفق معايير الهوية التجارية المعتمدة.',
      en: 'Construction, commercial storefront execution, and site delivery for Al-Dawaa Pharmacy branches in Baljurashi and Qilwah according to corporate brand standards.',
    },
    scope: {
      ar: ['الأعمال الإنشائية وتجهيز الموقع والمواقف', 'تنفيذ الواجهات الزجاجية والكلادينج واللوحات', 'التمديدات والتشطيبات التجارية'],
      en: ['Structural build and parking area paving', 'Glazed facades, cladding, and signage mounting', 'Commercial MEP and retail fit-out'],
    },
    images: ['/images/projects/17-aldawaa-1.jpg', '/images/projects/17-aldawaa-2.jpg'],
  },
  {
    slug: 'electrical-rooms-asir-beautification',
    code: '19',
    title: {
      ar: 'مشروع صيانة وتكسية غرف الكهرباء لمعالجة التشوه البصري',
      en: 'Electrical Rooms Architectural Screening – Asir Municipality',
    },
    location: { ar: 'منطقة عسير', en: 'Asir Region' },
    client: { ar: 'أمانة منطقة عسير', en: 'Asir Region Municipality' },
    category: 'beautification',
    categoryLabel: { ar: 'معالجة التشوه البصري', en: 'Urban Beautification' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'صيانة وتطوير وتغليف غرف الكهرباء في الميادين والممرات بألواح معدنية مثقبة وإنارة معمارية حديثة لمعالجة التشوه البصري وتعزيز جمالية الأحياء.',
      en: 'Transforming public utility and electrical rooms across Asir using perforated architectural metal screens and ambient night illumination as part of urban visual improvement.',
    },
    scope: {
      ar: ['تصنيع وتركيب الألواح المعدنية المثقبة المقاومة للعوامل الجوية', 'دمج أنظمة الإنارة المعمارية المخفية', 'صيانة وتأهيل الأرصفة المحيطة بغرف الكهرباء'],
      en: ['Fabrication and installation of perforated architectural metal cladding', 'Integrated architectural uplighting', 'Surrounding pavement rehabilitation'],
    },
    images: ['/images/projects/19-electrical-rooms-1.jpg', '/images/projects/19-electrical-rooms-2.jpg'],
  },
  {
    slug: 'flood-protection-asir',
    code: '20',
    title: {
      ar: 'مشروع درء أخطار السيول وتصريف مياه الأمطار',
      en: 'Flood Protection & Stormwater Drainage – Asir',
    },
    location: { ar: 'أبها، منطقة عسير', en: 'Abha, Asir Region' },
    client: { ar: 'أمانة منطقة عسير', en: 'Asir Region Municipality' },
    category: 'infrastructure',
    categoryLabel: { ar: 'البنية التحتية والسيول', en: 'Infrastructure & Drainage' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'تنفيذ وصيانة شبكات وقنوات تصريف السيول ودرء أخطار الأمطار بأبها وأحياء منطقة عسير لحماية الممتلكات والطرق والبنية التحتية.',
      en: 'Construction and maintenance of stormwater drainage networks, culverts, and flood mitigation channels across Abha and Asir municipalities to safeguard roads and communities.',
    },
    scope: {
      ar: ['حفر وتجهيز قنوات وعبارات تصريف السيول', 'صيانة وتأهيل شبكات تصريف مياه الأمطار', 'تطبيق إجراءات السلامة المرورية وإدارة الموقع'],
      en: ['Stormwater culvert excavation and concrete channel works', 'Drainage network rehabilitation and clearing', 'Traffic safety and urban civil site management'],
    },
    images: ['/images/projects/20-flood-protection-1.jpg', '/images/projects/20-flood-protection-2.jpg'],
  },
  {
    slug: 'prince-hussam-mishari-facilities-albaha',
    code: '21',
    title: {
      ar: 'مشاريع ترميم وصيانة المرافق بمنتزه الأمير مشاري ومنزل الأمير حسام',
      en: 'Civic Facilities Restoration – Prince Mishari Park & Prince Hussam Residence',
    },
    location: { ar: 'منطقة الباحة وبني حسن', en: 'Al-Baha & Bani Hassan' },
    client: { ar: 'أمانة منطقة الباحة وبلدية بني حسن', en: 'Al-Baha & Bani Hassan Municipalities' },
    category: 'beautification',
    categoryLabel: { ar: 'صيانة وترميم مرافق', en: 'Facility Restoration' },
    status: 'executed',
    completion: 100,
    summary: {
      ar: 'أعمال ترميم وتشطيب متكاملة للمرافق العامة ودورات المياه وفق أعلى معايير الجودة والنظافة المعمارية واشتراطات الجهات المالكة في منتزه الأمير مشاري ومنزل الأمير حسام بالباحة.',
      en: 'Complete architectural renovation, marble/porcelain finishing, and sanitary upgrades for public facilities at Prince Mishari Park and Prince Hussam Residence in Al-Baha.',
    },
    scope: {
      ar: ['أعمال التشطيبات الداخلية بالرخام والبورسلان الحديث', 'تجديد الشبكات الصحية والإنارة والمرايا', 'الالتزام بمعايير الجودة والسلامة المعتمدة'],
      en: ['High-grade stone, tile, and countertop finishing', 'Sanitary, plumbing, and modern lighting replacement', 'Full municipal quality acceptance'],
    },
    images: ['/images/projects/21-hussam-facilities.jpg', '/images/projects/18-mishari-park.jpg'],
  },
];

export const allProjects: ProjectItem[] = [...ongoingProjects, ...executedProjects];

// =====================================================================
// 3. OFFICIAL ETIMAD PLATFORM GOVERNMENT CONTRACTS (Verbatim from PDF p.16)
// =====================================================================
export const etimadContracts: EtimadContract[] = [
  {
    no: 1,
    title: { ar: 'صيانة الحدائق والتجميل والمنتزهات والأشجار (تأمين زهور)', en: 'Parks, Landscaping & Trees Maintenance (Floral Supply)' },
    contractNumber: '210701054316',
    startDateHijri: '1442-11-28',
    valueSar: '2,549,856.50',
    status: { ar: 'عقد / تعميد معتمد داخلياً', en: 'Approved Contract' },
  },
  {
    no: 2,
    title: { ar: 'صيانة مقر الأمانة – أمانة منطقة الباحة', en: 'Al-Baha Municipality HQ Maintenance' },
    contractNumber: '210701042910',
    startDateHijri: '1442-11-27',
    valueSar: '1,454,106.00',
    status: { ar: 'عقد / تعميد مجاز', en: 'Authorized Contract' },
  },
  {
    no: 3,
    title: { ar: 'تكسية حجرية بالحدائق والمنتزهات – أمانة منطقة الباحة', en: 'Stone Cladding in Parks & Gardens – Al-Baha Municipality' },
    contractNumber: '191001263812',
    startDateHijri: '1441-03-01',
    valueSar: '298,800.00',
    status: { ar: 'عقد / تعميد معتمد داخلياً', en: 'Approved Contract' },
  },
  {
    no: 4,
    title: { ar: 'تشغيل وصيانة منتزه الشكران ومنتزه السكتان بمنطقة الباحة', en: 'O&M of Al-Shukran & Al-Saktan Parks – Al-Baha' },
    contractNumber: '190409049803',
    startDateHijri: '1440-06-07',
    valueSar: '1,380,000.00',
    status: { ar: 'عقد / تعميد معتمد داخلياً', en: 'Approved Contract' },
  },
  {
    no: 5,
    title: { ar: 'تشجير وتزيين الموقع العام حول مبنى الإدارة العامة للغابات فرع الباحة', en: 'Afforestation & Landscaping – Forestry Directorate Al-Baha' },
    contractNumber: '240201248942',
    startDateHijri: '1445-08-04',
    valueSar: '509,806.50',
    status: { ar: 'عقد معتمد', en: 'Approved Contract' },
  },
  {
    no: 6,
    title: { ar: 'صيانة الانهيارات الجبلية بأبها 1', en: 'Mountain Landslide Stabilization & Maintenance – Abha 1' },
    contractNumber: '240101096591',
    startDateHijri: '1445-04-01',
    valueSar: '4,326,505.00',
    status: { ar: 'عقد معتمد', en: 'Approved Contract' },
  },
  {
    no: 7,
    title: { ar: 'تأهيل مبنى أبحاث الغابات في بلجرشي', en: 'Forestry Research Building Rehabilitation – Baljurashi' },
    contractNumber: '230901129686',
    startDateHijri: '1445-02-29',
    valueSar: '96,023.06',
    status: { ar: 'عقد / تعميد معتمد داخلياً', en: 'Approved Contract' },
  },
  {
    no: 8,
    title: { ar: 'تركيب لوحات إرشادية بارزة لمواجهة مستشفى خميس مشيط للولادة والأطفال', en: 'Wayfinding Signage Installation – Khamis Mushait Maternity Hospital' },
    contractNumber: '221001226291',
    startDateHijri: '1444-03-27',
    valueSar: '99,820.00',
    status: { ar: 'عقد / تعميد معتمد داخلياً', en: 'Approved Contract' },
  },
  {
    no: 9,
    title: { ar: 'مشروع صيانة غرف الكهرباء لمعالجة التشوه البصري', en: 'Electrical Rooms Screening for Visual Distortion Remediation' },
    contractNumber: '220801008094',
    startDateHijri: '1444-01-03',
    valueSar: '747,500.00',
    status: { ar: 'عقد / تعميد معتمد داخلياً', en: 'Approved Contract' },
  },
  {
    no: 10,
    title: { ar: 'صيانة شبكات تصريف السيول (حي العاصم)', en: 'Stormwater Drainage Network Maintenance (Al-Asim District)' },
    contractNumber: '220601198916',
    startDateHijri: '1443-11-23',
    valueSar: '2,939,687.50',
    status: { ar: 'عقد / تعميد معتمد داخلياً', en: 'Approved Contract' },
  },
  {
    no: 11,
    title: { ar: 'صيانة حديقة العامر بمحافظة بني حسن', en: 'Al-Amer Park Maintenance – Bani Hassan' },
    contractNumber: '220601194836',
    startDateHijri: '1443-11-13',
    valueSar: '495,707.50',
    status: { ar: 'عقد / تعميد معتمد داخلياً', en: 'Approved Contract' },
  },
  {
    no: 12,
    title: { ar: 'صيانة شوارع المدينة والأحياء القديمة (تطوير قرية الحضن)', en: 'Old Quarters Streets & Al-Hidn Heritage Village Development' },
    contractNumber: '220501107868',
    startDateHijri: '1443-10-21',
    valueSar: '1,556,674.50',
    status: { ar: 'عقد / تعميد معتمد داخلياً', en: 'Approved Contract' },
  },
  {
    no: 13,
    title: { ar: 'بناء غرفة كهرباء بمحافظة بلجرشي', en: 'Electrical Substation Room Construction – Baljurashi' },
    contractNumber: '220501035356',
    startDateHijri: '1443-10-10',
    valueSar: '31,050.00',
    status: { ar: 'عقد / تعميد معتمد داخلياً', en: 'Approved Contract' },
  },
  {
    no: 14,
    title: { ar: 'معالجة الكتابة المشوهة (مبادرة معالجة التشوه البصري) أمانة منطقة الباحة', en: 'Urban Mural & Graffiti Remediation – Al-Baha Municipality' },
    contractNumber: '211101351334',
    startDateHijri: '1443-04-19',
    valueSar: '799,825.00',
    status: { ar: 'عقد / تعميد معتمد داخلياً', en: 'Approved Contract' },
  },
];
