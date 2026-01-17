
import React from 'react';
import { Mail, Linkedin, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-teal-600/10 skew-x-[-20deg] translate-x-[20%]"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-teal-400 tracking-widest uppercase">Contact</h2>
              <h3 className="text-5xl font-display font-bold text-white leading-tight">
                Let's discuss future <span className="text-teal-400">clean energy</span> solutions together.
              </h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed">
                Open for internship opportunities, research collaborations, and community projects. Feel free to reach out via email or social platforms.
              </p>
            </div>

            <div className="space-y-6 pt-4">
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=lintangdl30@gmail.com&su=Portfolio%20Inquiry" className="flex items-center gap-4 group">
                <div className="p-4 bg-slate-800 text-teal-400 rounded-2xl group-hover:bg-teal-600 group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Email Me</p>
                  <p className="text-white font-medium text-lg">lintangdl30@gmail.com</p>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/lintangdl/" className="flex items-center gap-4 group">
                <div className="p-4 bg-slate-800 text-teal-400 rounded-2xl group-hover:bg-teal-600 group-hover:text-white transition-all">
                  <Linkedin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">LinkedIn</p>
                  <p className="text-white font-medium text-lg">lintangdl</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="p-4 bg-slate-800 text-slate-400 rounded-2xl">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-white font-medium text-lg">Bandung, West Java, ID</p>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Your Name</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                <textarea 
                  rows={4}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all resize-none"
                  placeholder="Tell me about your project or inquiry..."
                ></textarea>
              </div>
              <button className="w-full bg-teal-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20 active:scale-[0.98]">
                Send Message <Send size={20} />
              </button>
            </form>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Contact;
