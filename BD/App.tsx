import React, { useState } from 'react';
import { Header } from './components/Header';
import { AlertBar } from './components/AlertBar';
import { Article } from './components/Article';
import { Features } from './components/Features';
import { Comments } from './components/Comments';
import { BirthdayModal } from './components/BirthdayModal';
import { Footer } from './components/Footer';
import { ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#f9f7f1] text-[#1a1a1a]">
      <Header />
      <AlertBar />
      
      <main className="flex-grow">
        <Article />
        <Features />
        <Comments />

        {/* Primary CTA Section */}
        <section className="bg-news-black text-white py-16 text-center px-4 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl font-serif font-bold mb-4 text-yellow-400">
              🎉 تهانينا يا ريماز!
            </h2>
            <p className="text-gray-300 mb-8 text-lg">
              تم تثبيت عمر 21 بنجاح في قاعدة البيانات. النظام جاهز لبدء الاحتفال.
            </p>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="group bg-white text-black font-bold text-lg md:text-xl py-4 px-10 rounded-none border-2 border-transparent hover:bg-yellow-400 transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] flex items-center gap-3 mx-auto"
            >
              <span>اضغطي هنا لاستلام سنة جديدة محسّنة</span>
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </button>
            
            <p className="mt-4 text-xs text-gray-500">
              * بالضغط على الزر، انتِ توافقين على شروط النضج (أو التظاهر به).
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <BirthdayModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;