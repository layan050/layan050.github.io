import React from 'react';
import { ShieldAlert, Battery, Brain, Coffee } from 'lucide-react';

export const Features: React.FC = () => {
  return (
    <section className="bg-white py-12 border-t border-b border-gray-200 mb-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-1 flex-grow bg-gray-200"></div>
          <h2 className="text-2xl font-bold font-sans text-center">تفاصيل التحديث الجديد (v21.0)</h2>
          <div className="h-1 flex-grow bg-gray-200"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-news-black font-bold text-xl">
              21
            </div>
            <h3 className="font-bold mb-2">العمر المعتمد</h3>
            <p className="text-gray-500 text-sm">تم التثبيت بنجاح على كافة الأنظمة.</p>
          </div>

          {/* Card 2 */}
          <div className="border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow bg-red-50">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-news-red">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-2 text-news-red">إمكانية التراجع</h3>
            <p className="text-gray-500 text-sm">❌ غير متاحة. (خطأ 404: الطفولة not found)</p>
          </div>

          {/* Card 3 */}
          <div className="border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-2">مستوى الحكمة</h3>
            <p className="text-gray-500 text-sm">12% فقط (قابل للزيادة مع التجارب).</p>
          </div>

          {/* Card 4 */}
          <div className="border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-700">
              <Coffee className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-2">نسبة السعادة</h3>
            <p className="text-gray-500 text-sm">تعتمد كلياً على كمية القهوة والكيك.</p>
          </div>
        </div>
        
        <div className="mt-8 text-center bg-gray-50 p-4 rounded text-sm text-gray-500 font-mono">
          System Log: الأخطاء المحلولة من عمر 20: قيد التحديث... لم تُحل كلها بعد.
        </div>
      </div>
    </section>
  );
};