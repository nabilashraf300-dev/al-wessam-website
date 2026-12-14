import type { BilingualText } from './company';

export interface FaqItem {
  q: BilingualText;
  a: BilingualText;
}

export const faqItems: FaqItem[] = [
  {
    q: {
      ar: 'هل شركة الوسام للمقاولات مصنفة حكومياً ومؤهلة لمشاريع منصة اعتماد؟',
      en: 'Is Al Wessam Contracting Co. government-classified and Etimad-qualified?',
    },
    a: {
      ar: 'نعم، شركة الوسام للمقاولات مصنفة رسمياً من وزارة البلديات والإسكان بالدرجة الرابعة في مجال التشغيل والصيانة والخدمات والدرجة الخامسة في التشييد والبناء، وعضو معتمد بالهيئة السعودية للمقاولين (رقم 106110611)، ولديها 14 عقداً حكومياً موثقاً على منصة اعتماد بقيمة تتجاوز 17.2 مليون ريال.',
      en: 'Yes. Al Wessam Contracting Co. is officially classified by the Ministry of Municipalities & Housing (Grade 4 in O&M & Services; Grade 5 in Construction & Building), registered with the Saudi Contractors Authority (#106110611), and holds 14 verified government contracts on the Etimad platform exceeding SAR 17.2 million.',
    },
  },
  {
    q: {
      ar: 'أين يقع المقر الرئيسي لشركة الوسام للمقاولات وما هي مناطق عملها؟',
      en: 'Where is Al Wessam Contracting Co. headquartered and which regions do you serve?',
    },
    a: {
      ar: 'يقع المقر الرئيسي للشركة في حي الرائد بمدينة بلجرشي (منطقة الباحة 65651)، وتغطي أعمالنا ومشاريعنا الرئيسية مناطق الباحة وعسير وأبها والرياض وعموم المملكة العربية السعودية.',
      en: 'Our headquarters is located in Al-Raed District, Baljurashi (Al-Baha Region 65651), and we actively execute government and private projects across Al-Baha, Asir (Abha), Riyadh, and wider Saudi Arabia.',
    },
  },
  {
    q: {
      ar: 'ما هي أبرز المشاريع الجارية حالياً لشركة الوسام للمقاولات؟',
      en: 'What are Al Wessam Contracting’s flagship projects currently in progress?',
    },
    a: {
      ar: 'تعمل الشركة حالياً على تنفيذ مشروع إنشاء فندق بني هلال بنسبة إنجاز 98% (قيد التنفيذ لخدمة المسافرين والسياح)، ومشروع سكوير الخيالية في محافظة المندق بنسبة إنجاز 40% (قيد التنفيذ)، إلى جانب أكثر من 70 مشروعاً أهلياً و20 مشروعاً حكومياً وتجارياً منفّذاً.',
      en: 'Flagship active developments include the Bani Hilal Hotel Construction Project (98% in progress) and Square Al Khayaliyah Project in Al Mindak (40% in progress), alongside 70+ private and 20+ delivered government and commercial projects.',
    },
  },
  {
    q: {
      ar: 'ما هي أبرز خدمات وأنشطة شركة الوسام للمقاولات؟',
      en: 'What core services and specialized activities does Al Wessam provide?',
    },
    a: {
      ar: 'نقدم 8 قطاعات رئيسية تشمل المباني والإنشاءات، المقاولات العامة، تطوير المواقع التراثية وترميمها، الحدائق والمنتزهات، التكسية الحجرية الطبيعية، معالجة التشوه البصري، البنية التحتية ودرء أخطار السيول، وصيانة وتشغيل المرافق، بالإضافة إلى 9 أنشطة فنية متخصصة كالقطع الصخري والرشية الخرسانية والجابيون والنوافير الجافة والجيوسيل HDPE.',
      en: 'We cover 8 core sectors—Buildings, General Contracting, Heritage Restoration, Parks & Landscaping, Natural Stone Cladding, Visual Distortion Remediation, Infrastructure & Flood Drainage, and Facility O&M—plus 9 specialized activities including rock cutting, shotcrete, rock bolts, gabions, dry fountains, and HDPE geocells.',
    },
  },
  {
    q: {
      ar: 'كيف يمكنني التواصل مع شركة الوسام للمقاولات أو طلب عرض سعر لمشروع؟',
      en: 'How can I contact Al Wessam Contracting Co. or request a project quote?',
    },
    a: {
      ar: 'يمكنكم التواصل مباشرةً عبر الهاتف أو واتساب على الرقم +966 50 564 3337، أو عبر البريد الرسمي Alwessam7@gmail.com، أو إرسال تفاصيل مشروعكم عبر نموذج "تواصل معنا" في الموقع للحصول على رقم مرجعي فوري ورد سريع من فريقنا الهندسي.',
      en: 'You can reach us directly by phone or WhatsApp at +966 50 564 3337, email Alwessam7@gmail.com, or submit your project scope through our Contact Us form for an instant reference number and engineering follow-up.',
    },
  },
];
