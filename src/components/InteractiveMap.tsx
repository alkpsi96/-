import { useState } from 'react';
import { MapPin, Truck, Check, MessageSquare, Clock, ShieldCheck, HelpCircle } from 'lucide-react';
import { TRANSLATIONS } from '../data';

interface LocationPin {
  id: string;
  nameAr: string;
  nameEn: string;
  type: 'city' | 'border' | 'famous';
  descAr: string;
  descEn: string;
  truckAr: string;
  truckEn: string;
  etaAr: string;
  etaEn: string;
  crewAr: string;
  crewEn: string;
  xPercent: number; // Positioning coordinates
  yPercent: number; // Positioning coordinates
}

const OPERATIONAL_REGIONS: LocationPin[] = [
  {
    id: 'dammam_shati',
    nameAr: 'الدمام - حي الشاطئ والزهور',
    nameEn: 'Dammam - Al Shati & Al Zuhour',
    type: 'famous',
    descAr: 'مستعدون للتنفيذ الفوري ونقل العفش بكافة مجمعات الفلل والأبراج السكنية المرتفعة على الكورنيش.',
    descEn: 'Ready for prompt logistics in high-rise coastal towers, buildings and family compounds.',
    truckAr: 'شاحنة شراع طربال سميك مغطى',
    truckEn: 'Canvas weather-proof medium truck',
    etaAr: 'خلال ٢٠ دقيقة فقط',
    etaEn: 'Within 20 minutes',
    crewAr: 'طاقم يمني محترف ذو خبرة طويلة بالفنون والتركيب',
    crewEn: 'Yemeni carpentry professionals with extensive hands-on experience',
    xPercent: 32,
    yPercent: 24,
  },
  {
    id: 'dammam_faisaliyah',
    nameAr: 'الدمام - حي الفيصلية والمنار والروضة',
    nameEn: 'Dammam - Al Faisaliyah & Al Manar',
    type: 'famous',
    descAr: 'مستودع رئيسي ودوريات فك وتركيب وشاحنات نقل مجهزة للوصول إلى كافة الأحياء المجاورة.',
    descEn: 'Staging zone and active fleet patrols ready to dispatch to western sectors.',
    truckAr: 'ديانة أيسوزو مفتوحة بسياج صلب',
    truckEn: 'Isuzu heavy open-fence truck',
    etaAr: 'خلال ١٥ دقيقة فقط',
    etaEn: 'Within 15 minutes',
    crewAr: '٢ نجارون يمنيون متخصصون بفك إيكيا والمطابخ المعقدة',
    crewEn: '2 Yemeni carpenters expert in complex kitchens & IKEA sets',
    xPercent: 25,
    yPercent: 42,
  },
  {
    id: 'khobar_aqrabiyah',
    nameAr: 'الخبر - حي العقربية والحزام الأخضر',
    nameEn: 'Khobar - Al Aqrabiyah & Hizam Al Akhdar',
    type: 'famous',
    descAr: 'تغطية متكاملة لخدمات نقل وفك وتغليف العفش ونعنى بأمان القطع الثمينة.',
    descEn: 'Full support for moving, disassembly, and premium protective wrapping of household objects.',
    truckAr: 'دفع رباعي فورويل متوسطة وسريعة',
    truckEn: '4x4 Agile short-haul pickup truck',
    etaAr: 'خلال ١٢ دقيقة فقط',
    etaEn: 'Within 12 minutes',
    crewAr: 'نجار يمني + كادر تعبئة وتغليف بابلز خبير',
    crewEn: 'Yemeni cabinetmaker + professional packing specialists',
    xPercent: 51,
    yPercent: 58,
  },
  {
    id: 'khobar_hizam',
    nameAr: 'الخبر - حي الحزام الذهبي واليرموك',
    nameEn: 'Khobar - Al Hizam Al Dhahabi & Yarmouk',
    type: 'famous',
    descAr: 'خدمة راقية مخصصة للفلل والقصور السكنية الكبيرة مع عناية استثنائية.',
    descEn: 'Premium grade service for spacious family villas and corporate offices.',
    truckAr: 'دينا 5 متر',
    truckEn: 'Enclosed heavy container box trailer',
    etaAr: 'خلال ١٠ دقائق فقط',
    etaEn: 'Within 10 minutes',
    crewAr: 'مشرف فني نجار يمني + عمال نقل ذوو مهارة عالية',
    crewEn: 'Lead Yemeni wood foreman + top-tier movers',
    xPercent: 56,
    yPercent: 74,
  },
  {
    id: 'causeway',
    nameAr: 'جسر الملك فهد - الشحن للبحرين',
    nameEn: 'King Fahd Causeway - Cross-Border Gateway',
    type: 'border',
    descAr: 'المعبر الرئيسي الآمن الذي تمر عبره دينا 5 متر يومياً لإنهاء أوراق الجمرك والعبور للبحرين.',
    descEn: 'Our daily route for custom clearance and crossing heavy goods safely to Bahrain.',
    truckAr: 'دينا 5 متر',
    truckEn: 'Secure border container transit fleet',
    etaAr: 'حسب توقيت وتنسيق الرحلة اليومية',
    etaEn: 'As per scheduled shipping departures',
    crewAr: 'سائقي مسار وجسر ذوو رخصة وتصريح دولي رسمي',
    crewEn: 'Fully permitted crossway drivers and clearance team',
    xPercent: 68,
    yPercent: 52,
  },
  {
    id: 'bahrain',
    nameAr: 'مملكة البحرين - المنامة والرفاع والمحرق',
    nameEn: 'Kingdom of Bahrain - Manama & Riffa',
    type: 'city',
    descAr: 'نسلم العفش بأمان كامل لباب منزلك الجديد بالبحرين وإعادة تركيبه بكل حرفية واقتدار.',
    descEn: 'Safe door-to-door final shipping delivery, complete woodwork assembly and alignment in Bahrain.',
    truckAr: 'ديانة شحن دولي مغلقة مخصصة',
    truckEn: 'Dedicated international heavy freight truck',
    etaAr: 'شحن يومي سريع ومنتظم',
    etaEn: 'Daily swift crossway shipping operations',
    crewAr: 'منظومة عمال ونجارين يمنيين مؤهلين لرحلات السفر',
    crewEn: 'Licensed long-haul Yemeni carpenters and crew',
    xPercent: 84,
    yPercent: 44,
  }
];

interface InteractiveMapProps {
  lang: 'ar' | 'en';
}

export default function InteractiveMap({ lang }: InteractiveMapProps) {
  const [selectedPin, setSelectedPin] = useState<LocationPin>(OPERATIONAL_REGIONS[2]);
  const [hoveredPin, setHoveredPin] = useState<LocationPin | null>(null);

  const t = TRANSLATIONS[lang];
  const isAr = lang === 'ar';

  const triggerDirectMsg = (pin: LocationPin) => {
    const textAr = `مرحبا "نقل عفش الخبر والدمام والبحرين"، لقد اطلعت على خريطتكم الخدمية ونطاق عملكم في "${pin.nameAr}". أرغب في حجز خدمة نقل عفش وتنسيق مع طاقم العمل اليمني المتواجد هناك. يرجى التواصل معي لتأكيد التفاصيل.`;
    const textEn = `Hello Khobar, Dammam & Bahrain Movers, I verified your service map around "${pin.nameEn}". I would like to book a furniture moving service and coordinate with your professional Yemeni team. Please contact me!`;
    const message = isAr ? textAr : textEn;
    
    window.open(`https://api.whatsapp.com/send?phone=966537099770&text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 p-6 md:p-8 space-y-6 animate-fadeIn" id="map-radar">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-6">
        <div>
          <span className="bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-xs font-bold leading-none inline-block mb-2">
            🛰️ {isAr ? 'خريطة الأقمار الصناعية للتغطية' : 'Live Satellite Coverage Map'}
          </span>
          <h3 className="text-2xl font-black text-slate-800 tracking-tight leading-tight">
            {t.mapSectionTitle}
          </h3>
          <p className="text-slate-500 text-xs md:text-sm mt-1 leading-relaxed max-w-xl">
            {isAr 
              ? 'توضح خريطة القمر الصناعي نطاق تغطيتنا ومناطق تواجد فرق الفك والتركيب والمسارات الدولية لشحن عفشك بأمان تام إلى البحرين.'
              : 'Our satellite map highlights current operating corridors and our international transit lines to secure your moving seamlessly.'
            }
          </p>
        </div>

        {/* Counter Widget */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-3.5 flex items-center gap-3 shrink-0 shadow-sm">
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
          <div>
            <span className="block text-[9px] text-emerald-600 font-extrabold uppercase leading-none">
              {isAr ? 'حالة التواجد الفعلي' : 'LIVE FLEET STATUS'}
            </span>
            <span className="block text-xs md:text-sm font-black text-emerald-800 mt-1">
              {isAr ? 'جميع مسارات الخبر والدمام والبحرين مغطاة بالكامل' : 'All districts & Bahrain routes covered 24/7'}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic layout separating the Map and the Selected Area Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left/Main Side: Map View (takes 8 cols on lg, full on mobile) */}
        <div className="lg:col-span-8 relative rounded-3xl overflow-hidden border-2 border-slate-200/95 shadow-lg bg-slate-950 flex flex-col justify-between min-h-[400px] h-[480px] sm:h-[500px] lg:h-[540px]">
          {/* Real Dynamic Satellite Image Background */}
          <img
            src="/src/assets/images/dark_causeway_map_1779591598694.png"
            alt="Saudi and Bahrain Interactive Map"
            className="absolute inset-0 w-full h-full object-cover opacity-85 pointer-events-none select-none z-0"
            referrerPolicy="no-referrer"
          />

          {/* Decorative Sci-Fi Command Overlay Grid */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/40 pointer-events-none z-0" />

          {/* Technical Top Bar */}
          <div className="absolute top-3 inset-x-3 flex justify-between items-center pointer-events-none z-10">
            <span className="bg-slate-950/85 border border-slate-800/80 backdrop-blur-md text-sky-400 text-[9px] font-mono tracking-wider px-2.5 py-1.5 rounded-xl uppercase shadow-md font-bold">
              GPS_FEED // LIVE_RADAR
            </span>
            <span className="bg-emerald-950/85 border border-emerald-800/80 backdrop-blur-md text-emerald-400 text-[9px] font-mono px-2.5 py-1.5 rounded-xl uppercase shadow-md flex items-center gap-1.5 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              YEMENI_CREW_ONLINE
            </span>
          </div>

          {/* Interactive Pin Overlays */}
          <div className="absolute inset-0 z-10">
            {OPERATIONAL_REGIONS.map((pin) => {
              const isSelected = selectedPin?.id === pin.id;
              const isHovered = hoveredPin?.id === pin.id;
              
              return (
                <button
                  key={pin.id}
                  onClick={() => setSelectedPin(pin)}
                  onMouseEnter={() => setHoveredPin(pin)}
                  onMouseLeave={() => setHoveredPin(null)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 p-2 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 focus:outline-none bg-transparent"
                  style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                >
                  {/* Visual ripple pulsing indicators */}
                  <span className={`absolute w-10 h-10 rounded-full border-2 border-sky-400 opacity-45 pointer-events-none animate-ping ${
                    isSelected ? 'block' : 'hidden md:block opacity-25'
                  }`} />
                  <span className={`absolute w-16 h-16 rounded-full border border-sky-300 opacity-20 pointer-events-none animate-pulse ${
                    isSelected ? 'block' : 'hidden'
                  }`} />

                  {/* Rounded Map Pin Marker Icon with distinct state colors */}
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 shadow-xl border-2 border-white scale-110 sm:scale-125 z-30'
                      : 'bg-slate-900/90 hover:bg-slate-800 border-2 border-sky-500/80 hover:border-sky-400 shadow-md scale-100 z-10'
                  }`}>
                    <MapPin className={`w-4 h-4 sm:w-5 sm:h-5 ${isSelected ? 'text-slate-900 stroke-[2.5]' : 'text-sky-400'}`} />
                  </div>

                  {/* Floating Tag Label for immediate recognition */}
                  <span className={`block mt-1 bg-slate-950/90 border border-slate-700 text-[8px] sm:text-[10px] font-black tracking-wide text-white px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-xl shadow-2xl select-none leading-none whitespace-nowrap transition-all duration-200 ${
                    isSelected || isHovered 
                      ? 'opacity-100 scale-105 border-amber-500 text-amber-300' 
                      : 'opacity-80 scale-100'
                  }`}>
                    {isAr ? pin.nameAr : pin.nameEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom Technical Status Bar */}
          <div className="bg-slate-950/80 border-t border-slate-800/80 p-3 flex items-center justify-between z-10 shrink-0">
            <span className="text-[9px] text-slate-400 font-mono flex items-center gap-1.5 leading-none">
              <Clock className="w-3.5 h-3.5 text-sky-400 animate-spin-slow shrink-0" />
              {isAr ? 'تغطية متزامنة للأقمار وحالة عمالنا من اليمن وعمليات البحرين' : 'Continuous status feed check: 100% active operational routes'}
            </span>
            <span className="text-[9px] text-emerald-400 font-bold hidden sm:inline whitespace-nowrap">
              🛰️ {isAr ? 'إشارة القمر ممتازة • تحديث فوري' : 'GPS SIGNAL EXCELLENT'}
            </span>
          </div>
        </div>

        {/* Right/Second Side: Selected Location Info Panel (Takes 4 cols on lg, separate block below on mobile) */}
        <div className="lg:col-span-4 bg-slate-950 border border-slate-800/90 rounded-3xl p-5 sm:p-6 text-white shadow-xl flex flex-col justify-between min-h-[380px] relative overflow-hidden transition-all duration-300 animate-slideUp">
          {/* Background subtle glow effect */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-sky-500/10 blur-3xl rounded-full pointer-events-none" />

          {selectedPin ? (
            <div className="flex flex-col h-full justify-between gap-5 relative z-10">
              {/* Header */}
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-3">
                  <div>
                    <span className="text-[8px] sm:text-[9px] text-amber-400 font-bold tracking-wider uppercase block mb-1">
                      {isAr ? 'تفاصيل نطاق الرادار المباشر' : 'LIVE RADAR ZONE DETAILS'}
                    </span>
                    <h4 className="font-extrabold text-slate-100 text-base flex items-center gap-1.5 leading-tight">
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
                      {isAr ? selectedPin.nameAr : selectedPin.nameEn}
                    </h4>
                  </div>
                  
                  <div className="bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-lg text-[9px] text-emerald-400 font-extrabold whitespace-nowrap flex items-center gap-1 shrink-0">
                    <Check className="w-3 h-3 text-emerald-450" />
                    <span>{isAr ? 'مغطى ويخدم حالياً' : 'ACTIVE'}</span>
                  </div>
                </div>

                {/* Location Description */}
                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  {isAr ? selectedPin.descAr : selectedPin.descEn}
                </p>

                {/* Spec Details grid */}
                <div className="grid grid-cols-1 gap-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2.5 bg-slate-900/60 p-2.5 rounded-xl border border-slate-850">
                    <Truck className="w-4 h-4 text-amber-500 shrink-0" />
                    <div>
                      <span className="block text-[9px] text-slate-500 leading-none mb-1">{isAr ? 'سيارة النقل المتوفرة:' : 'Assigned Moving Fleet:'}</span>
                      <span className="font-bold">{isAr ? selectedPin.truckAr : selectedPin.truckEn}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 bg-slate-900/60 p-2.5 rounded-xl border border-slate-850">
                    <ShieldCheck className="w-4.5 h-4.5 text-sky-400 shrink-0" />
                    <div>
                      <span className="block text-[9px] text-slate-500 leading-none mb-1">{isAr ? 'طاقم العمل الميداني:' : 'Woodwork & Field Crew:'}</span>
                      <span className="font-bold text-sky-300">{isAr ? selectedPin.crewAr : selectedPin.crewEn}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 bg-emerald-950/20 p-2.5 rounded-xl border border-emerald-950/30 text-emerald-300">
                    <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <span className="block text-[9px] text-emerald-500/80 leading-none mb-1">{isAr ? 'زمن الاستجابة المتوقع:' : 'Estimated Dispatch Speed:'}</span>
                      <span className="font-black">{isAr ? selectedPin.etaAr : selectedPin.etaEn}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <button
                onClick={() => triggerDirectMsg(selectedPin)}
                className="whatsapp-pulse w-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-extrabold text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-emerald-950/20"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isAr ? 'تأكيد الحجز في هذا النطاق بنقرة واحدة' : 'Request Dispatch in This Zone'}</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 py-12">
              <HelpCircle className="w-12 h-12 text-slate-600 animate-pulse mb-3" />
              <p className="text-xs">{isAr ? 'يرجى النقر فوق أي نقطة على الخريطة لعرض تفاصيل التعبئة والوصول المباشر.' : 'Click on any pointer pin on the map to display instant patrol live stats.'}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
