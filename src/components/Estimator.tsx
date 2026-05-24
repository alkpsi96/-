import { useState } from 'react';
import { Truck, Check, MessageSquare, ShieldCheck, Clock, Layers, ArrowUpLeft, AlertTriangle } from 'lucide-react';
import { CITIES, MOVE_TYPES, PACKAGING_OPTIONS, ASSEMBLY_OPTIONS, TRUCKS, TRANSLATIONS, TruckOption } from '../data';

interface EstimatorProps {
  lang: 'ar' | 'en';
}

export default function Estimator({ lang }: EstimatorProps) {
  const [origin, setOrigin] = useState('khobar');
  const [destination, setDestination] = useState('dammam');
  const [moveType, setMoveType] = useState('apartment_small');
  const [packaging, setPackaging] = useState('standard');
  const [assembly, setAssembly] = useState('full');
  const [customNotes, setCustomNotes] = useState('');
  
  // Custom furniture list with Arabic/English names
  const [customFurnitureItems, setCustomFurnitureItems] = useState([
    { nameAr: 'غرفة نوم رئيسية كاملة', nameEn: 'Complete Master Bedroom', count: 0 },
    { nameAr: 'غرفة نوم أطفال / أفراد', nameEn: 'Kids / Single Bedroom', count: 0 },
    { nameAr: 'مكيف سبليت / شباك', nameEn: 'Split / Window AC Unit', count: 0 },
    { nameAr: 'طقم كنب ومجالس مريحة', nameEn: 'Sofa & Lounge Salon Sets', count: 0 },
    { nameAr: 'طاولة طعام مجهزة مع كراسي', nameEn: 'Dining Table & Chair Set', count: 0 },
    { nameAr: 'أجهزة كهربائية كبيرة (ثلاجة/غسالة)', nameEn: 'Large Appliance (Fridge/Washer)', count: 0 },
  ]);

  const [hasElevatorStart, setHasElevatorStart] = useState('yes');
  const [hasElevatorEnd, setHasElevatorEnd] = useState('yes');
  const [selectedTruckId, setSelectedTruckId] = useState('open_fence');
  const [isShaking, setIsShaking] = useState(false);
  const [showWarning, setShowWarning] = useState(false);

  // Active dictionary
  const t = TRANSLATIONS[lang];

  const handleItemCountChange = (index: number, change: number) => {
    const updated = [...customFurnitureItems];
    const newCount = updated[index].count + change;
    if (newCount >= 0 && newCount <= 25) {
      updated[index].count = newCount;
      setCustomFurnitureItems(updated);
      
      // Clear warning automatically when they add an item
      if (newCount > 0) {
        setShowWarning(false);
      }
    }
  };

  // Pricing Calculation based on all factors (Move Type, Packaging, Assembly, Elevator Surcharges, and Selected Truck Multiplier)
  const calculateEstimate = () => {
    const selectedMove = MOVE_TYPES.find((m) => m.id === moveType) || MOVE_TYPES[0];
    const selectedPack = PACKAGING_OPTIONS.find((p) => p.id === packaging) || PACKAGING_OPTIONS[0];
    const selectedAssembly = ASSEMBLY_OPTIONS.find((a) => a.id === assembly) || ASSEMBLY_OPTIONS[0];
    const selectedTruck = TRUCKS.find((tr) => tr.id === selectedTruckId) || TRUCKS[0];

    let base = selectedMove.basePrice;

    // Custom items count pricing addition
    const totalCustomItemsCount = customFurnitureItems.reduce((acc, curr) => acc + curr.count, 0);
    const customItemsPrice = totalCustomItemsCount * 70; // 70 SAR per item
    base += customItemsPrice;

    // Distance charges
    let distanceCharge = 0;
    if (origin === 'bahrain' || destination === 'bahrain') {
      distanceCharge = 950; // International causeway border tax and tolls
    } else if (origin !== destination) {
      distanceCharge = 160; // Dispatch transit rate
    }

    // Elevator surcharge
    let physicalLaborSurcharge = 0;
    if (hasElevatorStart === 'no') physicalLaborSurcharge += 90;
    if (hasElevatorEnd === 'no') physicalLaborSurcharge += 90;

    // Apply multiplier based on packing and assembly
    const priceWithAssembly = (base + distanceCharge) * selectedAssembly.priceMultiplier;
    const wrappingCost = selectedPack.pricePerItem * (totalCustomItemsCount > 0 ? 0.75 * totalCustomItemsCount : 1);
    
    // Truck multiplier factor
    const combinedPrice = (priceWithAssembly + wrappingCost + physicalLaborSurcharge) * selectedTruck.multiplier;

    return Math.round(combinedPrice);
  };

  const estimatedPrice = calculateEstimate();

  // Dynamic status/duration suggestion based on overall choices
  const getRecommendation = () => {
    const totalItems = customFurnitureItems.reduce((acc, curr) => acc + curr.count, 0);
    const isAr = lang === 'ar';
    
    if (moveType === 'villa' || totalItems > 10) {
      return {
        crew: isAr ? '٤ - ٦ عمال مدربين + مشرف فني نجار' : '4 to 6 trained helpers + lead wood constructor',
        duration: isAr ? '٥ - ٨ ساعات تقريباً' : '5 to 8 estimated hours',
      };
    } else if (moveType === 'apartment_large' || totalItems > 5) {
      return {
        crew: isAr ? '٣ - ٤ عمال فنيين بكفاءة عالية' : '3 to 4 certified wooden-work packers',
        duration: isAr ? '٤ - ٦ ساعات تقريباً' : '4 to 6 estimated hours',
      };
    } else {
      return {
        crew: isAr ? '٢ - ٣ عمال فنيين للمناورة والسحب' : '2 to 3 swift loaders and carriers',
        duration: isAr ? '٣ - ٤ ساعات تقريباً' : '3 to 4 estimated hours',
      };
    }
  };

  const recommendation = getRecommendation();
  const activeTruck = TRUCKS.find((tr) => tr.id === selectedTruckId) || TRUCKS[0];

  // Send interactive parameters straight to WhatsApp API to clear the custom booking
  const handleSendRequest = () => {
    // Audit check on count selection
    const totalCustomItemsCount = customFurnitureItems.reduce((acc, curr) => acc + curr.count, 0);
    if (totalCustomItemsCount === 0) {
      setIsShaking(true);
      setShowWarning(true);
      // Trigger smooth visual timeout
      setTimeout(() => {
        setIsShaking(false);
      }, 700);
      return;
    }

    const isAr = lang === 'ar';
    const selectedMoveObj = MOVE_TYPES.find((m) => m.id === moveType);
    const selectedPackObj = PACKAGING_OPTIONS.find((p) => p.id === packaging);
    const selectedAssemblyObj = ASSEMBLY_OPTIONS.find((a) => a.id === assembly);
    const startCityObj = CITIES.find((c) => c.id === origin);
    const endCityObj = CITIES.find((c) => c.id === destination);

    const selectedMove = isAr ? selectedMoveObj?.name : selectedMoveObj?.nameEn;
    const selectedPack = isAr ? selectedPackObj?.name : selectedPackObj?.nameEn;
    const selectedAssembly = isAr ? selectedAssemblyObj?.name : selectedAssemblyObj?.nameEn;
    const startCityName = isAr ? startCityObj?.name : startCityObj?.nameEn;
    const endCityName = isAr ? endCityObj?.name : endCityObj?.nameEn;
    const truckLabel = isAr ? activeTruck.name : activeTruck.nameEn;

    const customItemsText = customFurnitureItems
      .filter((item) => item.count > 0)
      .map((item) => `- ${isAr ? item.nameAr : item.nameEn}: ${item.count} Pcs`)
      .join('\n');

    const elevatorStartText = hasElevatorStart === 'yes'
      ? (isAr ? 'يوجد مصعد واسع' : 'Elevator is available')
      : (isAr ? 'الدرج فقط (لا يوجد مصعد)' : 'Stairs only (No elevator)');

    const elevatorEndText = hasElevatorEnd === 'yes'
      ? (isAr ? 'يوجد مصعد واسع' : 'Elevator is available')
      : (isAr ? 'الدرج فقط (لا يوجد مصعد)' : 'Stairs only (No elevator)');

    const promptMessage = isAr
      ? `مرحبا "نقل عفش الخبر والدمام والبحرين"، أرغب في حجز خدمة وجرد أثاث بالخيارات التالية:

📍 مسار الرحلة بالشرقية:
- من مدينة: ${startCityName}
- إلى مدينة: ${endCityName}

📦 تفاصيل وحالة العفش:
- التصنيف: ${selectedMove}
- حالة مصعد المغادرة: ${elevatorStartText}
- حالة مصعد الوصول: ${elevatorEndText}

🚚 سيارة النقل المحددة بدقة:
- الموديل: ${truckLabel} (${activeTruck.size})
- المجموع الفني لقطع العفش:
${customItemsText}

🛠️ خيارات الخدمة الاضافية:
- مستوى الفك والتركيب: ${selectedAssembly}
- تغليف وحماية الأغراض: ${selectedPack}

📝 ملاحظاتي الإضافية:
${customNotes ? customNotes : 'لا توجد ملاحظات إضافية'}

💰 التكلفة المقدرة أولياً في الحاسبة: ${estimatedPrice} ريال سعودي.
أتمنى مراجعة جرد القطع لتزويدي بخصم موثق وموعد ملائم. شكراً!`
      : `Hello "Khobar, Dammam & Bahrain Movers", I would like to book a moving appointment based on the following calculator inputs:

📍 Route:
- From City: ${startCityName}
- To City: ${endCityName}

📦 Volume details:
- Category: ${selectedMove}
- Departure Elevator: ${elevatorStartText}
- Arrival Elevator: ${elevatorEndText}

🚚 Chosen Fleet Vehicle:
- Model: ${truckLabel} (${activeTruck.sizeEn})
- Furniture List details:
${customItemsText}

🛠️ Materials & Carpentry:
- Assembly required: ${selectedAssembly}
- Packaging material: ${selectedPack}

📝 Extra Remarks:
${customNotes ? customNotes : 'No additional remarks'}

💰 Estimated Price via Website: ${estimatedPrice} SAR.
Please verify my inventory details and let me know about discounts or times. Thank you!`;

    const cleanNumber = '966537099770'; 
    window.open(`https://api.whatsapp.com/send?phone=${cleanNumber}&text=${encodeURIComponent(promptMessage)}`, '_blank');
  };

  return (
    <div
      className={`bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 transition-all duration-300 ${isShaking ? 'animate-shake' : ''}`}
      id="calculator-section"
    >
      <div className="bg-gradient-to-l from-sky-700 to-sky-600 px-6 py-8 md:p-8 text-white relative">
        <div className="absolute top-0 right-0 p-8 transform translate-x-12 -translate-y-12 bg-sky-500 opacity-20 rounded-full w-48 h-48 pointer-events-none" />
        <div className="relative z-10">
          <span className="bg-sky-500/30 text-sky-200 border border-sky-400/30 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
            {t.calcBadge}
          </span>
          <h3 className="text-2xl md:text-3xl font-black mt-3 text-white leading-tight">
            {t.calcMainTitle}
          </h3>
          <p className="text-sky-100 text-xs md:text-sm mt-2 max-w-xl leading-relaxed">
            {t.calcSubtext}
          </p>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column (Inputs) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Section 1: Route */}
          <div>
            <h4 className="flex items-center gap-2 text-slate-800 font-extrabold text-sm md:text-base mb-3.5">
              <span className="w-1.5 h-6 bg-amber-500 rounded-full inline-block"></span>
              {t.calcHeading}
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1.5 font-bold uppercase">{t.originLabel}</label>
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full rounded-xl border-2 border-slate-100 bg-slate-50/50 px-4 py-3 text-xs md:text-sm focus:border-sky-500 focus:bg-white focus:outline-none transition-all duration-200 text-slate-800 font-black"
                >
                  {CITIES.map((city) => (
                    <option key={city.id} value={city.id}>
                      {lang === 'ar' ? city.name : city.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-slate-500 mb-1.5 font-bold uppercase">{t.destinationLabel}</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-xl border-2 border-slate-100 bg-slate-50/50 px-4 py-3 text-xs md:text-sm focus:border-sky-500 focus:bg-white focus:outline-none transition-all duration-200 text-slate-800 font-black"
                >
                  {CITIES.map((city) => (
                    <option key={city.id} value={city.id}>
                      {lang === 'ar' ? city.name : city.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Bahrain Alert */}
            {(origin === 'bahrain' || destination === 'bahrain') && (
              <div className="mt-4 bg-amber-50 text-amber-800 border border-amber-200/50 rounded-2xl p-4 text-xs leading-relaxed flex items-start gap-3">
                <span className="text-xl shrink-0">⭐</span>
                <span className="font-semibold">
                  {t.bahrainCausewayAlert}
                </span>
              </div>
            )}
          </div>

          <hr className="border-slate-100" />

          {/* Section 2: Size Categories */}
          <div>
            <h4 className="flex items-center gap-2 text-slate-800 font-extrabold text-sm md:text-base mb-3.5">
              <span className="w-1.5 h-6 bg-amber-500 rounded-full inline-block"></span>
              {t.calcHeading2}
            </h4>

            <div className="grid grid-cols-1 gap-2.5">
              {MOVE_TYPES.map((type) => (
                <label
                  key={type.id}
                  onClick={() => setMoveType(type.id)}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200 relative ${
                    moveType === type.id
                      ? 'border-sky-500 bg-sky-50/40 shadow-sm'
                      : 'border-slate-100 bg-white hover:border-slate-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="moveType"
                    checked={moveType === type.id}
                    onChange={() => {}}
                    className="mt-1 accent-sky-600 w-4 h-4 cursor-pointer"
                  />
                  <div className="flex-1">
                    <span className="block text-xs md:text-sm font-black text-slate-800">
                      {lang === 'ar' ? type.name : type.nameEn}
                    </span>
                    <span className="block text-[10px] md:text-xs text-slate-500 mt-1 leading-normal font-medium">
                      {lang === 'ar' ? type.description : type.descriptionEn}
                    </span>
                  </div>
                  <span className={`absolute ${lang === 'ar' ? 'left-4' : 'right-4'} top-3.5 bg-slate-100 text-slate-700 font-black text-[10px] md:text-xs px-2.5 py-1 rounded-lg`}>
                    {lang === 'ar' ? 'حسب الجرد' : 'By inventory'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 3: INTERACTIVE CHOOSE YOUR VEHICLE GALLERY & SCALE */}
          <div>
            <div className="flex justify-between items-baseline mb-3.5">
              <h4 className="flex items-center gap-2 text-slate-800 font-extrabold text-sm md:text-base">
                <span className="w-1.5 h-6 bg-sky-600 rounded-full inline-block"></span>
                {t.chooseTruckTitle}
              </h4>
            </div>
            
            <p className="text-slate-500 text-xs mb-4">
              {t.chooseTruckSubtitle}
            </p>

            {/* Truck selector flex grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TRUCKS.map((truck) => {
                const isSelected = selectedTruckId === truck.id;
                return (
                  <div
                    key={truck.id}
                    onClick={() => setSelectedTruckId(truck.id)}
                    className={`rounded-2xl overflow-hidden border-2 cursor-pointer transition-all ${
                      isSelected ? 'border-sky-600 bg-sky-50/10 shadow-lg' : 'border-slate-100 hover:border-slate-200 bg-white'
                    }`}
                  >
                    {/* Visual aspect */}
                    <div className="h-32 w-full relative overflow-hidden bg-slate-100">
                      <img
                        src={truck.image}
                        alt={truck.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <span className={`absolute top-2.5 ${lang === 'ar' ? 'right-2.5' : 'left-2.5'} bg-slate-900/80 backdrop-blur text-white text-[9px] font-black px-2 py-0.5 rounded`}>
                        {lang === 'ar' ? truck.size : truck.sizeEn}
                      </span>

                      {isSelected && (
                        <div className={`absolute top-2.5 ${lang === 'ar' ? 'left-2.5' : 'right-2.5'} bg-emerald-600 text-white rounded-full p-1 shadow-md`}>
                          <Check className="w-3.5 h-3.5 font-bold" />
                        </div>
                      )}
                    </div>

                    <div className="p-3">
                      <span className="block text-xs font-black text-slate-800">
                        {lang === 'ar' ? truck.name : truck.nameEn}
                      </span>
                      <span className="block text-[10px] text-sky-600 font-bold mt-1">
                        {lang === 'ar' ? truck.tag : truck.tagEn}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 4: Fine Custom Inventory Items */}
          <div className={`${showWarning ? 'p-4 rounded-2xl bg-amber-50/60 border border-amber-200' : ''}`}>
            <h4 className="flex items-center gap-2 text-slate-800 font-extrabold text-sm md:text-base mb-1">
              <span className="w-1.5 h-6 bg-amber-500 rounded-full inline-block"></span>
              {t.furnitureItemsLabel}
            </h4>
            
            <p className="text-slate-400 text-xs mb-4">
              {lang === 'ar' ? 'أدخل كميات تقريبية لبعض القطع لنتمكن من هندسة وتوفير مقاس السيارة والمعدات المطلوبة لحماية أمتعتك.' : 'Add approximate counts for wooden or delicate pieces to optimize vehicle and crew scales.'}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {customFurnitureItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs font-bold text-slate-700">
                    {lang === 'ar' ? item.nameAr : item.nameEn}
                  </span>
                  
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleItemCountChange(index, -1)}
                      className="w-8 h-8 bg-white border border-slate-200 shadow-sm rounded-lg flex items-center justify-center text-slate-600 font-extrabold hover:bg-slate-50 active:scale-90 transition-all text-xs"
                    >
                      -
                    </button>
                    <span className="text-xs font-black w-4 text-center text-slate-800">
                      {item.count}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleItemCountChange(index, 1)}
                      className="w-8 h-8 bg-white border border-slate-200 shadow-sm rounded-lg flex items-center justify-center text-slate-600 font-extrabold hover:bg-slate-50 active:scale-90 transition-all text-xs"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 5: Elevators */}
          <div>
            <h4 className="flex items-center gap-2 text-slate-800 font-extrabold text-sm md:text-base mb-3.5">
              <span className="w-1.5 h-6 bg-amber-500 rounded-full inline-block"></span>
              {lang === 'ar' ? '٤. وضع المصاعد والسلالم بالمواقع:' : '4. Elevator & Stairs availability:'}
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] text-slate-500 mb-2 font-bold uppercase">{t.elevatorStartLabel}</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setHasElevatorStart('yes')}
                    className={`py-2 px-3 text-xs font-black rounded-xl transition-all duration-200 border-2 ${
                      hasElevatorStart === 'yes'
                        ? 'border-sky-500 bg-sky-50 text-sky-700 shadow-sm'
                        : 'border-slate-100 bg-slate-50 text-slate-600'
                    }`}
                  >
                    {t.elevatorYes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasElevatorStart('no')}
                    className={`py-2 px-3 text-xs font-black rounded-xl transition-all duration-200 border-2 ${
                      hasElevatorStart === 'no'
                        ? 'border-sky-500 bg-sky-50 text-sky-700 shadow-sm'
                        : 'border-slate-100 bg-slate-50 text-slate-600'
                    }`}
                  >
                    {t.elevatorNo}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-500 mb-2 font-bold uppercase">{t.elevatorEndLabel}</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setHasElevatorEnd('yes')}
                    className={`py-2 px-3 text-xs font-black rounded-xl transition-all duration-200 border-2 ${
                      hasElevatorEnd === 'yes'
                        ? 'border-sky-500 bg-sky-50 text-sky-700 shadow-sm'
                        : 'border-slate-100 bg-slate-50 text-slate-600'
                    }`}
                  >
                    {t.elevatorYes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasElevatorEnd('no')}
                    className={`py-2 px-3 text-xs font-black rounded-xl transition-all duration-200 border-2 ${
                      hasElevatorEnd === 'no'
                        ? 'border-sky-500 bg-sky-50 text-sky-700 shadow-sm'
                        : 'border-slate-100 bg-slate-50 text-slate-600'
                    }`}
                  >
                    {t.elevatorNo}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 6: Materials & Wrapping */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="flex items-center gap-2 text-slate-800 font-extrabold text-sm md:text-base mb-3">
                <span className="w-1.5 h-6 bg-sky-600 rounded-full inline-block"></span>
                {t.packagingLabel}
              </h4>

              <div className="space-y-2">
                {PACKAGING_OPTIONS.map((pack) => (
                  <label
                    key={pack.id}
                    onClick={() => setPackaging(pack.id)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-all ${
                      packaging === pack.id ? 'border-sky-500 bg-sky-50/20 shadow-sm' : 'border-slate-100 hover:bg-slate-50/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="packaging"
                      checked={packaging === pack.id}
                      onChange={() => {}}
                      className="mt-0.5 accent-sky-600 w-3.5 h-3.5 shrink-0"
                    />
                    <div>
                      <span className="block text-xs font-black text-slate-800">
                        {lang === 'ar' ? pack.name : pack.nameEn}
                      </span>
                      <span className="block text-[10px] text-slate-500 mt-0.5 leading-normal">
                        {lang === 'ar' ? pack.description : pack.descriptionEn}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-slate-800 font-extrabold text-sm md:text-base mb-3">
                <span className="w-1.5 h-6 bg-sky-600 rounded-full inline-block"></span>
                {t.assemblyLabel}
              </h4>

              <div className="space-y-2">
                {ASSEMBLY_OPTIONS.map((asmb) => (
                  <label
                    key={asmb.id}
                    onClick={() => setAssembly(asmb.id)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-all ${
                      assembly === asmb.id ? 'border-sky-500 bg-sky-50/20 shadow-sm' : 'border-slate-100 hover:bg-slate-50/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="assembly"
                      checked={assembly === asmb.id}
                      onChange={() => {}}
                      className="mt-0.5 accent-sky-600 w-3.5 h-3.5 shrink-0"
                    />
                    <div>
                      <span className="block text-xs font-black text-slate-800">
                        {lang === 'ar' ? asmb.name : asmb.nameEn}
                      </span>
                      <span className="block text-[10px] text-slate-500 mt-0.5 leading-normal">
                        {lang === 'ar' ? asmb.description : asmb.descriptionEn}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 7: Notes */}
          <div>
            <h4 className="flex items-center gap-2 text-slate-800 font-extrabold text-sm md:text-base mb-3">
              <span className="w-1.5 h-6 bg-sky-600 rounded-full inline-block"></span>
              {t.additionalNotesLabel}
            </h4>
            
            <textarea
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder={t.additionalNotesPlaceholder}
              className="w-full h-24 rounded-xl border-2 border-slate-100 bg-slate-50/50 p-3 text-xs md:text-sm focus:border-sky-500 focus:bg-white focus:outline-none transition-all duration-200 text-slate-800 font-medium placeholder:text-slate-400 leading-relaxed resize-none"
            />
          </div>
        </div>

        {/* Right column (Results dashboard) */}
        <div className="lg:col-span-5 relative">
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/60 sticky top-24 space-y-6">
            <span className="text-slate-500 leading-none text-[10px] font-black tracking-widest block uppercase text-center border-b border-slate-200 pb-3">
              {t.pricingDetailsTitle}
            </span>

            {/* Pricing Tag */}
            <div className="text-center py-6 bg-gradient-to-br from-sky-900 via-sky-800 to-sky-700 text-white rounded-2xl shadow-md p-5 relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-white/[0.05] pointer-events-none" />
              <span className="text-[10px] font-black text-sky-200 block mb-1 uppercase">
                {t.estimatedPriceLabel}
              </span>
              <div className="flex items-baseline justify-center gap-1.5">
                <span className="text-white text-4xl font-extrabold tracking-tight">{estimatedPrice}</span>
                <span className="text-sky-200 text-xs font-black"> {lang === 'ar' ? 'ر.س' : 'SAR'}</span>
              </div>
              <p className="text-[9px] text-sky-100 mt-2.5 leading-relaxed opacity-90 font-medium">
                {t.estimatedPriceDisclaimer}
              </p>
            </div>

            {/* Warn message if total custom counts is 0 */}
            {showWarning && (
              <div className="p-3.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-950 text-xs flex items-start gap-2.5 animate-bounce">
                <AlertTriangle className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span className="font-bold leading-relaxed">
                  {t.shakeWarningMessage}
                </span>
              </div>
            )}

            {/* Dynamic Sized Truck Details Block */}
            <div className="bg-white rounded-xl p-4 border border-slate-100 space-y-3.5">
              <span className="text-[11px] font-black text-slate-800 block border-r-4 border-sky-600 pr-2 leading-none uppercase">
                {t.technicalPlanTitle}
              </span>

              <div className="space-y-3.5">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-black shrink-0">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[9px] text-slate-400 font-bold uppercase leading-none mb-1">{t.appropriateTruck}</span>
                    <span className="text-xs font-black text-slate-800 block">
                      {lang === 'ar' ? activeTruck.name : activeTruck.nameEn}
                    </span>
                    <span className="text-[10px] text-blue-600 font-medium mt-0.5 block leading-normal">
                      🚚 {lang === 'ar' ? `المقاس: ${activeTruck.size} / الحمولة: ${activeTruck.capacity}` : `Length: ${activeTruck.sizeEn} / Capacity: ${activeTruck.capacityEn}`}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 border-t border-slate-100 pt-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-black shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[9px] text-slate-400 font-bold uppercase leading-none mb-1">{t.crewSuggested}</span>
                    <span className="text-xs font-black text-slate-800 block leading-tight">
                      {recommendation.crew}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 border-t border-slate-100 pt-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-500 flex items-center justify-center font-black shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[9px] text-slate-400 font-bold uppercase leading-none mb-1">{t.estDuration}</span>
                    <span className="text-xs font-black text-slate-800 block leading-none">
                      {recommendation.duration}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Warranties */}
            <div className="bg-white border border-slate-100/80 rounded-xl p-4 space-y-2.5">
              <span className="text-[11px] font-black text-slate-800 flex items-center gap-1.5">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-600" />
                {t.insuranceAssurance}
              </span>
              <ul className="text-[10px] text-slate-500 space-y-1 py-1 list-disc list-inside">
                <li>{t.assuranceBullet1}</li>
                <li>{t.assuranceBullet2}</li>
                <li>{t.assuranceBullet3}</li>
              </ul>
            </div>

            {/* CTA action with interactive WhatsApp pulse animation class */}
            <button
              type="button"
              onClick={handleSendRequest}
              className="whatsapp-pulse w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs md:text-sm py-4 px-6 rounded-xl flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-600/10 cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 drop-shadow-sm" />
              <span>{t.whatsappCalculatorSendBtn}</span>
              <ArrowUpLeft className="w-4.5 h-4.5 font-bold" />
            </button>

            <div className="text-center">
              <a
                href="tel:0537099770"
                className="inline-block text-center text-[11px] text-sky-700 hover:text-sky-600 font-bold hover:underline"
              >
                {t.orCallPhoneEstimator}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
