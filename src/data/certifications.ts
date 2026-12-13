import { BilingualText } from './company';

export type CertCategory = 'classification' | 'compliance' | 'safety' | 'tax';

export interface CertificateItem {
  id: string;
  title: BilingualText;
  authority: BilingualText;
  category: CertCategory;
  categoryLabel: BilingualText;
  number: string;
  validUntil: BilingualText;
  highlight: BilingualText;
  details: BilingualText;
  image: string;
}

export const certificates: CertificateItem[] = [
  {
    id: 'contractor-classification',
    title: {
      ar: 'شهادة تصنيف مقدمي خدمات المدن',
      en: 'City Services Provider Classification Certificate',
    },
    authority: {
      ar: 'وزارة البلديات والإسكان',
      en: 'Ministry of Municipalities & Housing',
    },
    category: 'classification',
    categoryLabel: { ar: 'تصنيف واعتماد', en: 'Classification' },
    number: '2025006374',
    validUntil: { ar: 'سارية حتى 04/08/2027 م', en: 'Valid until 04/08/2027' },
    highlight: {
      ar: 'الدرجة الرابعة (التشغيل والصيانة والخدمات) • الدرجة الخامسة (التشييد والبناء)',
      en: 'Grade 4 (O&M & Services) • Grade 5 (Construction & Building)',
    },
    details: {
      ar: 'تقييم فني 45.25 في التشغيل والصيانة والخدمات و34.3 في التشييد والبناء، مع درجة تقييم ائتماني BB-.',
      en: 'Technical evaluation score of 45.25 in O&M & Services and 34.3 in Construction & Building, with a BB- credit rating.',
    },
    image: '/images/certs/classification.jpg',
  },
  {
    id: 'sca-membership',
    title: {
      ar: 'شهادة عضوية مقاول معتمد',
      en: 'Saudi Contractors Authority Membership',
    },
    authority: {
      ar: 'الهيئة السعودية للمقاولين (SCA)',
      en: 'Saudi Contractors Authority (SCA)',
    },
    category: 'classification',
    categoryLabel: { ar: 'تصنيف واعتماد', en: 'Classification' },
    number: '106110611',
    validUntil: { ar: 'سارية حتى 16 يوليو 2027 م', en: 'Valid until July 16, 2027' },
    highlight: {
      ar: 'تشييد المباني • الهندسة المدنية • أنشطة التشييد المتخصصة • تجميل المواقع',
      en: 'Building Construction • Civil Engineering • Specialized Construction • Site Landscaping',
    },
    details: {
      ar: 'عضوية رسمية مسجلة في منصة مقاول لدى الهيئة السعودية للمقاولين تغطي 4 مجالات رئيسية للتشييد والهندسة المدنية.',
      en: 'Official registered contractor membership covering building construction, civil engineering, specialized contracting, and site beautification.',
    },
    image: '/images/certs/sca-membership.jpg',
  },
  {
    id: 'iso-quality-policy',
    title: {
      ar: 'نظام إدارة الجودة ISO 9001:2015',
      en: 'ISO 9001:2015 Quality Management Policy',
    },
    authority: {
      ar: 'إدارة الجودة — شركة الوسام للمقاولات',
      en: 'Quality Management — Al Wessam Contracting Co.',
    },
    category: 'safety',
    categoryLabel: { ar: 'الجودة والسلامة', en: 'Quality & Safety' },
    number: 'ACC-QMS-POL-01',
    validUntil: { ar: 'نظام جودة معتمد ومطبّق', en: 'Active QMS Standard' },
    highlight: {
      ar: 'توثيق ومراجعة وتحسين مستمر وفق ISO 9001:2015',
      en: 'Continuous Audit & Improvement under ISO 9001:2015',
    },
    details: {
      ar: 'سياسة جودة معتمدة تغطي الإنشاءات السكنية والحكومية، وترميم المباني التراثية والأثرية، والطرق، والتكسية الحجرية.',
      en: 'Documented quality policy governing residential/government buildings, heritage restorations, infrastructure, and stone cladding.',
    },
    image: '/images/certs/iso-quality-policy.jpg',
  },
  {
    id: 'gosi-safety',
    title: {
      ar: 'شهادة السلامة والصحة المهنية',
      en: 'Occupational Health & Safety Certificate',
    },
    authority: {
      ar: 'المؤسسة العامة للتأمينات الاجتماعية (GOSI)',
      en: 'General Organization for Social Insurance (GOSI)',
    },
    category: 'safety',
    categoryLabel: { ar: 'الجودة والسلامة', en: 'Quality & Safety' },
    number: '124489597',
    validUntil: { ar: 'سارية حتى 1448/09/12 هـ', en: 'Valid until 1448/09/12 AH' },
    highlight: {
      ar: 'سجل سلامة مثالي: 0 إصابات مهنية • 0 حوادث مرورية',
      en: 'Exemplary Safety Record: 0 Occupational Injuries • 0 Traffic Incidents',
    },
    details: {
      ar: 'تثبت التزام الشركة الصارم بمعايير السلامة المهنية في مواقع العمل خلال فترة التقييم دون أي إصابات مهنية أو حالات عجز.',
      en: 'Verifies zero workplace injuries, disabilities, or traffic incidents across all operations during the certified review period.',
    },
    image: '/images/certs/gosi-safety.jpg',
  },
  {
    id: 'qiwa-saudization',
    title: {
      ar: 'شهادة التوطين — النطاق البلاتيني',
      en: 'Saudization Certificate — Platinum Level',
    },
    authority: {
      ar: 'وزارة الموارد البشرية والتنمية الاجتماعية — قوى',
      en: 'Ministry of Human Resources & Social Development (Qiwa)',
    },
    category: 'compliance',
    categoryLabel: { ar: 'الامتثال الحكومي', en: 'Government Compliance' },
    number: '916672-98411642',
    validUntil: { ar: 'سارية حتى 13/01/2027 م', en: 'Valid until 13/01/2027' },
    highlight: {
      ar: 'المستوى البلاتيني • نسبة التوطين 33.33%',
      en: 'Platinum Nitaqat Tier • 33.33% Saudization',
    },
    details: {
      ar: 'شهادة معتمدة تؤكد تحقيق أعلى مستويات التوطين (النطاق البلاتيني) ودعم الكفاءات الوطنية السعودية.',
      en: 'Official Qiwa certification confirming Platinum Nitaqat tier compliance and investment in Saudi national talent.',
    },
    image: '/images/certs/qiwa-saudization.jpg',
  },
  {
    id: 'albaha-chamber',
    title: {
      ar: 'شهادة عضوية غرفة الباحة',
      en: 'Al-Baha Chamber of Commerce Membership',
    },
    authority: {
      ar: 'الغرفة التجارية بالباحة',
      en: 'Al-Baha Chamber of Commerce',
    },
    category: 'classification',
    categoryLabel: { ar: 'تصنيف واعتماد', en: 'Classification' },
    number: '703000116204',
    validUntil: { ar: 'سارية حتى 11/11/2027 م', en: 'Valid until 11/11/2027' },
    highlight: {
      ar: 'عضوية الدرجة الثالثة • سجل منذ 1423/07/08 هـ',
      en: 'Third Class Membership • Registered Since 2002',
    },
    details: {
      ar: 'شهادة عضوية إلكترونية سارية المفعول برقم موحد 7012624875 وتاريخ إصدار سجل 15/09/2002م.',
      en: 'Active electronic Chamber membership verifying continuous commercial standing since September 15, 2002.',
    },
    image: '/images/certs/chamber-albaha.jpg',
  },
  {
    id: 'monshaat-sme',
    title: {
      ar: 'شهادة اعتماد منشآت',
      en: "Monsha'at SME Recognition Certificate",
    },
    authority: {
      ar: 'الهيئة العامة للمنشآت الصغيرة والمتوسطة (منشآت)',
      en: "Small & Medium Enterprises General Authority (Monsha'at)",
    },
    category: 'classification',
    categoryLabel: { ar: 'تصنيف واعتماد', en: 'Classification' },
    number: '26375359414',
    validUntil: { ar: 'سارية حتى 15/07/2027 م', en: 'Valid until 15/07/2027' },
    highlight: {
      ar: 'منشأة معتمدة لدى الهيئة العامة للمنشآت الصغيرة والمتوسطة',
      en: "Verified Enterprise under Monsha'at National Registry",
    },
    details: {
      ar: 'تؤكد اندراج شركة الوسام للمقاولات ضمن المنشآت المعتمدة وفق التعريف الرسمي المعتمد لدى منشآت.',
      en: "Certifies Al Wessam Contracting Co. under Monsha'at's official national SME framework.",
    },
    image: '/images/certs/monshaat-sme.jpg',
  },
  {
    id: 'vat-zatca',
    title: {
      ar: 'شهادة التسجيل في ضريبة القيمة المضافة',
      en: 'VAT Registration Certificate (ZATCA)',
    },
    authority: {
      ar: 'هيئة الزكاة والضريبة والجمارك (ZATCA)',
      en: 'Zakat, Tax and Customs Authority (ZATCA)',
    },
    category: 'tax',
    categoryLabel: { ar: 'التراخيص والضرائب', en: 'Licensing & Tax' },
    number: '311109963300003',
    validUntil: { ar: 'تسجيل سارٍ منذ 01/01/2022 م', en: 'Active Since 01/01/2022' },
    highlight: {
      ar: 'الرقم الضريبي: 311109963300003',
      en: 'VAT Registration #: 311109963300003',
    },
    details: {
      ar: 'شهادة تسجيل رسمية في نظام ضريبة القيمة المضافة بالمملكة العربية السعودية صادرة عن هيئة الزكاة والضريبة والجمارك.',
      en: 'Official ZATCA Value Added Tax registration certificate for corporate contracting and commercial invoicing.',
    },
    image: '/images/certs/vat-zatca.jpg',
  },
  {
    id: 'balady-license',
    title: {
      ar: 'رخصة نشاط تجاري — بلدي',
      en: 'Balady Commercial Activity License',
    },
    authority: {
      ar: 'أمانة منطقة الباحة — بلدية بلجرشي',
      en: 'Al-Baha Municipality — Baljurashi',
    },
    category: 'tax',
    categoryLabel: { ar: 'التراخيص والضرائب', en: 'Licensing & Tax' },
    number: '440711640310',
    validUntil: { ar: 'سارية حتى 1448/07/29 هـ', en: 'Valid until 1448/07/29 AH' },
    highlight: {
      ar: 'الإنشاءات العامة للمباني السكنية • بلجرشي',
      en: 'General Construction of Residential Buildings • Baljurashi',
    },
    details: {
      ar: 'رخصة بلدية موحدة صادرة عبر منصة بلدي لمقر الشركة في حي الرائد بمدينة بلجرشي.',
      en: 'Unified municipal license issued via Balady for company headquarters in Al-Raed District, Baljurashi.',
    },
    image: '/images/certs/balady-license.jpg',
  },
  {
    id: 'gosi-compliance',
    title: {
      ar: 'شهادة الالتزام بالتأمينات الاجتماعية',
      en: 'GOSI Social Insurance Compliance Certificate',
    },
    authority: {
      ar: 'المؤسسة العامة للتأمينات الاجتماعية (GOSI)',
      en: 'General Organization for Social Insurance (GOSI)',
    },
    category: 'compliance',
    categoryLabel: { ar: 'الامتثال الحكومي', en: 'Government Compliance' },
    number: '124294923',
    validUntil: { ar: 'سارية حتى 1448/09/09 هـ', en: 'Valid until 1448/09/09 AH' },
    highlight: {
      ar: 'وفاء كامل بالالتزامات التأمينية • رقم الاشتراك 330023031',
      en: 'Full Social Insurance Compliance • Sub #330023031',
    },
    details: {
      ar: 'تشهد المؤسسة العامة للتأمينات الاجتماعية بوفاء شركة الوسام للمقاولات بكافة التزاماتها النظامية والتأمينية.',
      en: 'Certifies full regulatory and financial compliance with GOSI obligations for all active employees.',
    },
    image: '/images/certs/gosi-compliance.jpg',
  },
  {
    id: 'qiwa-violations',
    title: {
      ar: 'شهادة المديونيات (خلو من المخالفات)',
      en: 'Qiwa Zero-Violations & Indebtedness Certificate',
    },
    authority: {
      ar: 'وزارة الموارد البشرية والتنمية الاجتماعية — قوى',
      en: 'Ministry of Human Resources & Social Development (Qiwa)',
    },
    category: 'compliance',
    categoryLabel: { ar: 'الامتثال الحكومي', en: 'Government Compliance' },
    number: '161915-53166882',
    validUntil: { ar: 'معتمدة • 0 مخالفات نشطة', en: 'Certified • 0 Active Violations' },
    highlight: {
      ar: 'عدد المخالفات النشطة: 0 • إجمالي قيمة المخالفات: 0 ريال',
      en: 'Active Violations: 0 • Total Violations Value: SAR 0',
    },
    details: {
      ar: 'شهادة رسمية تؤكد خلو سجل المنشأة بالكامل من أي مخالفات عمالية أو مديونيات قائمة.',
      en: 'Official verification confirming zero active labor violations and zero outstanding penalties.',
    },
    image: '/images/certs/qiwa-violations.jpg',
  },
  {
    id: 'unified-number',
    title: {
      ar: 'توثيق الرقم الوطني الموحد والربط الحكومي',
      en: 'Unified National Number & Government Portal Linkage',
    },
    authority: {
      ar: 'وزارة التجارة — المركز السعودي للأعمال',
      en: 'Ministry of Commerce — Saudi Business Center',
    },
    category: 'tax',
    categoryLabel: { ar: 'التراخيص والضرائب', en: 'Licensing & Tax' },
    number: '7012624875',
    validUntil: { ar: 'سجل نشط • رأس مال 1,500,000 ريال', en: 'Active CR • Capital SAR 1.5M' },
    highlight: {
      ar: 'مربوطة رسمياً بوزارة التجارة، الموارد البشرية، سبل، وهيئة الزكاة',
      en: 'Linked with Ministry of Commerce, HRSD, SPL & ZATCA',
    },
    details: {
      ar: 'وثيقة الرقم الموحد للمنشأة (7012624875) الصادرة من المركز السعودي للأعمال وتوثق الربط الإلكتروني الشامل بالجهات الحكومية.',
      en: 'Saudi Business Center verification linking Unified Number 7012624875 across all national regulatory platforms.',
    },
    image: '/images/certs/unified-number.jpg',
  },
];
