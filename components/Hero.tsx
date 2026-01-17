
import React from 'react';
import { ArrowDown, Leaf, Wind, Award, FileText } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 md:pt-0 overflow-hidden bg-slate-50">
      {/* Background Decor */}
      <div className="absolute top-20 right-[-10%] w-[40%] h-[40%] bg-teal-100/50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] bg-blue-100/50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Teks Content - Order-2 di mobile agar muncul setelah foto */}
        <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700 order-2 md:order-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-xs font-bold tracking-wider uppercase mx-auto md:mx-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            Available for Collaboration
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl md:text-7xl font-display font-bold leading-tight text-slate-900">
              Lintang Dwi <br />
              <span className="text-teal-600">Lestari Putri</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-lg mx-auto md:mx-0 leading-relaxed font-light">
              Chemical Engineering undergraduate student passionate about <span className="font-medium text-slate-800">renewable energy</span>, <span className="font-medium text-slate-800">hydrogen fuel</span>, and <span className="font-medium text-slate-800">sustainability</span>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-4 justify-center md:justify-start">
            <a 
              href="#about" 
              className="bg-teal-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-teal-700 shadow-lg shadow-teal-600/20 transition-all hover:-translate-y-1 text-center min-w-[180px]"
            >
              Explore Profile
            </a>
            <a 
              href="https://drive.google.com/file/d/1LIAVz7d6ECZqWjfjYwa5Y6ayMQU73csh/view?usp=sharing" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-teal-600 border-2 border-teal-600 px-8 py-4 rounded-xl font-bold hover:bg-teal-50 transition-all hover:-translate-y-1 text-center flex items-center justify-center gap-2 min-w-[180px]"
            >
              <FileText size={20} /> Generate CV
            </a>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-6 md:gap-8 pt-6">
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <Leaf size={18} className="text-teal-500" />
              <span>Sustainability</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <Wind size={18} className="text-blue-500" />
              <span>Hydrogen Innovation</span>
            </div>
          </div>
        </div>

        {/* Profile Image - Order-1 di mobile agar muncul di paling atas */}
        <div className="relative animate-in fade-in zoom-in duration-1000 delay-200 order-1 md:order-2">
           <div className="relative aspect-square w-full max-w-[280px] sm:max-w-[350px] md:max-w-[500px] mx-auto md:ml-auto">
              <div className="absolute inset-0 bg-teal-600 rounded-3xl rotate-6 -z-10 opacity-10"></div>
              <div className="absolute inset-0 bg-slate-900 rounded-3xl -rotate-3 -z-20 opacity-5"></div>
              <img 
                src="assets/Profil.jpg" 
                alt="Lintang Dwi Lestari Putri Profile" 
                className="w-full h-full object-cover rounded-3xl shadow-2xl grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-left-6 bg-white p-4 md:p-6 rounded-2xl shadow-xl border border-slate-100 max-w-[150px] md:max-w-[200px]">
                <div className="flex items-center gap-2 md:gap-3 mb-1 md:mb-2">
                  <div className="p-1.5 md:p-2 bg-yellow-50 text-yellow-600 rounded-lg">
                    <Award size={16} />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Award</span>
                </div>
                <p className="text-xs md:text-sm font-bold text-slate-800 leading-tight">JFLS Scholarship Awardee</p>
              </div>
           </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <ArrowDown size={24} className="text-slate-300" />
      </div>
    </section>
  );
};

export default Hero;
