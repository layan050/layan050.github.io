import React from 'react';
import { Menu, Search } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="border-b border-gray-300 mb-0 bg-[#f9f7f1] sticky top-0 z-30 transition-all duration-300">
      {/* Top Utility Bar */}
      <div className="flex justify-between items-center px-6 py-2 border-b border-gray-200 text-[10px] md:text-xs font-sans tracking-widest text-gray-500 uppercase">
        <div className="flex gap-4">
          <span className="hidden md:inline">منصة الأخبار العربية الموثوقة</span>
          <span>{new Date().toLocaleDateString('ar-SA')}</span>
        </div>
        <div className="flex gap-4">
          <span>الإصدار الرقمي</span>
          <span>الرياض، السعودية</span>
        </div>
      </div>

      {/* Main Header Area */}
      <div className="max-w-6xl mx-auto px-6 py-8 md:py-10">
        <div className="flex flex-col items-center justify-center relative">
          
          {/* Mobile Menu Button - Absolute Position */}
          <button className="md:hidden absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-200/50 rounded-full transition-colors">
            <Menu className="w-6 h-6 text-news-black" />
          </button>

          {/* Desktop Navigation - Left */}
          <nav className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 gap-6 text-xs font-bold text-gray-500 tracking-wider">
            <a href="#" className="hover:text-news-black transition-colors uppercase">الأخبار</a>
            <a href="#" className="hover:text-news-black transition-colors uppercase">المشاريع</a>
          </nav>

          {/* Logo / Title Center */}
          <div className="text-center group cursor-default">
            <h1 className="font-serif text-5xl md:text-7xl text-news-black mb-3 leading-none tracking-tight">
              صحيفة لينو الرقمية
            </h1>
            <div className="flex items-center justify-center gap-3 opacity-70">
              <span className="hidden md:block h-[1px] w-12 bg-gray-400"></span>
              <p className="text-[10px] md:text-xs font-sans text-gray-600 uppercase tracking-[0.2em]">
                الإصدار الخاص بعيد ميلاد ريماز
              </p>
              <span className="hidden md:block h-[1px] w-12 bg-gray-400"></span>
            </div>
          </div>

          {/* Desktop Actions - Right */}
          <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 gap-6 items-center">
             <a href="#" className="text-xs font-bold text-gray-500 hover:text-news-black transition-colors uppercase tracking-wider">تواصل معنا</a>
             <button className="hover:bg-gray-200/50 p-2 rounded-full transition-colors">
                <Search className="w-5 h-5 text-gray-600" />
             </button>
          </div>
        </div>
      </div>

      {/* Navigation Line (Bottom) */}
      <div className="hidden md:flex justify-center border-t border-gray-200 py-3 bg-[#f9f7f1]/50 backdrop-blur-sm">
        <nav className="flex gap-12 font-serif text-sm md:text-base text-news-black">
          <a href="#" className="hover:text-news-red transition-colors italic">الرئيسية</a>
          <a href="#" className="hover:text-news-red transition-colors italic">آخر الأخبار</a>
          <a href="#" className="hover:text-news-red transition-colors italic font-bold border-b border-news-red pb-0.5">تحديثات الأعمار</a>
          <a href="#" className="hover:text-news-red transition-colors italic">مقالات الرأي</a>
          <a href="#" className="hover:text-news-red transition-colors italic">لايف ستايل</a>
        </nav>
      </div>
    </header>
  );
};