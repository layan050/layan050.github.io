import React from 'react';
import { Clock, Share2, MapPin } from 'lucide-react';

export const Article: React.FC = () => {
  return (
    <article className="max-w-5xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
      {/* Sidebar / Meta */}
      <div className="lg:col-span-3 order-2 lg:order-1 border-l border-gray-200 pl-4 hidden lg:block">
        <div className="sticky top-24">
          <h3 className="font-bold text-lg mb-4">في هذا القسم</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="font-bold text-news-black">🔴 أزمة عمر 21</li>
            <li className="hover:text-news-red cursor-pointer">أسعار الشموع ترتفع</li>
            <li className="hover:text-news-red cursor-pointer">كيف تتظاهر بالحكمة؟</li>
          </ul>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:col-span-9 order-1 lg:order-2">
        <div className="mb-4 flex items-center text-xs text-gray-500 gap-4">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> منذ 10 دقائق</span>
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> السيرفر الرئيسي</span>
          <span className="flex items-center gap-1 text-news-red font-bold">عاجل جداً</span>
        </div>

        <h1 className="font-serif text-3xl md:text-5xl font-bold leading-tight mb-6 text-news-black">
          عاجل: ريماز صارت 21… والنظام يرفض إعطاء خيار "تراجع"!
        </h1>

        <div className="relative mb-8 group">
          <img 
            src="./remaz-banner.jpg" 
            alt="احتفالات عيد ميلاد ريماز 21 - HBD Remaz 21" 
            className="w-full h-auto object-cover shadow-lg border border-gray-200 rounded-sm"
          />
          <div className="absolute bottom-0 right-0 bg-black/70 text-white text-xs px-2 py-1">
            صورة أرشيفية: البوستر الرسمي لاحتفالات دخول نادي العشرينيات (المرحلة الثانية)
          </div>
        </div>

        <div className="prose prose-lg max-w-none font-serif text-gray-800 leading-8">
          <p className="font-bold text-xl mb-4 text-news-black">
            أكدت هيئة متابعة الأعمار العربية في بيان عاجل صباح اليوم أن المواطنة "ريماز" انتقلت رسميًا إلى عمر 21.
          </p>
          <p className="mb-4">
            جاء هذا بعد محاولات مكثفة ومستميتة لتثبيت عمرها السابق 20، والتي شملت إعادة تشغيل الجهاز، إرسال طلبات دعم فني، وحتى محاولة "إغلاق السنة يدويًا" قبل منتصف الليل.
          </p>
          <p className="mb-4">
            وقالت الهيئة في بيانها المقتضب إن النظام تجاهل جميع هذه المحاولات الدبلوماسية، وأطلق تحديث "21.0" بشكل تلقائي ومعتمد على كافة السيرفرات العربية والعالمية.
          </p>
          <div className="my-8 p-6 bg-gray-100 border-r-4 border-news-red italic text-lg">
            "لقد تم تسجيل ارتفاع ملحوظ في مؤشرات الرفض الأولية لدى المواطنة، إلا أن الخبراء أكدوا أن هذا طبيعي ويستمر لمدة 24 ساعة فقط قبل الاستسلام للأمر الواقع."
            <br />
            <span className="text-sm font-sans not-italic text-gray-500 mt-2 block">- المتحدث الرسمي باسم الزمن</span>
          </div>
        </div>

        {/* Share Bar */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-gray-200">
          <div className="flex gap-2">
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm font-sans">
              <Share2 className="w-4 h-4" /> مشاركة الخبر
            </button>
          </div>
          <span className="text-sm text-gray-500 font-sans">عدد القراء: 21,000,000</span>
        </div>
      </div>
    </article>
  );
};