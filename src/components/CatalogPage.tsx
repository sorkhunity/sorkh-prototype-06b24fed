import React, { useState } from 'react';
import { Course, Persona } from '../types';
import { Search, Sparkles, Star, Users, Clock, BookOpen, ArrowLeft, Filter } from 'lucide-react';

interface CatalogPageProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  activePersona: Persona;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({ courses = [], onSelectCourse, activePersona = {} }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredCourses = courses.filter((c) => {
    const matchCat = selectedCategory === 'all' || c.category === selectedCategory;
    const matchSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l from-sky-900 to-sky-700 text-white p-8 md:p-12 shadow-xl border border-sky-400/30">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url('/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg')` }}></div>
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border border-white/20">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>کلاس‌های پروژه‌محور و جذاب پایتون و هوش مصنوعی</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">
            کشف دنیای کد و هوش مصنوعی با وایب دلخواه تو!
          </h1>
          <p className="text-sky-100 text-sm md:text-base leading-relaxed">
            بدون حفظ کردن فرمول‌های خسته‌کننده، مثل {activePersona.name} بازی بساز، ربات تلگرام راه‌اندازی کن و هوش مصنوعی را تسخیر کن.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute right-3.5 top-3.5 w-5 h-5 text-sky-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی دوره، پایتون، هوش مصنوعی، بازی‌سازی..."
                className="w-full pr-11 pl-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-sky-200 text-sm focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: 'همه دوره‌ها' },
          { id: 'python', label: 'پایتون و بازی' },
          { id: 'ai', label: 'هوش مصنوعی' },
          { id: 'telegram', label: 'ربات تلگرام' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === cat.id
                ? 'bg-[#113300] text-white shadow-md'
                : 'bg-white/80 dark:bg-sky-950/40 text-sky-900 dark:text-sky-100 hover:bg-sky-100 border border-sky-200/50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl p-8 border border-sky-100 shadow-sm">
          <BookOpen className="w-12 h-12 text-sky-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-sky-900">دوره‌ای با این مشخصات پیدا نکردیم</h3>
          <p className="text-xs text-sky-600 mt-1">کلمه کلیدی دیگری را جستجو کنید یا فیلتر را تغییر دهید.</p>
          <button
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="mt-4 px-4 py-2 bg-[#113300] text-white text-xs font-bold rounded-xl shadow hover:bg-sky-700"
          >
            مشاهده همه دوره‌ها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              onClick={() => onSelectCourse?.(course)}
              className="group bg-white rounded-3xl overflow-hidden border border-sky-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-sky-900">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sky-950/80 via-transparent to-transparent"></div>
                  {course.badge && (
                    <span className="absolute top-4 right-4 bg-amber-400 text-sky-950 font-black text-[11px] px-3 py-1 rounded-full shadow-lg">
                      {course.badge}
                    </span>
                  )}
                  <div className="absolute bottom-4 right-4 left-4 flex items-center justify-between text-white text-xs">
                    <span className="bg-sky-900/80 backdrop-blur-md px-3 py-1 rounded-xl border border-white/20 font-bold">
                      {course.level}
                    </span>
                    <span className="flex items-center gap-1 bg-amber-500/90 text-white font-bold px-2.5 py-1 rounded-xl">
                      <Star className="w-3.5 h-3.5 fill-white" />
                      {course.rating}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-black text-sky-950 group-hover:text-[#113300] transition-colors line-clamp-1">
                    {course.title}
                  </h3>
                  <p className="text-xs text-sky-700/80 leading-relaxed line-clamp-2">
                    {course.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {course.tags.map((tag, idx) => (
                      <span key={idx} className="bg-sky-50 text-sky-700 text-[10px] font-bold px-2.5 py-1 rounded-lg">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-sky-50 flex items-center justify-between text-xs font-bold text-sky-800">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 text-sky-600">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1 text-sky-600">
                    <Users className="w-4 h-4" />
                    {course.studentsCount} هنرجو
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[#113300] group-hover:translate-x-[-4px] transition-transform">
                  <span>شروع یادگیری</span>
                  <ArrowLeft className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
