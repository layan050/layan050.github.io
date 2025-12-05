import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-news-black text-gray-400 py-12 border-t-4 border-yellow-500 mt-auto">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <div className="flex flex-col md:flex-row justify-center gap-6 mb-8 text-sm font-bold text-gray-300">
          <a href="#" className="hover:text-white">سياسة الخصوصية</a>
          <a href="#" className="hover:text-white">دعم الأعمار</a>
          <a href="#" className="hover:text-white">التواصل</a>
          <a href="#" className="hover:text-white">للشكاوى والاقتراحات (مغلق حالياً)</a>
        </div>
        
        <p className="font-serif text-lg text-white mb-2">منصة لينو للأعمار والمناسبات</p>
        <p className="text-xs text-gray-600">
          © 2025 جميع الحقوق محفوظة. لا يُسمح بإعادة استخدام "سن العشرين" تحت أي ظرف.
        </p>
      </div>
    </footer>
  );
};