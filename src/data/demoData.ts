import { Student, LearningTopic, Recommendation, Badge, AIAgent, ResourceItem } from '../types';

export const DEMO_STUDENTS: Student[] = [
  {
    id: 's1',
    name: 'Aarav Patel',
    grade: 6,
    overallScore: 78,
    attendance: 94,
    trend: 'up',
    riskLevel: 'On Track',
    aiRecommendation: 'Mastered basic multiplication. Ready for 2-digit multiplication and visual fractions.',
    avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80',
    weakTopics: ['Fractions Comparison', 'Decimal Addition'],
    strongTopics: ['Multiplication Tables', 'Geometric Shapes'],
    lastActive: '10 mins ago',
  },
  {
    id: 's2',
    name: 'Meera Shah',
    grade: 6,
    overallScore: 54,
    attendance: 82,
    trend: 'down',
    riskLevel: 'Needs Support',
    aiRecommendation: 'Assign visual fraction exercises with manipulative representation and 10-min teacher intervention.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    weakTopics: ['Fractions', 'Word Problems', 'Division'],
    strongTopics: ['Basic Addition', 'Pattern Recognition'],
    lastActive: '1 hour ago',
  },
  {
    id: 's3',
    name: 'Riya Desai',
    grade: 6,
    overallScore: 68,
    attendance: 88,
    trend: 'stable',
    riskLevel: 'Needs Attention',
    aiRecommendation: 'Struggling with fractional word problems. Provide step-by-step Gujarati breakdown.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    weakTopics: ['Fractions', 'Ratios'],
    strongTopics: ['Multiplication', 'Subtraction'],
    lastActive: '3 hours ago',
  },
  {
    id: 's4',
    name: 'Dev Patel',
    grade: 6,
    overallScore: 49,
    attendance: 78,
    trend: 'down',
    riskLevel: 'Needs Support',
    aiRecommendation: 'Struggling with fraction concepts and missing homework. Suggest interactive game-based revision.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    weakTopics: ['Fractions', 'Decimals', 'Measurement'],
    strongTopics: ['Counting', 'Number Lines'],
    lastActive: 'Yesterday',
  },
  {
    id: 's5',
    name: 'Kavya Joshi',
    grade: 6,
    overallScore: 92,
    attendance: 98,
    trend: 'up',
    riskLevel: 'On Track',
    aiRecommendation: 'Excelling in Grade 6 Math. Provide Grade 7 advanced algebra preview activities.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    weakTopics: ['Advanced Speed Math'],
    strongTopics: ['Algebra Intro', 'Fractions', 'Geometry'],
    lastActive: '5 mins ago',
  },
  {
    id: 's6',
    name: 'Arjun Mehta',
    grade: 6,
    overallScore: 62,
    attendance: 85,
    trend: 'stable',
    riskLevel: 'Needs Attention',
    aiRecommendation: 'Needs additional practice in decimal place values. Assign 15-minute practice module.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    weakTopics: ['Decimals', 'Percentages'],
    strongTopics: ['Whole Numbers', 'Graphs'],
    lastActive: '4 hours ago',
  },
];

export const DEMO_AGENTS: AIAgent[] = [
  {
    id: 'agent-1',
    name: 'Personalized Learning Agent',
    nameGu: 'વ્યક્તિગત શિક્ષણ એજન્ટ',
    role: 'Adaptive Path Generation',
    description: 'Analyzes student performance, speed, and history to craft individual learning pathways.',
    descriptionGu: 'વિદ્યાર્થીની ક્ષમતા અને ઝડપનું વિશ્લેષણ કરીને વ્યક્તિગત શીખવાનો માર્ગ તૈયાર કરે છે.',
    icon: 'Sparkles',
    color: 'from-indigo-500 to-purple-600',
    accent: '#6366F1',
    exampleInsight: '“Aarav has mastered basic multiplication. Recommended next step: 2-digit multiplication.”',
    exampleInsightGu: '“આરવે ગુણાકારમાં સિદ્ધિ મેળવી છે. આગળનું પગલું: ૨-અંકના ગુણાકાર.”',
    capabilities: [
      'Dynamic difficulty tuning',
      'Misconception mapping',
      'Personalized review schedules',
      'XP & achievement triggers'
    ]
  },
  {
    id: 'agent-2',
    name: 'AI Lesson Plan Agent',
    nameGu: 'પાઠ આયોજન એજન્ટ',
    role: 'Teacher Content Co-Pilot',
    description: 'Generates structured 10-step lesson plans, worksheets, and quizzes tailored for Gujarat state board standard.',
    descriptionGu: 'ગુજરાત બોર્ડ મુજબ ૧૦-પગલાનું પાઠ આયોજન અને સ્વાધ્યાય પત્રક સેકન્ડોમાં બનાવે છે.',
    icon: 'BookOpenCheck',
    color: 'from-blue-500 to-cyan-600',
    accent: '#0284C7',
    exampleInsight: '“Lesson plan for Grade 6 Fractions created with bilingual English-Gujarati activity sheets in 8 seconds.”',
    exampleInsightGu: '“ધોરણ ૬ અપૂર્ણાંક માટે દ્વિભાષી પાઠ આયોજન ૮ સેકન્ડમાં તૈયાર થયુ.”',
    capabilities: [
      '10-step lesson architecture',
      'Bilingual Gujarati/English generation',
      'Differentiated activity generator',
      'Export to PDF & Printable Worksheets'
    ]
  },
  {
    id: 'agent-3',
    name: 'Analytics & Insights Agent',
    nameGu: 'વિશ્લેષણ એજન્ટ',
    role: 'Class Diagnostics',
    description: 'Processes real-time assessment data to detect hidden learning gaps across subjects and topics.',
    descriptionGu: 'વર્ગખંડની સર્વગ્રાહી પ્રગતિ અને મુશ્કેલ વિષયોનું રીઅલ-ટાઇમ વિશ્લેષણ કરે છે.',
    icon: 'BarChart3',
    color: 'from-emerald-500 to-teal-600',
    accent: '#10B981',
    exampleInsight: '“Class performance in Math improved by 18% this month, but Fractions remains the weakest topic.”',
    exampleInsightGu: '“આ મહિને ગણિતની કામગીરીમાં ૧૮% સુધારો થયો છે, પરંતુ અપૂર્ણાંક મુશ્કેલ વિષય છે.”',
    capabilities: [
      'Real-time class mastery heatmaps',
      'Topic-level diagnostic alerts',
      'Attendance vs performance correlation',
      'Predictive trend modeling'
    ]
  },
  {
    id: 'agent-4',
    name: 'Automated Assessment Agent',
    nameGu: 'સ્વચાલિત મૂલ્યાંકન એજન્ટ',
    role: 'Instant Grading & Feedback',
    description: 'Evaluates answer sheets, categorizes conceptual errors, and provides actionable student feedback.',
    descriptionGu: 'જવાબપત્રોનું સ્વચાલિત મૂલ્યાંકન કરી ભૂલો સુધારવાની યોગ્ય સલાહ આપે છે.',
    icon: 'CheckCircle2',
    color: 'from-amber-500 to-orange-600',
    accent: '#F59E0B',
    exampleInsight: '“Math Quiz evaluated. 78% average. Common misconception: confunded numerator with denominator.”',
    exampleInsightGu: '“ગણિત કસોટી મૂલ્યાંકન સંપન્ન. સરેરાશ ૭૮%. મુખ્ય ભૂલ: અંશ અને છેદ વચ્ચે ની મૂંઝવણ.”',
    capabilities: [
      'Multi-format auto-grading',
      'Misconception tagging',
      'Individualized remedial advice',
      'Progress report card export'
    ]
  },
  {
    id: 'agent-5',
    name: 'Teacher Support Assistant',
    nameGu: 'શિક્ષક સહાયક એજન્ટ',
    role: 'Classroom Copilot',
    description: 'A conversational helper capable of answering teaching queries, generating activities, and explaining concepts in Gujarati.',
    descriptionGu: 'શિક્ષકો માટે ૨૪x૭ સહાયક જે પ્રશ્નોના જવાબ, પ્રવૃત્તિઓ અને ગુજરાતી સ્પષ્ટીકરણ આપે છે.',
    icon: 'Bot',
    color: 'from-violet-500 to-purple-700',
    accent: '#8B5CF6',
    exampleInsight: '“Teacher asked: Explain Photosynthesis in Gujarati. Generated interactive visual metaphor.”',
    exampleInsightGu: '“શિક્ષક પ્રશ્ન: પ્રકાશસંશ્લેષણ ગુજરાતીમાં સમજાવો. સરળ વિઝ્યુઅલ જવાબ જનરેટ કર્યો.”',
    capabilities: [
      'Instant query resolution',
      'Gujarati concept translations',
      'Classroom management advice',
      'Struggling student action plans'
    ]
  },
  {
    id: 'agent-6',
    name: 'Learning Resources Agent',
    nameGu: 'શિક્ષણ સાધન એજન્ટ',
    role: 'Content Discovery Engine',
    description: 'Curates IBM SkillsBuild modules and verified Open Educational Resources (OER) for offline/rural use.',
    descriptionGu: 'IBM SkillsBuild અને OER માંથી ઉપયોગી શૈક્ષણિક સામગ્રી શોધીને આપે છે.',
    icon: 'FolderLibrary',
    color: 'from-sky-500 to-blue-700',
    accent: '#0284C7',
    exampleInsight: '“Found 14 IBM SkillsBuild digital literacy modules suitable for Grade 6-8 rural schools.”',
    exampleInsightGu: '“ધોરણ ૬-૮ ગ્રામીણ શાળાઓ માટે ૧૪ ઉપયોગી IBM કોર્સ શોધાયા.”',
    capabilities: [
      'IBM SkillsBuild API connector',
      'OER digital library filter',
      'Low-data offline cache tagger',
      'Bilingual resource tagging'
    ]
  }
];

export const STUDENT_TOPICS: LearningTopic[] = [
  {
    id: 't1',
    title: 'Basic Multiplication',
    titleGu: 'મૂળભૂત ગુણાકાર',
    subject: 'Mathematics',
    grade: 6,
    status: 'completed',
    progress: 100,
    description: 'Single and double-digit multiplication practice with visual group arrays.',
    iconName: 'Check'
  },
  {
    id: 't2',
    title: 'Fractions & Representation',
    titleGu: 'અપૂર્ણાંક અને રજૂઆત',
    subject: 'Mathematics',
    grade: 6,
    status: 'current',
    progress: 64,
    description: 'Understanding numerators, denominators, and visual fraction slices.',
    iconName: 'PieChart'
  },
  {
    id: 't3',
    title: 'Decimals & Percentages',
    titleGu: 'દશાંશ અને ટકાવારી',
    subject: 'Mathematics',
    grade: 6,
    status: 'locked',
    progress: 0,
    description: 'Converting fractions to decimals and computing basic percentages.',
    iconName: 'Lock'
  },
  {
    id: 't4',
    title: 'Intro to Algebraic Expressions',
    titleGu: 'બીજગણિતનો પરિચય',
    subject: 'Mathematics',
    grade: 6,
    status: 'locked',
    progress: 0,
    description: 'Variables, simple linear equations, and balance scales.',
    iconName: 'Lock'
  }
];

export const DEMO_RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'r1',
    title: 'Fractions Visual Practice',
    titleGu: 'અપૂર્ણાંક ચિત્ર નિરૂપણ મહાવરો',
    duration: '15 min',
    subject: 'Mathematics',
    grade: 6,
    difficulty: 'Medium',
    reason: 'You had difficulty with fraction comparison in your last assessment.',
    reasonGu: 'તમારા છેલ્લા મૂલ્યાંકનમાં અપૂર્ણાંક સરખામણીમાં ભૂલ જણાઈ હતી.',
    xp: 50
  },
  {
    id: 'r2',
    title: 'Ecosystems & Food Chains',
    titleGu: 'નિવસનતંત્ર અને આહારશૃંખલા',
    duration: '12 min',
    subject: 'Science',
    grade: 6,
    difficulty: 'Easy',
    reason: 'Matches your interest in Gujarat wildlife and nature.',
    reasonGu: 'ગુજરાતના વન્યજીવન રસ સાથે સુસંગત.',
    xp: 40
  },
  {
    id: 'r3',
    title: 'English Vocabulary Challenge',
    titleGu: 'અંગ્રેજી શબ્દભંડોળ પડકાર',
    duration: '10 min',
    subject: 'English',
    grade: 6,
    difficulty: 'Easy',
    reason: 'Daily streak booster to improve science reading comprehension.',
    reasonGu: 'વાંચન સમજણ વધારવા માટે ડેઇલી બૂસ્ટર.',
    xp: 35
  }
];

export const DEMO_BADGES: Badge[] = [
  {
    id: 'b1',
    title: 'First Lesson',
    titleGu: 'પ્રથમ પાઠ પૂર્ણ',
    icon: '🏆',
    description: 'Completed your very first AI-guided lesson module.',
    unlocked: true,
    unlockedDate: 'Aug 14, 2026'
  },
  {
    id: 'b2',
    title: '7 Day Streak',
    titleGu: '૭ દિવસનો સ્ટેક',
    icon: '🔥',
    description: 'Learned every single day for a full week!',
    unlocked: true,
    unlockedDate: 'Aug 20, 2026'
  },
  {
    id: 'b3',
    title: 'Math Master',
    titleGu: 'ગણિત શિરોમણિ',
    icon: '🧠',
    description: 'Scored 90%+ in 5 consecutive Math quizzes.',
    unlocked: true,
    unlockedDate: 'Aug 18, 2026'
  },
  {
    id: 'b4',
    title: 'Reading Explorer',
    titleGu: 'વાંચન વીર',
    icon: '📚',
    description: 'Read 10 bilingual English-Gujarati stories.',
    unlocked: false
  },
  {
    id: 'b5',
    title: 'Consistent Learner',
    titleGu: 'નિયમિત શીખનાર',
    icon: '⭐',
    description: 'Completed 20 practice modules on time.',
    unlocked: false
  }
];

export const DEMO_RESOURCES: ResourceItem[] = [
  {
    id: 'res-1',
    title: 'IBM SkillsBuild: Digital Literacy Fundamentals',
    titleGu: 'IBM SkillsBuild: ડિજિટલ સાક્ષરતા મૂળભૂત સિદ્ધાંતો',
    subject: 'Digital Skills',
    grade: 7,
    difficulty: 'Beginner',
    language: 'Bilingual (EN / GU)',
    duration: '45 mins',
    type: 'Simulation',
    source: 'IBM SkillsBuild',
    url: 'https://skillsbuild.org',
    description: 'Interactive introduction to computer basics, internet safety, and typing for rural students.',
    fileSize: '12.4 MB (Offline Available)'
  },
  {
    id: 'res-2',
    title: 'Visual Fraction Manipulatives Worksheet',
    titleGu: 'અપૂર્ણાંક ચિત્ર સ્વાધ્યાય પત્રક',
    subject: 'Mathematics',
    grade: 6,
    difficulty: 'Beginner',
    language: 'Gujarati',
    duration: '20 mins',
    type: 'Worksheet',
    source: 'Open Educational Resources (OER)',
    url: 'https://oer.org/fractions',
    description: 'Printable pie and bar fraction diagrams designed for Gujarati government school classrooms.',
    fileSize: '1.8 MB (Print Ready)'
  },
  {
    id: 'res-3',
    title: 'Ecosystems & Photosynthesis Animation',
    titleGu: 'પ્રકાશસંશ્લેષણ અને એનવાયર્નમેન્ટ વિડીયો',
    subject: 'Science',
    grade: 7,
    difficulty: 'Intermediate',
    language: 'Bilingual (EN / GU)',
    duration: '15 mins',
    type: 'Video',
    source: 'Open Educational Resources (OER)',
    url: 'https://oer.org/science-eco',
    description: 'Animated step-by-step breakdown of solar energy conversion with local plant examples.',
    fileSize: '24.5 MB (Compressed Low-Data)'
  },
  {
    id: 'res-4',
    title: 'IBM SkillsBuild: Intro to AI & Problem Solving',
    titleGu: 'IBM SkillsBuild: આર્ટિફિશિયલ ઇન્ટેલિજન્સ પરિચય',
    subject: 'Digital Skills',
    grade: 8,
    difficulty: 'Intermediate',
    language: 'English with Gujarati Subtitles',
    duration: '60 mins',
    type: 'Reading',
    source: 'IBM SkillsBuild',
    url: 'https://skillsbuild.org/ai-intro',
    description: 'Foundational course explaining how AI algorithms learn, tailored for middle-school students.',
    fileSize: '18.2 MB'
  }
];

export const DEMO_CLASS_ANALYTICS = {
  monthlyTrends: [
    { month: 'May', math: 62, science: 65, english: 70, gujarati: 82 },
    { month: 'Jun', math: 65, science: 68, english: 72, gujarati: 84 },
    { month: 'Jul', math: 71, science: 74, english: 75, gujarati: 86 },
    { month: 'Aug', math: 78, science: 79, english: 78, gujarati: 89 },
  ],
  subjectMastery: [
    { subject: 'Mathematics', score: 74, color: '#4F46E5' },
    { subject: 'Science', score: 81, color: '#10B981' },
    { subject: 'English', score: 76, color: '#0284C7' },
    { subject: 'Gujarati', score: 88, color: '#F59E0B' },
  ],
  skillBars: [
    { skill: 'Number Sense & Ops', score: 85 },
    { skill: 'Fractions & Decimals', score: 58 },
    { skill: 'Simple Algebra', score: 67 },
    { skill: 'Scientific Inquiry', score: 82 },
    { skill: 'Reading Comprehension', score: 79 },
    { skill: 'Problem Solving', score: 64 },
  ]
};
