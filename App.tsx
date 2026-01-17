

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { Experience, Achievement, SkillGroup } from './types';

const App: React.FC = () => {
  const experiences: Experience[] = [
    {
      title: "Expert Staff in Science, Research, and Technology",
      organization: "Himpunan Mahasiswa Teknik Kimia (HMTK)",
      period: "April 2024 – Present",
      location: "Politeknik Negeri Bandung",
      type: 'organization',
      images: ["https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800"],
      description: [
        "Serving as Expert Staff in the Department of Science, Research, and Technology.",
        "Project Leader for the BARIS Book 2024 academic publication."
      ],
      extendedDescription: "As an Expert Staff member, I oversee various academic initiatives within the Chemical Engineering Student Association. My primary focus is on fostering a culture of research and technological literacy. I led the publication of 'BARIS' (Bacaan dan Soal Demuris), a comprehensive study guide for fellow students, and managed the technical documentation for multiple departmental projects."
    },
    {
      title: "Volunteer Teacher",
      organization: "Polban Mengajar",
      period: "May 2024 – Present",
      location: "Politeknik Negeri Bandung",
      type: 'organization',
      images: ["polban_mengajar/sertifikat_polban_mengajar.jpg"],
      description: [
        "Volunteer teacher in a flagship program for elementary students.",
      ],
      extendedDescription: "Polban Mengajar is a community service program where we teach basic subjects to elementary school children in underserved areas. My role involves lesson planning and delivering interactive educational content to inspire young minds and promote the value of higher education."
    },
    {
      title: "English Teaching Volunteer",
      organization: "Ourhome Indonesia",
      period: "January 2025",
      location: "Bandung, ID",
      type: 'volunteer',
      images: ["English_Teacher/Full_People_English_Teacher.jpg"],
      description: [
        "Taught basic English using interactive methods.",
      ],
      extendedDescription: "During this short-term intensive program, I focused on building basic conversational skills for underprivileged children. We used games, songs, and storytelling to make learning English fun and accessible, significantly boosting their confidence in using a second language."
    },
    {
      title: "Food Rescue & Distribution Volunteer",
      organization: "Food Bank Bandung",
      period: "November 2024",
      location: "Bandung, ID",
      type: 'volunteer',
      images: ["Food Rescue/full_People.jpg"],
      description: [
        "Assisted in reprocessing surplus food from hotels into nutritious meals.",
      ],
      extendedDescription: "I volunteered with Food Bank Bandung to combat food waste. We collected surplus quality food from commercial partners, ensured its safety through proper reprocessing, and distributed warm, healthy meals to communities in need, particularly street children."
    },
    {
      title: "Environmental Cleanup Volunteer",
      organization: "Bersih Bumi Bandung",
      period: "November 2023",
      location: "Bandung, ID",
      type: 'volunteer',
      images: ["Environmental_Cleanup/Certificate_Environmental_Cleanup.jpg"],
      description: [
        "Participated in community clean-up initiatives at Taman Lansia.",
      ],
      extendedDescription: "This initiative focused on waste management and public space maintenance. We carried out massive clean-ups in Bandung's public parks while educating visitors about the importance of reducing single-use plastics and proper waste disposal."
    },
    {
      title: "Logistics Division Volunteer",
      organization: "SHINE Program - JZ",
      period: "October 2023",
      location: "Bandung, ID",
      type: 'volunteer',
      // Menggunakan 2 gambar untuk galeri
      images: [
        "Logistics/Full_People_Logistics.jpg",
        "Logistics/Certificate_Logistics.jpg"
      ],
      description: [
        "Contributed to hygiene education and proper toothbrushing techniques.",
      ],
      extendedDescription: "Working with Jabar Bergerak Zillenial, I was part of the logistics team that organized hygiene kits and educational materials for the SHINE program at PSAA Insan Harapan. We taught children the fundamentals of personal hygiene to improve long-term community health."
    },
    {
      title: "Active Blood Donor",
      organization: "Indonesian Red Cross (PMI)",
      period: "October 2022 – Present",
      location: "Bandung, ID",
      type: 'volunteer',
      images: ["Donor_Darah/Logo2.png"],
      description: [
        "Regularly donate blood every two months for community health support.",
      ],
      extendedDescription: "Since 2022, I have committed to being a regular blood donor at PMI Bandung. This consistent contribution helps maintain the city's blood supply and supports medical procedures for patients in need, embodying the spirit of continuous community service."
    }
  ];

  const achievement: Achievement = {
    title: "Jabar Future Leaders Scholarship",
    awarder: "West Java Provincial Government",
    period: "September 2023 – Present",
    image: "JFLS/JFLS_Alin.jpg",
    description: "Awarded a full 4-year tuition scholarship for the Applied Bachelor (D4) program through the Jabar Future Leaders initiative."
  };

  const skillGroups: SkillGroup[] = [
    {
      category: "Technical Skills",
      skills: ["Aspen Hysys", "Microsoft Office Suite", "Canva (Graphic Design)"]
    },
    {
      category: "Soft Skills",
      skills: ["Creative Thinking", "Adaptability", "Critical Thinking", "Time Management", "Public Speaking"]
    },
    {
      category: "Languages",
      skills: ["Indonesian (Native)", "English (Intermediate)"]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About achievement={achievement} />
        <Timeline experiences={experiences} />
        <Skills groups={skillGroups} />
        <Contact />
      </main>
      <footer className="bg-slate-900 text-slate-400 py-8 px-6 text-center border-t border-slate-800">
        <p className="text-sm">© {new Date().getFullYear()} Lintang Dwi Lestari Putri. Chemical Engineering Undergraduate.</p>
      </footer>
    </div>
  );
};

export default App;
