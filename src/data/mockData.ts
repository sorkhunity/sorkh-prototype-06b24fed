import { Persona, Course, Lesson, PricingPlan, ChatMessage, Transaction } from './types';

export const COURSE_CATEGORIES: Record<string, string> = {
  python: 'پایتون مقدماتی و پیشرفته',
  ai: 'هوش مصنوعی و یادگیری ماشین',
  telegram: 'ساخت ربات تلگرام',
  game: 'بازی‌سازی با پایتون'
};

export const COURSE_LEVELS: Record<string, string> = {
  beginner: 'مقدماتی',
  intermediate: 'متوسط',
  advanced: 'پیشرفته'
};

export const TRANSACTION_STATUSES: Record<string, string> = {
  success: 'موفق',
  failed: 'ناموفق'
};

export const MOCK_PERSONAS: Record<'danial' | 'sara', Persona> = {
  danial: {
    id: 'danial',
    name: 'دانیال پرورش',
    age: 14,
    role: 'دانش‌آموز پایه هشتم (عاشق گیم و پایتون)',
    avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    bio: 'سلام! من دانیالم و می‌خوام یاد بگیرم چطور بازی‌های ویدیویی خودم رو با پایتون بسازم.',
    streak: 12,
    xp: 1250,
    level: 'برنامه‌نویس سطح ۳',
    activeCourseId: 'course-1'
  },
  sara: {
    id: 'sara',
    name: 'سارا مهدوی',
    age: 16,
    role: 'دانش‌آموز پایه دهم (هوش مصنوعی و ربات)',
    avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    bio: 'سلام! من سارام و به هوش مصنوعی، مدل‌های زبانی و ساخت ربات‌های هوشمند تلگرام علاقه دارم.',
    streak: 15,
    xp: 1420,
    level: 'برنامه‌نویس سطح ۴',
    activeCourseId: 'course-2'
  }
};

export const MOCK_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'صفر تا صد پایتون با رویکرد ساخت بازی',
    category: 'game',
    description: 'یادگیری پایتون از پایه با ساخت ۵ بازی جذاب مثل مار، تیک‌تاک‌توی و پونگ بدون گرامر خسته‌کننده.',
    longDescription: 'در این دوره نوجوانان عزیز یاد می‌گیرند که چطور متغیرها، حلقه‌ها و توابع پایتون را مستقیماً در ساخت بازی‌های مهیج به کار بگیرند. همراه با دستیار هوش مصنوعی DaniX برای رفع اشکال آنی کدها.',
    level: 'beginner',
    duration: '۱۲ ساعت آموزشی',
    lessonsCount: 24,
    rating: 4.9,
    studentsCount: 1420,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    instructor: 'مهندس آرش راد',
    badge: 'محبوب‌ترین نوجوانان',
    tags: ['پایتون', 'بازی‌سازی', 'پروژه‌محور']
  },
  {
    id: 'course-2',
    title: 'هوش مصنوعی و ساخت ربات تلگرام با پایتون',
    category: 'ai',
    description: 'آشنایی با هوش مصنوعی و ساخت دستیار تلگرامی هوشمند با استفاده از API های مدرن.',
    longDescription: 'آیا می‌خواهید ربات تلگرامی بسازید که به پیام‌ها پاسخ هوشمند بدهد؟ در این دوره با کتابخانه‌های پایتون و هوش مصنوعی آشنا می‌شوید.',
    level: 'intermediate',
    duration: '۱۰ ساعت آموزشی',
    lessonsCount: 18,
    rating: 4.8,
    studentsCount: 980,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    instructor: 'دکتر نیما صبوری',
    badge: 'پرفروش‌ترین',
    tags: ['هوش مصنوعی', 'تلگرام', 'پایتون پیشرفته']
  },
  {
    id: 'course-3',
    title: 'مبانی هوش مصنوعی و تفکر الگوریتمی',
    category: 'ai',
    description: 'درک عمیق هوش مصنوعی، یادگیری ماشین به زبان ساده و ساخت اولین مدل دسته‌بندی تصاویر.',
    longDescription: 'یک شروع فوق‌العاده برای نوجوانانی که می‌خواهند بدانند هوش مصنوعی چطور کار می‌کند و چطور می‌توانند از مدل‌های هوش مصنوعی در پروژه‌های خود استفاده کنند.',
    level: 'beginner',
    duration: '۸ ساعت آموزشی',
    lessonsCount: 15,
    rating: 4.9,
    studentsCount: 1150,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    instructor: 'استاد پرنیا خسروی',
    tags: ['هوش مصنوعی', 'الگوریتم', 'مقدماتی']
  }
];

export const MOCK_LESSONS: Lesson[] = [
  {
    id: 'les-1',
    courseId: 'course-1',
    title: 'فصل ۱: آشنایی با محیط کدنویسی و متغیرها در پایتون',
    duration: '۲۵ دقیقه',
    completed: true,
    type: 'video',
    contentSnippet: 'در این درس یاد می‌گیریم چطور اولین متغیر خود را در پایتون تعریف کنیم و مقدارش را چاپ کنیم.'
  },
  {
    id: 'les-2',
    courseId: 'course-1',
    title: 'فصل ۲: ساخت بازی مار (Snake Game) با کتابخانه پایتون',
    duration: '۴۵ دقیقه',
    completed: true,
    type: 'coding',
    contentSnippet: 'نوشتن منطق حرکت مار، برخورد با دیوار و افزایش امتیاز با کمک DaniX AI.'
  },
  {
    id: 'les-3',
    courseId: 'course-1',
    title: 'فصل ۳: شرط‌ها و تصمیم‌گیری در بازی‌ها',
    duration: '۳۰ دقیقه',
    completed: false,
    type: 'quiz',
    contentSnippet: 'بررسی شرط‌های if و else برای کنترل باخت و برد در بازی پونگ.'
  },
  {
    id: 'les-4',
    courseId: 'course-2',
    title: 'فصل ۱: اتصال به Telegram Bot API با پایتون',
    duration: '۳۵ دقیقه',
    completed: true,
    type: 'coding',
    contentSnippet: 'ساخت توکن ربات از طریق BotFather و نوشتن اولین اسکریپت دریافت پیام.'
  },
  {
    id: 'les-5',
    courseId: 'course-2',
    title: 'فصل ۲: ادغام هوش مصنوعی برای پاسخ خودکار',
    duration: '۵۰ دقیقه',
    completed: false,
    type: 'video',
    contentSnippet: 'ارسال درخواست به مدل هوش مصنوعی و بازگرداندن پاسخ به کاربر در تلگرام.'
  }
];

export const MOCK_PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-1',
    name: 'اشتراک ماهانه وایب کدینگ',
    price: '۲۹۹,۰۰۰',
    period: 'ماهانه',
    description: 'دسترسی کامل به تمامی دوره‌های پایتون و هوش مصنوعی برای شروع یادگیری سریع.',
    features: [
      'دسترسی به تمام دوره‌های پایتون و هوش مصنوعی',
      'دستیار هوش مصنوعی DaniX AI (نامحدود)',
      'گواهینامه رسمی پایان دوره',
      'محیط کدنویسی ابری زنده'
    ]
  },
  {
    id: 'plan-2',
    name: 'اشتراک VIP سالانه (پیشنهاد ویژه نوجوانان)',
    price: '۱,۹۹۰,۰۰۰',
    period: 'سالانه',
    description: 'بهترین انتخاب برای تسلط کامل بر برنامه‌نویسی، هوش مصنوعی و ربات‌سازی با ۴۰٪ تخفیف.',
    isRecommended: true,
    badge: 'پرفروش‌ترین',
    features: [
      'دسترسی VIP به تمام دوره‌ها و آپدیت‌های آینده',
      'دستیار هوش مصنوعی اختصاصی DaniX VIP',
      'جلسات رفع اشکال زنده ماهانه با اساتید',
      'گواهینامه بین‌المللی قابل ترجمه',
      'ارسال هدیه پکیج استیکر وایب کدینگ'
    ]
  },
  {
    id: 'plan-3',
    name: 'دوره تک‌محصولی پایتون و گیم',
    price: '۶۹0,000',
    period: 'دائمی',
    description: 'خرید یکجای دوره بازی‌سازی با پایتون با دسترسی مادام‌العمر.',
    features: [
      'دسترسی دائمی به دوره بازی‌سازی',
      'پشتیبانی هوش مصنوعی ۳ ماهه',
      'پروژه‌های عملی آماده'
    ]
  }
];

export const FAQ_ITEMS = [
  {
    question: 'آیا برای شروع یادگیری در DaniX نیاز به دانش قبلی برنامه‌نویسی دارم؟',
    answer: 'اصلاً! تمام دوره‌های ما از صفر و به زبان ساده برای نوجوانان طراحی شده‌اند و هیچ نیازی به پیش‌نیاز نیست.'
  },
  {
    question: 'دستیار هوش مصنوعی DaniX AI چطور به من کمک می‌کند؟',
    answer: 'هنگام کدنویسی در محیط ابری، هر جا به مشکل بخورید یا خطایی دریافت کنید، DaniX AI مثل یک معلم خصوصی آن را تحلیل می‌کند و راه حل را به شما نشان می‌دهد.'
  },
  {
    question: 'آیا در پایان دوره مدرک دریافت می‌کنیم؟',
    answer: 'بله! پس از اتمام پروژه‌ها و تایید نهایی کدهای شما، گواهینامه معتبر پایان دوره DaniX صادر می‌شود.'
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    planName: 'اشتراک VIP سالانه',
    amount: '۱,۹۹۰,۰۰۰ تومان',
    date: '۱۴۰۳/۰۹/۱۵',
    status: 'success',
    personaName: 'دانیال پرورش'
  },
  {
    id: 'tx-2',
    planName: 'اشتراک ماهانه وایب کدینگ',
    amount: '۲۹۹,۰۰۰ تومان',
    date: '۱۴۰۳/۰۹/۲۰',
    status: 'success',
    personaName: 'سارا مهدوی'
  },
  {
    id: 'tx-3',
    planName: 'دوره تک‌محصولی پایتون و گیم',
    amount: '۶۹۰,۰۰۰ تومان',
    date: '۱۴۰۳/۰۹/۲۲',
    status: 'failed',
    personaName: 'آریا رضایی'
  }
];
