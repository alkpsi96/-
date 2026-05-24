import React, { useState } from 'react';
import { Star, MessageSquare, Send, CheckCircle2, Award, Users } from 'lucide-react';

interface WorkerFeedbackProps {
  lang: 'ar' | 'en';
}

export default function WorkerFeedback({ lang }: WorkerFeedbackProps) {
  const [rating, setRating] = useState<number>(5);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [comment, setComment] = useState<string>('');
  const [workerName, setWorkerName] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const isAr = lang === 'ar';

  const tagsAr = [
    'احترام العمالة اليمنية وأمانتهم',
    'سرعة الفك والتركيب والتحميل',
    'جودة تغليف الأثاث الحامي',
    'الالتزام بالميعاد والموعد',
    'سعر الخدمة المناسب والاقتصادي',
    'تنظيف الممرات وترتيب الغرف'
  ];

  const tagsEn = [
    'Respectful & Honest Yemeni Crew',
    'Fast Dismantling & Speed Load',
    'High-Quality Wrap Protection',
    'Punctual & On-Time Arrival',
    'Fair & Affordable Moving Rates',
    'Clean Hallways & Neat Room Setup'
  ];

  const tagsList = isAr ? tagsAr : tagsEn;

  const handleTagToggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const getRatingMessage = (stars: number) => {
    if (isAr) {
      if (stars === 5) return 'ممتاز جداً - تجربة استثنائية! ⭐⭐⭐⭐⭐';
      if (stars === 4) return 'جيد جداً وسأنصح بالتعامل معكم ⭐⭐⭐⭐';
      if (stars === 3) return 'تأدية جيدة ومقبولة ⭐⭐⭐';
      if (stars === 2) return 'هناك بعض الملاحظات تحتاج لتحسين ⭐⭐';
      return 'غير راضٍ عن الخدمة ⭐';
    } else {
      if (stars === 5) return 'Excellent - Exceptional experience! ⭐⭐⭐⭐⭐';
      if (stars === 4) return 'Very Good - Would recommend! ⭐⭐⭐⭐';
      if (stars === 3) return 'Good and acceptable service ⭐⭐⭐';
      if (stars === 2) return 'Needs improvements ⭐⭐';
      return 'Unsatisfied with service ⭐';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compile message templates
    const starEmoji = '⭐'.repeat(rating);
    const selectedTagsString = selectedTags.length > 0 
      ? (isAr ? `\n• الميزات المفضلة: ${selectedTags.join('، ')}` : `\n• Features liked: ${selectedTags.join(', ')}`)
      : '';
    const workerString = workerName.trim() 
      ? (isAr ? `\n• تقييم خاص للعمال/المشرف: ${workerName}` : `\n• Team/Supervisor praised: ${workerName}`)
      : '';
    const commentString = comment.trim() 
      ? (isAr ? `\n• تجربتي الشخصية الميدانية: "${comment}"` : `\n• Dynamic feedback comment: "${comment}"`)
      : '';

    const finalMessage = isAr
      ? `السلام عليكم، تقييمي الشخصي الحقيقي لخدمات نقل وفك عفش الشرقية والبحرين:\n\n` +
        `📥 التقييم: ${rating} من 5 (${starEmoji})\n` +
        `${getRatingMessage(rating)}` +
        `${selectedTagsString}` +
        `${workerString}` +
        `${commentString}\n\n` +
        `شكراً جزيلاً لكم وللنجارين اليمنيين المبدعين! 🌺`
      : `Hello, here is my feedback for Khobar, Dammam & Bahrain moving services:\n\n` +
        `📥 Rating: ${rating}/5 (${starEmoji})\n` +
        `${getRatingMessage(rating)}` +
        `${selectedTagsString}` +
        `${workerString}` +
        `${commentString}\n\n` +
        `Thank you for the prompt and professional handling!`;

    // Open WhatsApp link immediately
    const cleanNumber = '966537099770';
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${cleanNumber}&text=${encodeURIComponent(finalMessage)}`;
    
    // Simulate interactive feedback on UI side
    setSubmitted(true);
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 p-6 md:p-8 space-y-6" id="worker-feedback-section">
      <div className="border-b border-slate-100 pb-5 text-right">
        <span className="bg-amber-100 text-amber-800 border border-amber-200 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold leading-none inline-block mb-2">
          ⭐ {isAr ? 'تقييم تجربة النقل وجودة العمل' : 'Direct Moving & Workers Feedback'}
        </span>
        <h3 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight leading-tight">
          {isAr ? 'شاركنا تقييم العمالة وتجربتك بعد انتهاء النقل' : 'Rate Your Workers & Experience directly with our Lead'}
        </h3>
        <p className="text-slate-500 text-xs md:text-sm mt-2 max-w-xl leading-relaxed">
          {isAr 
            ? 'رأيك يهمنا في حماية جودة خدماتنا! قيم نجوم الخدمة واكتب تجربتك الميدانية مع نجارين وعمال النقل ليتم تحسين الأداء وإرسال التقييم للإدارة فوراً بالواتساب.'
            : 'Your direct review of the moving crew (carpenters, drivers) helps us reward excellent work! Send stars and testimonials directly.'
          }
        </p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Animated Interactive Star Picker */}
          <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-100 text-center space-y-3">
            <span className="text-xs font-extrabold text-slate-500 block">
              {isAr ? 'انقر لتحديد عدد النجوم المستحقة للعمال والسائقين:' : 'Click to select how many stars the crew deserves:'}
            </span>
            
            <div className="flex gap-2.5 justify-center items-center py-1 select-none">
              {[1, 2, 3, 4, 5].map((star) => {
                const isSelected = (hoveredRating !== null ? hoveredRating : rating) >= star;
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(null)}
                    className="p-1 hover:scale-125 transition-all duration-150 cursor-pointer active:scale-95 text-amber-400"
                  >
                    <Star
                      className={`w-9 h-9 md:w-11 md:h-11 transition-all ${
                        isSelected 
                          ? 'fill-amber-400 text-amber-400 drop-shadow-[0_2px_8px_rgba(251,191,36,0.3)]' 
                          : 'text-slate-200 fill-none'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <p className="text-xs md:text-sm font-black text-sky-800 transition-colors">
              {getRatingMessage(hoveredRating !== null ? hoveredRating : rating)}
            </p>
          </div>

          {/* Tag Selection Pills */}
          <div className="space-y-3 text-right">
            <label className="text-xs md:text-sm font-black text-slate-700 flex items-center gap-1.5 justify-end">
              <span>{isAr ? 'ما هي الميزات الجوهرية التي أعجبتك بالموظفين؟' : 'What features did you like most?'}</span>
              <Users className="w-4.5 h-4.5 text-sky-500" />
            </label>
            <div className="flex flex-wrap gap-2 justify-end">
              {tagsList.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleTagToggle(tag)}
                    className={`text-xs px-3.5 py-2 rounded-xl transition-all font-semibold border cursor-pointer select-none ${
                      isSelected
                        ? 'bg-sky-600 text-white border-sky-600 font-bold shadow-md shadow-sky-600/10 scale-98'
                        : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid fields for experience and workers names */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 text-right">
              <label className="block text-xs font-extrabold text-slate-600 uppercase">
                {isAr ? 'ذكر أسماء عمال متميزين أو مشرف الخدمة (اختياري)' : 'Outstanding workers or supervisor name (optional)'}
              </label>
              <input
                type="text"
                placeholder={isAr ? 'أبو رعد، النجار أبو علي، السائق اليمني...' : 'Abu Raad, carpenter Lead...'}
                value={workerName}
                onChange={(e) => setWorkerName(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/30 focus:bg-white text-slate-800 text-xs md:text-sm rounded-xl border border-slate-200 focus:border-sky-500 outline-none transition-all text-right font-medium"
              />
            </div>

            <div className="space-y-2 text-right">
              <label className="block text-xs font-extrabold text-slate-600 uppercase">
                {isAr ? 'اكتب ملاحظتك الشخصية وتجربتك للعمال بالبيت (تلقائي)' : 'Your quick text comment review'}
              </label>
              <input
                type="text"
                placeholder={isAr ? 'مثال: تعامل راقٍ جداً، حافظوا على الكنب والمطابخ والزجاج الرفيع...' : 'e.g. Clean work, safe protection for our items...'}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/30 focus:bg-white text-slate-800 text-xs md:text-sm rounded-xl border border-slate-200 focus:border-sky-500 outline-none transition-all text-right font-medium"
              />
            </div>
          </div>

          {/* Submit Action Block directly compiling */}
          <div className="pt-3 flex justify-end">
            <button
              type="submit"
              className="whatsapp-pulse bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-black text-xs md:text-sm px-8 py-4 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer shadow-lg shadow-emerald-600/15"
            >
              <MessageSquare className="w-5 h-5 shrink-0" />
              <span>{isAr ? 'إرسال التقييم عبر الواتساب فوراً' : 'Publish Feedback to WhatsApp'}</span>
              <Send className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 text-center space-y-4 animate-scaleUp text-right md:text-center">
          <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h4 className="font-extrabold text-slate-800 text-lg md:text-xl">
              {isAr ? 'نشكرك بصدق على مشاركتنا تقييمك!' : 'Thank you for your review!'}
            </h4>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-semibold max-w-lg mx-auto">
              {isAr 
                ? 'لقد تم إعداد رسالة التقييم وتوجيهك لفتح محادثة الواتساب مع إدارة خدمات فك ونقل العفش. إذا لم تفتح الصفحة تلقائياً، يمكنك النقر على الزر بالأسفل لإرسالها مرة أخرى.'
                : 'Your formatted rating draft was processed. If WhatsApp did not launch automatically, click the link underneath.'
              }
            </p>
          </div>

          <div className="pt-2 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="px-5 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl font-bold text-xs transition-colors cursor-pointer"
            >
              {isAr ? 'تعديل التقييم' : 'Edit Response'}
            </button>
            <a
              href={`https://api.whatsapp.com/send?phone=966537099770&text=${encodeURIComponent(
                isAr
                  ? `أشكركم على نقل الأثاث الرائع. تقييمي من 5 نجوم.`
                  : `Thanks for the awesome moving. I enjoyed the work.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-6 py-2.5 rounded-xl inline-flex items-center gap-1.5 shadow-md cursor-pointer transition-colors"
            >
              <span>{isAr ? 'إعادة الإرسال عبر الواتساب' : 'Resend to WhatsApp'}</span>
            </a>
          </div>
        </div>
      )}

      {/* Trust & Policy Note */}
      <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold text-slate-500 text-right">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-500 shrink-0" />
          <span>{isAr ? 'تقييم رسمي مؤمن ١٠٠٪ يخضع لمعايير الجودة الصارمة ومكافأة السائقين المتميزين.' : 'Reviews feed transparently into rewarding reliable drivers & technicians.'}</span>
        </div>
        <span className="text-[10px] text-slate-400">
          {isAr ? 'حماية بنسبة ١٠٠٪ لبيانات العميل' : '100% Secure Client Confidentiality'}
        </span>
      </div>
    </div>
  );
}
