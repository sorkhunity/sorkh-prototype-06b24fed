import React, { useState } from 'react';
import { PricingPlan } from '../types';
import { Check, ShieldCheck, Zap, Sparkles, HelpCircle } from 'lucide-react';

interface PricingPageProps {
  plans: PricingPlan[];
  faqs: Array<{ q: string; a: string }>;
  onSubscribe: (plan: PricingPlan) => void;
  showToast: (text: string, type?: 'success' | 'info' | 'error') => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ plans = [], faqs = [], onSubscribe, showToast }) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(plans[1]?.id || 'p2');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-[#0284C7]/10 text-[#0284C7] px-3.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          سرمایه‌گذاری روی آینده هوش مصنوعی و برنامه‌نویسی
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-sky-950 tracking-tight">تعرفه‌های اشتراک DaniX</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          دسترسی نامحدود به کورس‌های پایتون، هوش مصنوعی، ساخت بازی و دستیار هوش مصنوعی اختصاصی نوجوانان.
        </p>

        {/* Billing toggle */}
        <div className="inline-flex bg-slate-200/80 p-1.5 rounded-2xl gap-2 mt-4">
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
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              billingCycle === 'yearly' ? 'bg-[#0284C7] text-white shadow-md' : 'text-slate-600 hover:text-sky-950'
            }`}
          >
            <span>پرداخت سالانه</span>
            <span className="bg-emerald-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">۳۰٪ تخفیف</span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => {
          const isPopular = plan.popular;
          const adjustedPrice = billingCycle === 'yearly' 
            ? Math.round(plan.priceNumber * 0.7) 
            : plan.priceNumber;

          return (
            <div
              key={plan.id}
              className={`bg-white rounded-3xl p-8 border flex flex-col justify-between transition-all relative ${
                isPopular 
                  ? 'border-[#0284C7] shadow-2xl ring-4 ring-[#0284C7]/10 scale-105 z-10' 
                  : 'border-sky-100 shadow-sm hover:shadow-md'
              }`}
            >
              {isPopular && (
                <div className="absolute -top-4 start-1/2 -translate-x-1/2 bg-[#0284C7] text-white text-xs font-black px-4 py-1.5 rounded-full shadow-md flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" />
                  <span>محبوب‌ترین انتخاب نوجوانان</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-black text-sky-950 mb-1">{plan.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{plan.description}</p>
                </div>

                <div className="flex items-baseline gap-1 bg-sky-50/60 p-4 rounded-2xl border border-sky-100">
                  <span className="text-3xl sm:text-4xl font-black text-sky-950 font-mono">
                    {(adjustedPrice ?? 0).toLocaleString('fa-IR')}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">{plan.currency}</span>
                  <span className="text-xs text-slate-400 mr-auto">/ {billingCycle === 'yearly' ? 'سالانه' : 'ماهانه'}</span>
                </div>

                <ul className="space-y-3 text-xs text-slate-700">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-sky-100 flex items-center justify-center text-[#0284C7] flex-shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-100">
                <button
                  onClick={() => onSubscribe?.(plan)}
                  className={`w-full py-3.5 rounded-2xl font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2 ${
                    isPopular
                      ? 'bg-[#0284C7] hover:bg-sky-600 text-white'
                      : 'bg-sky-950 hover:bg-[#090D16] text-white'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>خرید و فعال‌سازی آنی</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto space-y-6 pt-12 border-t border-sky-100">
        <h2 className="text-2xl font-black text-sky-950 text-center mb-8">سوالات متداول والدین و دانش‌آموزان</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-sky-100 shadow-sm space-y-2">
              <h3 className="font-bold text-sky-950 text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#0284C7]" />
                {faq.q}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed pr-6">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
