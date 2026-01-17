import React from 'react';
import { GraduationCap, Award, Calendar, BookOpen } from 'lucide-react';
import { Achievement } from '../types';

interface AboutProps {
  achievement: Achievement;
}

const About: React.FC<AboutProps> = ({ achievement }) => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* ================= LEFT CONTENT ================= */}
          <div className="space-y-10">
            <div>
              <h2 className="text-sm font-bold text-teal-600 tracking-widest uppercase mb-3">
                About Me
              </h2>
              <h3 className="text-4xl font-display font-bold text-slate-900 leading-tight">
                Education & Background
              </h3>
            </div>

            <p className="text-lg text-slate-600 leading-relaxed font-light italic max-w-xl">
              “Dedicated to research and sustainability, building meaningful collaborations to
              contribute to the future of clean energy.”
            </p>

            <div className="space-y-8">

              {/* Education */}
              <div className="flex gap-5 items-start group">
                <div className="p-4 bg-slate-100 text-teal-600 rounded-2xl group-hover:bg-teal-600 group-hover:text-white transition-all shadow-sm">
                  <GraduationCap size={26} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">
                    Politeknik Negeri Bandung
                  </h4>
                  <p className="text-slate-600">
                    B.A.Sc. in Chemical Engineering
                  </p>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      2023 – Present
                    </span>
                    <span className="font-semibold text-teal-600">
                      GPA: 3.42 / 4.00
                    </span>
                  </div>
                </div>
              </div>

              {/* Interest */}
              <div className="flex gap-5 items-start group">
                <div className="p-4 bg-slate-100 text-teal-600 rounded-2xl group-hover:bg-teal-600 group-hover:text-white transition-all shadow-sm">
                  <BookOpen size={26} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">
                    Areas of Interest
                  </h4>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {[
                      'Renewable Energy',
                      'Hydrogen Fuel Cells',
                      'Environmental Sustainability',
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 bg-slate-100 text-slate-600 text-xs rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ================= RIGHT CARD ================= */}
          <div className="relative rounded-[2.5rem] p-[1.5px] bg-gradient-to-br from-teal-400/30 via-white to-slate-200/30 shadow-xl">
            <div className="bg-white/80 backdrop-blur-xl rounded-[2.4rem] p-8 md:p-12 border border-white/40 relative overflow-hidden group">

              {/* glow */}
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-teal-400/20 rounded-full blur-3xl opacity-70 group-hover:opacity-100 transition-opacity"></div>

              <div className="relative space-y-6">

                {/* title */}
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-2xl shadow-lg">
                    <Award size={28} />
                  </div>
                  <h4 className="text-2xl font-display font-bold text-slate-900">
                    {achievement.title}
                  </h4>
                </div>

                {/* image */}
                {achievement.image && (
                  <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-slate-200 via-white to-teal-200 shadow-lg">
                    <div className="bg-white rounded-2xl p-4 flex items-center justify-center">
                      <img
                        src={achievement.image}
                        alt={achievement.title}
                        className="max-h-72 object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                )}

                {/* meta */}
                <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-teal-700">
                  <span>{achievement.awarder}</span>
                  <span className="text-slate-300">•</span>
                  <span>{achievement.period}</span>
                </div>

                {/* description */}
                <p className="text-slate-600 leading-relaxed">
                  {achievement.description}
                </p>

                {/* highlights */}
                <ul className="grid sm:grid-cols-2 gap-3 pt-4">
                  <li className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                    Full 4-year tuition coverage
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                    Merit-based selection
                  </li>
                </ul>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
