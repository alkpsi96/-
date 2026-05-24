export interface ServiceItem {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  features: string[];
  featuresEn: string[];
  iconName: string;
}

export interface Neighborhood {
  name: string;
  nameEn: string;
  city: 'khobar' | 'dammam' | 'both';
}

export interface Testimonial {
  id: string;
  name: string;
  nameEn: string;
  location: string;
  locationEn: string;
  text: string;
  textEn: string;
  rating: number;
  date: string;
  dateEn: string;
  avatarColor: string;
}

export interface FAQItem {
  id: string;
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
}

export interface CityOption {
  id: string;
  name: string;
  nameEn: string;
}

export interface MoveTypeOption {
  id: string;
  name: string;
  nameEn: string;
  basePrice: number;
  description: string;
  descriptionEn: string;
}

export interface PackOption {
  id: string;
  name: string;
  nameEn: string;
  pricePerItem: number;
  description: string;
  descriptionEn: string;
}

export interface AssemblyOption {
  id: string;
  name: string;
  nameEn: string;
  priceMultiplier: number;
  description: string;
  descriptionEn: string;
}

export interface TruckOption {
  id: string;
  name: string;
  nameEn: string;
  tag: string;
  tagEn: string;
  description: string;
  descriptionEn: string;
  size: string;
  sizeEn: string;
  capacity: string;
  capacityEn: string;
  multiplier: number;
  image: string;
  features: string[];
  featuresEn: string[];
}

export const CITIES: CityOption[] = [
  { id: 'khobar', name: 'الخبر', nameEn: 'Al Khobar' },
  { id: 'dammam', name: 'الدمام', nameEn: 'Dammam' },
  { id: 'bahrain', name: 'البحرين (شحن دولي)', nameEn: 'Bahrain (International Shipping)' },
  { id: 'other', name: 'مدينة أخرى في المنطقة الشرقية', nameEn: 'Other Eastern Province City' },
];

export const MOVE_TYPES: MoveTypeOption[] = [
  { id: 'room', name: 'غرفة واحدة / قطع محددة', nameEn: 'Single Room / Select Items', basePrice: 400, description: 'يناسب نقل قطع معدودة أو غرف نوم فردية', descriptionEn: 'Suitable for moving limited items or a single bedroom' },
  { id: 'apartment_small', name: 'شقة صغيرة (٢-٣ غرف)', nameEn: 'Small Apartment (2-3 Rooms)', basePrice: 800, description: 'مثالي للشقق الصغيرة والمتوسطة بالمنطقة', descriptionEn: 'Ideal for small or medium apartments inside Eastern Province' },
  { id: 'apartment_large', name: 'شقة كبيرة (٤-٥ غرف)', nameEn: 'Large Apartment (4-5 Rooms)', basePrice: 1200, description: 'للشقق الواسعة بجميع محتوياتها', descriptionEn: 'For large spacious apartments with all their content' },
  { id: 'villa', name: 'فيلا أو دوبلكس كامل', nameEn: 'Full Villa or Duplex', basePrice: 2000, description: 'مناسب للفلل السكنية الكبيرة والبيوت المستقلة', descriptionEn: 'Fits spacious villas and detached family homes' },
  { id: 'office', name: 'مكتب / مجمع تجاري', nameEn: 'Office / Commercial Space', basePrice: 1500, description: 'للمكاتب، الشركات والمتاجر التجارية', descriptionEn: 'For corporate offices, retail stores, and businesses' },
];

export const PACKAGING_OPTIONS: PackOption[] = [
  { id: 'none', name: 'بدون تغليف (نقل فقط)', nameEn: 'No Packaging (Transit Only)', pricePerItem: 0, description: 'نقوم بنقل الأثاث كما هو ومغلف مسبقاً من قبلكم', descriptionEn: 'We transport furniture as is, pre-packed by you' },
  { id: 'standard', name: 'تغليف أساسي (نايلون وستريدج)', nameEn: 'Standard Wrapping (Stretch & Nylon)', pricePerItem: 150, description: 'تغليف لحمايتها من الغبار والخدوش البسيطة', descriptionEn: 'Wrapping to protect from dust and light surface scratches' },
  { id: 'premium', name: 'تغليف ممتاز بابلز وكرتون (يوصى به دائمًا)', nameEn: 'Premium Packing (Bubble & Thick Box)', pricePerItem: 350, description: 'حماية قصوى بفقاعات الهواء والكرايتين السميكة لكل قطعة', descriptionEn: 'Maximum protection using heavy bubble wrap and sturdy boxes for all units' },
];

export const ASSEMBLY_OPTIONS: AssemblyOption[] = [
  { id: 'none', name: 'نقل فقط (بدون فك وتركيب)', nameEn: 'Transit Only (No Assembly)', priceMultiplier: 1.0, description: 'الأثاث مفكك وجاهز للنقل', descriptionEn: 'Furniture is already dismantled and ready for transport' },
  { id: 'partial', name: 'فك وتركيب جزئي', nameEn: 'Partial Dismantling & Assembly', priceMultiplier: 1.15, description: 'فك وتركيب قطع رئيسية مثل السرائر والدواليب الكبيرة', descriptionEn: 'Assembly of main heavy parts like master beds and large wardrobes' },
  { id: 'full', name: 'فك وتركيب شامل واحترافي (غرف، مطابخ، سبليت)', nameEn: 'Full Professional Assembly (Rooms, Kitchens, AC)', priceMultiplier: 1.30, description: 'نحن نتكفل بكل شيء، فك وتركيب احترافي لجميع غرف النوم والمطابخ والأجهزة', descriptionEn: 'We handle everything. Professional dismantling and rebuild of all rooms, kitchens and appliances' },
];

export const TRUCKS: TruckOption[] = [
  {
    id: 'open_fence',
    name: 'ديانة أيسوزو مفتوحة بسياج حديدي',
    nameEn: 'Isuzu Open-Fence Iron Railing Truck',
    tag: 'حمولة كاملة وربط آمن',
    tagEn: 'Full load and secure straps',
    description: 'مجهزة بسياج حديدي متين وقوي لنقل الكنب والمجالس والمطابخ ومختلف قطع الأثاث الكبيرة مع شد وتربيط آمن ومحكم بنسبة ١٠٠٪.',
    descriptionEn: 'Equipped with heavy duty steel rails. Best for sofas, Arabic salons, kitchens, of all sizes with 100% secure tie-downs and straps.',
    size: '٤.٥ متر (كبيرة)',
    sizeEn: '4.5 Meters (Large)',
    capacity: '٣ - ٤ غرف نوم بالكامل',
    capacityEn: '3 to 4 complete bedrooms content',
    multiplier: 1.0,
    image: '/src/assets/images/open_fence_truck_1779587561107.png',
    features: ['سياج حماية صلب', 'سهولة التحميل السريع', 'تربيط احترافي ومحكم', 'مثالية للأحجام غير القياسية'],
    featuresEn: ['Solid protection fence', 'Easy quick loading access', 'Professional secure tie-downs', 'Optimal for oversized shapes']
  },
  {
    id: 'canvas_covered',
    name: 'ديانة مغطاة بطربال وشراع ممتاز',
    nameEn: 'Premium Canvas-Covered Moving Truck',
    tag: 'حماية تامة من الغبار والشمس',
    tagEn: 'Total dust & sun shields',
    description: 'مغطاة بشراع سميك ومقاوم للظروف الجوية يحمي أثاث البيت من حرارة الشمس الحارقة بالأجواء وموجات الغبار والشرق الكويتي والرمال المتطايرة على الطرق السريعة.',
    descriptionEn: 'Fully enclosed with highly weather-resistant canvas sheets protecting your belongings from extreme desert heat, dust, desert winds and rain.',
    size: '٤.٠ متر (متوسطة)',
    sizeEn: '4.0 Meters (Medium)',
    capacity: '٢ - ٣ غرف نوم وصالة',
    capacityEn: '2 to 3 bedrooms and living lounge',
    multiplier: 1.10,
    image: '/src/assets/images/canvas_covered_truck_1779587581074.png',
    features: ['مقاومة للرمل والغبار بالكامل', 'حماية خصوصية العفش', 'مقاوم للماء والرطوبة العالية', 'سائقي مرساة ذوي خبرة'],
    featuresEn: ['100% Dust and sand proof', 'Full privacy for items', 'Moisture and rain protective', 'Experienced long-haul drivers']
  },
  {
    id: 'closed_box',
    name: 'دينا 5 متر للخدمات الشاملة',
    nameEn: 'Fully Enclosed Solid Container Trailer',
    tag: 'حماية قصوى وشحن دولي للبحرين',
    tagEn: 'Max security & cross-border freight',
    description: 'شاحنة دينا 5 متر آمنة ومجهزة بالكامل. توفر الحماية الكاملة لجميع غرف النوم، الصالونات، والمقتنيات الثمينة، وهي الشاحنة الأساسية والآمنة للشحن والاستعمال البري الطويل عبر جسر الملك فهد بموثوقية عالية.',
    descriptionEn: 'A high-grade fully sealed metal commercial container box, offering absolute protection for high-value electronics, luxury furniture, and international logistics through King Fahd Causeway to Bahrain.',
    size: 'دينا 5 متر',
    sizeEn: '4.5m Armored Container Box',
    capacity: 'فيلا كاملة أو مجمع مكاتب فاخرة',
    capacityEn: 'Whole villa or elite corporate office',
    multiplier: 1.25,
    image: '/src/assets/images/closed_box_truck_clean_1779588927165.png',
    features: ['حماية حديدية مغلقة ومقفلة', 'آمنة تماماً ضد الأمطار والخدوش', 'مثالية لشحن البحرين الدولي', 'أعلى طراز حماية للأنتيكات والأجهزة'],
    featuresEn: ['Enclosed padlocked metal defense', 'Impervious to rain and impact', 'Ideal for Bahrain Custom passage', 'Best for luxury items and IT systems']
  },
  {
    id: 'small_pickup',
    name: 'دباب جامبو مفتوح بسياج حديدي (دبل كابينة)',
    nameEn: 'Jumbo Open Railing Cargo Truck',
    tag: 'نقل مكشوف حمولة كاملة وسعر اقتصادي',
    tagEn: 'Open flatbed with steel rails & superior budget rates',
    description: 'شاحنة دينا خفيفة مفتوحة بسياج حديدي متكامل يحمل غرف نوم كاملة، قطع الأثاث الكبيرة، والمجالس الطويلة بحجم مرن وسرعة فائقة في الأزقة والبلدات الضيقة بالخبر والدمام.',
    descriptionEn: 'A light open cargo truck equipped with protective iron railings. Highly suitable for single bedrooms, bulky items, long sofas, with flexible maneuvering and optimized rates in classic districts.',
    size: '٣.٢ متر (مفتوح مجهز)',
    sizeEn: '3.2 Meters (Equipped Open)',
    capacity: 'غرفة نوم كاملة مع صالون وقطع إضافية',
    capacityEn: 'Complete bedroom details with standard sofas',
    multiplier: 0.85,
    image: '/src/assets/images/kia_bongo_fence_1779590893698.png',
    features: ['سياج حماية مرتفع صلب', 'سهولة وسرعة التنزيل والتحميل', 'مثالي لقطع الأثاث والمطابخ الطويلة', 'أفضل تسعيرة نقل اقتصادية بالمنطقة'],
    featuresEn: ['Solid high-rise guard rails', 'Rapid hassle-free loading speed', 'Perfect for long couches and kitchens', 'Best cost-effective certified flat rate']
  }
];

export const NEIGHBORHOODS: Neighborhood[] = [
  { name: 'العقربية', nameEn: 'Al Aqrabiyah', city: 'khobar' },
  { name: 'الحزام الأخضر', nameEn: 'Al Hizam Al Akhdar', city: 'khobar' },
  { name: 'الحزام الذهبي', nameEn: 'Al Hizam Al Dhahabi', city: 'khobar' },
  { name: 'الخبر الجنوبية (البايونية)', nameEn: 'Al Khobar Al Janubiyah (Bayuniah)', city: 'khobar' },
  { name: 'الخبر الشمالية', nameEn: 'Al Khobar Al Shamaliyah', city: 'khobar' },
  { name: 'الجسر (الراكة الجنوبية)', nameEn: 'Al Jisr (South Rakah)', city: 'khobar' },
  { name: 'الشراع', nameEn: 'Al Shiraa', city: 'khobar' },
  { name: 'الصارى', nameEn: 'Al Sary', city: 'khobar' },
  { name: 'الفهد', nameEn: 'Al Fahad', city: 'khobar' },
  { name: 'الخزامى', nameEn: 'Al Khozama', city: 'khobar' },
  { name: 'الهدا', nameEn: 'Al Hada', city: 'khobar' },
  { name: 'الشاطئ الدائري', nameEn: 'Ash Shati Al Dairi', city: 'khobar' },
  { name: 'الفيصلية', nameEn: 'Al Faisaliyah', city: 'dammam' },
  { name: 'الشاطئ الغربي', nameEn: 'West Shanti', city: 'dammam' },
  { name: 'الزهور', nameEn: 'Al Zuhour', city: 'dammam' },
  { name: 'المنار', nameEn: 'Al Manar', city: 'dammam' },
  { name: 'العدامة', nameEn: 'Al Adamah', city: 'dammam' },
  { name: 'الراكة الشمالية', nameEn: 'North Rakah', city: 'dammam' },
  { name: 'الضباب', nameEn: 'Al Dhabab', city: 'dammam' },
  { name: 'الروضة', nameEn: 'Al Rawdah', city: 'dammam' },
  { name: 'بدر', nameEn: 'Badr', city: 'dammam' },
  { name: 'النور', nameEn: 'Al Noof', city: 'dammam' }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'moving',
    title: 'نقل العفش بالخبر والدمام',
    titleEn: 'Furniture Moving in Khobar & Dammam',
    description: 'نمتلك ديانات وسيارات نقل أثاث بأحجام مختلفة تناسب كافة الاحتياجات لضمان التنقل الآمن والكامل داخل مدن الخبر، الدمام، الظهران، والضواحي المجاورة.',
    descriptionEn: 'We own clean, equipped moving trucks of various specs to guarantee safe and complete transport of domestic items across Al Khobar, Dammam, Dhahran, and neighboring towns.',
    features: [
      'سيارات بأحجام مختلفة يناسب جميع احتياجاتك في النقل',
      'سائقي شاحنات مرخصين وذوي خبرة تامة بجميع أحياء ومداخل الخبر والدمام',
      'سرعة فائقة في التنفيذ والتزام دقيق بالمواعيد المتفق عليها لراحتكم',
      'تغطية الأحياء والمجمعات السكنية والشقق والفلل بكافة مرتفعاتها'
    ],
    featuresEn: [
      'Equipped, covered transit fleet protecting items from scorch sun, road dust or scuffs',
      'Licensed professional drivers with complete knowledge of all Khobar and Dammam blocks',
      'Ultra fast prompt execution and active commitment to exact timelines',
      'Serving all high-rise buildings, compound flats, and luxury villas safely'
    ],
    iconName: 'Truck'
  },
  {
    id: 'assembly',
    title: 'فك وتركيب الأثاث بكل احترافية',
    titleEn: 'Professional Woodwork & Bed Dismantle',
    description: 'نوفر نجارين وفنيين متخصصين لفك وتركيب جميع أنواع الأثاث والمطابخ وغرف النوم بكل سلاسة واحترافية بدون إحداث أي خدوش أو تلفيات وضمان سلامة الضمان للأمتعة.',
    descriptionEn: 'We provide certified carpenters and technicians to dismantle and assemble all furniture styles, complex kitchens and luxury bedrooms smoothly with zero scratches.',
    features: [
      'فك وتركيب أثاث إيكيا (IKEA)، غرف النوم الفاخرة، غرف الأطفال والمجالس',
      'فك وتركيب دواليب الملابس المعقدة والمطابخ الجاهزة والتفصيل بكل سلاسة',
      'فك وتركيب المكيفات والأجهزة الكهربائية الرئيسية بأيدي فنية مدربة',
      'توفير ملصقات وتصنيف دقيق لكل قطعة أثاث أو صواميل لإعادة تفصيلها بدون نقص'
    ],
    featuresEn: [
      'Dismantling and assembly of IKEA systems, elite foreign bedrooms, and kids play corners',
      'Fitting complex wardrobes, built-in closets, and customized modern kitchens flawlessly',
      'Disassembling split AC and primary large domestic electronics by trained professionals',
      'Using smart categorization and parts labels for missing-free assembly'
    ],
    iconName: 'Wrench'
  },
  {
    id: 'shipping',
    title: 'شحن العفش إلى البحرين بأفضل الأسعار',
    titleEn: 'International Freight to Bahrain',
    description: 'نوفر خدمة شحن مخصصة واحترافية من الخبر والدمام والمنطقة الشرقية مباشرة عبر جسر الملك فهد إلى كافة مناطق مملكة البحرين (المنامة، المحرق، الرفاع، إلخ) مع تسهيل التخليص الجمركي وتجهيز المعاملات.',
    descriptionEn: 'Providing quick dedicated luxury transport from Saudi Eastern Province through King Fahd Causeway to all of Bahrain (Manama, Muharraq, Riffa, etc.) with easy custom clearance paperwork.',
    features: [
      'توصيل متكامل وسرعة مرور عبر جسر الملك فهد بكفاءة وأمان تام',
      'توفير ديانات شحن مرخصة ومسموح لها بعبور الحدود وتخليص المعاملات',
      'أسعار اقتصادية وتنافسية للغاية تعد الأفضل في السوق بلا منازع',
      'تأمين وتغليف مضاعف للأمتعة العابرة للحدود لتجاوز مسافات السير الطويلة بأتم سلامة'
    ],
    featuresEn: [
      'Seamless door-to-door transit via King Fahd Causeway with safety assurances',
      'Fully-permitted border-crossing vehicles handling customs paperwork easily',
      'Unmatched, highly competitive rates saving you on international logistics costs',
      'Double premium packing for cross-border transit to withstand long road friction'
    ],
    iconName: 'MapPin'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'أبو عبد الله القحطاني',
    nameEn: 'Abu Abdullah Al-Qahtani',
    location: 'الخبر - حي الحزام الأخضر',
    locationEn: 'Al Khobar - Al Hizam Al Akhdar',
    text: 'ما شاء الله تبارك الرحمن، دقة في الموعد والسرير تم فكه وتركيبه خلال نصف ساعة وبمنتهى الحرفية. غلفوا كل قطعة أثاث بعناية شديدة والعمال أخلاقهم عالية جداً ومتعاونين.',
    textEn: 'Outstanding performance! Absolute punctuality, they dismantled and rebuilt the bed in 30 minutes with pure craftsmanship. Each single piece was wrapped carefully. Extremely polite crew.',
    rating: 5,
    date: 'قبل يومين',
    dateEn: '2 days ago',
    avatarColor: 'bg-emerald-500'
  },
  {
    id: 't2',
    name: 'أحمد التميمي',
    nameEn: 'Ahmad Al-Tamimi',
    location: 'الدمام - حي الشاطئ',
    locationEn: 'Dammam - Al Shati District',
    text: 'استعنت بهم لنقل عفش بيتي بالكامل من الدمام إلى الخبر الحزام الذهبي. الخدمة كانت مميزة جداً، الأسعار كانت أرخص من باقي المكاتب، والاتفاق كان مرن ومريح. الفك والتركيب بدون خدش واحد.',
    textEn: 'I hired them to move my entire house contents from Dammam to Al Khobar. The service was top notch, prices were much cheaper than other offices, and terms were very flexible. Fast assembly with zero damage.',
    rating: 5,
    date: 'قبل أسبوع',
    dateEn: '1 week ago',
    avatarColor: 'bg-blue-500'
  },
  {
    id: 't3',
    name: 'أم فيصل الشمري',
    nameEn: 'Um Faisal Al-Shammari',
    location: 'الخبر - الجسر',
    locationEn: 'Al Khobar - Al Jisr Block',
    text: 'نقلنا معهم أثاث البيت من الخبر إلى شقتنا الجديدة بالبحرين عبر الجسر. بكل أمانة تامة كانوا متعاونين وخلصوا الأوراق بسرعة وبنفس السعر المتفق عليه حقيقة. أنصح بالتعامل معهم بكل ثقة.',
    textEn: 'We moved our home furniture with them from Khobar to our new apartment in Bahrain. Honestly, they were extremely cooperative, handled the custom border sheets swiftly and kept the exact rate we agreed on.',
    rating: 5,
    date: 'قبل أسبوعين',
    dateEn: '2 weeks ago',
    avatarColor: 'bg-amber-500'
  },
  {
    id: 't4',
    name: 'م. خالد الدوسري',
    nameEn: 'Eng. Khalid Al-Dawsari',
    location: 'الدمام - حي الفيصلية',
    locationEn: 'Dammam - Al Faisaliyah',
    text: 'سرعة في الاستجابة بمجرد ما تواصلت معهم على الواتساب ردوا فوراً وتنسيق النقل كان رائع جداً، النجارين محترفين ونقلوا مكيفات السبليت وفكوها وركبوها في ساعات معدودة روعة.',
    textEn: 'Exceptional response speed, they replied immediately on WhatsApp, and coordination was super smooth. The carpenters are highly professional, they took care of our split ACs with extreme skill.',
    rating: 5,
    date: 'قبل شهر',
    dateEn: '1 month ago',
    avatarColor: 'bg-indigo-500'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'ما هي أحياء الخبر والدمام التي تقدمون خدمات نقل العفش بها؟',
    questionEn: 'Which neighborhoods in Al Khobar and Dammam do you cover?',
    answer: 'نحن نغطي جميع أحياء مدينة الخبر (العقربية، الحزام الأخضر والذهبي، حي الجسر، الخبر الشمالية والجنوبية، الهدا، اليرموك، الشراع.. إلخ) وكذلك جميع أحياء الدمام (الفيصلية، حي الشاطئ، الضباب، المنار، العدامة.. إلخ) بالإضافة إلى الظهران والمجمعات السكنية المجاورة.',
    answerEn: 'We cover all districts of Al Khobar (Al Aqrabiyah, Al Hizam Al Akhdar & Dhahabi, Al Jisr, North & South Khobar, Al Hada, Al Shiraa, etc.) and Dammam (Al Faisaliyah, Al Shati, Al Dhabab, Al Manar, Al Adamah, etc.) as well as Dhahran and neighboring complexes.'
  },
  {
    id: 'faq2',
    question: 'كيف يتم احتساب أسعار نقل العفش؟',
    questionEn: 'How are the moving rates calculated?',
    answer: 'يعتمد تحديد السعر على حجم العفش المنقول (شقة، ملحق، فيلا كاملة أو غرف محددة)، نوع الخدمة المطلوبة كالتغليف والفك عما إذا كانت جزئية أو كاملة، نوع الشاحنة المحددة، المسافة بين نقطتي البداية والنهاية، والارتفاع في الأدوار ووجود مصعد كهربائي. يمكنك استخدام حاسبتنا التفاعلية للحصول على تسعيرة تقريبية فورية وإرسالها لنا مباشرة بالواتساب.',
    answerEn: 'Pricing is based on: overall volume (apartment, flat, entire villa or selected pieces), level of service required (wrapping, packing, dismantle, full assembly), truck model chosen, absolute distance between points, floor heights, and elevator availability. You can use our smart interactive calculator below to get an instant estimate and send it over WhatsApp.'
  },
  {
    id: 'faq3',
    question: 'هل تقدمون خدمة الشحن إلى مملكة البحرين عبر الجسر؟',
    questionEn: 'Do you offer transport to Bahrain over the causeway?',
    answer: 'نعم، نمتلك تراخيص ومعدات كاملة لتعدية ونقل الأثاث والبضائع عبر جسر الملك فهد وصولاً إلى المنامة وكافة المحافظات البحرينية، مع الاهتمام بجميع خطوات التغليف القوي والسميك لرحلات السير الطويلة والشحن بأسعار منافسة للغاية.',
    answerEn: 'Yes, we are highly certified and permitted to transport households and personal belongings over King Fahd Causeway to Manama and all other Bahraini governorates, with heavy-duty multi-layer wrapping designed for longer transit and competitive rates.'
  },
  {
    id: 'faq4',
    question: 'هل يتضمن النقل فك وتركيب المطابخ والمكيفات؟',
    questionEn: 'Do you handle kitchen and AC dismantling & reassembly?',
    answer: 'نعم بالتأكيد. نوفر كادر فني متكامل يضم نجارين محترفين لفك مطابخ الألمنيوم والخشب والدواليب المعقدة وإعادة تفصيلها وتركيبها، إضافة إلى فنيين لفك ونقل مكيفات السبليت والشباك وإعادة تشغيلها بكفاءة ممتازة.',
    answerEn: 'Absolutely! We secure professional carpenters to carefully dismantle and reassemble all wood/aluminum kitchens or complex drawers, alongside high-grade AC technicians that handle split and window AC systems and run them efficiently at your new location.'
  },
  {
    id: 'faq5',
    question: 'كيف يمكنني حجز موعد لنقل العفش؟',
    questionEn: 'How can I book a moving appointment?',
    answer: 'يمكنك الحجز فوراً إما باتصال هاتفي مباشر على الرقم 0537099770 أو الضغط على زر الواتساب لإرسال رسالة مباشرة بالتفاصيل، يسعدنا تواصلكم والرد عليكم طوال أيام الأسبوع على مدار الساعة.',
    answerEn: 'You can secure a booking immediately by calling us directly at 0537099770, or via our quick custom links indicating WhatsApp message templates. We respond 24/7 all week.'
  }
];

export const TRANSLATIONS = {
  ar: {
    title: 'نقل عفش الخبر والدمام والبحرين',
    subtitle: 'الخبر • الدمام • الشحن للبحرين',
    h1Title1: 'نقل العفش بالخبر والدمام',
    h1Title2: 'بكل احترافية وأمان متكامل',
    heroDesc: 'نعنى بأدق تفاصيل نقل الأثاث وتغليفه وفكه وإعادة تركيبه بأيدي فنيين ونجارين مهرة. كما نمتلك خدمة شحن دولية مخصصة وميسرة إلى كافة مدن مملكة البحرين بأفضل الأسعار المتاحة.',
    heroAlert: '💡 اتصل بنا الآن للحصول على خصم فوري يصل إلى ٣٠٪ على خدمات التغليف والشحن إلى البحرين.',
    calcTitle: 'أحسب تكلفة نقل عفشك فوراً',
    callUs: 'اتصل بنا: 0537099770',
    safeGuarantee: 'أمان كامل وضمان سلامة العفش بنسبة ١٠٠٪',
    yearsExp: 'خبرة فنية ممتدة لسنوات',
    bestRates: 'أفضل الأسعار المنافسة بالشرقية',
    professionalCarps: 'نجارين وفنيين متميزين',
    verifiedReviewTitle: 'آراء أهالي الخبر والدمام',
    verifiedReviewSubtitle: 'يسعدنا التميّز بخدمة أهالينا بالمنطقة الشرقية. هذه مقتطفات مريحة وتلقائية من رسائل وآراء عملائنا الكرام والمستمرة.',
    mapSectionTitle: 'موقع فرقنا وجاهزية الوصول',
    mapSectionSubtitle: 'مراقبة حية لتواجد ديانات وسيارات النقل في كافة مناطق الخبر والدمام لسرعة التنفيذ الفوري عند تواصلك معنا.',
    activeTeams: 'فرق عمل مجهزة بالفحوصات الجاهزة للوصول الفوري',
    liveCoverage: 'تغطية الخبر والدمام والظهران على مدار ٢٤ ساعة',
    chooseTruckTitle: 'اختر سيارة النقل المناسبة لأثاثك',
    chooseTruckSubtitle: 'اضغط على الشاحنة بالجانب لمعاينة تفاصيل مقاسها، وحجم حملها الاستيعابي، وميزاتها الفنية لتلائم ميزانيتك وعفش منزلك.',
    truckDetailsTitle: 'تفاصيل الشاحنة الفنية ومميزاتها',
    truckSpecsLabel: 'المواصفات التقنية والمقاس الحقيقي:',
    truckSize: 'المقاس وطول الصندوق:',
    truckCapacity: 'القدرة الاستيعابية التقريبية:',
    truckFeatures: 'الميزات البارزة:',
    truckSelectedFeedback: 'تم ربطه بالحاسبة لحساب السعر بدقة فائقة!',
    coverageTitle: 'تحقق فوراً من توافر خدماتنا في حيك بالخبر أو الدمام',
    coverageDesc: 'اكتب اسم حيك السكني بالأسفل لتأكيد تواجد دياناتنا وعمال الفك والتركيب في محيطك حالياً للتنفيذ الفوري.',
    coveragePlaceholder: 'مثال: العقربية، الحزام الذهبي، الفيصلية، حي الشاطئ...',
    checkCoverageBtn: 'تحقق من التغطية',
    coverageFound: '✨ مغطى بالكامل! حي {neighborhood} في {city} يقع ضمن منطقة التغطية الفورية لنقل وفك وتركيب العفش خلال اليوم!',
    coverageGeneric: '✅ مغطى بالتأكيد! نحن نغطي كافة أحياء الخبر والدمام والمنطقة الشرقية بلا استثناء. فريقنا مجهز ومتواجد في حيك الآن!',
    coverageEmpty: 'يرجى كتابة اسم الحي أولاً للتحقق من التغطية.',
    resultBoxLabel: 'نتيجة الاستعلام:',
    bookInThisDistrict: 'احجز نقل في هذا الحي الآن',
    navServices: 'خدماتنا الاحترافية',
    navCoverage: 'أحياء التغطية',
    navCalc: 'حاسبة الأسعار',
    navReviews: 'آراء العملاء',
    navFaq: 'الأسئلة الشائعة',
    navTrucks: 'خيارات السيارات',
    navMap: 'خريطة التواجد',
    callNowBtn: 'راسلنا الآن',
    whyUsTitle: 'لماذا نحن الأفضل بنقل عفش الخبر والدمام والبحرين؟',
    whyUsDesc: 'نحن لسنا مجرد سيارات نقل عفش تقليدية، بل نحن منظومة أمان متكاملة تعي جيداً مدى قيمة ومكانة كل قطعة أثاث في بيتكم وتحرص على إيصالها بسلام تام عبر كادر خلوق ومهني لراحة ذهنكم وإثراء تجربتكم.',
    ethicsTitle: 'التزام الأخلاق والسرية للبيوت',
    ethicsText: '"نعقد ورش عمل دورية لجميع موظفينا لتعليمهم أصول التعامل اللطيف والمحترم مع العوائل والبيوت وكيفية الحفاظ التام على أسرار المنازل وخصوصية العملاء وتفادي إحداث أي ضوضاء في الممرات العامة للأبراج لراحة الجيران."',
    ethicsCredentials: 'شهادة واعتماد خدماتنا بالمنطقة الشرقية:',
    credential1Title: 'تراخيص معتمدة للبحرين',
    credential1Desc: 'مؤهلون بالكامل للمرور بجميع نقاط السيطرة وجسر الملك فهد بالسرية التامة.',
    credential2Title: 'نجارون وعمال يمنيون ذوو خبرة',
    credential2Desc: 'عمال ونجارون يمنيون ذوو خبرة طويلة ممتدة لسنوات في فك وتركيب ونقل الأثاث بكل دقة وحرفية.',
    freeConsultBtn: 'احصل على استشارة نقل وتوجيه مجاني: 0537099770',
    shareFeedbackLabel: 'هل تعاملت معنا وترغب في مشاركة تعليقك؟ يسعدنا ذلك جداً!',
    shareFeedbackBtn: 'أرسل لنا رأيك القيم على الواتساب',
    faqHeading: 'الأسئلة الأكثر شيوعاً حول خدمات نقل عفشنا',
    faqSubheading: 'إليك إجابات تفصيلية ودقيقة ومطورة لكل ما يخطر في ذهنك بخصوص التغليف والمسافة وأسعار الشحن للبحرين.',
    customSupportHeading: 'هل لديك سؤال مخصص أو حالة خاصة لحساب السعر؟',
    customSupportDesc: 'لا تتردد أبداً بالتواصل معنا. موظفونا متاحون للإجابة على جميع الاستفسارات، ونصحك بأفضل توقيت في النقل والترتيب لسلامة بيتك مجاناً.',
    quickChatWhatsApp: 'دردشة واتساب سريعة',
    quickCallBtn: 'اتصل بنا هاتفياً',
    footerDesc: 'نحن فخورون بكوننا الخيار الاحترافي والموثوق لنقل العفش وتغليفه وفكه وإعادة تركيبه في الخبر والدمام والبحرين. نلبي تطلعات عائلتكم في توفير رحلة نقل سلسة وخالية من المتاعب بضمان كامل وبأسعار منافسة للغاية.',
    footerContactLabel: 'اتصل بنا للحجز والاستفسار الفوري:',
    footerDeliveryTitle: 'مناطق الخدمة والتوصيل بالشرقية',
    footerDeliveryDesc: 'نحن متاحون في جميع أحياء مدينة الخبر، مدينة الدمام، الظهران، سيهات، القطيف، الجبيل، والمنطقة الصناعية. بالإضافة إلى الشحن البري المؤمن لجميع محافظات مملكة البحرين (المنامة، المحرق، البديع، الرفاع، ومدينة حمد).',
    workingHoursLabel: 'مواعيد العمل:',
    workingHoursText: 'متاحون طوال أيام الأسبوع على مدار الساعة (24/7) حتى بالإجازات الرسمية والعطلات الأسبوعية.',
    copyrights: 'نقل عفش الخبر والدمام والبحرين والخدمات اللوجستية بالمنطقة الشرقية. جميع الحقوق محفوظة.',
    pricingDetailsTitle: 'تفاصيل تسعيرة النقل التقريبية',
    estimatedPriceLabel: 'تقدير فوري تقريبي (ريال سعودي)',
    estimatedPriceDisclaimer: '* السعر أولي بناءً على اختياراتك والشاحنة المحددة. السعر النهائي يشمل خصومات وتفاوض إيجابي ومقايصة مجانية عند التواصل المباشر.',
    technicalPlanTitle: 'خطة النقل الموصى بها فنياً بالشرقية:',
    appropriateTruck: 'الشاحنة المناسبة والموصى بها:',
    crewSuggested: 'الفريق البشري المقترح:',
    estDuration: 'المدة المقدرة للتنفيذ والتركيب:',
    insuranceAssurance: 'ضمان الأمان لنقل العفش بمجتمعنا:',
    assuranceBullet1: 'التزام كامل بسلامة القطع بدون أي تلف أو فقدان نهائياً.',
    assuranceBullet2: 'فريق فني خبير ومتعلم يتعامل بلطف تام مع خصوصيتكم المنزلية.',
    assuranceBullet3: 'شفافية كاملة بأسعارنا بدون أي رسوم معقدة لاحقاً.',
    whatsappCalculatorSendBtn: 'إبرام وإرسال الطلب عبر واتساب للتنسيق والسعر النهائي',
    orCallPhoneEstimator: 'أو اتصل بنا هاتفياً للاستفسار فوراً: 0537099770',
    elevatorStartLabel: 'وجود مصعد لمغادرة العفش (الحالي):',
    elevatorEndLabel: 'وجود مصعد لوصول العفش (الجديد):',
    elevatorYes: 'نعم، يتوفر مصعد ومساحته ملائمة',
    elevatorNo: 'لا، النقل والممر عبر الدرج',
    additionalNotesLabel: 'ملاحظات وتفصيل الطلب (اختياري):',
    additionalNotesPlaceholder: 'مثال: تفاصيل الأثاث المعقد، وجود زجاج حساس، موعد النقل المناسب...',
    packagingLabel: 'مستوى التغليف وخامات الحماية:',
    assemblyLabel: 'مستوى ومهارة الفك والتركيب للقطع:',
    originLabel: 'النقل من مدينة ومسار:',
    destinationLabel: 'إلى مدينة وموقع السكن الجديد:',
    furnitureItemsLabel: 'قطع أثاث ثقيلة أو مخصصة (إضافة كميات لتحديث السعر التقريبي):',
    calcHeading: '١. حدد معطيات وجغرافية المسار المغادر والقادم:',
    calcHeading2: '٢. حدد باقتك وحجم الأثاث التقريبي المنقول:',
    calcBadge: 'حاسبة تفاعلية ذكية متطورة',
    calcMainTitle: 'احسب تكلفة نقل أثاثك الكترونياً وبكل بساطة',
    calcSubtext: 'أدخل خيارات المسار، نوع العفش، التغليف، والشاحنة المفضلة بالأسفل، لتحسب الحاسبة تكلفة تقريبية مرنة قبل إرسال الحجز للواتساب.',
    shakeWarningMessage: '⚠️ يرجى أولاً إدخال كميات لبعض قطع الأثاث المخصصة لإضفاء دقة فائقة على طلبك وهندسة مقاس ديانة النقل بالكامل!',
    bahrainCausewayAlert: '⭐ لقد حددت شحناً دولياً يمر عبر جسر الملك فهد (البحرين). يشمل السعر المقدر الجمارك والرسوم البرية ورسوم الجسر، يرجى التنسيق معنا لأتمتة ومرور المعاملات بسهولة.',
    truckChangeLabel: 'سيارة النقل المستخدمة بحساب التكلفة التفاعلية:',
    bahrainTransitHeading: 'شحن العفش والأثاث من الخبر والدمام ممر البحرين',
    bahrainTransitBody: 'هل تبحث عن الشحن إلى البحرين؟ نحن خيارك الأول والموثوق بل والمسموح والمصرح لنا بالتعدية من جسر الملك فهد بكفاءة كاملة لخدمة الأسر والمستثمرين والمكاتب الإدارية مع تذليل كافة معوقات المعبر والجمارك.',
    bahrainCtaBtn: 'احجز شحن البحرين وخصم ٣٠٪',
    locationActive: 'نشط ومتوفر',
    locationUnavailable: 'مشغول بالكامل وحالياً بالطريق',
    neighborhoodCount: 'عدد الشاحنات الجاهزة حوله:',
    deliveryTimeLabel: 'زمن تلبية الطلب والوصول وحسمه:',
    minutes: 'دقيقة',
    teamDetailsLabel: 'تفصيل الفريق الميداني المتواجد محلياً في الرادار:',
    activeCarLabel: 'الشاحنة المخصصة رقم:',
    teamStaffLabel: 'تركيبة عمال الفريق بالمنطقة:'
  },
  en: {
    title: 'Khobar, Dammam & Bahrain Movers',
    subtitle: 'Khobar • Dammam • Bahrain Cargo',
    h1Title1: 'Furniture Moving in Khobar & Dammam',
    h1Title2: 'With complete safety & pure craftsmanship',
    heroDesc: 'We inspect and execute all moving, disassembly, heavy duty multi-armor wrapping, and reassembly with high quality carpenters. Offering premium dedicated border crossings to all Bahrain cities over King Fahd Causeway with easiest customs.',
    heroAlert: '💡 Call us today to claim up to 30% discount on packaging materials and international transit cargo.',
    calcTitle: 'Calculate Moving Cost Instantly',
    callUs: 'Call Us Now: 0537099770',
    safeGuarantee: '100% Secure & Guaranteed Furniture Protection',
    yearsExp: 'Long Years of Woodwork Experience',
    bestRates: 'Most Cost-Effective and Honest Rates',
    professionalCarps: 'Highly Qualified Carpenters',
    verifiedReviewTitle: 'What Eastern Province Residents Say',
    verifiedReviewSubtitle: 'Happy to serve Al-Khobar and Dammam families. Here are pure unmodified testimonials screenshotted from our WhatsApp and continuous reviews.',
    mapSectionTitle: 'Our Live Teams & Service Radar Map',
    mapSectionSubtitle: 'Real-time monitoring of our active trucks and carpentry units parked in Khobar & Dammam blocks to guarantee absolute swift response.',
    activeTeams: 'Equipped field teams ready for instant dispatch',
    liveCoverage: 'Continuous 24-hr Eastern Province coverage',
    chooseTruckTitle: 'Select the Best Moving Truck for your Furniture',
    chooseTruckSubtitle: 'Click on a vehicle card in the column to preview its load capacity, technical length dimensions, and custom rates to fit your plan.',
    truckDetailsTitle: 'Technical Truck Specifications & Virtues',
    truckSpecsLabel: 'Technical specs & true physical length:',
    truckSize: 'Steel Box / Frame length:',
    truckCapacity: 'Estimated total loading capacity:',
    truckFeatures: 'Outstanding Benefits:',
    truckSelectedFeedback: 'Dynamically connected to custom calculator rates below!',
    coverageTitle: 'Verify service availability in your neighborhood instantly',
    coverageDesc: 'Type your Al-Khobar or Dammam residency block below to see if our nearest moving patrol is ready around your area text-wise.',
    coveragePlaceholder: 'E.g., Al-Aqrabiyah, Al-Hizam, Al-Faisaliyah, Al Shati...',
    checkCoverageBtn: 'Check Coverage',
    coverageFound: '✨ Fully Covered! Neighborhood {neighborhood} in {city} is in our active daily premium zones for same-day assembly and moving!',
    coverageGeneric: '✅ Definitely Covered! We cover all neighborhoods of Al Khobar, Dammam and Eastern Province without exception. Active patrols are near you!',
    coverageEmpty: 'Please write a neighborhood name first to perform the search.',
    resultBoxLabel: 'Query Outcome:',
    bookInThisDistrict: 'Book same-day moving inside this area now',
    navServices: 'Our Services',
    navCoverage: 'Coverage Area',
    navCalc: 'Cost Calculator',
    navReviews: 'Client Reviews',
    navFaq: 'FAQs',
    navTrucks: 'Fleet Options',
    navMap: 'Live Radar',
    callNowBtn: 'Chat via WhatsApp',
    whyUsTitle: 'Why We Stand as Khobar, Dammam & Bahrains Elite Movers?',
    whyUsDesc: 'We do not just rent generic trucks. We provide an integrated security cycle that deeply values each wooden, glass, and electronic piece inside your home, operating with courteous manners and a quiet workflow.',
    ethicsTitle: 'Commitment of Honesty & Household Privacy',
    ethicsText: '"We host weekly ethics workshops for our drivers and technicians to teach correct hospitable gestures when entering homes, safeguarding privacy, preventing clutter, and ensuring zero noise inside family corridors for neighbors comfort."',
    ethicsCredentials: 'Our official Eastern Province credentials:',
    credential1Title: 'Cross-Border Licences',
    credential1Desc: 'Fully licensed and permitted to clear and cross King Fahd Causeway without delays.',
    credential2Title: 'Expert Yemeni Workers & Carpenters',
    credential2Desc: 'Yemeni carpenters and workers with long-term hands-on experience in high-accuracy woodworking and moving.',
    freeConsultBtn: 'Get Free Technical Consultation: 0537099770',
    shareFeedbackLabel: 'Have you moved with us? Share your precious feedback with our team!',
    shareFeedbackBtn: 'Send Your Feedback via WhatsApp',
    faqHeading: 'Frequently Asked Questions',
    faqSubheading: 'Explore reliable comprehensive answers about packaging criteria, distance surcharges, and custom clearances in Bahrain.',
    customSupportHeading: 'Do you have a unique setup or need custom rates?',
    customSupportDesc: 'Do not hesitate to reach us. Our managers are on standby to answer custom questions or coordinate your moving calendar for free.',
    quickChatWhatsApp: 'WhatsApp Quick Chat',
    quickCallBtn: 'Voice Call',
    footerDesc: 'Proudly serving as the premier, highly certified wood assembly and safe-moving corporation in Khobar, Dammam and Bahrain. We fulfill your peace of mind with completely secure transitting and reasonable rates.',
    footerContactLabel: 'Contact Us for Instant Queries:',
    footerDeliveryTitle: 'Coverage & Cross-Border Delivery Reach',
    footerDeliveryDesc: 'Operating through all streets of Khobar, Dammam, Dhahran, Saihat, Qatif, Jubail, and Industrial blocks. Along with secure transits to all areas in the Kingdom of Bahrain (Manama, Muharraq, Budaiya, Riffa, Hamad City).',
    workingHoursLabel: 'Business Hours:',
    workingHoursText: 'Available 24 hours a day, 7 days a week (24/7) including all public vacations and weekends.',
    copyrights: 'Movers of Khobar, Dammam and Bahrain Logistics. Eastern Province. All Rights Reserved.',
    pricingDetailsTitle: 'Rough Moving Price Estimate',
    estimatedPriceLabel: 'Instant Roughly Estimated Price (SAR)',
    estimatedPriceDisclaimer: '* Preliminary price based on chosen services and truck model. Final final prices are subject to discounts and friendly negotiations over call.',
    technicalPlanTitle: 'Engineered Technical Plan Recommended:',
    appropriateTruck: 'Recommended Truck Spec:',
    crewSuggested: 'Suggested Ground Crew Size:',
    estDuration: 'Estimated Moving & Set-up Duration:',
    insuranceAssurance: 'Moving Safe Assurance Commitments:',
    assuranceBullet1: '100% secure transit against structural impact or minor scratches.',
    assuranceBullet2: 'Courteous bilingual handymen that respect family privacy completely.',
    assuranceBullet3: 'Absolute honest flat rates with zeros of surprise hidden charges.',
    whatsappCalculatorSendBtn: 'Submit Quote & Book via WhatsApp',
    orCallPhoneEstimator: 'Or call us now for instant bookings: 0537099770',
    elevatorStartLabel: 'Elevator availability at departure (Current):',
    elevatorEndLabel: 'Elevator availability at arrival (New):',
    elevatorYes: 'Yes, spacious elevator is available and running',
    elevatorNo: 'No, moving through stairs only',
    additionalNotesLabel: 'Additional details or special notes (Optional):',
    additionalNotesPlaceholder: 'E.g., high-value items, split AC units, chosen dates, custom Bahrain requests...',
    packagingLabel: 'Protection & Wrapping materials:',
    assemblyLabel: 'Dismantling & Assembly tier required:',
    originLabel: 'Origin Moving From:',
    destinationLabel: 'Destination Moving To:',
    furnitureItemsLabel: 'Heavy or custom items (specify counts to calibrate pricing):',
    calcHeading: '1. Select Cities & Path Details:',
    calcHeading2: '2. Specify Your Moving Volume & Layers:',
    calcBadge: 'Smart Interactive Calculator',
    calcMainTitle: 'Simulate and calculate your rates instantly',
    calcSubtext: 'Adjust your cities, select furniture, and see estimated rates adjust instantly, helping you budget before confirming via WhatsApp.',
    shakeWarningMessage: '⚠️ Please add quantities to at least some custom furniture items so our layout engine can optimize truck recommendations and pricing!',
    bahrainCausewayAlert: '⭐ You chose international shipping to Bahrain. Estimated pricing covers local customs, causeway transit, and toll fees. Please reach out to prepare documents.',
    truckChangeLabel: 'Selected Moving Truck in the pricing formula:',
    bahrainTransitHeading: 'Moving & Cargo Services to Kingdom of Bahrain',
    bahrainTransitBody: 'Thinking of moving your house or commercial assets to Bahrain? We are your approved, fully permitted freight service crossing King Fahd Causeway daily with ease. We guide you through everything smoothly.',
    bahrainCtaBtn: 'Book Bahrain Moving - 30% Off',
    locationActive: 'Active & Available',
    locationUnavailable: 'Busy with moving job',
    neighborhoodCount: 'Active trucks around this zone:',
    deliveryTimeLabel: 'Guaranteed local dispatch time:',
    minutes: 'mins',
    teamDetailsLabel: 'Nearest Active Field Crew Details:',
    activeCarLabel: 'Truck Number ID:',
    teamStaffLabel: 'Carpenter & helpers composite:'
  }
};
