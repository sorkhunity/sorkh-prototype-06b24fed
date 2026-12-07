import { Course, Lesson, PricingPlan, Persona } from '../types';

export const personas: Record<'danial' | 'sara', Persona> = {
  danial: {
    id: 'danial',
    name: 'دانیال پرورش',
    age: 14,
    role: 'بازی‌ساز نوجوان',
    avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    bio: 'عاشق ساخت بازی‌های پایتونی بدون حفظ کردن گرامرهای خسته‌کننده! سریع و مستقیم سراغ کدنویسیه گیم می‌ره.',
    streak: 12,
    xp: 2450,
    level: 'کدباز سطح ۳',
    activeCourseId: 'course-1',
  },
  sara: {
    id: 'sara',
    name: 'سارا مهدوی',
    age: 16,
    role: 'هوش‌مصنوعی‌کار و طراح ربات',
    avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    bio: 'علاقه‌مند به هوش مصنوعی، ساخت چت‌بات‌های تلگرام پیشرفته و پروژه‌های هوشمند با APIهای واقعی.',
    streak: 19,
    xp: 4120,
    level: 'مهندس هوش جوان',
    activeCourseId: 'course-2',
  },
};

export const samplePricingPlans: PricingPlan[] = [
  {
    id: 'plan-free',
    name: 'نسخه شروع آزاد',
    price: '۰',
    period: 'ماهانه',
    description: 'دسترسی اولیه به مباحث مقدماتی و محیط ابری سبک.',
    features: ['دسترسی به ۳ درس اول هر دوره', 'اجرای کد در محیط ابری ساده', 'عضویت در انجمن نوجوانان کدهایار'],
  },
  {
    id: 'plan-pro',
    name: 'پرو کریتور (پیشنهادی)',
    price: '۳۹۹,۰۰۰',
    period: 'ماهانه',
    description: 'کامل‌ترین اشتراک برای یادگیری حرفه‌ای پایتون و ساخت ربات.',
    isRecommended: true,
    features: [
      'دسترسی کامل به تمام دوره‌ها و پروژه‌های گیم و هوش مصنوعی',
      'دستیار هوش مصنوعی نامحدود DaniX AI',
      'محیط ابری پیشرفته با خروجی اندروید و تلگرام',
      'پشتیبانی اختصاصی و رفع اشکال ویدیوئی',
    ],
  },
  {
    id: 'plan-vip',
    name: 'کلوب مربی‌برتر VIP',
    price: '۸۹۰,۰۰۰',
    period: 'ماهانه',
    description: 'مناسب دانش‌آموزانی که می‌خواهند مستقیماً با استاد مانیتور مشترک داشته باشند.',
    features: [
      'تمام امکانات پلان پرو',
      'جلسه مشاوره خصوصی هفتگی ۱ به ۱',
      'بررسی و اصلاح کدهای پروژه نهایی توسط اساتید',
      'گواهی‌نامه معتبر بین‌المللی پایان دوره',
    ],
  },
];

export const sampleCourses: Course[] = [
  {
    id: 'course-1',
    title: 'پایتون و بازیسازی با پایتون (مخصوص گیمرها)',
    category: 'python',
    description: 'یادگیری سریع پایتون با ساخت ۳ بازی مهیج (مار، پینگ‌پنگ و ماجراجویی فضایی) بدون حفظ کردن فرمول‌ها.',
    longDescription: 'در این دوره دانیال و دوستانش یاد می‌گیرند چطور با چند خط کد ساده‌ی پایتون، بازی‌های تعاملی بسازند. تمرکز روی منطق بازی‌سازی است نه تئوری خسته‌کننده.',
    level: 'مقدماتی',
    duration: '۴ ساعت',
    lessonsCount: 16,
    rating: 4.9,
    studentsCount: 1420,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    instructor: 'استاد آریا راد',
    badge: 'محبوب دانیال',
    tags: ['پایتون', 'بازی‌سازی', 'پروژه محور'],
  },
  {
    id: 'course-2',
    title: 'ساخت ربات هوشمند تلگرام با هوش مصنوعی',
    category: 'ai',
    description: 'ساخت چت‌بات اختصاصی تلگرام که به سوالات کاربران با کمک هوش مصنوعی و پایتون پاسخ می‌دهد.',
    longDescription: 'سارا در این دوره یاد می‌گیرد چطور ربات تلگرام را به پایگاه داده و هوش مصنوعی متصل کند تا مثل یک دستیار واقعی عمل کند.',
    level: 'متوسط',
    duration: '۶ ساعت',
    lessonsCount: 22,
    rating: 4.95,
    studentsCount: 980,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    instructor: 'دکتر سارا تهرانی',
    badge: 'محبوب سارا',
    tags: ['هوش مصنوعی', 'تلگرام', 'پایتون پیشرفته'],
  },
  {
    id: 'course-3',
    title: 'هوش مصنوعی مقدماتی و ساخت نقاشی با هوش مصنوعی',
    category: 'ai',
    description: 'آشنایی با شبکه‌های عصبی، الگوریتم‌های یادگیری ماشین و ساخت ابزار تولید تصویر با کدهای پایتون.',
    longDescription: 'دوره فوق‌العاده برای ورود به دنیای هوش مصنوعی مولد (Generative AI) و درک نحوه کار مدل‌های هوشمند.',
    level: 'مقدماتی',
    duration: '۵ ساعت',
    lessonsCount: 18,
    rating: 4.8,
    studentsCount: 2150,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    instructor: 'مهندس نیما افشار',
    tags: ['هوش مصنوعی', 'تصویرساز', 'پایتون'],
  },
  {
    id: 'course-4',
    title: 'اپلیکیشن‌سازی موبایل با پایتون و Kivy',
    category: 'python',
    description: 'چگونه کدهایی که نوشتیم را به اپلیکیشن اندروید و آیفون تبدیل کنیم و روی گوشی تست کنیم.',
    longDescription: 'یادگیری ساخت رابط کاربری گرافیکی (GUI) و تبدیل اسکریپت‌های پایتون به اپ‌های قابل نصب روی گوشی.',
    level: 'متوسط',
    duration: '۷ ساعت',
    lessonsCount: 24,
    rating: 4.75,
    studentsCount: 740,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    instructor: 'استاد آریا راد',
    tags: ['موبایل اپ', 'رابط کاربری', 'پایتون'],
  },
];

export const sampleLessons: Lesson[] = [
  {
    id: 'l-1',
    courseId: 'course-1',
    title: 'مقدمه: چرا پایتون با وایب کدینگ انقدر باحاله؟',
    duration: '۸ دقیقه',
    completed: true,
    type: 'video',
    contentSnippet: 'در این ویدیو یاد می‌گیرید بدون حفظ کردن گرامرهای سخت، چطور اولین برنامه پایتون را اجرا کنید.',
  },
  {
    id: 'l-2',
    courseId: 'course-1',
    title: 'ساخت متغیرها و اسکوربورد بازی مار',
    duration: '۱۴ دقیقه',
    completed: true,
    type: 'coding',
    contentSnippet: 'کدنویسی متغیر امتیاز و سرعت حرکت مار در محیط ابری DaniX.',
  },
  {
    id: 'l-3',
    courseId: 'course-1',
    title: 'مدیریت کلیدهای جهت‌نما برای کنترل مار',
    duration: '۱۸ دقیقه',
    completed: false,
    type: 'video',
    contentSnippet: 'اتصال رویدادهای کیبورد به حرکت شخصیت بازی با کتابخانه Pygame.',
  },
  {
    id: 'l-4',
    courseId: 'course-1',
    title: 'پروژه نهایی: مونتاژ کامل بازی اسنیک',
    duration: '۲۵ دقیقه',
    completed: false,
    type: 'coding',
    contentSnippet: 'تکمیل کدهای بازی، رفع باگ با کمک چت‌بات DaniX AI و ثبت رکورد امتیاز.',
  },
];

export const MOCK_COURSES = sampleCourses;
export const MOCK_LESSONS = sampleLessons;
export const MOCK_PERSONAS = Object.values(personas);
export const MOCK_PRICING_PLANS = samplePricingPlans;

export const AI_SUGGESTED_PROMPTS = [
  'چطور با ۵ خط کد یک مار سخنگو بسازم؟',
  'چطور خطای SyntaxError پایتون رو رفع کنم؟',
  'فرق بین متغیر و لیست در پایتون چیه؟',
  'چطور ربات تلگرام رو به هوش مصنوعی وصل کنم؟'
];

export const FAQ_ITEMS = [
  {
    q: 'آیا برای شروع نیاز به دانستن ریاضی دارم؟',
    a: 'اصلاً! در دنیای وایب کدینگ ما با منطق بازی و ساخت چیزهای جالب سروکار داریم نه فرمول‌های خسته‌کننده مدرسه.'
  },
  {
    q: 'این دوره مناسب چه سنی است؟',
    a: 'عمدتاً نوجوانان ۱۳ تا ۱۸ سال، اما هر کسی که دوست دارد بدون دردسر پایتون یاد بگیرد می‌تواند شرکت کند.'
  },
  {
    q: 'آیا نیاز به نصب نرم‌افزار سنگین روی کامپیوتر است؟',
    a: 'خیر! محیط ابری ابریشم (Cloud IDE) مستقیماً درون مرورگر اجرا می‌شود و حتی روی تبلت و گوشی هم کار می‌کند.'
  }
];
