import React from 'react';
import { MessageSquare } from 'lucide-react';

export const Comments: React.FC = () => {
  return (
    <section className="max-w-3xl mx-auto px-4 mb-16">
      <h3 className="font-bold text-xl mb-6 flex items-center gap-2 border-b pb-2">
        <MessageSquare className="w-5 h-5 text-gray-500" />
        تعليقات المختصين والخبراء
      </h3>

      <div className="space-y-6">
        {/* Comment 1 */}
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-gray-300 flex-shrink-0 flex items-center justify-center font-bold text-gray-600">
            د
          </div>
          <div className="bg-white border border-gray-200 p-4 rounded-lg rounded-tr-none flex-grow shadow-sm">
            <div className="flex justify-between items-baseline mb-2">
              <span className="font-bold text-sm text-blue-800">قسم دعم الأعمار</span>
              <span className="text-xs text-gray-400">قبل 5 دقائق</span>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              "نوصي المواطنة ريماز بتقبّل الأمر، هذا أفضل خيار حاليًا. البكاء على الأطلال لن يعيد رقم 20."
            </p>
          </div>
        </div>

        {/* Comment 2 */}
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-gray-300 flex-shrink-0 flex items-center justify-center font-bold text-gray-600">
            م
          </div>
          <div className="bg-white border border-gray-200 p-4 rounded-lg rounded-tr-none flex-grow shadow-sm">
            <div className="flex justify-between items-baseline mb-2">
              <span className="font-bold text-sm text-green-800">مركز ضبط الهروب من الكيكة</span>
              <span className="text-xs text-gray-400">الآن</span>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              "سنراقب محاولات إطفاء الشمعة للتأكد من مطابقتها لمواصفات الأمن والسلامة. ونحذر من أي محاولة لتزوير عدد الشموع."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};