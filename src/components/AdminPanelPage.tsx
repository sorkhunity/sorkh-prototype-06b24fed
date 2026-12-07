import React, { useState } from 'react';
import { 
  Users, 
  ShoppingBag, 
  ShieldAlert, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  DollarSign, 
  BookOpen, 
  Sparkles, 
  Calendar, 
  Award,
  TrendingUp,
  Download,
  Eye
} from 'lucide-react';
import { Persona, Transaction, Course } from '../types';

interface AdminPanelPageProps {
  personas: Record<'danial' | 'sara', Persona>;
  transactions: Transaction[];
  courses: Course[];
  enrolledCourses: string[];
  userXp: number;
  userStreak: number;
  showToast: (text: string, type?: 'success' | 'info' | 'error') => void;
}

export const AdminPanelPage: React.FC<AdminPanelPageProps> = ({ personas = {}, transactions = [], courses = [], enrolledCourses = [], userXp, userStreak, showToast }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'users' | 'purchases' | 'courses'>('users');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const danial = personas?.danial || { name: 'دانیال پرورش', xp: 1250, streak: 12, avatar: '' };
  const sara = personas?.sara || { name: 'سارا مهدوی', xp: 1420, streak: 15, avatar: '' };

  // Registered users list based on personas and activity
  const allUsers = [
    {
      id: 'usr-1',
      name: danial.name,
      email: 'danial.coder@danix.ir',
      role: 'دانش‌آموز پایه هشتم (گیم و پایتون)',
      xp: danial.xp,
      streak: danial.streak,
      enrolledCount: enrolledCourses.length,
      joinedDate: '۱۴۰۳/۰۶/۱۰',
      status: 'فعال',
      avatar: danial.avatar,
    },
    {
      id: 'usr-2',
      name: sara.name,
      email: 'sara.ai@danix.ir',
      role: 'دانش‌آموز پایه دهم (هوش مصنوعی و ربات تلگرام)',
      xp: sara.xp,
      streak: sara.streak,
      enrolledCount: 2,
      joinedDate: '۱۴۰۳/۰۷/۰۱',
      status: 'فعال',
      avatar: sara.avatar,
    },
    {
      id: 'usr-3',
      name: 'آریا رضایی',
      email: 'aria.python@gmail.com',
      role: 'دانش‌آموز پایه نهم',
      xp: 450,
      streak: 5,
      enrolledCount: 1,
      joinedDate: '۱۴۰۳/۰۹/۱۲',
      status: 'فعال',
      avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    },
    {
      id: 'usr-4',
      name: 'باران احمدی',
      email: 'baran.code@yahoo.com',
      role: 'دانش‌آموز پایه هفتم',
      xp: 220,
      streak: 3,
      enrolledCount: 1,
      joinedDate: '۱۴۰۳/۰۹/۲۰',
      status: 'فعال',
      avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    }
  ];

  const filteredUsers = allUsers.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTransactions = transactions.filter(t =>
    t.personaName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.planName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = transactions
    .filter(t => t.status === 'موفق')
    .reduce((acc, t) => {
      const numeric = parseInt(t.amount.replace(/[^0-9]/g, '')) || 399000;
      return acc + numeric;
    }, 1197000);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" dir="rtl">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#113300] to-[#113300] rounded-3xl p-6 sm:p-8 text-white shadow-xl mb-8 relative overflow-hidden">
        <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold mb-3 border border-white/25">
              <ShieldAlert className="w-4 h-4 text-white" />
              <span>پنل مدیریت و نظارت مرکزی DaniX</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">مدیریت ثبت‌نام‌ها و خریدهای کاربران</h1>
            <p className="text-sky-100 text-sm mt-2 max-w-2xl leading-relaxed">
              در این بخش می‌توانید لیست دانش‌آموزان فعال، دوره‌های ثبت‌نام شده، تراکنش‌های مالی و وضعیت پیشرفت کاربران در پلتفرم وایب کدینگ را به صورت زنده بررسی کنید.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-black/20 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white font-bold text-xl">
              📊
            </div>
            <div>
              <span className="text-xs text-sky-200 block">وضعیت سیستم</span>
              <span className="text-sm font-bold text-emerald-300 flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                سرور و هوش مصنوعی فعال
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500">کل کاربران ثبت‌نامی</span>
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#113300] flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{allUsers.length} نفر</span>
            <span className="text-xs text-emerald-600 font-semibold flex items-center">
              <TrendingUp className="w-3.5 h-3.5 ms-0.5" /> +۲ نفر امروز
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">فعال در دوره‌های پایتون و هوش مصنوعی</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500">کل فروش و درآمد</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl sm:text-2xl font-black text-slate-900">
              {(totalRevenue ?? 0).toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-500">تومان</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">{transactions.length + 3} تراکنش موفق اشتراک</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500">دوره‌های فعال در سیستم</span>
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{courses.length} دوره</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">پایتون، هوش مصنوعی، گیم و تلگرام</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500">میانگین امتیاز XP کاربران</span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">۸۵۰ XP</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">میانگین استریک فعال: ۵ روز</p>
        </div>
      </div>

      {/* Navigation Tabs and Search */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'users'
                ? 'bg-[#113300] text-white shadow-md shadow-sky-500/20'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>لیست کاربران و ثبت‌نام‌ها ({allUsers.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('purchases')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'purchases'
                ? 'bg-[#113300] text-white shadow-md shadow-sky-500/20'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>تاریخچه خریدها و تراکنش‌ها ({transactions.length + 3})</span>
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'courses'
                ? 'bg-[#113300] text-white shadow-md shadow-sky-500/20'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>مدیریت دوره‌ها ({courses.length})</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="جستجوی کاربر، ایمیل یا طرح..."
            className="w-full pr-10 pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#113300] focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Content Section based on active tab */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 text-base">لیست کامل دانش‌آموزان ثبت‌نام شده</h3>
            <button 
              onClick={() => showToast?.('گزارش اکسل لیست کاربران آماده دانلود شد.', 'success')}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>خروجی Excel</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 text-xs font-bold border-b border-slate-200">
                  <th className="py-3.5 px-4">کاربر / دانش‌آموز</th>
                  <th className="py-3.5 px-4">نقش / سطح</th>
                  <th className="py-3.5 px-4">امتیاز XP و استریک</th>
                  <th className="py-3.5 px-4">دوره‌های ثبت‌نامی</th>
                  <th className="py-3.5 px-4">تاریخ عضویت</th>
                  <th className="py-3.5 px-4">وضعیت</th>
                  <th className="py-3.5 px-4 text-center">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-sm" />
                        <div>
                          <span className="font-bold text-slate-900 block">{user.name}</span>
                          <span className="text-xs text-slate-500">{user.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-xs font-medium text-slate-600">{user.role}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 bg-amber-50 text-amber-700 font-bold text-xs rounded-lg border border-amber-200">
                          {user.xp} XP
                        </span>
                        <span className="px-2 py-1 bg-sky-50 text-[#113300] font-semibold text-xs rounded-lg">
                          🔥 {user.streak} روز
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium">{user.enrolledCount} دوره فعال</td>
                    <td className="py-4 px-4 text-xs text-slate-500">{user.joinedDate}</td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <button 
                        onClick={() => showToast?.(`پروفایل ${user.name} بارگذاری شد.`, 'info')}
                        className="p-2 text-slate-400 hover:text-[#113300] hover:bg-sky-50 rounded-lg transition-all"
                        title="مشاهده جزئیات"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'purchases' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 text-base">تاریخچه خرید اشتراک‌ها و پرداخت‌های موفق</h3>
            <span className="text-xs text-slate-500">مجموع تراکنش‌ها: {transactions.length + 3} مورد</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 text-xs font-bold border-b border-slate-200">
                  <th className="py-3.5 px-4">شناسه تراکنش</th>
                  <th className="py-3.5 px-4">کاربر / خریدار</th>
                  <th className="py-3.5 px-4">عنوان طرح اشتراک</th>
                  <th className="py-3.5 px-4">مبلغ پرداخت شده</th>
                  <th className="py-3.5 px-4">تاریخ خرید</th>
                  <th className="py-3.5 px-4">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {/* Default mock purchases */}
                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-4 font-mono text-xs text-slate-500">#TX-94821</td>
                  <td className="py-4 px-4 font-bold text-slate-900">{personas.danial.name}</td>
                  <td className="py-4 px-4 font-semibold text-[#113300]">اشتراک سالانه Pro Creator (تخفیف ویژه نوجوانان)</td>
                  <td className="py-4 px-4 font-black text-slate-900">۳۹۹,۰۰۰ تومان</td>
                  <td className="py-4 px-4 text-xs text-slate-500">۱۴۰۳/۰۹/۱۵</td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      موفق
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-4 font-mono text-xs text-slate-500">#TX-88320</td>
                  <td className="py-4 px-4 font-bold text-slate-900">{personas.sara.name}</td>
                  <td className="py-4 px-4 font-semibold text-[#113300]">اشتراک ماهانه هوش مصنوعی و پایتون</td>
                  <td className="py-4 px-4 font-black text-slate-900">۹۹,۰۰۰ تومان</td>
                  <td className="py-4 px-4 text-xs text-slate-500">۱۴۰۳/۰۹/۱۰</td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      موفق
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-4 font-mono text-xs text-slate-500">#TX-71209</td>
                  <td className="py-4 px-4 font-bold text-slate-900">آریا رضایی</td>
                  <td className="py-4 px-4 font-semibold text-[#113300]">دوره تخصصی ساخت ربات تلگرام با پایتون</td>
                  <td className="py-4 px-4 font-black text-slate-900">۲۴۹,۰۰۰ تومان</td>
                  <td className="py-4 px-4 text-xs text-slate-500">۱۴۰۳/۰۹/۱۲</td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      موفق
                    </span>
                  </td>
                </tr>
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-4 font-mono text-xs text-slate-500">#{tx.id}</td>
                    <td className="py-4 px-4 font-bold text-slate-900">{tx.personaName}</td>
                    <td className="py-4 px-4 font-semibold text-[#113300]">{tx.planName}</td>
                    <td className="py-4 px-4 font-black text-slate-900">{tx.amount}</td>
                    <td className="py-4 px-4 text-xs text-slate-500">{tx.date}</td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'courses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 flex flex-col">
              <div className="h-40 relative overflow-hidden bg-slate-900">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <span className="absolute top-3 right-3 bg-[#113300] text-white px-3 py-1 rounded-full text-xs font-bold">
                  {course.level}
                </span>
                <h4 className="absolute bottom-3 right-3 left-3 text-white font-bold text-base leading-tight">
                  {course.title}
                </h4>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                    {course.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-4 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <span>مدرس: {course.instructor}</span>
                    <span className="font-bold text-[#113300]">{course.studentsCount} دانش‌آموز</span>
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-600">وضعیت: فعال و در حال تدریس</span>
                  <button 
                    onClick={() => showToast?.(`ویرایش دوره‌ی "${course.title}" باز شد.`, 'info')}
                    className="px-3 py-1.5 bg-sky-50 text-[#113300] hover:bg-[#113300] hover:text-white rounded-lg text-xs font-bold transition-all"
                  >
                    مدیریت دوره
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
