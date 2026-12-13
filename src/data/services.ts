import { BilingualText } from './company';

export interface CoreService {
  id: string;
  icon: string;
  title: BilingualText;
  description: BilingualText;
  highlights: { ar: string[]; en: string[] };
  image: string;
}

export interface SpecializedActivity {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  image?: string;
}

export const coreServices: CoreService[] = [
  {
    id: 'buildings-construction',
    icon: 'building',
    title: {
      ar: 'مشاريع المباني والإنشاءات',
      en: 'Buildings & Construction Projects',
    },
    description: {
      ar: 'تنفيذ المشاريع الإنشائية المتكاملة للمباني السكنية والتجارية والحكومية والفنادق والمساجد والمجمعات التجارية بأعلى معايير الدقة الهندسية والتشطيبات المعمارية.',
      en: 'Turnkey construction of residential, commercial, hospitality, mosque, and government buildings executed to high structural accuracy and refined architectural finishing standards.',
    },
    highlights: {
      ar: ['المباني التجارية والفندقية', 'المباني الحكومية والمرافق العامة', 'المساجد والمراكز البحثية والخدمية'],
      en: ['Commercial complexes & hotels', 'Government & public facilities', 'Mosques & research centers'],
    },
    image: '/images/projects/10-othaim-mall-1.jpg',
  },
  {
    id: 'general-contracting',
    icon: 'hardHat',
    title: {
      ar: 'المقاولات العامة',
      en: 'General Contracting',
    },
    description: {
      ar: 'إدارة وتنفيذ عقود المقاولات الشاملة من أعمال الحفر والقطع وتجهيز المواقع وحتى الهيكل الإنشائي والتمديدات الكهروميكانيكية والتشطيبات النهائية وتسليم المفتاح.',
      en: 'Comprehensive general contracting management from site excavation and earthworks through structural framing, MEP installations, finishing, and turnkey delivery.',
    },
    highlights: {
      ar: ['أكثر من 70 مشروعاً أهلياً وتجارياً', 'تنفيذ مشاريع منصة اعتماد الحكومية', 'إدارة كاملة لسلسلة التوريد والموقع'],
      en: ['70+ private & commercial deliveries', 'Etimad-verified government execution', 'End-to-end site & supply management'],
    },
    image: '/images/projects/09-mawa-1.jpg',
  },
  {
    id: 'heritage-development',
    icon: 'landmark',
    title: {
      ar: 'تطوير المواقع التراثية وترميمها',
      en: 'Heritage Site Development & Restoration',
    },
    description: {
      ar: 'أحد أبرز مجالات تميزنا؛ نعيد تأهيل القرى التاريخية والمباني التراثية مع صون العناصر المعمارية الأصيلة وتنفيذ المعالجات الإنشائية بما يتناغم مع الهوية المحلية.',
      en: 'A signature specialty of Al Wessam: rehabilitating historical villages and heritage structures while preserving authentic architectural elements and local cultural identity.',
    },
    highlights: {
      ar: ['تطوير وترميم القرى التاريخية', 'معالجة إنشائية تحافظ على الأصالة', 'تأهيل المسارات والواجهات التراثية'],
      en: ['Historic village restoration', 'Structural care preserving authenticity', 'Heritage facade & pathway revitalization'],
    },
    image: '/images/projects/01-al-hidn-1.jpg',
  },
  {
    id: 'parks-landscaping',
    icon: 'trees',
    title: {
      ar: 'الحدائق والمنتزهات والتشجير',
      en: 'Parks, Landscaping & Recreation',
    },
    description: {
      ar: 'إنشاء وتطوير وصيانة الحدائق العامة والمنتزهات الجبلية والمطلات السياحية والمسطحات الخضراء وممرات المشاة ومشاريع التشجير والمشاتل.',
      en: 'Development, landscaping, and maintenance of public parks, mountain overlooks, green spaces, pedestrian promenades, and large-scale urban afforestation projects.',
    },
    highlights: {
      ar: ['المطلات الجبلية والمنتزهات السياحية', 'مبادرات التشجير وتأمين الزهور', 'الحدائق العلاجية والعائلية وممرات المشاة'],
      en: ['Mountain overlooks & tourist parks', 'Urban afforestation & nurseries', 'Therapeutic parks & walkways'],
    },
    image: '/images/projects/02-al-sahab-1.jpg',
  },
  {
    id: 'stone-cladding',
    icon: 'layers',
    title: {
      ar: 'أعمال التكسية الحجرية الطبيعية',
      en: 'Natural Stone Cladding & Masonry',
    },
    description: {
      ar: 'تنفيذ أعمال التكسية الحجرية والجدران الاستنادية والعقود المعمارية الحجرية للحدائق والمنتزهات والواجهات بأسلوب يجمع بين المتانة والجمال العمراني المحلي.',
      en: 'Crafted natural stone cladding, retaining walls, and architectural stone arches for parks, facades, and civic landmarks — uniting durability with regional aesthetics.',
    },
    highlights: {
      ar: ['واجهات وجدران حجرية طبيعية', 'الأقواس والعناصر التجميلية للحدائق', 'مقاومة عالية للعوامل المناخية الجبلية'],
      en: ['Natural stone facades & retaining walls', 'Stone arches & civic hardscaping', 'Weather-resilient highland masonry'],
    },
    image: '/images/projects/03-stone-cladding-1.jpg',
  },
  {
    id: 'visual-distortion',
    icon: 'sparkles',
    title: {
      ar: 'معالجة التشوه البصري وتجميل المدن',
      en: 'Visual Distortion Remediation',
    },
    description: {
      ar: 'تنفيذ مبادرات تحسين المشهد الحضري للأمانات والبلديات بما يشمل تجميل المداخل، وإعادة تأهيل الواجهات، وتغطية غرف الكهرباء بتصاميم معمارية عصرية.',
      en: 'Urban beautification initiatives for municipalities including city entrance upgrades, facade rehabilitation, mural remediation, and architectural screening of electrical rooms.',
    },
    highlights: {
      ar: ['تجميل مداخل المدن والمحافظات', 'تأهيل وتكسية غرف الكهرباء', 'معالجة الكتابات المشوهة وتحسين الواجهات'],
      en: ['City entrance beautification', 'Architectural utility enclosure screening', 'Wall & facade visual rehabilitation'],
    },
    image: '/images/projects/19-electrical-rooms-1.jpg',
  },
  {
    id: 'infrastructure-asphalt',
    icon: 'route',
    title: {
      ar: 'البنية التحتية والطرق والأسفلت',
      en: 'Infrastructure, Roads & Asphalt',
    },
    description: {
      ar: 'تنفيذ مشاريع الطرق والأرصفة وتصريف السيول ودرء أخطارها وتثبيت الانهيارات الجبلية وتمديدات الشبكات وتجهيز المواقع وفق المواصفات القياسية.',
      en: 'Delivery of roads, sidewalks, stormwater and flood drainage networks, mountain landslide stabilization, utility infrastructure, and civil site preparation.',
    },
    highlights: {
      ar: ['شبكات تصريف السيول ودرء الأخطار', 'صيانة الانهيارات الجبلية والطرق', 'الأرصفة والإنارة وتمديدات الشبكات'],
      en: ['Stormwater & flood protection channels', 'Mountain slope & road stabilization', 'Sidewalks, lighting & utility networks'],
    },
    image: '/images/projects/20-flood-protection-1.jpg',
  },
  {
    id: 'facility-maintenance',
    icon: 'wrench',
    title: {
      ar: 'صيانة وتشغيل المرافق',
      en: 'Facility Operation & Maintenance',
    },
    description: {
      ar: 'برامج متكاملة للتشغيل والصيانة الدورية والترميم للمباني الحكومية والمنتزهات والمرافق العامة، معتمدون بالدرجة الرابعة في مجال التشغيل والصيانة والخدمات.',
      en: 'Integrated operation, preventive maintenance, and restoration programs for government buildings, parks, and civic facilities — classified Grade 4 in O&M and Services.',
    },
    highlights: {
      ar: ['مصنفون بالدرجة الرابعة في التشغيل والصيانة', 'صيانة وترميم المرافق العامة والمنتزهات', 'عقود تشغيل طويلة الأمد بمعايير SLA'],
      en: ['Grade 4 classified in O&M & Services', 'Civic facility & park upkeep', 'Long-term operational maintenance contracts'],
    },
    image: '/images/projects/11-shukran-park-2.jpg',
  },
];

export const specializedActivities: SpecializedActivity[] = [
  {
    id: 'rock-cutting',
    title: { ar: 'القطع الصخري', en: 'Precision Rock Cutting' },
    subtitle: { ar: 'Rock Cutting', en: 'Mechanical & Trench Rock Excavation' },
    description: {
      ar: 'أعمال القطع الصخري الدقيق بالمناشير الماسية والمعدات المتخصصة للمواقع الجبلية والطرق والأساسات.',
      en: 'Precision rock cutting using specialized mechanical saws and excavation machinery for mountainous terrain, roads, and foundations.',
    },
    image: '/images/activities/rock-cutting.jpg',
  },
  {
    id: 'rock-bolts-grouting',
    title: { ar: 'التدعيم بمسامير التثبيت الصخرية والحقن الإسمنتي', en: 'Rock Bolts & Cement Grouting' },
    subtitle: { ar: 'Rock Anchoring & Grouting', en: 'Slope & Cliff Stabilization' },
    description: {
      ar: 'تثبيت المنحدرات والواجهات الصخرية باستخدام مسامير التثبيت الصخرية والحقن الإسمنتي الهندسي.',
      en: 'Geotechnical stabilization of rocky cliffs and slopes using engineered rock bolts and high-strength cement grouting.',
    },
    image: '/images/activities/rock-bolts.jpg',
  },
  {
    id: 'shotcrete',
    title: { ar: 'الرشية الخرسانية مع الشبك المعدني', en: 'Wire Mesh Shotcrete' },
    subtitle: { ar: 'Wire Mesh Shotcrete', en: 'Structural Slope Protection' },
    description: {
      ar: 'تغطية وتدعيم المنحدرات والجدران الصخرية بالخرسانة المقذوفة (Shotcrete) المسلحة بالشبك المعدني.',
      en: 'Reinforced wire-mesh shotcrete spraying for durable slope stabilization and cliff erosion protection.',
    },
    image: '/images/activities/shotcrete.jpg',
  },
  {
    id: 'gabion',
    title: { ar: 'التدعيم بأعمال الجابيون', en: 'Gabion Retaining Structures' },
    subtitle: { ar: 'Gabion Works', en: 'Stone-Filled Wire Mesh Retaining Walls' },
    description: {
      ar: 'تنفيذ الجدران الاستنادية الحجرية بنظام الجابيون لحماية الأودية ومجاري السيول والطرق الجبلية.',
      en: 'Engineered gabion stone baskets and retaining structures protecting valleys, flood channels, and highland roads.',
    },
    image: '/images/activities/gabion.jpg',
  },
  {
    id: 'dry-fountains',
    title: { ar: 'تجهيز وتشغيل النوافير الجافة ووسائل العرض المائي', en: 'Dry Fountains & Water Features' },
    subtitle: { ar: 'Water Features Engineering', en: 'Supply, Installation & Operation' },
    description: {
      ar: 'تصميم وتجهيز ونقل المياه وتشغيل النوافير الجافة التفاعلية والإنارة المعمارية للساحات والحدائق.',
      en: 'Turnkey supply, hydraulic engineering, installation, and operation of interactive dry fountains and plaza water features.',
    },
    image: '/images/activities/dry-fountains.jpg',
  },
  {
    id: 'geocell-hdpe',
    title: { ar: 'تنفيذ أعمال الجيوسيل (HDPE)', en: 'HDPE Geocell Soil Stabilization' },
    subtitle: { ar: 'Geocell HDPE', en: 'Cellular Confinement Systems' },
    description: {
      ar: 'تثبيت التربة والمنحدرات والممرات باستخدام خلايا الجيوسيل HDPE عالية المقاومة للاستدامة البيئية.',
      en: 'High-density polyethylene (HDPE) cellular confinement systems for slope erosion control and load-bearing soil stabilization.',
    },
    image: '/images/activities/geocell-hdpe.jpg',
  },
  {
    id: 'anchor-bolts',
    title: { ar: 'التدعيم بمسامير التثبيت الميكانيكية', en: 'Mechanical Anchor Bolts' },
    subtitle: { ar: 'Anchor Bolts', en: 'Heavy Structural Anchoring' },
    description: {
      ar: 'توريد وتنفيذ أنظمة التثبيت الميكانيكية (Anchor Bolts) لتدعيم العناصر الإنشائية والواجهات الصخرية.',
      en: 'Supply and installation of heavy-duty mechanical anchor bolt systems for rock and structural reinforcement.',
    },
  },
  {
    id: 'wire-mesh',
    title: { ar: 'التدعيم باستخدام الشبك المعدني', en: 'Protective Wire Mesh Systems' },
    subtitle: { ar: 'Rockfall Protection Mesh', en: 'Mountain Highway Safety' },
    description: {
      ar: 'تغطية المنحدرات الجبلية بالشبك المعدني المقاوم للتآكل لمنع تساقط الصخور وحماية الطرق والمرافق.',
      en: 'High-tensile anti-corrosion steel wire mesh draping to prevent rockfalls along mountain roads and facilities.',
    },
  },
  {
    id: 'hdpe-stadium-seating',
    title: { ar: 'صناعة وتوريد مقاعد الملاعب HDPE', en: 'HDPE Stadium Seating Supply' },
    subtitle: { ar: 'HDPE Stadium Seating', en: 'Manufacturing & Installation' },
    description: {
      ar: 'صناعة وتوريد وتركيب مقاعد الملاعب والمدرجات الرياضية المصنوعة من البولي إيثيلين عالي الكثافة (HDPE) المقاوم للعوامل الجوية.',
      en: 'Manufacturing, supply, and installation of UV-stabilized, weather-resistant HDPE stadium and arena seating.',
    },
  },
];
