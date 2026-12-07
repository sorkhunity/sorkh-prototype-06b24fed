import React from 'react';
import { Course, Persona } from '../types';
import { Flame, Trophy, Award, PlayCircle, Code, ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';

interface DashboardPageProps {
  activePersona: Persona;
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  onOpenIDE: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ activePersona = {}, courses = [], onSelectCourse, onOpenIDE }) => {
  const safePersona = activePersona || { id: 'danial', name: 'دانیال', age: 14, role: 'دانش‌آموز', avatar: '', bio: '', streak: 5, xp: 450, level: 'سطح ۱', activeCourseId: '' };
  const safeCourses = Array.isArray(courses) ? courses : [];
  const activeCourse = safeCourses.find((c) => c.id === safePersona.activeCourseId) || safeCourses[0] || { id: '1', title: 'پایتون', category: 'python', description: '', longDescription: '', level: 'beginner', duration: '۲ ساعت', lessonsCount: 5, rating: 5, studentsCount: 100, image: '', instructor: '' };

  return (
    <div className="space-y-8 pb-16">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-l from-sky-600 via-sky-500 to-[#113300] rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden border border-sky-300/30">
        <div className="absolute left-0 bottom-0 opacity-15 w-96 h-96 rounded-full bg-white blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img
              src={activePersona.avatar}
              alt={activePersona.name}
              className="w-20 h-20 rounded-2xl object-cover border-4 border-white/30 shadow-lg"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="bg-amber-400 text-sky-950 text-xs font-black px-3 py-0.5 rounded-full shadow">
                  {activePersona.level}
                </span>
                <span className="text-xs text-sky-100 font-medium">سن: {activePersona.age} سال</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black">سلام، {activePersona.name}! 👋</h1>
              <p className="text-xs text-sky-100 max-w-md">{activePersona.bio}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-amber-300 font-black text-xl">
                <Flame className="w-5 h-5 fill-amber-300" />
                <span>{activePersona.streak}</span>
              </div>
              <span className="text-[11px] text-sky-100 font-bold">روز متوالی</span>
            </div>
            <div className="w-px h-8 bg-white/20"></div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-amber-300 font-black text-xl">
                <Trophy className="w-5 h-5 fill-amber-300" />
                <span>{activePersona.xp}</span>
              </div>
              <span className="text-[11px] text-sky-100 font-bold">امتیاز XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action & Continue Learning */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Course Card */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-sky-100 shadow-sm flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h2 className="text-base font-black text-sky-950">دوره در حال یادگیری شما</h2>
            </div>
            <span className="text-xs font-bold text-[#113300] bg-sky-50 px-3 py-1 rounded-xl">
              پیشرفت: ۶۵٪
            </span>
          </div>

          {activeCourse && (
            <div className="flex flex-col sm:flex-row gap-5 items-center bg-sky-50/50 p-4 rounded-2xl border border-sky-100">
              <img
                src={activeCourse.image}
                alt={activeCourse.title}
                className="w-full sm:w-40 h-28 rounded-xl object-cover shadow"
              />
              <div className="space-y-2 flex-1">
                <span className="text-[11px] font-bold text-sky-600 bg-white px-2.5 py-1 rounded-lg border border-sky-100">
                  {activeCourse.level}
                </span>
                <h3 className="text-base font-black text-sky-950 line-clamp-1">{activeCourse.title}</h3>
                <p className="text-xs text-sky-700/80 line-clamp-2">{activeCourse.description}</p>
                <div className="w-full bg-sky-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#113300] h-full w-[65%] rounded-full"></div>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-sky-600 font-medium">درس بعدی: مدیریت کلیدهای جهت‌نما</span>
            <button
              onClick={() => onSelectCourse?.(activeCourse)}
              className="px-6 py-3 bg-[#113300] hover:bg-sky-700 text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <PlayCircle className="w-4 h-4" />
              <span>ادامه یادگیری</span>
            </button>
          </div>
        </div>

        {/* DaniX AI Quick Card */}
        <div className="bg-gradient-to-br from-sky-900 to-sky-950 text-white rounded-3xl p-6 md:p-8 shadow-md flex flex-col justify-between border border-sky-800">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
              <Code className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-lg font-black">محیط کدنویسی ابری DaniX</h3>
            <p className="text-xs text-sky-200 leading-relaxed">
              بدون نیاز به نصب هیچ برنامه‌ای، مستقیماً تو مرورگرت پایتون بنویس و هوش مصنوعی خط به خط کدهات رو بررسی می‌کنه.
            </p>
          </div>

          <button
            onClick={onOpenIDE}
            className="w-full mt-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-sky-950 font-black rounded-2xl text-xs shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>ورود به محیط کدنویسی</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Recommended for you */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-sky-950">دوره‌های پیشنهادی برای شما</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.slice(0, 3).map((course) => (
            <div
              key={course.id}
              onClick={() => onSelectCourse?.(course)}
              className="bg-white rounded-3xl overflow-hidden border border-sky-100 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="h-40 overflow-hidden relative">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-sky-950/70 to-transparent"></div>
                <span className="absolute bottom-3 right-3 text-white text-[11px] font-bold bg-sky-900/80 px-2.5 py-1 rounded-xl">
                  {course.level}
                </span>
              </div>
              <div className="p-5 space-y-2">
                <h3 className="font-black text-sm text-sky-950 line-clamp-1">{course.title}</h3>
                <p className="text-xs text-sky-600 line-clamp-2">{course.description}</p>
              </div>
              <div className="px-5 pb-5 pt-0 flex items-center justify-between text-xs font-bold text-[#113300]">
                <span>مشاهده جزئیات</span>
                <ArrowLeft className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
