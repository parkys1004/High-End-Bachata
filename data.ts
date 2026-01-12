export const navItems = [
  { id: 'intro', label: '1. 서론: Hyper-Realism' },
  { id: 'architecture', label: '2. V5 아키텍처 & 프롬프트' },
  { id: 'genre', label: '3. 장르 심층 분석' },
  { id: 'option-a', label: '4. 옵션 A: 서울 어반 테크' },
  { id: 'option-b', label: '5. 옵션 B: 정통 어쿠스틱' },
  { id: 'lyrics', label: '6. 구조 제어 & 가사' },
  { id: 'post-prod', label: '7. 후가공 가이드' },
  { id: 'conclusion', label: '8. 결론' },
];

export const introContent = {
  title: "Suno V5 최적화: 2026 하이엔드 바차타 가이드",
  subtitle: "생성 및 엔지니어링 연구 보고서",
  paragraphs: [
    "2026년 현재, 생성형 AI 오디오 기술은 단순한 '모방'의 단계를 넘어 '초현실주의(Hyper-Realism)'의 영역으로 진입했습니다. Suno V5 엔진의 등장은 이러한 패러다임 전환의 핵심에 있습니다. 과거 V3, V4 모델이 멜로디와 리듬의 기본적인 골격을 형성하는 데 주력했다면, V5는 오디오의 질감(Texture), 공간감(Spatiality), 그리고 연주의 미세한 뉘앙스(Performance Nuance)를 제어하는 데 초점을 맞춥니다.[1]",
    "본 보고서는 사용자가 요청한 두 가지 극단적인 바차타(Bachata) 스타일—'서울 어반 테크-바차타'와 '정통 고음질 어쿠스틱'—을 완벽하게 구현하기 위한 기술적 프레임워크를 제시합니다. AI가 흔히 범하는 '음질의 혼탁함'과 '기계적 부자연스러움'을 극복하기 위한 오디오 연금술(Audio Alchemy)의 과정입니다.[2]"
  ],
  features: [
    { title: "주파수 분리 (Frequency Separation)", desc: "저역대(Bass)와 중역대(Mid-range) 악기 간의 충돌을 최소화하여 봉고의 타격감과 베이스 그루브를 명확히 분리합니다." },
    { title: "감정적 해석 (Emotional Parsing)", desc: "'Sultry', 'Amargue' 같은 감정 키워드를 보컬의 호흡, 떨림(Vibrato)으로 변환하는 능력이 향상되었습니다.[1]" },
    { title: "긴 호흡의 일관성 (Long-Form Consistency)", desc: "2분 이상의 긴 곡 생성 시에도 스타일이 변질되지 않습니다." }
  ]
};

export const optionAPrompt = `
Future Bachata, K-Pop R&B Fusion, Seoul City Pop, Cyberpunk Ambient

[Instruments]
Processed Requinto (Chorus Effect), 808 Sub-bass, Trap Hi-hats, Glassy Synths, Metallic Guira

[Vocal Profile]
Sultry Female Vocals, Breathy, Auto-tuned Ad-libs, Stacked Harmonies, K-Pop Idol Tone

[Production & Mixing]
Wide Stereo, Sidechain Compression, Rain Ambience, Neon Atmosphere, Glitch Textures, High Fidelity 2026, Crisp Highs`;

export const optionBPrompt = `
Authentic Dominican Bachata, Traditional Acoustic, Bachata Rosa Style

[Instruments]
Nylon String Requinto, Wooden Bongo, Metal Guira, 5-String Bass, Maracas

[Vocal Profile]
Raw Emotional Male Vocals, Tenor, Romantic, Expressive, Slight Vibrato, Painful Tone (Amargue)

[Production & Mixing]
Dry Mix, Room Tone, Audiophile Quality, Unplugged, Warm Analog Sound, No Autotune, Detailed Texture`;

export const lyricsA = `
[Intro]
(Sound FX: Heavy rain fading into digital synth hum)
(Requinto: Processed with delay, playing a melancholic riff)
(Voiceover: Deep, robotic filter)
"System... Reconnecting..."

[Verse 1]
(Vocals: Breathy, close-mic, rapid flow like R&B)
차가운 네온비가 내려 (Cold neon rain falls)
홀로그램 속에 너를 그려
(Bass: 808 slide down)
데이터 조각처럼 흩어진 기억
다시 맞추려 해도 오류만 떠 (System error)

[Pre-Chorus]
(Vocals: Smooth, growing tension, layered whispers)
이 도시는 너무 화려해서
너의 그림자조차 볼 수 없어
(Drums: Fast trap snare rolls)
Disconnected... I'm fading out...

[Chorus]
(Vocals: Powerful K-Pop idol style, Stacked Harmonies, Glossy)
Seoul City Night, 널 찾을 때까지
알고리즘을 넘어 달려가
(Instruments: Metallic Guira & Heavy 808 Kick sync)
우리 사랑은 버그가 아냐
Reset 할 수 없는 운명인 거야
(Ad-lib: High pitch auto-tuned run) "Yeah-eh-eh!"


(Vocals: Chic, slightly cynical tone)
강남의 불빛 아래 숨은 Code
너와 나만 아는 비밀 Mode
(Sound FX: Smartphone notification sound integrated in beat)
접속해줘, 지금 바로 Log in

[Outro]
(Vocals: Whispered echo, fading away)
"Stay connected..."
(Sound FX: Power down, Silence)`;

export const lyricsB = `
[Intro]
(Sound FX: Subtle finger sliding on strings, wood creaking)
(Percussion: Bongo roll intro, crisp wood sound)
(Guira: Steady "Chi-chi-chi" metallic rhythm)

[Verse 1]
(Vocals: Raspy, emotional, "Amargue" style, low register)
Ay, mujer... (Spoken with deep regret)
빈 의자에 남은 너의 향기
낡은 기타 줄이 울 때마다
(Bass: Smooth entry, thumb-muted tone)
가슴 한구석이 베인 듯 아파

[Chorus]
(Vocals: Chest voice, Passionate, Slight Vibrato)
돌아와 줘, 나의 Corazón
너 없는 멜로디는 의미 없어
(Harmony: Traditional thirds harmony on vocals)
나무처럼 그 자리에 서서
말라가는 나를 봐줘, 제발

[Mambo]
(Instrumental: Requinto plays rapid scales "Mambo style")
(Bongo: Accentuated slaps on the 4th beat)
(Spoken Ad-lib: "Asi se siente!")

[Outro]
(Vocals: Spoken word, close proximity to mic, dry)
"듣고 있니? 이 노래는 너를 위한 마지막 편지야..."
(Requinto: Final chord ringing out clearly)
(Sound FX: Musician takes a breath, silence)`;
