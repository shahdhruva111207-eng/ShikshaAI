import { LessonPlanRequest, LessonPlanOutput, AssessmentQuestion, ChatMessage, Language } from '../types';

/**
 * Service Layer abstraction for IBM watsonx / IBM Granite LLM API integrations.
 * Currently simulates latency and returns structured agentic AI outputs.
 * Designed to connect directly to IBM Granite LLM endpoints.
 */

export const simulateDelay = (ms: number = 800) => new Promise(resolve => setTimeout(resolve, ms));

export const aiService = {
  /**
   * Generates a 10-step structured Lesson Plan using IBM Granite LLM agent pipeline
   */
  generateLessonPlan: async (req: LessonPlanRequest): Promise<LessonPlanOutput> => {
    await simulateDelay(1200);

    const isGujarati = req.language === 'gu';

    return {
      title: `${req.subject} — ${req.topic} (Grade ${req.grade})`,
      grade: req.grade,
      subject: req.subject,
      duration: `${req.duration} Minutes`,
      objectives: [
        `Understand the fundamental concept of ${req.topic} with visual models.`,
        `Apply ${req.topic} rules to solve 5 real-world contextual word problems.`,
        `Identify and correct common misconceptions between numerators and denominators.`
      ],
      warmup: isGujarati 
        ? `વર્ગખંડની શરૂઆતમાં ૫ મિનિટ માટે વર્તુળ દોરીને તેના સરખા ભાગો બતાવી વિદ્યાર્થીઓ સાથે રમત રમો.`
        : `Start with a 5-minute interactive paper folding activity. Have students fold a sheet into 2, 4, and 8 equal parts to visualize fractional units.`,
      teacherExplanation: [
        `Introduce numerator (top part: selected pieces) and denominator (bottom part: total equal pieces).`,
        `Demonstrate on the blackboard using regional examples (e.g. sharing 1 rotli or 1 chikki slab among 4 friends).`,
        `Explain equal share comparison: Why 1/4 is smaller than 1/2 even though 4 is greater than 2.`
      ],
      interactiveActivity: isGujarati
        ? `“અપૂર્ણાંક સભા”: ૪-૪ વિદ્યાર્થીઓના જૂથ બનાવીને વિવિધ કલર શેટ વડે અપૂર્ણાંક મોડેલ તૈયાર કરાવો.`
        : `“Fraction Market Activity”: Group students into pairs with chalk-drawn fraction circles on the floor. Ask them to physically stand in sections representing 1/3, 2/3, and 3/3.`,
      examples: [
        `Example 1: Ramesh has 8 mangoes. He gives 4 to Meera. What fraction did Meera get? (4/8 = 1/2)`,
        `Example 2: A pizza/rotli is divided into 6 equal slices. Dev eats 2 slices. Fraction eaten = 2/6 = 1/3.`
      ],
      guidedPractice: [
        `Draw 3 circles on slate/notebook: shade 1/4, 2/4, and 3/4.`,
        `Compare pairs using > or <: (1/3 vs 1/2), (3/5 vs 2/5).`
      ],
      assessment: [
        `Quick 3-question exit ticket before class ends:`,
        `Q1: What is the numerator in 3/7?`,
        `Q2: Which is bigger: 1/5 or 1/2?`,
        `Q3: Draw 5 boxes and shade 2/5.`
      ],
      homework: `Find 3 real objects at home (e.g. water cup, notebook pages, chapati) and write their fraction representation with family assistance.`,
      differentiatedSupport: {
        struggling: `Provide cut-out physical paper strips (manipulatives) for tactile learning and assign 10-minute peer buddy practice with Aarav.`,
        advanced: `Assign bonus word problems involving fraction addition and basic decimal conversions (e.g., 1/2 = 0.5).`
      },
      resourcesNeeded: [
        `Chalk & Blackboard`,
        `Paper strips / Fraction cards from IBM SkillsBuild Toolkit`,
        `Student practice slates`
      ]
    };
  },

  /**
   * Generates interactive assessments and quizzes
   */
  generateQuiz: async (subject: string, grade: number, topic: string, questionCount: number = 4): Promise<AssessmentQuestion[]> => {
    await simulateDelay(900);

    return [
      {
        id: 'q1',
        question: `In the fraction 3/8, what does the number 8 represent?`,
        questionGu: `અપૂર્ણાંક ૩/૮ માં, સંખ્યા ૮ શું દર્શાવે છે?`,
        type: 'mcq',
        options: [
          'The number of parts taken',
          'The total number of equal parts',
          'The sum of all parts',
          'The multiplier'
        ],
        optionsGu: [
          'લીધેલા ભાગોની સંખ્યા',
          'કુલ સરખા ભાગોની સંખ્યા',
          'બધા ભાગોનો સરવાળો',
          'ગુણાંક'
        ],
        correctAnswer: 1,
        explanation: 'The denominator (bottom number) represents the total number of equal parts into which the whole is divided.',
        explanationGu: 'છેદ (નીચેની સંખ્યા) દર્શાવે છે કે સમગ્ર પદાર્થને કેટલા સરખા ભાગોમાં વહેંચવામાં આવ્યો છે.'
      },
      {
        id: 'q2',
        question: `True or False: 1/4 is larger than 1/2.`,
        questionGu: `સાચું કે ખોટું: ૧/૪ એ ૧/૨ કરતાં મોટું છે.`,
        type: 'true_false',
        options: ['True', 'False'],
        optionsGu: ['સાચું', 'ખોટું'],
        correctAnswer: 1,
        explanation: 'False! As the denominator increases, each piece gets smaller. 1/2 is half, whereas 1/4 is a quarter.',
        explanationGu: 'ખોટું! જેમ છેદ મોટો થાય તેમ ભાગ નાનો બને છે. ૧/૨ એ અડધો ભાગ છે જ્યારે ૧/૪ એ ચોથો ભાગ છે.'
      },
      {
        id: 'q3',
        question: `If a chocolate bar has 10 pieces and Meera eats 4 pieces, what fraction did she eat?`,
        questionGu: `જો ચોકલેટમાં ૧૦ ટુકડા હોય અને મીરા ૪ ટુકડા ખાય છે, તો તેણે કેટલો અપૂર્ણાંક ખાધો?`,
        type: 'mcq',
        options: ['4/10', '6/10', '10/4', '1/4'],
        optionsGu: ['૪/૧૦', '૬/૧૦', '૧૦/૪', '૧/૪'],
        correctAnswer: 0,
        explanation: '4 parts eaten out of 10 total parts equals 4/10 (or 2/5 in simplest form).',
        explanationGu: 'કુલ ૧૦ ભાગમાંથી ૪ ભાગ ખાધા તેથી ૪/૧૦ બને છે.'
      },
      {
        id: 'q4',
        question: `Which fraction is equivalent to 1/2?`,
        questionGu: `નીચેનામાંથી કયો અપૂર્ણાંક ૧/૨ ને સમકક્ષ છે?`,
        type: 'mcq',
        options: ['2/4', '3/4', '1/3', '2/5'],
        optionsGu: ['૨/૪', '૩/૪', '૧/૩', '૨/૫'],
        correctAnswer: 0,
        explanation: 'Multiplying both numerator and denominator of 1/2 by 2 gives 2/4.',
        explanationGu: '૧/૨ ના અંશ અને છેદને ૨ વડે ગુણતા ૨/૪ મળે છે.'
      }
    ];
  },

  /**
   * Automated grading and feedback simulator
   */
  evaluateAssessment: async (studentName: string, answers: Record<string, any>) => {
    await simulateDelay(1000);

    const score = 75; // simulated score based on evaluation
    return {
      studentName,
      score,
      totalQuestions: 4,
      correctCount: 3,
      strengths: ['Numerator identification', 'Equivalent fractions'],
      weaknesses: ['Fraction size comparison (Denominator confusion)'],
      misconception: 'Confusing larger denominator values with larger fractional amounts.',
      aiFeedback: `Good conceptual foundation! ${studentName} demonstrates strong grasp of numerators, but confused 1/4 and 1/2. Visual paper-strip activities will help clarify size relationships.`,
      aiFeedbackGu: `${studentName} અંશ સમજે છે, પણ ૧/૪ અને ૧/૨ વચ્ચે મૂંઝવણ છે. કાગળની પટ્ટીઓ દ્વારા વધુ મહાવરો આપો.`,
      recommendedAction: 'Assign 15-minute Visual Fraction Practice Module'
    };
  },

  /**
   * Conversational Assistant responses for Ask ShikshaAI drawer
   */
  askAssistant: async (query: string, lang: Language = 'en'): Promise<ChatMessage> => {
    await simulateDelay(1000);
    const qLower = query.toLowerCase();

    if (qLower.includes('struggling') || qLower.includes('support') || qLower.includes('attention') || qLower.includes('વિદ્યાર્થીઓ')) {
      return {
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        text: lang === 'gu'
          ? `આસિસ્ટન્ટે વર્ગમાં ૮ વિદ્યાર્થીઓને અપૂર્ણાંકમાં વધારાના ટેકાની જરૂરિયાત તરીકે ઓળખ્યા છે:`
          : `ShikshaAI analyzed Grade 6 Math assessments and identified 8 students requiring targeted intervention:`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        structuredCard: {
          title: lang === 'gu' ? 'મદદ જરૂરી વિદ્યાર્થીઓની યાદી' : 'Priority Action List — Struggling Students',
          type: 'student_list',
          content: [
            { name: 'Meera Shah', score: '54%', issue: 'Fraction comparison & Denominator confusion', rec: '10-min visual manipulative exercise' },
            { name: 'Dev Patel', score: '49%', issue: 'Word problem translation & missing practice', rec: 'Bilingual audio-guided lesson' },
            { name: 'Riya Desai', score: '68%', issue: 'Fractional word problems', rec: 'Guided pair work with Aarav' }
          ]
        }
      };
    }

    if (qLower.includes('photosynthesis') || qLower.includes('gujarati') || qLower.includes('પ્રકાશસંશ્લેષણ')) {
      return {
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        text: `અહીં ધોરણ ૬ અને ૭ માટે પ્રકાશસંશ્લેષણ (Photosynthesis) સરળ ગુજરાતીમાં રજૂ કરેલ છે:`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        structuredCard: {
          title: 'પ્રકાશસંશ્લેષણ (Photosynthesis) સરળ સમજણ',
          type: 'lesson',
          content: {
            definition: 'જે પ્રક્રિયા દ્વારા લીલી વનસ્પતિ સૂર્યપ્રકાશ, પાણી અને કાર્બન ડાયોક્સાઇડનો ઉપયોગ કરીને પોતાનો ખોરાક (ગ્લુકોઝ) બનાવે છે અને ઓક્સિજન મુક્ત કરે છે, તેને પ્રકાશસંશ્લેષણ કહે છે.',
            equation: 'સૂર્યપ્રકાશ + સૂર્ય શક્તિ + પાણી (મૂળમાંથી) + CO₂ (હવામાંથી) ➔ ગ્લુકોઝ (ખોરાક) + O₂ (ઓક્સિજન)',
            classroomActivity: 'એક કુંડામાં છોડ લો, તેના એક પાંદડા પર કાળો કાગળ વીંટાળો. ૩ દિવસ પછી સૂર્યપ્રકાશ વિના હરિતદ્રવ્યની અસર બતાવો.'
          }
        }
      };
    }

    // Default intelligent response
    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      text: lang === 'gu'
        ? `હું તમારો ShikshaAI શિક્ષણ સહાયક છું. તમે મને પાઠ આયોજન બનાવવા, વર્ગ વિશ્લેષણ કરવા, અથવા શૈક્ષણિક પ્રવૃત્તિઓ જનરેટ કરવા કહી શકો છો.`
        : `I am your ShikshaAI Teaching Assistant powered by IBM Granite LLM. How would you like me to assist your classroom today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      structuredCard: {
        title: lang === 'gu' ? 'ઝડપી શિક્ષક સાધનો' : 'Quick Classroom Actions',
        type: 'action',
        content: [
          'Generate 10-Step Lesson Plan for Grade 6 Math',
          'Create 5-Question Quiz on Science Ecosystems',
          'Identify Students Needing Remedial Support'
        ]
      }
    };
  }
};
