import React, { useState, useEffect } from 'react';
import { Menu, X, AudioWaveform, Disc, Mic2, Layers, Cpu, Music2, Sliders } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { navItems, introContent, optionAPrompt, optionBPrompt, lyricsA, lyricsB } from './data';
import Section from './components/Section';
import PromptBox from './components/PromptBox';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('intro');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll spy to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        if (section && section.offsetTop <= scrollPosition && (section.offsetTop + section.offsetHeight) > scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-bg text-text font-sans selection:bg-accent selection:text-white">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Navigation */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-[280px] bg-sidebar/95 backdrop-blur-xl border-r border-border transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:h-screen lg:shrink-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-10 pb-6 border-b border-border">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shadow-lg shadow-accent/20 shrink-0">
              <AudioWaveform className="text-white" />
            </div>
            <div className="overflow-hidden">
              <h1 className="font-bold text-xl text-white tracking-tight whitespace-nowrap">Suno V5</h1>
              <span className="text-xs text-accent font-semibold tracking-widest block">RESEARCH LAB</span>
            </div>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group flex items-center gap-3
                  ${activeSection === item.id 
                    ? 'bg-accent/10 text-accent shadow-sm border-l-2 border-accent' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                 <span className={`w-1.5 h-1.5 rounded-full transition-colors shrink-0 ${activeSection === item.id ? 'bg-accent' : 'bg-gray-600 group-hover:bg-gray-400'}`}></span>
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </nav>
          
          <div className="mt-6 pt-6 border-t border-border text-xs text-gray-500">
            <p>v5.0.1 Stable</p>
            <p>© 2026 Audio Alchemy Research</p>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Toggle Button */}
      <button 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed top-4 right-4 z-50 lg:hidden bg-sidebar/90 backdrop-blur-md p-2.5 rounded-full border border-border text-white shadow-lg active:scale-95 transition-transform"
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Main Content */}
      <main className="flex-1 relative z-10 w-full min-w-0">
        <div className="px-6 py-12 md:px-10 md:py-16 lg:px-16 lg:py-20 max-w-6xl mx-auto">
          
          {/* Header */}
          <motion.div 
            id="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-20 pt-6 lg:pt-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              2026 OPTIMIZATION GUIDE
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight">
              Suno V5 <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-400">High-End Bachata</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl font-light mb-12 leading-relaxed">
              {introContent.subtitle}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {introContent.features.map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="bg-sidebar/50 border border-border/50 p-6 rounded-xl backdrop-blur-sm hover:border-accent/30 transition-colors"
                >
                  <div className="mb-4 text-accent">
                    {idx === 0 ? <Layers /> : idx === 1 ? <Mic2 /> : <Disc />}
                  </div>
                  <h3 className="text-white font-bold mb-2 text-lg">{feature.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="prose prose-invert max-w-none text-gray-300">
               {introContent.paragraphs.map((p, i) => <p key={i} className="mb-4 leading-relaxed text-base md:text-lg">{p}</p>)}
            </div>
          </motion.div>

          <Section id="architecture" title="V5 아키텍처와 음향 심리학적 프롬프트">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-code-bg/50 p-6 rounded-xl border border-border">
                <div className="flex items-center gap-3 mb-4 text-accent">
                  <Cpu size={24} />
                  <h3 className="font-bold text-lg text-white">이중 뇌 구조 (Dual Brain)</h3>
                </div>
                <ul className="space-y-4 text-sm">
                  <li className="flex gap-3">
                    <span className="bg-accent/20 text-accent font-bold rounded px-2 py-0.5 h-fit text-xs">1</span>
                    <span><strong>전역 스타일 (Style of Music):</strong> 곡의 전체적인 '음향 세계'를 구축 (믹싱 톤, 장르, 악기).</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-accent/20 text-accent font-bold rounded px-2 py-0.5 h-fit text-xs">2</span>
                    <span><strong>구조 태그 (Structure):</strong> 곡의 시간적 흐름 제어. 대괄호 []와 소괄호 () 사용.</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-code-bg/50 p-6 rounded-xl border border-border">
                <div className="flex items-center gap-3 mb-4 text-purple-400">
                  <Sliders size={24} />
                  <h3 className="font-bold text-lg text-white">메타 태그 위계</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400">구조</span>
                    <span className="font-mono text-accent text-xs md:text-sm">[Intro], [Chorus]</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400">악기</span>
                    <span className="font-mono text-accent text-xs md:text-sm">[Requinto Solo]</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400">믹싱</span>
                    <span className="font-mono text-accent text-xs md:text-sm">[Wide Stereo]</span>
                  </div>
                   <div className="flex justify-between pb-2">
                    <span className="text-gray-400">보컬</span>
                    <span className="font-mono text-accent text-xs md:text-sm">(Whispered)</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="mb-4 text-gray-300">고음질을 위해 구체적인 엔지니어링 용어를 사용해야 합니다.[4, 5]</p>
            <PromptBox label="Hyper-Realism Tags" content="Audiophile, Reference Monitor Mix, Wide Soundstage, Crisp Transients, Zero Distortion, High Dynamic Range" />
          </Section>

          <Section id="genre" title="장르 심층 분석: 도미니카 바차타">
             <div className="space-y-8">
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400 shrink-0"><Music2 size={24} /></div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-2">3.1 레킨토 (Requinto) 기타</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">일반 기타보다 높은 튜닝과 날카로운 어택감이 특징입니다. <code className="bg-accent/10 text-accent px-1 rounded break-words">{'[Intricate Fingerpicking]'}</code> 또는 <code className="bg-accent/10 text-accent px-1 rounded break-words">{'[Arpeggio]'}</code> 태그를 사용하여 연주 스타일을 강조해야 합니다.</p>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <div className="p-3 bg-green-500/10 rounded-lg text-green-400 shrink-0"><Layers size={24} /></div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-2">3.2 타악기: 봉고 & 구이라</h3>
                        <ul className="list-disc list-inside text-gray-400 text-sm space-y-2">
                            <li><strong>봉고:</strong> 4번째 박자의 엑센트(Macho)가 핵심. <code className="bg-accent/10 text-accent px-1 rounded">{'[Bongo Martillo]'}</code> 태그 사용.</li>
                            <li><strong>구이라:</strong> 화이트 노이즈로 처리되지 않도록 <code className="bg-accent/10 text-accent px-1 rounded">{'[Metallic Guira]'}</code>로 질감 정의.</li>
                        </ul>
                    </div>
                </div>
             </div>
          </Section>

          <Section id="option-a" title="옵션 A: 2026 서울 어반 테크">
             <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-teal-500/20 text-teal-400 rounded text-sm font-bold border border-teal-500/30">Option A</span>
                <span className="text-gray-400 text-sm">사이버펑크적 분위기와 K-Pop 프로덕션의 결합</span>
             </div>
             
             <PromptBox label="Master Style Prompt" content={optionAPrompt} />
             
             <div className="bg-sidebar/50 p-4 rounded-lg border-l-4 border-teal-500 text-sm text-gray-300">
                <span className="text-teal-400 font-bold">Pro Tip:</span> <code>Sidechain Compression</code>은 킥 드럼과 신스의 리듬감을 극대화하며, <code>Rain Ambience</code>는 몽환적인 코드를 생성합니다.
             </div>
          </Section>

          <Section id="option-b" title="옵션 B: 정통 고음질 어쿠스틱">
             <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded text-sm font-bold border border-orange-500/30">Option B</span>
                <span className="text-gray-400 text-sm">초현실적 아날로그 사운드</span>
             </div>

             <PromptBox label="Master Style Prompt" content={optionBPrompt} />

             <div className="bg-sidebar/50 p-4 rounded-lg border-l-4 border-orange-500 text-sm text-gray-300">
                <span className="text-orange-400 font-bold">Pro Tip:</span> <code>Room Tone</code>과 <code>Dry Mix</code>는 청자가 가수 바로 앞에 있는 듯한 근접 효과(Proximity Effect)를 유도합니다.
             </div>
          </Section>

          <Section id="lyrics" title="구조 제어 및 가사 엔지니어링">
             <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                        시나리오 A: 서울의 비
                    </h3>
                    <PromptBox label="Lyrics & Structure A" content={lyricsA} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                        시나리오 B: 나무의 기억
                    </h3>
                    <PromptBox label="Lyrics & Structure B" content={lyricsB} />
                </div>
             </div>
          </Section>

          <Section id="post-prod" title="최적화 및 후가공 가이드">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="p-6 rounded-xl bg-gradient-to-br from-sidebar to-black border border-border hover:border-accent transition-colors">
                    <h3 className="text-xl font-bold text-white mb-3">Get Stem 활용</h3>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li className="flex gap-2 items-start">
                            <span className="text-teal-500 font-bold shrink-0">A:</span>
                            <span>보컬 트랙만 추출하여 오토튠/리버브 정교화, 킥 드럼 교체 (Layering).</span>
                        </li>
                        <li className="flex gap-2 items-start">
                            <span className="text-orange-500 font-bold shrink-0">B:</span>
                            <span>마스터링 단계에서 'Tape Saturation' 플러그인으로 아날로그 질감 극대화.</span>
                        </li>
                    </ul>
                 </div>
                 <div className="p-6 rounded-xl bg-gradient-to-br from-sidebar to-black border border-border hover:border-accent transition-colors">
                    <h3 className="text-xl font-bold text-white mb-3">모듈식 생성 (Modular Gen)</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        한 번에 완벽한 곡을 얻으려 하지 마세요. 마음에 드는 Verse 끝부분에서 <strong>Extend</strong> 기능을 사용하여 Chorus를 생성하는 방식을 추천합니다.
                    </p>
                 </div>
            </div>
          </Section>

          <Section id="conclusion" title="결론">
             <div className="bg-accent/10 border border-accent/20 rounded-2xl p-8 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent"></div>
                <p className="text-lg text-white font-medium mb-4">
                    "Suno V5는 사용자의 의도를 정확히 반영하는 '거울'과 같습니다."
                </p>
                <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">
                    본 가이드에서 제시한 <strong className="text-accent">이중 뇌 구조(Dual Brain)</strong> 프롬프트 설계와 정밀한 가사 태깅을 통해, 2026년 기술력이 도달한 오디오 품질의 정점을 경험하십시오.
                </p>
             </div>
             
             <div className="mt-16 pt-8 border-t border-border text-center text-gray-600 text-sm">
                <p>*작성: AI 오디오 합성 연구소 수석 연구원 / 2026년 1월 12일</p>
                <p className="mt-2 font-mono text-xs">*참고 문헌 코드: [1, 14, 4, 5, 7, 9, 16, 17]</p>
             </div>
          </Section>

        </div>
      </main>
    </div>
  );
};

export default App;
