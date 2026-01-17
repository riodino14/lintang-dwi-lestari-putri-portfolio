
import React, { useState, useEffect } from 'react';
import { MapPin, Briefcase, Heart, X, ExternalLink, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { Experience } from '../types';

interface TimelineProps {
  experiences: Experience[];
}

interface ExperienceCardProps {
  exp: Experience;
  onSelect: (exp: Experience) => void;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ exp, onSelect }) => (
  <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col h-full">
    {/* Thumbnail Image Header */}
    <div className="h-48 overflow-hidden relative">
      <img 
        src={exp.images[0]} 
        alt={exp.organization} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {exp.images.length > 1 && (
        <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/50 backdrop-blur-md text-[10px] text-white rounded-md font-bold uppercase tracking-tighter">
          +{exp.images.length - 1} Images
        </div>
      )}
      <div className="absolute top-4 left-4">
        <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[10px] font-bold text-teal-700 rounded-full shadow-sm uppercase tracking-wider">
          {exp.period}
        </span>
      </div>
    </div>

    <div className="p-6 flex flex-col flex-grow">
      <div className="mb-4">
        <h5 className="text-lg font-bold text-slate-900 line-clamp-1">{exp.title}</h5>
        <p className="text-teal-600 font-semibold text-sm">{exp.organization}</p>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
        <MapPin size={12} />
        <span>{exp.location}</span>
      </div>

      <ul className="space-y-2 mb-6 flex-grow">
        {exp.description.slice(0, 1).map((item, i) => (
          <li key={i} className="text-sm text-slate-600 line-clamp-2">
            {item}
          </li>
        ))}
      </ul>

      <button 
        onClick={() => onSelect(exp)}
        className="w-full mt-auto py-3 bg-slate-50 text-slate-700 text-sm font-bold rounded-xl hover:bg-teal-600 hover:text-white transition-colors flex items-center justify-center gap-2"
      >
        Klik Detail <ExternalLink size={14} />
      </button>
    </div>
  </div>
);

const Timeline: React.FC<TimelineProps> = ({ experiences }) => {
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Reset image index when modal opens
  useEffect(() => {
    if (selectedExp) setActiveImageIdx(0);
  }, [selectedExp]);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedExp) return;
    setActiveImageIdx((prev) => (prev + 1) % selectedExp.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedExp) return;
    setActiveImageIdx((prev) => (prev - 1 + selectedExp.images.length) % selectedExp.images.length);
  };

  return (
    <section id="experience" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-sm font-bold text-teal-600 tracking-widest uppercase">Professional Journey</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900">Organizations & Volunteerism</h3>
          <p className="text-slate-500 max-w-2xl mx-auto">A visual journey through my commitment to leadership and community service.</p>
        </div>

        <div className="space-y-20">
          {/* Organization Experience */}
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 bg-teal-600 text-white rounded-2xl shadow-lg shadow-teal-600/20">
                <Briefcase size={24} />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-slate-900">Organization Experience</h4>
                <p className="text-sm text-slate-400">Leadership & Academic roles</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {experiences.filter(exp => exp.type === 'organization').map((exp, idx) => (
                <ExperienceCard key={idx} exp={exp} onSelect={setSelectedExp} />
              ))}
            </div>
          </div>

          {/* Volunteer Experience */}
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 bg-red-500 text-white rounded-2xl shadow-lg shadow-red-500/20">
                <Heart size={24} />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-slate-900">Community Impact</h4>
                <p className="text-sm text-slate-400">Volunteering & Social work</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {experiences.filter(exp => exp.type === 'volunteer').map((exp, idx) => (
                <ExperienceCard key={idx} exp={exp} onSelect={setSelectedExp} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedExp && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-hidden">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" 
            onClick={() => setSelectedExp(null)}
          ></div>
          
          <div className="bg-white w-full max-w-3xl max-h-[95vh] rounded-[2.5rem] shadow-2xl relative z-10 flex flex-col animate-in zoom-in-95 duration-300 overflow-hidden">
            
            {/* Gallery Header */}
            <div className="bg-slate-100 flex items-center justify-center relative p-6 md:p-10 group/gallery">
               <div className="w-full max-h-[40vh] md:max-h-[50vh] flex justify-center bg-white rounded-3xl p-2 shadow-inner border border-slate-200/50 overflow-hidden relative">
                  
                  {/* Main Image Display */}
                  <img 
                    src={selectedExp.images[activeImageIdx]} 
                    alt={`${selectedExp.organization} - ${activeImageIdx + 1}`} 
                    className="max-w-full max-h-full object-contain rounded-2xl transition-all duration-500 hover:scale-105 cursor-zoom-in"
                  />

                  {/* Navigation Arrows for Gallery */}
                  {selectedExp.images.length > 1 && (
                    <>
                      <button 
                        onClick={prevImage}
                        className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur-md text-slate-900 rounded-full shadow-xl hover:bg-teal-600 hover:text-white transition-all opacity-0 group-hover/gallery:opacity-100"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button 
                        onClick={nextImage}
                        className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur-md text-slate-900 rounded-full shadow-xl hover:bg-teal-600 hover:text-white transition-all opacity-0 group-hover/gallery:opacity-100"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}

                  {/* Pagination Dots */}
                  {selectedExp.images.length > 1 && (
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                      {selectedExp.images.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveImageIdx(i)}
                          className={`h-1.5 transition-all rounded-full ${activeImageIdx === i ? 'w-6 bg-teal-600' : 'w-1.5 bg-slate-300'}`}
                        />
                      ))}
                    </div>
                  )}
               </div>
               
               <button 
                onClick={() => setSelectedExp(null)}
                className="absolute top-6 right-6 p-3 bg-white/90 backdrop-blur-md text-slate-900 rounded-full hover:bg-white transition-colors shadow-sm z-20 group"
              >
                <X size={20} className="group-hover:rotate-90 transition-transform" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8 md:p-10 overflow-y-auto">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3 text-teal-600 text-xs font-bold uppercase tracking-widest">
                   <Calendar size={14} />
                   {selectedExp.period}
                </div>
                
                <div className="space-y-1">
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900">{selectedExp.title}</h2>
                  <p className="text-lg text-teal-600 font-semibold">{selectedExp.organization}</p>
                </div>

                <div className="space-y-4">
                   <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Full Description</h3>
                   <p className="text-slate-600 leading-relaxed text-base">
                     {selectedExp.extendedDescription || selectedExp.description.join(' ')}
                   </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                   <div className="space-y-1">
                     <h4 className="text-[10px] font-bold text-slate-400 uppercase">Location</h4>
                     <div className="flex items-center gap-2 text-slate-700 font-medium">
                       <MapPin size={16} className="text-teal-600" />
                       {selectedExp.location}
                     </div>
                   </div>
                   <div className="space-y-1">
                     <h4 className="text-[10px] font-bold text-slate-400 uppercase">Category</h4>
                     <div className="flex items-center gap-2 text-slate-700 font-medium">
                       {selectedExp.type === 'organization' ? <Briefcase size={16} className="text-teal-600" /> : <Heart size={16} className="text-red-500" />}
                       <span className="capitalize">{selectedExp.type} Experience</span>
                     </div>
                   </div>
                </div>

                <button 
                  onClick={() => setSelectedExp(null)}
                  className="w-full mt-8 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-teal-700 transition-colors shadow-lg active:scale-[0.98]"
                >
                  Close Detail
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Timeline;
