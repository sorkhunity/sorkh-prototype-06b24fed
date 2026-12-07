import { useState } from 'react';
import { Persona, Transaction } from '../types';
import { MOCK_PERSONAS, MOCK_COURSES, MOCK_LESSONS } from '../data/mockData';

export function useAppState() {
  const [currentPersona, setCurrentPersona] = useState<Persona>(MOCK_PERSONAS[0]);
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || 'dashboard';
  });
  const [selectedCourseId, setSelectedCourseId] = useState<string>(MOCK_COURSES[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(MOCK_LESSONS[0].id);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' | 'error' } | null>(null);
  
  const [userXp, setUserXp] = useState<number>(currentPersona.xp);
  const [userStreak, setUserStreak] = useState<number>(currentPersona.streak);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([MOCK_COURSES[0].id]);
  const [completedLessons, setCompletedLessons] = useState<string[]>([MOCK_LESSONS[0].id]);
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 'tx-1',
      planName: 'اشتراک سالانه Pro Creator',
      amount: '۳۹۹,۰۰۰ تومان',
      date: '۱۴۰۳/۰۹/۱۵',
      status: 'موفق',
      personaName: currentPersona.name,
    }
  ]);

  const showToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const navigateTo = (route: string) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchPersona = (persona: Persona) => {
    setCurrentPersona(persona);
    setUserXp(persona.xp);
    setUserStreak(persona.streak);
    showToast(`پروفایل به ${persona.name} تغییر یافت.`, 'info');
  };

  const handleEnrollCourse = (courseId: string) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses(prev => [...prev, courseId]);
      showToast('با موفقیت در دوره ثبت‌نام کردید!', 'success');
    } else {
      showToast('شما قبلاً در این دوره ثبت‌نام کرده‌اید.', 'info');
    }
  };

  const handleCompleteLesson = (lessonId: string) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => [...prev, lessonId]);
      setUserXp(prev => prev + 50);
      showToast('تبریک! درس تکمیل شد و ۵۰ امتیاز XP گرفتید! 🎉', 'success');
    } else {
      showToast('این درس قبلاً تکمیل شده است.', 'info');
    }
  };

  const handleSubscribePlan = (planName: string, amount: string) => {
    const newTx: Transaction = {
      id: 'tx-' + Date.now(),
      planName,
      amount,
      date: 'امروز',
      status: 'موفق',
      personaName: currentPersona.name,
    };
    setTransactions(prev => [newTx, ...prev]);
    showToast(`خرید اشتراک "${planName}" با موفقیت ثبت شد! 🚀`, 'success');
  };

  return {
    currentPersona,
    currentRoute,
    selectedCourseId,
    selectedLessonId,
    toastMessage,
    userXp,
    userStreak,
    enrolledCourses,
    completedLessons,
    transactions,
    setSelectedCourseId,
    setSelectedLessonId,
    navigateTo,
    showToast,
    handleSwitchPersona,
    handleEnrollCourse,
    handleCompleteLesson,
    handleSubscribePlan,
  };
}
