export const SOCIAL_PROOF_STATS = [
  {
    id: 'learners',
    value: '18,400+',
    label: 'Active Learners',
    detail: 'Illustrative demo metric'
  },
  {
    id: 'skills',
    value: '320+',
    label: 'Skills Available',
    detail: 'Across 8 core disciplines'
  },
  {
    id: 'exchanges',
    value: '46,900+',
    label: 'Successful Exchanges',
    detail: 'Peer-to-peer hours logged'
  },
  {
    id: 'countries',
    value: '74',
    label: 'Countries Connected',
    detail: 'Multi-language community'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Share Your Skills',
    description: 'Tell the community what you know and what you want to learn.',
    icon: 'Sparkles',
    highlight: 'Java, UI/UX, Spanish & more'
  },
  {
    step: '02',
    title: 'Find Your Match',
    description: 'Discover people with complementary skills and compatible learning preferences.',
    icon: 'GitCompareArrows',
    highlight: 'Up to 98% skill complementarity'
  },
  {
    step: '03',
    title: 'Learn Together',
    description: 'Connect, schedule sessions, exchange knowledge, and grow together.',
    icon: 'CalendarCheck2',
    highlight: 'Earn & spend Skill Credits fairly'
  }
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Backend architecture, frontend engineering, Python scripting, and algorithms.',
    skillsCount: 64,
    icon: 'Code2',
    subSkills: ['Java', 'Python', 'React.js', 'SQL & Databases']
  },
  {
    id: 'design',
    title: 'Design',
    description: 'UI/UX systems, Figma prototyping, brand identity, and product thinking.',
    skillsCount: 48,
    icon: 'PenTool',
    subSkills: ['UI/UX Design', 'Figma Systems', 'Typography', 'Wireframing']
  },
  {
    id: 'photography',
    title: 'Photography',
    description: 'Portrait lighting, manual exposure, composition, and color grading.',
    skillsCount: 31,
    icon: 'Camera',
    subSkills: ['Portrait Lighting', 'Lightroom', 'Street Framing', 'Studio Setup']
  },
  {
    id: 'music',
    title: 'Music',
    description: 'Acoustic guitar, music theory, vocal coaching, and digital production.',
    skillsCount: 37,
    icon: 'Music2',
    subSkills: ['Acoustic Guitar', 'Music Theory', 'Piano Basics', 'Ableton Live']
  },
  {
    id: 'languages',
    title: 'Languages',
    description: 'Conversational fluency, pronunciation practice, and cultural exchange.',
    skillsCount: 52,
    icon: 'Languages',
    subSkills: ['Spanish', 'Japanese', 'French', 'Business English']
  },
  {
    id: 'business',
    title: 'Business',
    description: 'Product strategy, financial modeling, growth marketing, and operations.',
    skillsCount: 41,
    icon: 'Briefcase',
    subSkills: ['Product Strategy', 'Pitch Decks', 'Financial Modeling', 'SEO Growth']
  },
  {
    id: 'communication',
    title: 'Communication',
    description: 'Public speaking, executive storytelling, interview prep, and writing.',
    skillsCount: 29,
    icon: 'MessageCircle',
    subSkills: ['Public Speaking', 'Technical Writing', 'Storytelling', 'Negotiation']
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description: 'Motion graphics, pacing, color correction, and documentary editing.',
    skillsCount: 26,
    icon: 'Film',
    subSkills: ['Premiere Pro', 'DaVinci Resolve', 'Motion Graphics', 'Sound Design']
  }
];

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'matching',
    title: 'Smart Skill Matching',
    description: 'Highlights reciprocal partners whose teaching strengths directly match your learning goals.',
    icon: 'SlidersHorizontal'
  },
  {
    id: 'mutual',
    title: 'Mutual Learning',
    description: 'Every member can both mentor others and acquire new capabilities without rigid hierarchies.',
    icon: 'Repeat'
  },
  {
    id: 'scheduling',
    title: 'Flexible Scheduling',
    description: 'Coordinate 1-on-1 sessions across time zones with structured learning milestones.',
    icon: 'Clock'
  },
  {
    id: 'language',
    title: 'Language Compatibility',
    description: 'Filter matches by shared spoken languages so explanations feel clear and effortless.',
    icon: 'Globe2'
  },
  {
    id: 'credits',
    title: 'Skill Credits',
    description: 'Teach one hour to earn Skill Credits and redeem them with any mentor across the platform.',
    icon: 'Award'
  },
  {
    id: 'community',
    title: 'Global Community',
    description: 'Built for lifelong learners, makers, and practitioners worldwide — open to everyone.',
    icon: 'Users'
  }
];

export const MATCH_PRESETS = [
  {
    id: 'java-ux',
    label: 'Java ↔ UI/UX Design',
    compatibility: 96,
    commonLanguage: 'English',
    scheduleOverlap: 'Weekday Evenings (UTC+5:30)',
    personA: {
      name: 'Rohan Kulkarni',
      initials: 'RK',
      role: 'Backend Systems Engineer',
      canTeach: 'Java',
      wantsToLearn: 'UI/UX Design',
      experience: '4 yrs experience'
    },
    personB: {
      name: 'Elena Vance',
      initials: 'EV',
      role: 'Product Designer',
      canTeach: 'UI/UX Design',
      wantsToLearn: 'Java',
      experience: '5 yrs experience'
    },
    mutualReasons: [
      'Direct 1:1 skill swap (Java ↔ UI/UX Design)',
      'Fluent common language: English',
      '1 Skill Credit parity per 60-min session'
    ]
  },
  {
    id: 'python-photo',
    label: 'Python ↔ Photography',
    compatibility: 94,
    commonLanguage: 'English & Spanish',
    scheduleOverlap: 'Weekend Mornings',
    personA: {
      name: 'Mateo Silva',
      initials: 'MS',
      role: 'Data Analyst',
      canTeach: 'Python',
      wantsToLearn: 'Photography',
      experience: '3 yrs experience'
    },
    personB: {
      name: 'Claire Dubois',
      initials: 'CD',
      role: 'Editorial Photographer',
      canTeach: 'Photography',
      wantsToLearn: 'Python',
      experience: '6 yrs experience'
    },
    mutualReasons: [
      'Direct 1:1 skill swap (Python ↔ Photography)',
      'Shared bilingual fluency: English & Spanish',
      'Aligned weekend availability'
    ]
  },
  {
    id: 'spanish-guitar',
    label: 'Spanish ↔ Guitar',
    compatibility: 92,
    commonLanguage: 'English',
    scheduleOverlap: 'Tue & Thu Afternoons',
    personA: {
      name: 'Sofia Morales',
      initials: 'SM',
      role: 'Language Coach',
      canTeach: 'Spanish',
      wantsToLearn: 'Acoustic Guitar',
      experience: '5 yrs experience'
    },
    personB: {
      name: 'Daniel Park',
      initials: 'DP',
      role: 'Session Guitarist',
      canTeach: 'Acoustic Guitar',
      wantsToLearn: 'Spanish',
      experience: '7 yrs experience'
    },
    mutualReasons: [
      'Direct 1:1 skill swap (Spanish ↔ Acoustic Guitar)',
      'Conversational & practical project format',
      'Balanced 4-week milestone cadence'
    ]
  }
];

export const SIMULATOR_SKILLS = [
  'Java',
  'UI/UX Design',
  'Python',
  'Photography',
  'Spanish',
  'Acoustic Guitar',
  'Public Speaking',
  'Video Editing'
];

export const SIMULATOR_DIRECTORY = [
  {
    name: 'Elena Vance',
    initials: 'EV',
    role: 'Senior Product Designer',
    teaches: 'UI/UX Design',
    learns: 'Java',
    language: 'English',
    compatibility: 96
  },
  {
    name: 'Rohan Kulkarni',
    initials: 'RK',
    role: 'Java Platform Developer',
    teaches: 'Java',
    learns: 'UI/UX Design',
    language: 'English',
    compatibility: 96
  },
  {
    name: 'Claire Dubois',
    initials: 'CD',
    role: 'Editorial Photographer',
    teaches: 'Photography',
    learns: 'Python',
    language: 'English, French',
    compatibility: 94
  },
  {
    name: 'Mateo Silva',
    initials: 'MS',
    role: 'Python Data Specialist',
    teaches: 'Python',
    learns: 'Photography',
    language: 'English, Spanish',
    compatibility: 94
  },
  {
    name: 'Daniel Park',
    initials: 'DP',
    role: 'Acoustic Guitarist & Composer',
    teaches: 'Acoustic Guitar',
    learns: 'Spanish',
    language: 'English',
    compatibility: 92
  },
  {
    name: 'Sofia Morales',
    initials: 'SM',
    role: 'Native Spanish Educator',
    teaches: 'Spanish',
    learns: 'Public Speaking',
    language: 'Spanish, English',
    compatibility: 91
  },
  {
    name: 'Hannah Brooks',
    initials: 'HB',
    role: 'Executive Storyteller',
    teaches: 'Public Speaking',
    learns: 'Video Editing',
    language: 'English',
    compatibility: 90
  },
  {
    name: 'Kenji Takahashi',
    initials: 'KT',
    role: 'Documentary Film Editor',
    teaches: 'Video Editing',
    learns: 'UI/UX Design',
    language: 'English, Japanese',
    compatibility: 93
  }
];

export const COMMUNITY_MEMBERS = [
  {
    id: 'member-1',
    name: 'Nadia Al-Mansoor',
    initials: 'NA',
    avatarTone: 'bg-[#E9DFF5] text-[#241638]',
    headline: 'Product Designer & Design Systems Lead',
    bio: 'Helping engineers build intuitive interfaces while learning backend fundamentals.',
    teachingSkills: ['UI/UX Design', 'Figma', 'Design Systems'],
    learningInterests: ['Java', 'Spring Boot'],
    experience: '5+ years',
    languages: ['English', 'Arabic'],
    rating: 4.9,
    reviewsCount: 38,
    location: 'Dubai, UAE'
  },
  {
    id: 'member-2',
    name: 'Arjun Nair',
    initials: 'AN',
    avatarTone: 'bg-[#241638] text-[#FBFAFC]',
    headline: 'Distributed Systems & Java Architect',
    bio: 'Passionate about clean APIs and mentoring newcomers in object-oriented architecture.',
    teachingSkills: ['Java', 'Python', 'System Design'],
    learningInterests: ['Photography', 'UI/UX Design'],
    experience: '6+ years',
    languages: ['English', 'Malayalam'],
    rating: 4.9,
    reviewsCount: 44,
    location: 'Bengaluru, India'
  },
  {
    id: 'member-3',
    name: 'Camille Laurent',
    initials: 'CL',
    avatarTone: 'bg-[#F7F3FB] text-[#7652A5] border border-[#D8CBEB]',
    headline: 'Documentary Photographer & Visual Storyteller',
    bio: 'Teaching natural-light portraiture and Lightroom workflows in exchange for coding skills.',
    teachingSkills: ['Photography', 'Lightroom', 'Color Grading'],
    learningInterests: ['Python', 'Data Visualization'],
    experience: '4+ years',
    languages: ['English', 'French'],
    rating: 4.8,
    reviewsCount: 29,
    location: 'Lyon, France'
  },
  {
    id: 'member-4',
    name: 'Lucas Fernandez',
    initials: 'LF',
    avatarTone: 'bg-[#7652A5] text-[#FFFFFF]',
    headline: 'Growth Strategist & Acoustic Musician',
    bio: 'Love breaking down SaaS positioning and chord theory over focused weekly sessions.',
    teachingSkills: ['Business Strategy', 'Acoustic Guitar', 'Spanish'],
    learningInterests: ['Video Editing', 'Public Speaking'],
    experience: '7+ years',
    languages: ['Spanish', 'English'],
    rating: 5.0,
    reviewsCount: 51,
    location: 'Madrid, Spain'
  }
];

export const POPULAR_SKILL_TAGS = [
  'Java',
  'Python',
  'React.js',
  'UI/UX Design',
  'Figma',
  'Photography',
  'Video Editing',
  'Public Speaking',
  'Spanish',
  'French',
  'Acoustic Guitar',
  'Product Strategy',
  'Data Visualization',
  'Digital Marketing'
];
