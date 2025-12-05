import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const AlertBar: React.FC = () => {
  return (
    <div className="bg-news-red text-white py-2 px-4 shadow-md mb-6 overflow-hidden relative">
      <div className="max-w-5xl mx-auto flex items-center">
        <span className="flex items-center font-bold bg-white text-news-red px-2 py-0.5 rounded ml-3 text-sm shrink-0">
          <AlertTriangle className="w-4 h-4 ml-1" />
          تنبيه
        </span>
        <div className="overflow-hidden w-full">
          <p className="whitespace-nowrap animate-marquee text-sm font-medium">
            النظام رصد تحديثًا عمريًا غير قابل للإلغاء في قاعدة بيانات المواطنة ريماز. يرجى توخي الحذر وتجهيز الكيك فوراً.
          </p>
        </div>
      </div>
      <style>{`
        .animate-marquee {
          animation: marquee 15s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};