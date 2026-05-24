import React, { useState, FormEvent } from 'react';
import {
  Phone,
  MessageSquare,
  Shield,
  Truck,
  Wrench,
  HelpCircle,
  MapPin,
  Star,
  ChevronDown,
  ChevronUp,
  ArrowUpLeft,
  Search,
  Check,
  Award,
  Clock,
  Menu,
  X,
  Languages
} from 'lucide-react';
import { SERVICES, TESTIMONIALS, FAQS, NEIGHBORHOODS, TRANSLATIONS } from './data';
import Estimator from './components/Estimator';
import InteractiveMap from './components/InteractiveMap';
import WorkerFeedback from './components/WorkerFeedback';

// Paths to generated assets as static strings for Vite/TS compatibility
const heroImage = '/src/assets/images/moving_hero_banner_1779472288410.png';
const bahrainImage = '/src/assets/images/shipping_bahrain_1779472306750.png';

export default function App() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [activeTab, setActiveTab] = useState<'all' | 'khobar' | 'dammam' | 'bahrain'>('all');
  const [neighborhoodSearch, setNeighborhoodSearch] = useState('');
  const [searchResult, setSearchResult] = useState<{ status: 'idle' | 'found' | 'generic_ok' | 'empty'; text: string; city?: string } | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>('faq1');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showFltRating, setShowFltRating] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('feedback-rating-section');
      if (section) {
        const rect = section.getBoundingClientRect();
        // Show the button exactly when the rating options section enters or is visible in the viewport
        if (rect.top < window.innerHeight - 100) {
          setShowFltRating(true);
        } else {
          setShowFltRating(false);
        }
      } else {
        // Fallback to bottom-of-page check if section is not found in DOM
        const threshold = 1000;
        const scrolledTo = window.scrollY + window.innerHeight;
        const totalHeight = document.documentElement.scrollHeight;
        if (totalHeight - scrolledTo < threshold) {
          setShowFltRating(true);
        } else {
          setShowFltRating(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    const timer = setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  // Active translation dictionary
  const t = TRANSLATIONS[lang];
  const isAr = lang === 'ar';

  // Dynamic neighborhood verification logic supporting both languages
  const handleSearchNeighborhood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!neighborhoodSearch.trim()) {
      setSearchResult({
        status: 'empty',
        text: t.coverageEmpty
      });
      return;
    }

    const trimmed = neighborhoodSearch.trim().toLowerCase();
    
    // Search both Arabic name and English name
    const match = NEIGHBORHOODS.find((item) => 
      item.name.toLowerCase().includes(trimmed) || 
      item.nameEn.toLowerCase().includes(trimmed) ||
      trimmed.includes(item.name.toLowerCase()) ||
      trimmed.includes(item.nameEn.toLowerCase())
    );

    if (match) {
      const cityName = match.city === 'khobar' ? (isAr ? 'الخبر' : 'Al Khobar') : (isAr ? 'الدمام' : 'Dammam');
      const template = t.coverageFound;
      const formattedText = template
        .replace('{neighborhood}', isAr ? match.name : match.nameEn)
        .replace('{city}', cityName);

      setSearchResult({
        status: 'found',
        city: cityName,
        text: formattedText
      });
    } else {
      setSearchResult({
        status: 'generic_ok',
        text: t.coverageGeneric
      });
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div
      className={`min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-sky-100 selection:text-sky-800 antialiased`}
      dir={isAr ? 'rtl' : 'ltr'}
      id="home-view"
    >
      {/* 1. Header / Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-600 flex items-center justify-center text-white font-extrabold shadow-md shadow-sky-600/10">
                <Truck className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="block text-base md:text-lg font-black text-slate-800 tracking-tight leading-tight">
                  {t.title}
                </span>
                <span className="block text-[10px] md:text-[11px] text-sky-600 font-bold leading-none mt-1">
                  {t.subtitle}
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-6">
              <a href="#services-section" className="text-slate-600 hover:text-sky-600 font-bold text-xs md:text-sm transition-colors">
                {t.navServices}
              </a>
              <a href="#coverage-section" className="text-slate-600 hover:text-sky-600 font-bold text-xs md:text-sm transition-colors">
                {t.navCoverage}
              </a>
              <a href="#map-radar" className="text-slate-600 hover:text-sky-600 font-bold text-xs md:text-sm transition-colors">
                {t.navMap}
              </a>
              <a href="#calculator-section" className="text-slate-600 hover:text-sky-600 font-bold text-xs md:text-sm transition-colors">
                {t.navCalc}
              </a>
              <a href="#testimonials-section" className="text-slate-600 hover:text-sky-600 font-bold text-xs md:text-sm transition-colors">
                {t.navReviews}
              </a>
              <a href="#faq-section" className="text-slate-600 hover:text-sky-600 font-bold text-xs md:text-sm transition-colors">
                {t.navFaq}
              </a>
            </nav>

            {/* Desktop Language Switch & Contact CTAs */}
            <div className="hidden lg:flex items-center gap-2.5">
              {/* Language Switch Button */}
              <button
                onClick={() => setLang(isAr ? 'en' : 'ar')}
                className="bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 font-black text-xs px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
              >
                <Languages className="w-4 h-4 text-sky-600" />
                <span>{isAr ? 'English' : 'عربي'}</span>
              </button>

              <a
                href="tel:0537099770"
                className="bg-sky-50 text-sky-700 hover:bg-sky-100 font-extrabold text-xs px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 border border-sky-100 transition-colors"
                id="header-phone-btn"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>0537099770</span>
              </a>

              <a
                href={`https://api.whatsapp.com/send?phone=966537099770&text=${encodeURIComponent(
                  isAr 
                    ? 'مرحبا بكم، أرغب في حجز خدمة نقل عفش الخبر والدمام والبحرين' 
                    : 'Hello, I would like to book a moving service for Khobar, Dammam & Bahrain.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="whatsapp-pulse bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-lg shadow-emerald-600/10 transition-colors"
                id="header-whatsapp-btn"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{t.callNowBtn}</span>
              </a>
            </div>

            {/* Mobile Actions: Lang and Hamburger */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={() => setLang(isAr ? 'en' : 'ar')}
                className="bg-slate-50 border border-slate-200 text-slate-700 font-extrabold text-[11px] p-2.5 rounded-xl flex items-center gap-1"
              >
                <Languages className="w-4 h-4 text-sky-600" />
                <span>{isAr ? 'EN' : 'عربي'}</span>
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 focus:outline-none transition-colors"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 shadow-lg px-4 pt-3 pb-6 space-y-3.5 animate-fadeIn">
            <a
              href="#services-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-sky-50 hover:text-sky-700 font-bold text-sm transition-colors"
            >
              {t.navServices}
            </a>
            <a
              href="#coverage-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-sky-50 hover:text-sky-700 font-bold text-sm transition-colors"
            >
              {t.navCoverage}
            </a>
            <a
              href="#map-radar"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-sky-50 hover:text-sky-700 font-bold text-sm transition-colors"
            >
              {t.navMap}
            </a>
            <a
              href="#calculator-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-sky-50 hover:text-sky-700 font-bold text-sm transition-colors"
            >
              {t.navCalc}
            </a>
            <a
              href="#testimonials-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-sky-50 hover:text-sky-700 font-bold text-sm transition-colors"
            >
              {t.navReviews}
            </a>
            <a
              href="#faq-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-sky-50 hover:text-sky-700 font-bold text-sm transition-colors"
            >
              {t.navFaq}
            </a>

            <hr className="border-slate-100 my-2" />

            <div className="grid grid-cols-2 gap-3.5">
              <a
                href="tel:0537099770"
                className="w-full bg-slate-100 text-slate-800 font-black text-xs py-3 rounded-xl flex items-center justify-center gap-1.5"
                id="drawer-phone-btn"
              >
                <Phone className="w-4 h-4 text-sky-600" />
                <span>0537099770</span>
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=966537099770"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-600 text-white font-black text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/10"
                id="drawer-whatsapp-btn"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t.quickChatWhatsApp}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-24 bg-gradient-to-br from-slate-100 via-white to-sky-50">
        <div className="absolute inset-0 bg-grid-slate-200/[0.05] pointer-events-none" />
        <div className="absolute top-1/4 left-0 w-80 h-80 bg-sky-200 rounded-full blur-3xl opacity-30 -translate-x-12" />
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-20 translate-x-12" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Right side: text details */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8 text-right">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-100/80 border border-sky-200/50 text-sky-800 text-xs font-bold">
                <Shield className="w-4 h-4 text-sky-600 shrink-0" />
                <span>{t.safeGuarantee}</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-800 leading-tight md:leading-tight">
                {t.h1Title1} <br className="hidden md:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-sky-700 to-sky-500 font-extrabold">
                  {t.h1Title2}
                </span>
              </h1>

              {/* Sub-headline */}
              <p className="text-slate-600 text-xs md:text-base leading-relaxed max-w-2xl font-semibold">
                {t.heroDesc}
              </p>

              {/* Instant features bullets */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-lg bg-green-50 flex items-center justify-center text-green-600 font-bold shrink-0 text-xs">✓</span>
                  <span className="text-[11px] md:text-xs font-extrabold text-slate-700">{t.professionalCarps}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-lg bg-green-50 flex items-center justify-center text-green-600 font-bold shrink-0 text-xs">✓</span>
                  <span className="text-[11px] md:text-xs font-extrabold text-slate-700">{isAr ? 'شحن فوري للبحرين' : 'Direct Bahrain freight'}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-lg bg-green-50 flex items-center justify-center text-green-600 font-bold shrink-0 text-xs">✓</span>
                  <span className="text-[11px] md:text-xs font-extrabold text-slate-700">{isAr ? 'مستويات تغليف وحماية' : 'Multi-tier wrapping shields'}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-lg bg-green-50 flex items-center justify-center text-green-600 font-bold shrink-0 text-xs">✓</span>
                  <span className="text-[11px] md:text-xs font-extrabold text-slate-700">{isAr ? 'ديانات نقل مؤمنة بالكامل' : 'Armored, licensed move trailers'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a
                  href="#calculator-section"
                  className="bg-sky-600 hover:bg-sky-700 active:scale-98 transition-all duration-200 text-white font-extrabold text-xs md:text-sm py-4 px-8 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-sky-600/15"
                >
                  <span>{t.calcTitle}</span>
                  <ArrowUpLeft className="w-4 h-4 font-black" />
                </a>

                <a
                  href="tel:0537099770"
                  className="bg-white hover:bg-slate-50 border-2 border-slate-200 active:scale-98 transition-all duration-200 text-slate-800 font-black text-xs md:text-sm py-4 px-8 rounded-2xl flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-sky-600" />
                  <span>{t.callUs}</span>
                </a>
              </div>

              {/* Promo tag */}
              <p className="text-[10px] md:text-xs text-slate-400 font-bold leading-relaxed">
                {t.heroAlert}
              </p>
            </div>

            {/* Left side: Generated Image */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-tr from-sky-400/10 to-transparent rounded-3xl pointer-events-none z-10" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform transition-transform duration-300 hover:scale-[1.01]">
                <img
                  src={heroImage}
                  alt="ديانات وسيارات نقل عفش مجهزة بالخبر والدمام"
                  className="w-full object-cover h-[300px] md:h-[450px]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-900 via-slate-950/60 to-transparent p-5 text-white text-right">
                  <h4 className="font-extrabold text-xs leading-relaxed">
                    {isAr ? 'أسطول مجهز بالكامل من ديانات الشحن لحفظ خصوصيات وأثاث العملاء في المنطقة الشرقية' : 'Full scale logistic trucks handling domestic and corporate moves with double packing care'}
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stat Blocks Section */}
      <section className="bg-white py-8 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
              <span className="block text-2xl md:text-3xl font-black text-sky-600 leading-none">24/7</span>
              <span className="block text-[11px] md:text-xs font-bold text-slate-700 mt-2 leading-none">{isAr ? 'متاحون على مدار الساعة' : 'Connected 24/7 round the clock'}</span>
            </div>
            <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
              <span className="block text-2xl md:text-3xl font-black text-amber-500 leading-none">100%</span>
              <span className="block text-[11px] md:text-xs font-bold text-slate-700 mt-2 leading-none">{isAr ? 'أمان وضمان ضد الخدش' : 'Guaranteed scratch defenses'}</span>
            </div>
            <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
              <span className="block text-2xl md:text-3xl font-black text-sky-600 leading-none">10,000+</span>
              <span className="block text-[11px] md:text-xs font-bold text-slate-700 mt-2 leading-none">{isAr ? 'عملية نقل ناجحة بالشرقية' : 'Successful residential jobs'}</span>
            </div>
            <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
              <span className="block text-2xl md:text-3xl font-black text-amber-500 leading-none">{isAr ? 'المستوى أ' : 'Grade A'}</span>
              <span className="block text-[11px] md:text-xs font-bold text-slate-700 mt-2 leading-none">{isAr ? 'نجارين وفنيين محترفين' : 'Certified wooden joiners'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Overview Section */}
      <section className="py-20 md:py-24 bg-white" id="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sky-600 font-extrabold text-xs tracking-wider uppercase bg-sky-50 px-3 py-1.5 rounded-full inline-block">
              {isAr ? 'ماذا نقدم لعملائنا؟' : 'WHAT ARE OUR SERVICES?'}
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
              {isAr ? 'باقة خدمات نقل الأثاث المتكاملة والمضمونة' : 'Our Professional Moving & Assembly Portfolios'}
            </h2>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-semibold">
              {isAr ? 'نفخر بتقديم خدمات وحلول لوجستية شاملة تغنيك عن عناء التعامل مع عمالة الشوارع غير الموثوقة. نهتم بكافة جوانب سلامة العفش.' : 'We provide completely certified custom moves, saving you from unreliable street handymen. Safety and wooden assembly guarantees always.'}
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {SERVICES.map((serv) => (
              <div
                key={serv.id}
                className="bg-slate-50/70 hover:bg-white border-2 border-slate-100/80 hover:border-sky-500 rounded-3xl p-6 transition-all duration-300 shadow-md shadow-slate-100/10 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon badge */}
                  <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center font-bold mb-6 shadow-md shadow-sky-600/10 group-hover:scale-105 transition-transform">
                    {serv.id === 'moving' && <Truck className="w-5 h-5" />}
                    {serv.id === 'assembly' && <Wrench className="w-5 h-5" />}
                    {serv.id === 'shipping' && <MapPin className="w-5 h-5" />}
                  </div>

                  <h3 className="font-black text-slate-800 text-base md:text-lg mb-3">
                    {lang === 'ar' ? serv.title : serv.titleEn}
                  </h3>

                  <p className="text-slate-500 text-xs leading-relaxed mb-6">
                    {lang === 'ar' ? serv.description : serv.descriptionEn}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {(lang === 'ar' ? serv.features : serv.featuresEn).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed font-semibold">
                        <span className="text-sky-600 shrink-0 select-none text-sm font-extrabold">✦</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-100 pt-5 mt-auto flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase">{isAr ? 'متصل ومتاح ٢٤ ساعة' : 'Active 24 Hours'}</span>
                  <a
                    href="https://api.whatsapp.com/send?phone=966537099770"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-black text-sky-700 hover:text-sky-600 flex items-center gap-1 hover:underline"
                  >
                    <span>{isAr ? 'احجز الخدمة الآن' : 'Book Cargo Now'}</span>
                    <ArrowUpLeft className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Bahrain Shipping Detail Card with Generated Image */}
          <div className="bg-slate-900 text-white rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 border border-slate-800">
            <div className="lg:col-span-12 xl:col-span-5 relative h-64 xl:h-auto min-h-[300px]">
              <img
                src={bahrainImage}
                alt="شحن العفش والأثاث إلى مملكة البحرين عبر الجسر"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 p-6 text-white text-right">
                <span className="text-xs text-sky-400 font-extrabold">{isAr ? 'المسار البري الدولي السريع' : 'Dedicated International Transit Point'}</span>
                <p className="text-[11px] text-slate-200 mt-1 font-medium leading-relaxed">
                  {isAr ? 'نقل سريع ومؤمن على طول جسر الملك فهد من الخبر والدمام والمنطقة الشرقية مباشرة إلى كافة أحياء مملكة البحرين.' : 'Prompt border-crossing over King Fahd Causeway to Manama, Riffa, Muharraq safely.'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-12 xl:col-span-7 p-6 sm:p-10 flex flex-col justify-center text-right space-y-6">
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1.5 rounded-full text-xs font-bold w-fit">
                {isAr ? 'شحن بري دولي مع كرتون ومصعد هيدروليكي' : 'CROSS BORDER LOGISTICS EXPERTS'}
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-white leading-normal">
                {t.bahrainTransitHeading}
              </h3>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-light">
                {t.bahrainTransitBody}
              </p>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-6">
                <div>
                  <span className="block text-amber-400 text-base md:text-lg font-bold">{isAr ? 'أفضل قيمة تشغيلية' : 'Best Market Rates'}</span>
                  <span className="block text-[11px] text-slate-500 mt-1">{isAr ? 'عروض وباقات توفير ممتدة طوال العام تلائم عائلتكم' : 'Direct calculations with zeros of hidden taxes or borders fees'}</span>
                </div>
                <div>
                  <span className="block text-emerald-400 text-base md:text-lg font-bold">{isAr ? 'تغليف خاص' : 'Premium Double Wrapped'}</span>
                  <span className="block text-[11px] text-slate-500 mt-1">{isAr ? 'تغليف مضاعف لحمل فترات الاهتزاز والسباق البري' : 'Double bubble shield preventing road fiction and impacts'}</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <a
                  href={`https://api.whatsapp.com/send?phone=966537099770&text=${encodeURIComponent(
                    isAr 
                      ? 'مرحبا، أرغب في حجز خدمة شحن عفش الخبر والدمام والبحرين.' 
                      : 'Hello, I would like to book a shipping service to Bahrain.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="whatsapp-pulse bg-emerald-600 hover:bg-emerald-700 font-extrabold text-xs md:text-sm py-4 px-6 rounded-2xl text-center text-white flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.bahrainCtaBtn}</span>
                </a>
                <a
                  href="tel:0537099770"
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 font-bold text-xs md:text-sm py-4 px-6 rounded-2xl text-center text-slate-300 flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-sky-500" />
                  <span>{t.callUs}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Searchable Coverage Validation Section */}
      <section className="py-16 bg-slate-100 border-y border-slate-200/50" id="coverage-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <span className="bg-sky-500/10 text-sky-700 border border-sky-200 px-3 py-1.5 rounded-full text-xs font-bold inline-block">
            {isAr ? 'منطقتك وأحيائنا بالمنطقة الشرقية' : 'REGIONAL BLOCK COVERAGES'}
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-800">
            {t.coverageTitle}
          </h2>
          <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-xl mx-auto">
            {t.coverageDesc}
          </p>

          <form onSubmit={handleSearchNeighborhood} className="max-w-xl mx-auto relative flex flex-col sm:flex-row gap-2.5 pt-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder={t.coveragePlaceholder}
                value={neighborhoodSearch}
                onChange={(e) => {
                  setNeighborhoodSearch(e.target.value);
                  if (searchResult) setSearchResult(null);
                }}
                className="w-full bg-white text-slate-800 placeholder:text-slate-400 rounded-2xl border-2 border-slate-200 px-4 py-3.5 pr-11 pl-4 text-xs md:text-sm font-semibold focus:border-sky-500 focus:outline-none transition-all duration-200"
              />
              <Search className={`w-5 h-5 text-slate-400 absolute ${isAr ? 'right-4' : 'left-4'} top-3.5`} />
            </div>
            <button
              type="submit"
              className="bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs md:text-sm px-6 py-3.5 rounded-2xl active:scale-95 transition-all outline-none cursor-pointer"
            >
              {t.checkCoverageBtn}
            </button>
          </form>

          {/* Result Box */}
          {searchResult && (
            <div
              className={`max-w-xl mx-auto rounded-3xl p-4 text-right animate-fadeIn border text-xs md:text-sm leading-relaxed flex items-start gap-3 ${
                searchResult.status === 'found'
                  ? 'bg-sky-50 border-sky-200 text-sky-800'
                  : searchResult.status === 'generic_ok'
                    ? 'bg-green-50 border-green-200 text-green-800'
                    : 'bg-amber-50 border-amber-200 text-amber-800'
              }`}
            >
              <span className="text-xl">💡</span>
              <div className="text-right flex-1">
                <span className="font-black block mb-1">{t.resultBoxLabel}</span>
                <span className="font-semibold">{searchResult.text}</span>
                {searchResult.status !== 'empty' && (
                  <div className="mt-2.5 flex items-center gap-4">
                    <a
                      href={`https://api.whatsapp.com/send?phone=966537099770&text=${encodeURIComponent(
                        isAr 
                          ? `مرحبا، أرغب في حجز خدمة نقل عفش في حي ${neighborhoodSearch}.` 
                          : `Hello, I would like to book a moving service in ${neighborhoodSearch}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-black underline flex items-center gap-1 hover:text-sky-700"
                    >
                      {t.bookInThisDistrict}
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. Live Teams Interactive Map Component */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveMap lang={lang} />
        </div>
      </section>

      {/* 7. Deep Estimator & Calculator Form Segment */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Estimator lang={lang} />
        </div>
      </section>

      {/* 8. Why Choose Us (Aesthetic Grid) */}
      <section className="py-20 md:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 text-right">
              <span className="text-amber-500 font-extrabold text-xs tracking-wider uppercase bg-amber-50 px-3 py-1.5 rounded-full inline-block">
                {isAr ? 'ميزاتنا الجوهرية' : 'CORE REASSURANCES'}
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight leading-tight">
                {t.whyUsTitle}
              </h2>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-semibold">
                {t.whyUsDesc}
              </p>

              <div className="space-y-4">
                <div className="flex gap-4 p-4.5 rounded-2xl bg-slate-50 hover:bg-slate-100/50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-700 font-black shrink-0">
                    🏆
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm md:text-base">{isAr ? 'خبرة فنية ممتدة لسنوات' : 'Years of Technical Mastery'}</h4>
                    <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                      {isAr ? 'فريقنا من النجارين يستطيع فك وتركيب أعقد أنواع غرف النوم الإيطالية، التركية، والوطنية وسحب مكيفات السبليت دون تسريب فريون.' : 'Our master carpenters disassemble and re-install complex Italian, Turkish and flatpacked bedrooms, handling split ACs properly.'}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4.5 rounded-2xl bg-slate-50 hover:bg-slate-100/50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 font-black shrink-0">
                    📦
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm md:text-base">{isAr ? 'تغليف معزز ثلاثي الطبقات' : 'Heavy Triple-Layer Wrap'}</h4>
                    <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                      {isAr ? 'نستخدم النايلون لحفظ النظافة، والكرتون السميك للحماية ضد الارتطامات والفقاعات لقطع الزجاج الثمينة والأنتيكات الحساسة.' : 'Utilizing transparent stretch wrap for hygiene, bubble layers for scratch shields and custom durable carton boxes for crystal antiques.'}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4.5 rounded-2xl bg-slate-50 hover:bg-slate-100/50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-black shrink-0">
                    🤝
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm md:text-base">{isAr ? 'شفافية مالية وأمان' : '100% Financial Integrity'}</h4>
                    <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                      {isAr ? 'الاتفاق النهائي هو السعر الذي تدفعه حقيقة. ليس لدينا مصاريف وهمية مخفية أو رسوم تفرض فجأة عند الوصول نهائياً.' : 'The rate negotiated on phone is the exact final price you pay. Zeros of hidden taxes or surprise baggage surcharges.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-slate-100 rounded-3xl p-6 sm:p-10 space-y-6 border border-slate-200/50 text-right">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold">★</div>
                <div>
                  <h4 className="font-black text-slate-800 text-sm md:text-base">{t.ethicsTitle}</h4>
                  <span className="text-slate-400 text-xs font-bold leading-none block mt-1">{isAr ? 'معايير تعاملنا المهني' : 'Household Code of Conduct'}</span>
                </div>
              </div>

              <blockquote className="text-slate-600 text-xs md:text-sm leading-relaxed italic font-medium">
                {t.ethicsText}
              </blockquote>

              <div className="border-t border-slate-200 pt-6">
                <p className="text-xs font-bold text-slate-800 mb-3">{t.ethicsCredentials}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                    <span className="text-sky-600 font-extrabold text-xs block mb-1">{t.credential1Title}</span>
                    <span className="text-[10px] text-slate-500 leading-normal block">{t.credential1Desc}</span>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                    <span className="text-sky-600 font-extrabold text-xs block mb-1">{t.credential2Title}</span>
                    <span className="text-[10px] text-slate-500 leading-normal block">{t.credential2Desc}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-center">
                <a
                  href="tel:0537099770"
                  className="bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs md:text-sm py-4 px-6 rounded-2xl block shadow-lg shadow-sky-600/10 cursor-pointer transition-all duration-200 active:scale-98"
                >
                  {t.freeConsultBtn}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Testimonials Section */}
      <section className="py-20 md:py-24 bg-slate-50" id="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sky-600 font-extrabold text-xs tracking-wider uppercase bg-sky-50 px-3 py-1.5 rounded-full inline-block">
              {isAr ? 'آراء حقيقية وصادقة' : 'REAL LOCAL FEEDBACKS'}
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
              {t.verifiedReviewTitle}
            </h2>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-semibold">
              {t.verifiedReviewSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((test) => (
              <div
                key={test.id}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xl shadow-slate-200/5 flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4 justify-start">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    ))}
                  </div>

                  {/* Body Text */}
                  <p className="text-slate-600 text-xs leading-relaxed mb-6 font-semibold">
                    "{lang === 'ar' ? test.text : test.textEn}"
                  </p>
                </div>

                <div className="flex items-center gap-3 border-t border-slate-100 pt-4 mt-auto text-right">
                  <div className={`w-9 h-9 rounded-full ${test.avatarColor} text-white font-black flex items-center justify-center text-xs shrink-0`}>
                    {(lang === 'ar' ? test.name : test.nameEn)[0]}
                  </div>
                  <div>
                    <span className="block text-xs font-black text-slate-800 leading-none">{lang === 'ar' ? test.name : test.nameEn}</span>
                    <span className="block text-[10px] text-slate-400 mt-1">{lang === 'ar' ? test.location : test.locationEn}</span>
                  </div>
                  <span className={`text-[9px] text-slate-300 font-semibold ${isAr ? 'mr-auto' : 'ml-auto'} shrink-0`}>
                    {lang === 'ar' ? test.date : test.dateEn}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-xs text-slate-400 font-bold mb-4">{t.shareFeedbackLabel}</p>
            <a
              href={`https://api.whatsapp.com/send?phone=966537099770&text=${encodeURIComponent(
                isAr 
                  ? 'مرحبا، أرغب في تقديم تقييمي حول خدمات نقل وفك العفش بالمنطقة الشرقية والخبر والدمام.' 
                  : 'Hello, I would like to submit my feedback for the moving services.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="whatsapp-pulse inline-flex items-center gap-2 text-xs font-black text-sky-600 hover:text-sky-700 bg-white border border-slate-200 hover:border-slate-300 px-5 py-2.5 rounded-xl shadow-sm cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600 font-bold" />
              <span>{t.shareFeedbackBtn}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 9.5 Interactive Worker Feedback & Star Rating Section */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/50" id="feedback-rating-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <WorkerFeedback lang={lang} />
        </div>
      </section>

      {/* 10. FAQ Section */}
      <section className="py-20 md:py-24 bg-white" id="faq-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 space-y-4 text-right">
            <span className="text-sky-600 font-extrabold text-xs tracking-wider uppercase bg-sky-50 px-3 py-1.5 rounded-full inline-block">
              {isAr ? 'إضاءات هامة للاستفسار' : 'KNOWLEDGE BASE'}
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">
              {t.faqHeading}
            </h2>
            <p className="text-slate-500 text-xs md:text-sm max-w-xl leading-relaxed">
              {t.faqSubheading}
            </p>
          </div>

          <div className="space-y-4 text-right">
            {FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`border-2 rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen ? 'border-sky-500 bg-sky-50/10 shadow-md' : 'border-slate-100 bg-white'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-right p-5 flex items-center justify-between gap-4 font-black text-slate-800 text-xs md:text-sm cursor-pointer focus:outline-none"
                  >
                    <span className="hover:text-sky-700 transition-colors leading-relaxed pr-1">
                      {lang === 'ar' ? faq.question : faq.questionEn}
                    </span>
                    <span className={`p-1 rounded-lg ${isOpen ? 'bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-400'}`}>
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? 'max-h-96 border-t border-slate-100' : 'max-h-0'
                    }`}
                  >
                    <div className="p-5 text-xs md:text-sm text-slate-500 leading-relaxed font-semibold bg-white text-right">
                      {lang === 'ar' ? faq.answer : faq.answerEn}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Banner Support Option */}
          <div className="mt-12 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col xl:flex-row items-center justify-between gap-6 text-right">
            <div className="space-y-2">
              <h4 className="font-extrabold text-base md:text-lg">
                {t.customSupportHeading}
              </h4>
              <p className="text-slate-400 text-xs md:text-sm max-w-xl leading-relaxed font-semibold">
                {t.customSupportDesc}
              </p>
            </div>

            <div className="flex gap-3 w-full xl:w-auto">
              <a
                href="https://api.whatsapp.com/send?phone=966537099770"
                target="_blank"
                rel="noreferrer"
                className="whatsapp-pulse bg-emerald-600 hover:bg-emerald-700 text-white text-xs md:text-sm font-extrabold py-3.5 px-6 rounded-2xl shrink-0 flex items-center justify-center gap-2 w-full xl:w-auto text-center cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t.quickChatWhatsApp}</span>
              </a>
              <a
                href="tel:0537099770"
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs md:text-sm font-bold py-3.5 px-6 rounded-2xl shrink-0 flex items-center justify-center gap-2 border border-slate-700 w-full xl:w-auto text-center"
              >
                <Phone className="w-4 h-4 text-sky-500" />
                <span>{t.quickCallBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Footer Block */}
      <footer className="bg-slate-950 text-slate-400 pt-16 pb-28 md:pb-16 border-t border-slate-900 mt-auto text-right">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
            {/* Logo/Identity */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3 justify-start">
                <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center text-white font-extrabold">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-base font-black text-white tracking-tight">
                    {t.title}
                  </span>
                  <span className="block text-[10px] text-sky-500 font-bold leading-none mt-1">
                    {t.subtitle}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed font-light">
                {t.footerDesc}
              </p>

              <div className="pt-2">
                <span className="block text-xs font-bold text-white mb-2">{t.footerContactLabel}</span>
                <a
                  href="tel:0537099770"
                  className="text-lg font-black text-amber-400 hover:underline inline-block direction-ltr text-right"
                >
                  0537099770
                </a>
              </div>
            </div>

            {/* Link sections */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-white text-xs font-black uppercase tracking-widest leading-none mb-4">{isAr ? 'أقسام موقعنا' : 'USEFUL LINKS'}</h4>
              <ul className="space-y-2.5 text-xs font-semibold">
                <li>
                  <a href="#services-section" className="hover:text-white transition-colors">{t.navServices}</a>
                </li>
                <li>
                  <a href="#coverage-section" className="hover:text-white transition-colors">{t.navCoverage}</a>
                </li>
                <li>
                  <a href="#map-radar" className="hover:text-white transition-colors">{t.navMap}</a>
                </li>
                <li>
                  <a href="#calculator-section" className="hover:text-white transition-colors">{t.navCalc}</a>
                </li>
                <li>
                  <a href="#testimonials-section" className="hover:text-white transition-colors">{t.navReviews}</a>
                </li>
                <li>
                  <a href="#faq-section" className="hover:text-white transition-colors">{t.navFaq}</a>
                </li>
              </ul>
            </div>

            {/* Cities covered */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-white text-xs font-black uppercase tracking-widest leading-none mb-4">{t.footerDeliveryTitle}</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-light">
                {t.footerDeliveryDesc}
              </p>
              
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-1">
                <span className="text-[10px] text-sky-400 font-bold block">{t.workingHoursLabel}</span>
                <span className="text-xs text-slate-300 font-bold block leading-relaxed font-semibold">
                  {t.workingHoursText}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500 text-center">
            <p>© {new Date().getFullYear()} {t.copyrights}</p>
            <p>
              {isAr ? 'رقم الهاتف للحجز الفوري والتعدية للبحرين:' : 'Direct Phone Line for cargo bookings:'}{' '}
              <a href="tel:0537099770" className="text-slate-400 font-bold hover:underline">
                0537099770
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* 12. Persistent Floating CTA for Mobile Users (Sticky at the bottom of the screen) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-4 py-3.5 grid grid-cols-2 gap-3 shadow-[0_-8px_30px_rgb(0,0,0,0.08)]">
        <a
          href="tel:0537099770"
          className="w-full bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-sky-600/15"
          id="mobile-sticky-call"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>{isAr ? 'اتصال مباشر' : 'Call Now'}</span>
        </a>

        <a
          href={`https://api.whatsapp.com/send?phone=966537099770&text=${encodeURIComponent(
            isAr 
              ? 'مرحبا بكم، أرغب في حجز خدمة نقل عفش الخبر والدمام والبحرين' 
              : 'Hello, I would like to book a moving service for Khobar, Dammam & Bahrain.'
          )}`}
          target="_blank"
          rel="noreferrer"
          className="whatsapp-pulse w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/15"
          id="mobile-sticky-whatsapp"
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>{isAr ? 'مراسلة واتساب' : 'WhatsApp'}</span>
        </a>
      </div>

      {/* ⭐ Floating Rating Button (Slides in cleanly only when near bottom of page) */}
      <a
        href="#feedback-rating-section"
        className={`fixed bottom-24 md:bottom-8 left-6 z-50 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 active:scale-95 text-white font-black text-xs px-4.5 py-3.5 rounded-2xl flex items-center gap-2 shadow-xl shadow-amber-500/30 hover:shadow-amber-500/40 border border-amber-400/30 cursor-pointer transition-all duration-500 transform ${
          showFltRating 
            ? 'translate-y-0 opacity-100 scale-100 pointer-events-auto' 
            : 'translate-y-16 opacity-0 scale-90 pointer-events-none'
        }`}
        id="floating-review-trigger"
      >
        <Star className="w-4 h-4 fill-white text-white animate-pulse" />
        <span>{isAr ? 'تأكيد وتقييم العمالة بالنجوم ⭐' : 'Rate Move Crew ⭐'}</span>
      </a>
    </div>
  );
}
