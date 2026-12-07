import { PricingPlan, Persona } from '../types';
import { useState } from 'react';
import { Check, Sparkles, Shield, Zap, HelpCircle } from 'lucide-react';
import { samplePricingPlans, FAQ_ITEMS } from '../data/mockData';

interface PricingPageProps {
  activePersona: Persona;
  onSubscribe: (planName: string, price: string) => void;
  showToast: (text: string, type?: 'success' | 'info' | 'error') => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ activePersona, onSubscribe, showToast }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Hero section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 bg-sky-100 text-[#0284C7] px-4 py-1.5 rounded-full text-xs font-black">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>سرمایه‌گذاری روی آینده حرفه‌ای در پایتون و هوش مصنوعی</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-[#090D16] tracking-tight">
          انتخاب مسیر پیشرفت با اشتراک DaniX
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
          بدون نیاز به نصب نرم‌افزار، با دسترسی کامل به محیط ابری، دستیار هوش مصنوعی و پروژه‌های واقعی گیم و ربات.
        </p>

        {/* Toggle Monthly / Yearly */}
        <div className="inline-flex items-center bg-slate-100 p-1.5 rounded-2xl shadow-inner mt-4">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
              billingCycle === 'monthly' ? 'bg-[#0284C7] text-white shadow-md' : 'text-slate-600 hover:text-sky-950'
            }`}
          >
            پرداخت ماهانه
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
              billingCycle === 'yearly' ? 'bg-[#0284C7] text-white shadow-md' : 'text-slate-600 hover:text-sky-950'
            }`}
          >
            پرداخت سالانه <span className="text-[10px] bg-amber-400 text-slate-900 px-1.5 py-0.5 rounded-md me-1 font-black">۴۰٪ تخفیف</span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {samplePricingPlans.map((plan) => {
          const isPopular = plan.isRecommended;
          const adjustedPrice = billingCycle === 'yearly' && plan.id === 'plan-pro' ? '۳,۵۹۰,۰۰۰' : plan.price;

          return (
            <div
              key={plan.id}
              className={`relative bg-white rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                isPopular
                  ? 'border-2 border-[#0EA5E9] shadow-2xl scale-105 z-10'
                  : 'border border-sky-100 shadow-lg hover:shadow-xl'
              }`}
            >
              {isPopular && (
                <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-[#0EA5E9] text-white px-4 py-1 rounded-full text-xs font-black shadow-md flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 fill-white text-white" />
                  <span>انتخاب اول دانیال و سارا</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-black text-[#090D16] mb-1">{plan.name}</h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">{plan.description}</p>
                </div>

                <div className="flex items-baseline gap-1 bg-sky-50/50 p-4 rounded-2xl border border-sky-100">
                  <span className="text-3xl font-black text-[#0284C7] tracking-tight">{adjustedPrice}</span>
                  <span className="text-xs text-slate-600 font-bold">تومان / {billingCycle === 'yearly' ? 'سال' : 'ماه'}</span>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                      <div className="w-5 h-5 rounded-full bg-sky-100 text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => {
                    onSubscribe?.(plan.name, adjustedPrice);
                    showToast?.(`اشتراک ${plan.name} با موفقیت انتخاب شد!`, 'success');
                  }}
                  className={`w-full py-3.5 px-4 rounded-2xl font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 ${
                    isPopular
                      ? 'bg-[#0284C7] hover:bg-sky-700 text-white shadow-sky-500/25'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>شروع اشتراک {plan.name}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 shadow-xl border border-sky-100 space-y-6 mt-16">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-sky-100 text-[#0284C7] flex items-center justify-center mx-auto">
            <HelpCircle className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-black text-[#090D16]">سوالات متداول والدین و دانش‌آموزان</h2>
          <p className="text-xs text-slate-500">پاسخ به رایج‌ترین پرسش‌های شما درباره پلتفرم DaniX</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {FAQ_ITEMS.map((faq, idx) => (
            <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-sky-100 space-y-2">
              <h4 className="font-black text-sm text-[#090D16] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0EA5E9]"></span>
                {faq.q}
              </h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed pr-4">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
