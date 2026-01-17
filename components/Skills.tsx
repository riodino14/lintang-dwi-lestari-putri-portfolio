
import React from 'react';
import { SkillGroup } from '../types';
import { CheckCircle2, FlaskConical, Settings, Globe } from 'lucide-react';

interface SkillsProps {
  groups: SkillGroup[];
}

const Skills: React.FC<SkillsProps> = ({ groups }) => {
  const getIcon = (category: string) => {
    if (category.includes('Technical')) return <FlaskConical size={20} />;
    if (category.includes('Soft')) return <Settings size={20} />;
    return <Globe size={20} />;
  };

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-teal-600 tracking-widest uppercase">Competencies</h2>
            <h3 className="text-4xl font-display font-bold text-slate-900">Skillset & Tools</h3>
          </div>
          <p className="text-slate-500 max-w-sm text-sm font-light leading-relaxed">
            Combining engineering technicality with adaptive communication and leadership skills.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {groups.map((group, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 group hover:bg-teal-600 hover:border-teal-600 transition-all duration-500">
              <div className="p-3 bg-white w-fit rounded-xl shadow-sm text-teal-600 mb-6 group-hover:scale-110 transition-transform">
                {getIcon(group.category)}
              </div>
              
              <h4 className="text-xl font-bold text-slate-900 mb-6 group-hover:text-white">{group.category}</h4>
              
              <ul className="space-y-4">
                {group.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center gap-3 text-slate-600 group-hover:text-teal-50 transition-colors">
                    <CheckCircle2 size={16} className="text-teal-500 group-hover:text-white" />
                    <span className="font-medium">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
