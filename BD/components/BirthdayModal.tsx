import React from 'react';
import { X } from 'lucide-react';

interface BirthdayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BirthdayModal: React.FC<BirthdayModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden fade-in border-4 border-yellow-400">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-3 left-3 bg-gray-100 hover:bg-gray-200 p-1 rounded-full z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Image */}
        <div className="h-48 bg-gray-100 relative">
          <img 
            src="/remaz-banner.jpg"
            alt="Birthday Cake" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-4">
             <h2 className="text-white font-serif text-3xl font-bold">🎂 بيان رسمي رقم (21)</h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-8 text-center bg-paper-bg">
          <div className="mb-6">
             <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">رسالة رسمية صادرة عن إدارة الصحيفة</p>
             <div className="w-16 h-1 bg-news-red mx-auto mb-6"></div>
          </div>

          <div className="font-serif text-gray-800 space-y-4 text-lg">
            <p>
              تتشرف صحيفة لينو الرسمية بتهنئة 
              <span className="font-bold text-news-red text-xl block mt-2">✨ الآنسة ريماز ✨</span> 
            </p>
            <p>
              بمناسبة دخولها السن المعتمد 21.
            </p>
            <p className="font-bold text-2xl text-yellow-600 my-4">
              كل عام وأنتِ بخير يا ريماز!
            </p>
            <p className="text-gray-600 text-base">
              نأمل أن يكون تحديث 21 أسرع أداءً وأقل أعطالًا من الإصدار السابق، وأن يمتلئ بالإنجازات واللحظات السعيدة.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col items-center">
             <span className="font-cursive text-2xl text-gray-700 font-bold mb-1">قسم العلاقات العامة</span>
             <span className="text-xs text-gray-500 uppercase">صحيفة لينو الرقمية © 2025</span>
          </div>
        </div>
      </div>
    </div>
  );
};