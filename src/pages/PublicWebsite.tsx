import React, { useState } from 'react';
import { 
  ArrowRight, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  BookOpen, 
  Users, 
  Award, 
  CheckCircle, 
  FileText, 
  Eye, 
  Calendar, 
  Quote, 
  Map, 
  Image as ImageIcon,
  Sparkles,
  Send,
  Loader2,
  X
} from 'lucide-react';

interface PublicWebsiteProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenParentPortal: () => void;
}

export default function PublicWebsite({ activeTab, setActiveTab, onOpenParentPortal }: PublicWebsiteProps) {
  // Gallery Lightbox State
  const [selectedImage, setSelectedImage] = useState<{ src: string; caption: string } | null>(null);
  
  // Enquiry Form State
  const [enquiryForm, setEnquiryForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    category: 'Admissions & Enrollment',
    message: ''
  });
  const [isSubmittingEnquiry, setIsSubmittingEnquiry] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingEnquiry(true);
    setTimeout(() => {
      setIsSubmittingEnquiry(false);
      setEnquirySuccess(true);
      setEnquiryForm({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        category: 'Admissions & Enrollment',
        message: ''
      });
    }, 1500);
  };

  const galleryItems = [
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAreHk55zGrKi0Nder6BxmO139-7OAi6RnvkZHeybjouB-drWaZlpvbh6Ejsfm0gnmurS230TLVz2e32IF5QulejpDH3eeAUcgc_gF50QnY0vF8LXvtxIACJDeZtDt0c_nakOrSMcUpvt4xcSUruNqVfjwpYVkO1CwXJ8_3u67ju_kLw7xNB-praA-p-7SGn56VgXQmnZlo2xKYY2XrCIa9cmfsvR2P94lpuidJ6LPBhEDlmt9VS4wssg',
      caption: 'Main Campus: Historic traditional courtyard under clear skies.',
      tag: 'Campus View'
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMDbCbuMvwstql31ctSeh3tVVH6ENXgkn0CnEsyc-e8tOiLzUgE3UOuqf51L8ZonCME_TtrWcjYXpd_qCQmM5SR04LIUQDW2oxyAjo4hT_1nxVwClQG0LM-FbPu_mORnQsRwUQua_8LKJnazr8v365QaNL68JS_s2w5nNdwOfDiX7WTBXzRrjeNaIXVTXsI6xJSRBaP4xDYnR_hsPpX0T3b5nqGf1cyaKQSu6WqG0sxTUN-cLENaAnaA',
      caption: 'Scholarly pursuit: Interactive self-study library hours.',
      tag: 'Library Hub'
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDa-SrSkOq-NPn3CtkPASimz_FcUr0ekjylZz1gC6ptgPYwIvnhEjhquE3dR8QDTJ0L-HHZLARhF8TFmLJHgJlHGtLL2dY2WzqnFFFpNQcc3blLpDaJbV8lSm1unCEj3i0yQB9czMIwD6Z2LjfHYrxWZbgQaAsKxZQfk5ZfMByhAGH6u3PqmeqgyIFz9bt3HUBWkH_2_nw038n4uzMvbpm7xwiF3fyphMQlWNB91cSmOnCErReUhrbWVw',
      caption: 'Athletic prowess: Track team practicing for final board relays.',
      tag: 'Sports Complex'
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDd4mWXvV_CTTcpjILyx6-L29268rM3fgjTmP_c3L_GpcOFaFBlVrRm_X4r82OHD5X0ylul8YtKtKFHxIvnoRfx3MhUr4Gy3biogs81G0ID-OLl7UWdglv3oVeY8MiNFg7prtZGp9Oat1WA3VcZOcR5J2AltW8pHOopnSrBk0K-Qb4doYQYIRVyiz7Q9CLZBIQjCx7L-QXLXGLIKBQxzhFKE4ElpBx-2JLGqdDu6f3jDhseSTjcZCe8g',
      caption: 'Scientific exploration: Physics labs setup for board evaluations.',
      tag: 'Laboratory Space'
    }
  ];

  return (
    <div className="pt-24 min-h-screen flex flex-col font-sans">
      
      {/* 1. HOME VIEW */}
      {activeTab === 'home' && (
        <div id="home-view">
          {/* Hero Banner Section */}
          <section className="relative rounded-2xl overflow-hidden mb-12 border border-[#1B2A4A]/15 bg-white shadow-sm p-4 sm:p-8">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYGkeCRscXuB_Pc8ZFCJ-Unb7qwJ7JScM1wPIPG5Q7Pr5Up1TG7UQVS5_RGMoFfJTAkFwFC1mH3ILeDf4FKjvPkn4iVBd-DtAHDg6f8plGtitFbV81INSbLHg1j2ZnsVXqONOB8jSqKdo57NHBJX6v_KOpk_i0ovs1IpA9LOKbVUQyB1iyBnIrQMQKyjsjRwFb-ekZkY1cj6VN1NJn1qcwkPAGsYpS3QJ5ZUAWU3Tor4jCaVNICwIHPQ"
                className="w-full h-full object-cover opacity-[0.09] filter sepia-[0.25]"
                alt="Thejus School Classroom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center text-center py-16 px-4 max-w-4xl mx-auto">
              <div className="w-16 h-16 rounded-full border border-[#1B2A4A]/20 flex items-center justify-center bg-[#F7F2E9] mb-6 shadow-sm">
                <BookOpen className="w-8 h-8 text-[#1B2A4A]" />
              </div>
              <span className="text-xs uppercase font-black tracking-[0.25em] text-[#8B2635] mb-2">
                Section I: Core Philosophy
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2A4A] mb-6 tracking-tight leading-tight">
                Nurturing Minds, <br className="hidden sm:inline"/>
                <span className="text-[#835400]">Building Legacy.</span>
              </h1>
              <p className="font-sans text-base sm:text-lg text-[#1B2A4A]/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
                Established on the principles of academic discipline, trilingual eloquence, and modern practical laboratory inquiry. Over 25 years preparing student leaders.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => setActiveTab('contact')}
                  className="bg-[#1B2A4A] hover:bg-[#1c2e50] text-[#E8A33D] font-sans text-xs uppercase tracking-wider font-bold px-8 py-4 rounded shadow-md flex items-center gap-2 transition-all hover:translate-y-[-1px]"
                >
                  Admissions Enquiry
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setActiveTab('about')}
                  className="border border-[#1B2A4A]/30 hover:bg-[#1B2A4A]/5 text-[#1B2A4A] font-sans text-xs uppercase tracking-wider font-bold px-8 py-4 rounded transition-all"
                >
                  Explore Faculty
                </button>
              </div>
            </div>
          </section>

          {/* Core Highlights Stats Grid */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-[#fefcf9] border border-[#1B2A4A]/12 rounded-lg p-6 relative overflow-hidden group hover:border-[#1B2A4A]/25 transition-all shadow-sm">
              <div className="pb-4 mb-4 border-b border-dashed border-[#1B2A4A]/15 flex justify-between items-start">
                <Users className="w-8 h-8 text-[#1B2A4A]" />
                <span className="bg-[#8B2635]/10 text-[#8B2635] text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Demographics</span>
              </div>
              <h3 className="font-serif text-3xl font-bold text-[#1B2A4A] mb-1">1200+ Enrolled</h3>
              <p className="font-sans text-sm text-[#1B2A4A]/70 font-medium">Active scholastic community spanning Kindergarten to secondary grades.</p>
            </div>

            <div className="bg-[#fefcf9] border border-[#1B2A4A]/12 rounded-lg p-6 relative overflow-hidden group hover:border-[#1B2A4A]/25 transition-all shadow-sm">
              <div className="pb-4 mb-4 border-b border-dashed border-[#1B2A4A]/15 flex justify-between items-start">
                <Award className="w-8 h-8 text-[#835400]" />
                <span className="bg-[#835400]/10 text-[#835400] text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Academics</span>
              </div>
              <h3 className="font-serif text-3xl font-bold text-[#1B2A4A] mb-1">100% CBSE Pass</h3>
              <p className="font-sans text-sm text-[#1B2A4A]/70 font-medium">Consistently achieved year-on-year across senior cohorts.</p>
            </div>

            <div className="bg-[#fefcf9] border border-[#1B2A4A]/12 rounded-lg p-6 relative overflow-hidden group hover:border-[#1B2A4A]/25 transition-all shadow-sm">
              <div className="pb-4 mb-4 border-b border-dashed border-[#1B2A4A]/15 flex justify-between items-start">
                <Sparkles className="w-8 h-8 text-[#8B2635]" />
                <span className="bg-[#1B2A4A]/10 text-[#1B2A4A] text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Heritage</span>
              </div>
              <h3 className="font-serif text-3xl font-bold text-[#1B2A4A] mb-1">25+ Years Legacy</h3>
              <p className="font-sans text-sm text-[#1B2A4A]/70 font-medium">Exemplary academic instruction rooted in robust traditional discipline.</p>
            </div>
          </section>

          {/* Quick Informational Notice Segment */}
          <section className="bg-[#F7F2E9] border border-[#1B2A4A]/15 rounded-xl p-8 mb-16 flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="font-serif text-2xl font-bold text-[#1B2A4A] mb-2 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-[#835400]" />
                Direct Parent Portal Login
              </h3>
              <p className="font-sans text-sm text-[#1B2A4A]/80 leading-relaxed font-medium">
                Already part of the Thejus family? Easily log in using your registered phone number to verify Term fee statuses, download circular structures, and view active announcements on the Notice board.
              </p>
            </div>
            <button 
              onClick={onOpenParentPortal}
              className="bg-[#1B2A4A] hover:bg-[#1c2e50] text-white text-xs uppercase tracking-wider font-bold px-6 py-3.5 rounded shadow-sm flex items-center gap-1.5 transition-all"
            >
              Access Parent Portal
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        </div>
      )}


      {/* 2. ABOUT & STAFF VIEW */}
      {activeTab === 'about' && (
        <div id="about-view" className="space-y-12">
          {/* Header Segment */}
          <div className="text-center max-w-3xl mx-auto border-b border-[#1B2A4A]/15 pb-8 mb-12">
            <span className="text-xs uppercase font-black tracking-[0.25em] text-[#8B2635] mb-2 block">Our Leadership & Faculty</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B2A4A] mb-4">Dedicated to Scientific and Literary Development</h1>
            <p className="font-sans text-sm text-[#1B2A4A]/75 leading-relaxed">
              Our faculty features distinguished scholars and certified administrators committed to preparing students for competitive environments while maintaining rigorous traditional pedagogical ethics.
            </p>
          </div>

          {/* Principal Card Profile */}
          <div className="report-card p-6 sm:p-8 rounded-lg mb-12 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-[#8B2635]/10 text-[#8B2635] text-[10px] font-black px-3 py-1 rounded uppercase tracking-wider stamp-effect">
              Administration
            </div>

            <div className="w-full md:w-1/3 aspect-square sm:h-72 rounded-sm overflow-hidden border border-[#1B2A4A]/15 bg-slate-100 flex-shrink-0">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6GzbFoQ6IJKObHIiHXKVdFH7RyysvLBRI2MgKbYergB0pIrS3wm1FGkyESIPrw41LwXKynyyfYvHatxPGQMulyCBstDIU0qs2FqiGvxbQZ-8uXSSdvZwUyJvioWwI94aOPZUcpiriWpJtvpJHX2tqpITB3Ux4vZM6hTlNUMejcLufdLWkktPR2yoyJUri_SymBopSWwGDP_DzCQtMOpKCP0vAou00PFbnI8h06q3_Y5EH_YqEiCGzvA" 
                className="w-full h-full object-cover filter grayscale-[15%] sepia-[0.1]"
                alt="Principal Eleanor Vance"
              />
            </div>
            <div className="flex-1">
              <span className="font-sans text-[10px] font-black text-[#835400] uppercase tracking-widest block mb-1">Folio principal</span>
              <h2 className="font-serif text-3xl font-extrabold text-[#1B2A4A] mb-1">Dr. Eleanor Vance</h2>
              <p className="font-serif text-xs font-bold text-[#8B2635] uppercase tracking-widest mb-4">Principal &amp; Chief Academics Administrator</p>
              
              <div className="space-y-3 font-sans text-sm text-[#1B2A4A]/80 leading-relaxed font-medium border-l-2 border-[#835400]/40 pl-4 py-1">
                <p>
                  "We believe that a textbook is a comprehensive blueprint for intellectual growth, rather than just material to memorize. We bridge trilingual capability—English, Malayalam, and Hindi—with absolute mathematical rigor."
                </p>
                <p>
                  Eleanor Vance holds a Ph.D. in Educational Leadership and has overseen the school's trajectory for over 15 years, maintaining the Consistently 100% CBSE board results standard.
                </p>
              </div>
            </div>
          </div>

          {/* Academic Staff Directory Grid */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl font-bold text-[#1B2A4A] border-b border-[#1B2A4A]/10 pb-2">Academic Directors</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Math */}
              <div className="report-card p-4 rounded flex flex-col group hover:border-[#1B2A4A]/25 transition-all">
                <div className="aspect-[3/4] rounded-sm overflow-hidden mb-4 border border-[#1B2A4A]/10 bg-slate-100">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAIR-Q5bRm02y6uRTCFiSMGWAHNzcz9-dGrqXztaZMvlnBVfGWNgj63Buci1pu014RNxc9zp2K3n0LKppmbNc8GaAUVKvpja4rgxueM2f5MGxeYp-JpNh5RXNozmJdm-JczNAD9-Le_UZmCK-CRk069Z9E6-_GjpRWyuiPgGuqYb6M99aeQis729KEM1idorMdfRsdVCU7Ixoh4hLKMOJhWVp6uerSRzApWLuOL-ygPP5My1azoKZQ5g" 
                    className="w-full h-full object-cover filter grayscale-[10%]"
                    alt="Mr. Arthur Pendelton"
                  />
                </div>
                <h4 className="font-serif text-base font-bold text-[#1B2A4A] mb-0.5">Mr. Arthur Pendelton</h4>
                <p className="font-sans text-[10px] font-black text-[#835400] uppercase tracking-wider mb-2">Senior Master, Mathematics</p>
                <p className="font-sans text-xs text-[#1B2A4A]/70 leading-relaxed font-medium">M.Sc. Mathematics. Prepares senior student cohorts for board calculus and olympiad exams.</p>
              </div>

              {/* Humanities */}
              <div className="report-card p-4 rounded flex flex-col group hover:border-[#1B2A4A]/25 transition-all">
                <div className="aspect-[3/4] rounded-sm overflow-hidden mb-4 border border-[#1B2A4A]/10 bg-slate-100">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOJgU0UDGf8Mpo1n2GfigCIop4-11qpR9bMgVt0Ir42qRfQWyP6Pysa0t34-jhPfccJ6iIvn-bS-xMaeGenTF2iBRsvbvTmCwo5Dv5w8zE31Tl3toPfAbO1aReFnVg-lBEfJwgbXuK_AFcTFWG4A2DuwqpTeTUlksVHGWshaUXqK3Baak9XLvjdShnW49vN7HVSRVBjEkc8kL5ouwYibm3xKU6wTMnqujqhj9VhMWAA0r2wWEIOGHDhw" 
                    className="w-full h-full object-cover filter grayscale-[10%]"
                    alt="Ms. Clara Hughes"
                  />
                </div>
                <h4 className="font-serif text-base font-bold text-[#1B2A4A] mb-0.5">Ms. Clara Hughes</h4>
                <p className="font-sans text-[10px] font-black text-[#835400] uppercase tracking-wider mb-2">Head of Humanities</p>
                <p className="font-sans text-xs text-[#1B2A4A]/70 leading-relaxed font-medium">M.A. English Literature. Focuses on advanced elocution, syntax, and classical debates.</p>
              </div>

              {/* Science */}
              <div className="report-card p-4 rounded flex flex-col group hover:border-[#1B2A4A]/25 transition-all">
                <div className="aspect-[3/4] rounded-sm overflow-hidden mb-4 border border-[#1B2A4A]/10 bg-slate-100">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqZiIpn9FOvmMweQrBFhRKwauAgUKRVLewDP2727w4adveNuG5QIK5Xwo-aAzJHdWZk8_Tn2frD_hH9AUhDdHc08DMMfBubuD2yTZ94obQ1YC_qmXyffQCLFzOjOC0iGTa0bRz7DiV0B3yuYt-5aHSwWwcemcu8rnolrBmZK4lg4gzadeyXdsOkzaQfpghBg4LEqwYycLW52lVc1BKNQZT_9chFVTWRpCPp2OHOLdQJpHGxXIzgznNIw" 
                    className="w-full h-full object-cover filter grayscale-[10%]"
                    alt="Dr. Rajiv Menon"
                  />
                </div>
                <h4 className="font-serif text-base font-bold text-[#1B2A4A] mb-0.5">Dr. Rajiv Menon</h4>
                <p className="font-sans text-[10px] font-black text-[#835400] uppercase tracking-wider mb-2">Sciences Faculty</p>
                <p className="font-sans text-xs text-[#1B2A4A]/70 leading-relaxed font-medium">Ph.D. in Chemistry. Supervises experimental setup and physical-chemical research projects.</p>
              </div>

              {/* Arts */}
              <div className="report-card p-4 rounded flex flex-col group hover:border-[#1B2A4A]/25 transition-all">
                <div className="aspect-[3/4] rounded-sm overflow-hidden mb-4 border border-[#1B2A4A]/10 bg-slate-100">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDly7I710s7tpXz3aqRQyXHiZvnYlp3ZpxFYWsCCySSP88cWRc7Am6XGk3TLt-680V0hHpVUCBoJlXYcoyiyYafXX37HAwGIZqbTc_A5KRgWzcNugMRIuh5Kj58sQYxVC6eEczExHAsQphRIlxfDcRrEvj5ml7oAVCGN7GE6t1ZM6vdaBN4mqaQw7UIFMxrkXtzL-TcbqDnJ465Z-Iuz2qgZCExo9ZM3J1FYt9hl_eKmsD_mIKfYQZjSA" 
                    className="w-full h-full object-cover filter grayscale-[10%]"
                    alt="Mrs. Sarah Jenkins"
                  />
                </div>
                <h4 className="font-serif text-base font-bold text-[#1B2A4A] mb-0.5">Mrs. Sarah Jenkins</h4>
                <p className="font-sans text-[10px] font-black text-[#835400] uppercase tracking-wider mb-2">Fine Arts Director</p>
                <p className="font-sans text-xs text-[#1B2A4A]/70 leading-relaxed font-medium">B.F.A. Curates the annual school creative exhibition and classical painting syllabus.</p>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* 3. ACADEMICS VIEW */}
      {activeTab === 'academics' && (
        <div id="academics-view" className="space-y-12">
          {/* Header Segment */}
          <div className="text-center max-w-3xl mx-auto border-b border-[#1B2A4A]/15 pb-8 mb-12">
            <span className="text-xs uppercase font-black tracking-[0.25em] text-[#8B2635] mb-2 block">Syllabus &amp; Structure</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B2A4A] mb-4">Academic Stages &amp; CBSE Syllabus</h1>
            <p className="font-sans text-sm text-[#1B2A4A]/75 leading-relaxed">
              We provide structured stages designed to progressively build student self-reliance, analytical strength, and prepare them for secondary education board requirements.
            </p>
          </div>

          {/* Academic Stages Cards (Bento style) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#fefcf9] border border-[#1B2A4A]/12 rounded-lg p-6 relative overflow-hidden group">
              <div className="h-2 bg-[#835400] w-full absolute top-0 left-0"></div>
              <span className="font-sans text-[10px] font-black text-[#835400] uppercase tracking-widest block mb-1">Foundational</span>
              <h3 className="font-serif text-xl font-bold text-[#1B2A4A] mb-3">Kindergarten Stage</h3>
              <p className="font-sans text-xs text-[#1B2A4A]/75 leading-relaxed font-medium mb-4">Play-based active learning focusing on motor skill progress, trilingual phonics, and numeric fundamentals.</p>
              <div className="flex gap-2">
                <span className="bg-[#F7F2E9] border border-[#1B2A4A]/10 text-[#1B2A4A]/80 text-[10px] font-bold px-2 py-1 rounded">LKG</span>
                <span className="bg-[#F7F2E9] border border-[#1B2A4A]/10 text-[#1B2A4A]/80 text-[10px] font-bold px-2 py-1 rounded">UKG</span>
              </div>
            </div>

            <div className="bg-[#fefcf9] border border-[#1B2A4A]/12 rounded-lg p-6 relative overflow-hidden group">
              <div className="h-2 bg-[#1B2A4A] w-full absolute top-0 left-0"></div>
              <span className="font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-widest block mb-1">Preparatory</span>
              <h3 className="font-serif text-xl font-bold text-[#1B2A4A] mb-3">Primary Division</h3>
              <p className="font-sans text-xs text-[#1B2A4A]/75 leading-relaxed font-medium mb-4">Building strong analytical and reading comprehension skills. Focus on Mathematics and environmental values.</p>
              <span className="bg-[#F7F2E9] border border-[#1B2A4A]/10 text-[#1B2A4A]/80 text-[10px] font-bold px-2 py-1 rounded inline-block">Grades I - V</span>
            </div>

            <div className="bg-[#fefcf9] border border-[#1B2A4A]/12 rounded-lg p-6 relative overflow-hidden group">
              <div className="h-2 bg-[#8B2635] w-full absolute top-0 left-0"></div>
              <span className="font-sans text-[10px] font-black text-[#8B2635] uppercase tracking-widest block mb-1">Secondary</span>
              <h3 className="font-serif text-xl font-bold text-[#1B2A4A] mb-3">Middle &amp; High</h3>
              <p className="font-sans text-xs text-[#1B2A4A]/75 leading-relaxed font-medium mb-4">Rigorous subject-matter specialization. Direct focus on preparatory board examinations, science labs, and computer science.</p>
              <span className="bg-[#F7F2E9] border border-[#1B2A4A]/10 text-[#1B2A4A]/80 text-[10px] font-bold px-2 py-1 rounded inline-block">Grades VI - X</span>
            </div>
          </div>

          {/* Subject Ledger */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-[#1B2A4A]">Subject Register Ledger</h3>
            <div className="border border-[#1B2A4A]/15 rounded bg-white overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F2E9] border-b border-[#1B2A4A]/15 text-[#1B2A4A]/80 text-xs font-semibold uppercase tracking-wider">
                    <th className="p-4 border-r border-[#1B2A4A]/10 w-24">Code</th>
                    <th className="p-4 border-r border-[#1B2A4A]/10 w-64">Classification</th>
                    <th className="p-4">Subject Specifics</th>
                  </tr>
                </thead>
                <tbody className="font-sans text-sm text-[#1B2A4A]/90">
                  <tr className="border-b border-[#1B2A4A]/10 hover:bg-[#F7F2E9]/20 transition-colors">
                    <td className="p-4 border-r border-[#1B2A4A]/10 font-serif font-bold text-center">01</td>
                    <td className="p-4 border-r border-[#1B2A4A]/10 font-bold">Trilingual Languages</td>
                    <td className="p-4">English (Communicative core), Malayalam (Regional/Mother Tongue standard), Hindi (National Core).</td>
                  </tr>
                  <tr className="border-b border-[#1B2A4A]/10 hover:bg-[#F7F2E9]/20 transition-colors bg-stone-50/50">
                    <td className="p-4 border-r border-[#1B2A4A]/10 font-serif font-bold text-center">02</td>
                    <td className="p-4 border-r border-[#1B2A4A]/10 font-bold">Scholastic Core Sciences</td>
                    <td className="p-4">Mathematics (Algebra/Calculus prep), Sciences (Physics, Chemistry, Biology integrated labs), Social Science.</td>
                  </tr>
                  <tr className="hover:bg-[#F7F2E9]/20 transition-colors">
                    <td className="p-4 border-r border-[#1B2A4A]/10 font-serif font-bold text-center">03</td>
                    <td className="p-4 border-r border-[#1B2A4A]/10 font-bold">Computer &amp; Information Tech</td>
                    <td className="p-4">Digital Literacy, Elementary coding algorithms, structured office suites operations.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}


      {/* 4. FACILITIES VIEW */}
      {activeTab === 'facilities' && (
        <div id="facilities-view" className="space-y-12">
          {/* Header Segment */}
          <div className="text-center max-w-3xl mx-auto border-b border-[#1B2A4A]/15 pb-8 mb-12">
            <span className="text-xs uppercase font-black tracking-[0.25em] text-[#8B2635] mb-2 block">Our Campus Infrastructure</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B2A4A] mb-4">State of the Art Academic Infrastructure</h1>
            <p className="font-sans text-sm text-[#1B2A4A]/75 leading-relaxed">
              We offer excellent facilities designed to foster scientific discovery, creative expression, and athletic development for students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Classrooms */}
            <div className="report-card p-6 rounded-lg flex flex-col justify-between">
              <div>
                <span className="font-sans text-[10px] font-black text-[#835400] uppercase tracking-widest block mb-1">Academics</span>
                <h3 className="font-serif text-2xl font-bold text-[#1B2A4A] mb-3">Modern Smart Classrooms</h3>
                <p className="font-sans text-sm text-[#1B2A4A]/75 leading-relaxed mb-4">Spacious, cross-ventilated rooms designed for interactive whiteboard teaching and collaborative learning circles.</p>
              </div>
              <div className="h-48 border border-[#1B2A4A]/10 rounded overflow-hidden mt-4">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFmBmZZ0GAGtvcfCAntotd44sbMxsrZjtzwpSe10os8l5DAxAMQPKcbxNI2DI8wHnIzS1mJ4OfkYgdyHJg9QGo2-cipoYVUOT0BkaFy6w-pTA4ZgBuhqygiH9ZahtU04CdT1AR9u75RHCrZXmPp4bXQLGUYOPh5fnLW4PxDfys97DjosV7t6IRNTYVrEAoY7j-fBQTICkTHde6tfb3OtGEfXpF_f_XgqBWN5xQ58xMCGdTgZgcGVXUOQ" 
                  className="w-full h-full object-cover filter grayscale-[10%]"
                  alt="Smart Classrooms"
                />
              </div>
            </div>

            {/* Science Labs */}
            <div className="report-card p-6 rounded-lg flex flex-col justify-between">
              <div>
                <span className="font-sans text-[10px] font-black text-[#8B2635] uppercase tracking-widest block mb-1">Exploration</span>
                <h3 className="font-serif text-2xl font-bold text-[#1B2A4A] mb-3">Integrated Laboratories</h3>
                <p className="font-sans text-sm text-[#1B2A4A]/75 leading-relaxed mb-4">Fully structured Physics, Chemistry, and Biology laboratories equipped for individual student board experiments.</p>
              </div>
              <div className="h-48 border border-[#1B2A4A]/10 rounded overflow-hidden mt-4">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDd4mWXvV_CTTcpjILyx6-L29268rM3fgjTmP_c3L_GpcOFaFBlVrRm_X4r82OHD5X0ylul8YtKtKFHxIvnoRfx3MhUr4Gy3biogs81G0ID-OLl7UWdglv3oVeY8MiNFg7prtZGp9Oat1WA3VcZOcR5J2AltW8pHOopnSrBk0K-Qb4doYQYIRVyiz7Q9CLZBIQjCx7L-QXLXGLIKBQxzhFKE4ElpBx-2JLGqdDu6f3jDhseSTjcZCe8g" 
                  className="w-full h-full object-cover filter grayscale-[10%]"
                  alt="Integrated Science Lab"
                />
              </div>
            </div>

            {/* Library */}
            <div className="report-card p-6 rounded-lg flex flex-col justify-between">
              <div>
                <span className="font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-widest block mb-1">Research</span>
                <h3 className="font-serif text-2xl font-bold text-[#1B2A4A] mb-3">Central Library</h3>
                <p className="font-sans text-sm text-[#1B2A4A]/75 leading-relaxed mb-4">Over 10,000 reference volumes, classic literature archives, board preparatory question banks, and dynamic reading study zones.</p>
              </div>
              <div className="h-48 border border-[#1B2A4A]/10 rounded overflow-hidden mt-4">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9aspFSkNROtNVeOWQ-Pdm5FhtIPGsRSmgv9vxiSqVGVGKgcO2nKvQolg1zXd3utfpoXZX_YEEgzeAo6CBntRh5MbloO4hTYd5X7EU1SDnBx6D9-TIHfHzhy7WV5IPXVqDlLSr9i7Mnp0j54HJ0sxJIg-mLE1ynghr2BmhTtVc9S_PY52MRYaO9O7vFltUt7OwtcbaY_ZMGCczIsswofBqeEL6_04qnjuC9zGVABh8S7l9jgURFP-JEw" 
                  className="w-full h-full object-cover filter grayscale-[10%]"
                  alt="Central Library"
                />
              </div>
            </div>

            {/* Playground */}
            <div className="report-card p-6 rounded-lg flex flex-col justify-between">
              <div>
                <span className="font-sans text-[10px] font-black text-[#8B2635] uppercase tracking-widest block mb-1">Athletics</span>
                <h3 className="font-serif text-2xl font-bold text-[#1B2A4A] mb-3">Athletics Complex</h3>
                <p className="font-sans text-sm text-[#1B2A4A]/75 leading-relaxed mb-4">Pristinely marked basketball courts, running tracks, and athletic fields designed to keep students fit and active.</p>
              </div>
              <div className="h-48 border border-[#1B2A4A]/10 rounded overflow-hidden mt-4">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjGnfk4qXROJm9k2wddJu9laZeSANm4Ml6qHuPj4nJ1tvi4rPRFhDFd1P2lTMnHmnlBXxr09mb_5ELS6yHwjvRGP2_6cbzGwlCySkNGrFn5wy77zQ6ANu7PZKt6pQ-UwpAQyxZL6UlPyvtd-vYxi8zbfb3XY02a5ESPKRQHXb1r9zbPybeTmmoKIoAvqXjLPoxpYbpT_U3QeKhLOIbiD75Fucm6fdok77kLxtT5PGJ32YxMCOyIx8kGQ" 
                  className="w-full h-full object-cover filter grayscale-[10%]"
                  alt="Sports Court"
                />
              </div>
            </div>
          </div>
        </div>
      )}


      {/* 5. GALLERY VIEW */}
      {activeTab === 'gallery' && (
        <div id="gallery-view" className="space-y-12">
          {/* Header Segment */}
          <div className="text-center max-w-3xl mx-auto border-b border-[#1B2A4A]/15 pb-8 mb-12">
            <span className="text-xs uppercase font-black tracking-[0.25em] text-[#8B2635] mb-2 block">Folio Register Archive</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B2A4A] mb-4">Active Visual Record</h1>
            <p className="font-sans text-sm text-[#1B2A4A]/75 leading-relaxed">
              Click any record card thumbnail to open an expanded visual review from the school archives documenting campus spaces, library routines, and sports.
            </p>
          </div>

          {/* Interactive Photo Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.map((item, index) => (
              <div 
                key={index}
                onClick={() => setSelectedImage(item)}
                className="report-card p-2 rounded cursor-pointer group hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-[4/3] rounded-sm overflow-hidden border border-[#1B2A4A]/10 relative bg-slate-50">
                  <img 
                    src={item.src} 
                    className="w-full h-full object-cover filter grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    alt={item.caption}
                  />
                  <div className="absolute inset-0 bg-[#1B2A4A]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white/95 text-[#1B2A4A] text-xs font-bold px-3 py-1.5 rounded uppercase tracking-wider flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" /> Review
                    </span>
                  </div>
                </div>
                <div className="p-2 pt-3 flex justify-between items-center">
                  <span className="text-[10px] font-black text-[#835400] uppercase tracking-wider">{item.tag}</span>
                  <span className="font-serif text-xs text-[#1B2A4A]/50">ID: 0{index + 1}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox Modal */}
          {selectedImage && (
            <div 
              className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <div 
                className="bg-[#F7F2E9] rounded-lg border border-[#1B2A4A]/25 p-4 max-w-4xl w-full shadow-2xl relative"
                onClick={e => e.stopPropagation()}
              >
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="absolute -top-12 right-0 sm:right-[-12px] bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="rounded overflow-hidden border border-[#1B2A4A]/10 bg-slate-100">
                  <img 
                    src={selectedImage.src} 
                    className="w-full h-auto max-h-[70vh] object-contain mx-auto"
                    alt={selectedImage.caption}
                  />
                </div>
                <div className="mt-4 border-t border-dashed border-[#1B2A4A]/20 pt-4 flex justify-between items-start gap-4">
                  <p className="font-serif text-[#1B2A4A] font-bold text-sm sm:text-base leading-relaxed">
                    {selectedImage.caption}
                  </p>
                  <span className="bg-[#835400]/10 text-[#835400] text-[10px] font-black px-3 py-1 rounded uppercase tracking-widest shrink-0">
                    Verified Record
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}


      {/* 6. TESTIMONIALS VIEW */}
      {activeTab === 'testimonials' && (
        <div id="testimonials-view" className="space-y-12">
          {/* Header Segment */}
          <div className="text-center max-w-3xl mx-auto border-b border-[#1B2A4A]/15 pb-8 mb-12">
            <span className="text-xs uppercase font-black tracking-[0.25em] text-[#8B2635] mb-2 block">Extracts from the Visitor Register</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B2A4A] mb-4">Official Remarks &amp; Testimonials</h1>
            <p className="font-sans text-sm text-[#1B2A4A]/75 leading-relaxed">
              Verifiable testimonials and transcript entries recorded in our physical registry book by parents and prominent alumni.
            </p>
          </div>

          {/* Testimonial Cards Layout mimicking physical pages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="report-card p-8 rounded-lg relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-4 right-4 bg-[#835400]/10 text-[#835400] text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider stamp-effect">
                Ref: 2023/T-14
              </div>
              <div className="pl-6 border-l-2 border-[#835400]/30 relative z-10">
                <Quote className="w-10 h-10 text-[#1B2A4A]/10 absolute -top-4 -left-4 -z-10" />
                <p className="font-serif text-[#1B2A4A] italic text-base leading-relaxed mb-6 font-medium">
                  "The structured academic environment and dedicated teaching staff have profoundly impacted my daughter's trajectory. We appreciate the absolute clarity in parent messaging."
                </p>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#1B2A4A]">Mr. Rajesh Iyer</h4>
                  <p className="font-sans text-[10px] text-[#8B2635] font-black uppercase tracking-wider mt-0.5">Parent of Class X Scholar</p>
                </div>
              </div>
            </div>

            <div className="report-card p-8 rounded-lg relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-4 right-4 bg-[#835400]/10 text-[#835400] text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider stamp-effect">
                Ref: 2024/A-05
              </div>
              <div className="pl-6 border-l-2 border-[#835400]/30 relative z-10">
                <Quote className="w-10 h-10 text-[#1B2A4A]/10 absolute -top-4 -left-4 -z-10" />
                <p className="font-serif text-[#1B2A4A] italic text-base leading-relaxed mb-6 font-medium">
                  "Thejus provided me not just with CBSE syllabus education, but with the moral discipline that became a permanent ink on the ledger of my career life."
                </p>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#1B2A4A]">Ananya Menon</h4>
                  <p className="font-sans text-[10px] text-[#8B2635] font-black uppercase tracking-wider mt-0.5">Alumni, Batch of 2018</p>
                </div>
              </div>
            </div>

            <div className="report-card p-8 rounded-lg relative overflow-hidden flex flex-col justify-between md:col-span-2">
              <div className="absolute top-4 right-4 bg-[#8B2635]/10 text-[#8B2635] text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider stamp-effect">
                Ref: 2023/T-88
              </div>
              <div className="pl-6 border-l-2 border-[#8B2635]/30 relative z-10">
                <Quote className="w-10 h-10 text-[#1B2A4A]/10 absolute -top-4 -left-4 -z-10" />
                <p className="font-serif text-[#1B2A4A] italic text-lg leading-relaxed mb-6 font-medium">
                  "Enrolling our son at Thejus English Medium School was the single best decision for his scholastic progress. The combination of modern computer education and classic, respectful values is exemplary. The administrative transparency via direct portal messaging is incredible."
                </p>
                <div className="flex justify-between items-center border-t border-dashed border-[#1B2A4A]/15 pt-4">
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#1B2A4A]">Dr. &amp; Mrs. Sharma</h4>
                    <p className="font-sans text-[10px] text-[#8B2635] font-black uppercase tracking-wider mt-0.5">Parents of Class VIII Scholar</p>
                  </div>
                  <span className="font-sans text-[9px] text-[#835400] font-black uppercase tracking-widest border border-[#835400]/30 px-2 py-1">
                    Exemplary Remarks
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* 7. CONTACT US VIEW */}
      {activeTab === 'contact' && (
        <div id="contact-view" className="space-y-12">
          {/* Header Segment */}
          <div className="text-center max-w-3xl mx-auto border-b border-[#1B2A4A]/15 pb-8 mb-12">
            <span className="text-xs uppercase font-black tracking-[0.25em] text-[#8B2635] mb-2 block">Direct Inquiry Register</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1B2A4A] mb-4">Contact The Campus Administration</h1>
            <p className="font-sans text-sm text-[#1B2A4A]/75 leading-relaxed">
              Submit your admissions or general academic registry inquiries directly below, or consult our official telephone and mail directory coordinates.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Inquiry Form Column (7 cols) */}
            <div className="lg:col-span-7 bg-[#fefcf9] border border-[#1B2A4A]/15 p-6 sm:p-8 rounded-lg shadow-sm">
              <div className="pb-4 mb-6 border-b border-dashed border-[#1B2A4A]/15 flex justify-between items-start">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#1B2A4A]">Inquiry Registry</h3>
                  <p className="font-sans text-xs text-[#1B2A4A]/60 mt-1">Provide correct email and phone for prompt verification.</p>
                </div>
                <span className="bg-[#8B2635]/10 text-[#8B2635] text-[9px] font-black px-3 py-1 rounded uppercase tracking-wider">
                  Form IV-B
                </span>
              </div>

              {enquirySuccess ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-emerald-800">Inquiry Logged Successfully!</h4>
                  <p className="font-sans text-sm text-emerald-700 leading-relaxed max-w-md mx-auto">
                    Your admissions registry enquiry has been permanently entered in our visitor log. An administration officer will verify and call you back shortly.
                  </p>
                  <button 
                    onClick={() => setEnquirySuccess(false)}
                    className="bg-[#1B2A4A] text-[#E8A33D] font-sans text-xs uppercase tracking-wider font-bold px-6 py-2.5 rounded shadow-sm"
                  >
                    Log New Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">First Name *</label>
                      <input 
                        type="text" 
                        required
                        value={enquiryForm.firstName}
                        onChange={e => setEnquiryForm({ ...enquiryForm, firstName: e.target.value })}
                        className="w-full bg-[#F7F2E9]/40 border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm text-[#1B2A4A] outline-none"
                        placeholder="e.g. Thomas"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Last Name *</label>
                      <input 
                        type="text" 
                        required
                        value={enquiryForm.lastName}
                        onChange={e => setEnquiryForm({ ...enquiryForm, lastName: e.target.value })}
                        className="w-full bg-[#F7F2E9]/40 border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm text-[#1B2A4A] outline-none"
                        placeholder="e.g. Mathew"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        value={enquiryForm.email}
                        onChange={e => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                        className="w-full bg-[#F7F2E9]/40 border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm text-[#1B2A4A] outline-none"
                        placeholder="e.g. thomas@example.com"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Contact Phone *</label>
                      <input 
                        type="tel" 
                        required
                        value={enquiryForm.phone}
                        onChange={e => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                        className="w-full bg-[#F7F2E9]/40 border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm text-[#1B2A4A] outline-none"
                        placeholder="e.g. +91 98765 43210"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Nature of Inquiry *</label>
                    <select 
                      value={enquiryForm.category}
                      onChange={e => setEnquiryForm({ ...enquiryForm, category: e.target.value })}
                      className="w-full bg-[#F7F2E9]/40 border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2.5 text-sm text-[#1B2A4A] outline-none cursor-pointer"
                    >
                      <option>Admissions &amp; Enrollment</option>
                      <option>Fee Payment &amp; Accounts</option>
                      <option>Academic Records (Transcripts)</option>
                      <option>General Administration</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Detailed Message *</label>
                    <textarea 
                      required
                      value={enquiryForm.message}
                      onChange={e => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                      rows={5}
                      className="w-full bg-[#F7F2E9]/40 border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm text-[#1B2A4A] outline-none resize-none"
                      placeholder="Type details regarding the candidate's age, last grade completed, etc..."
                    />
                  </div>

                  <div className="pt-2 flex justify-between items-center">
                    <span className="text-xs text-[#1B2A4A]/60 italic">All fields are verified and stored securely.</span>
                    <button 
                      type="submit"
                      disabled={isSubmittingEnquiry}
                      className="bg-[#1B2A4A] hover:bg-[#1c2e50] text-[#E8A33D] font-sans text-xs uppercase tracking-wider font-bold px-6 py-3 rounded shadow flex items-center gap-1.5 disabled:opacity-50 transition-all cursor-pointer"
                    >
                      {isSubmittingEnquiry ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Logging...
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          Submit Inquiry
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Address and Maps Coordinates Column (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#fefcf9] border border-[#1B2A4A]/15 p-6 sm:p-8 rounded-lg shadow-sm space-y-6">
                <h3 className="font-serif text-xl font-bold text-[#1B2A4A] border-b border-[#1B2A4A]/10 pb-2">Official Directory</h3>
                
                <ul className="space-y-6">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#8B2635] mt-1 shrink-0" />
                    <div>
                      <h4 className="font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-0.5">Campus Address</h4>
                      <p className="font-sans text-sm text-[#1B2A4A]/80 leading-relaxed font-semibold">
                        Thejus English Medium School <br/>
                        Scholar's Avenue, Main High Road <br/>
                        Kottayam, Kerala 686001
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#8B2635] mt-1 shrink-0" />
                    <div>
                      <h4 className="font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-0.5">Campus Telephone</h4>
                      <p className="font-sans text-sm text-[#1B2A4A]/80 leading-relaxed font-semibold">
                        +91 481 234 5678 <br/>
                        <span className="text-xs text-[#1B2A4A]/60 font-medium">(Mon-Fri: 8:30 AM to 3:30 PM)</span>
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#8B2635] mt-1 shrink-0" />
                    <div>
                      <h4 className="font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-0.5">Email Communications</h4>
                      <p className="font-sans text-sm text-[#1B2A4A]/80 leading-relaxed font-semibold">
                        admin@thejusschool.edu.in
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Campus Map Card representation */}
              <div className="bg-[#fefcf9] border border-[#1B2A4A]/15 p-2 rounded-lg shadow-sm relative group overflow-hidden">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-2.5 py-1.5 border border-[#1B2A4A]/15 rounded shadow-sm">
                  <span className="font-sans text-[9px] font-black text-[#1B2A4A] uppercase tracking-wider flex items-center gap-1.5">
                    <Map className="w-3.5 h-3.5 text-[#8B2635]" /> Campus Location Map
                  </span>
                </div>
                <div className="h-60 rounded border border-[#1B2A4A]/10 bg-slate-50 relative overflow-hidden">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMKYlTgxVvp2-hWbB2OtHbUZlgm5dCB-B255loxsgdcQ82BLV_xGlgukDI9Dl6PUahdXFI-J_NHfJTOo9StrZnFnzZoJ6MNrY3eEOu42UHQb690h8nVLPWnNbqYJKPCoUaVF0pozQOk-O2xECocXrEZcui4yeUNvQmLa4jjVOVfZvMmNFbJCBOAmZ_263jhMJvhM_5hLSavDrWPbCeuH_oOTJ4Clgcpfl6hXfxE0YuFfLkGFBx8yZhXQ" 
                    className="w-full h-full object-cover filter sepia-[0.1]"
                    alt="Campus Overhead Map View"
                  />
                  {/* Pin Indicator */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center animate-bounce">
                    <MapPin className="w-8 h-8 text-[#8B2635] fill-[#8B2635] drop-shadow" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
