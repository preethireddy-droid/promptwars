import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Compass,
  Sparkles,
  CheckCircle2,
  Circle,
  ArrowRight,
  BookOpen,
  Code2,
  FolderGit2,
  Trophy,
  Rocket,
  Send,
  UserCheck,
  Target,
  Zap,
  ChevronRight,
  ChevronDown,
  RotateCcw,
  Lightbulb,
  AlertCircle,
  ExternalLink,
  Award,
  Layers,
  MessageSquare,
  Check,
  Copy,
  RefreshCw,
  GraduationCap,
  Briefcase,
  HelpCircle,
  Menu,
  X
} from 'lucide-react';

// ============================================================================
// CONSTANTS & PRESET PERSONAS + CURATED INDIAN CAREER ROADMAPS
// ============================================================================

const PRESET_PERSONAS = [
  {
    id: 'aarav',
    name: 'Aarav',
    badge: 'Class 10 Student',
    stage: 'Class 10 / 11-12',
    interest: 'Problem Solving & Data',
    confusionLevel: 'Very Confused ("I don’t know which stream to pick")',
    goal: 'Choose the right Class 11 stream without parental/peer pressure and explore future careers.',
    summary: 'Likes logical puzzles & math, enjoys computers, worried about Science vs Commerce vs Humanities.'
  },
  {
    id: 'priya',
    name: 'Priya',
    badge: '2nd Year B.Tech',
    stage: '1st / 2nd Year College',
    interest: 'Building Things & Code',
    confusionLevel: 'Overwhelmed ("Too many tutorials, zero real projects")',
    goal: 'Pick one focused tech track, build 2 standout projects, and participate in first hackathon.',
    summary: 'Knows basic Python & C++, stuck in tutorial hell between Web Dev, AI/ML, and DSA.'
  },
  {
    id: 'rohan',
    name: 'Rohan',
    badge: 'Final Year B.Com',
    stage: 'Final Year / Graduating',
    interest: 'Business & Strategy',
    confusionLevel: 'Anxious ("No internships yet, placements are close")',
    goal: 'Build practical business/analyst proof-of-work and land a paid internship or first analyst role.',
    summary: 'Good at communication and Excel basics, unsure how to stand out without a tech degree.'
  }
];

const STAGES_LIST = [
  'Class 10 / 11-12',
  '1st / 2nd Year College',
  '3rd Year College',
  'Final Year / Graduating'
];

const INTERESTS_LIST = [
  { label: 'Building Things & Code', icon: Code2, desc: 'Apps, websites, AI, automation' },
  { label: 'Problem Solving & Data', icon: Target, desc: 'Analytics, math, finance, puzzles' },
  { label: 'Design & Creativity', icon: Sparkles, desc: 'UI/UX, content, storytelling, brand' },
  { label: 'Business & Strategy', icon: Briefcase, desc: 'Startups, consulting, product, marketing' },
  { label: 'Healthcare & Science', icon: GraduationCap, desc: 'Bio, medicine, research, sustainability' },
  { label: 'Completely Undecided', icon: HelpCircle, desc: 'Need help discovering my strengths' }
];

const CONFUSION_LEVELS = [
  'Very Confused ("I have zero idea where to start")',
  'Overwhelmed ("Too many websites, courses, and opinions")',
  'Anxious ("Running out of time, need practical action")',
  'Semi-Clear ("Have a rough idea, need a structured step-by-step plan")'
];

// Tailored 5-Stage Unified Roadmaps so every student gets high-signal, India-relevant guidance immediately
const ROADMAP_TEMPLATES = {
  'Class 10 / 11-12': [
    {
      id: 'stage-1',
      number: 1,
      title: 'Clarity & Stream Discovery',
      subtitle: 'Eliminate guesswork before locking in Class 11 subjects',
      icon: 'Compass',
      color: 'indigo',
      tasks: [
        {
          id: 'c10-1',
          title: 'Take the 15-Minute Interest vs. Aptitude Audit',
          description: 'List 3 school chapters you enjoyed solving without being forced, and 2 you hated. Match patterns—not marks.',
          timeEstimate: '15 mins',
          resourceHint: 'Use Compass AI on the right to analyze your favorite subjects.'
        },
        {
          id: 'c10-2',
          title: 'Understand Real Careers Behind Each Stream',
          description: 'Compare PCM, PCB, Commerce + Applied Maths, and Humanities + Economics based on 2026+ industry roles—not myths.',
          timeEstimate: '25 mins',
          resourceHint: 'Tip: Commerce + Applied Maths opens FinTech, Data Analytics & Management doors.'
        },
        {
          id: 'c10-3',
          title: 'Have a Structured Career Chat with Parents',
          description: 'Share a 1-page clarity note explaining your chosen stream, backup options, and entrance exams (JEE, CUET, IPMAT, NID, NEET).',
          timeEstimate: '30 mins',
          resourceHint: 'Ask Compass AI to draft a calm talking-points script for your parents.'
        }
      ]
    },
    {
      id: 'stage-2',
      number: 2,
      title: 'Core Skill Foundation',
      subtitle: 'Build 1 future-proof digital skill alongside board prep (2 hrs/week)',
      icon: 'Code2',
      color: 'emerald',
      tasks: [
        {
          id: 'c10-4',
          title: 'Master Computational Thinking or Financial Literacy',
          description: 'Learn basic Python logic (if STEM/Data) OR Excel + Personal Finance & Business basics (if Commerce/Humanities).',
          timeEstimate: '2 weeks',
          resourceHint: 'Stick to ONE free resource (CS50P or Zerodha Varsity) — no course hopping.'
        },
        {
          id: 'c10-5',
          title: 'Build Clear Communication & Note-Taking Habits',
          description: 'Practice summarizing what you learn in simple English once a week. Top colleges and founders value clear thinkers.',
          timeEstimate: '20 mins/week',
          resourceHint: 'Start a private Notion or Google Doc learning journal.'
        }
      ]
    },
    {
      id: 'stage-3',
      number: 3,
      title: 'Mini Proof of Work',
      subtitle: 'Create something tangible before entering college',
      icon: 'FolderGit2',
      color: 'amber',
      tasks: [
        {
          id: 'c10-6',
          title: 'Build 1 Weekend Mini-Project',
          description: 'Create a simple Python quiz/calculator, a personal budget tracker in Sheets, or a 5-slide case study on an Indian brand like Zepto or Zomato.',
          timeEstimate: '1 weekend',
          resourceHint: 'Click "Ask AI for Project Brief" to get a step-by-step guide.'
        }
      ]
    },
    {
      id: 'stage-4',
      number: 4,
      title: 'Arena & Competitions',
      subtitle: 'Gain confidence in low-stakes student challenges',
      icon: 'Trophy',
      color: 'purple',
      tasks: [
        {
          id: 'c10-7',
          title: 'Participate in 1 School/National Olympiad or Ideathon',
          description: 'Explore ATL Marathon (NITI Aayog), CBSE Science Exhibition, or IIM Indore IPM youth competitions.',
          timeEstimate: '1 month',
          resourceHint: 'Focus on learning teamwork rather than winning on day one.'
        }
      ]
    },
    {
      id: 'stage-5',
      number: 5,
      title: 'College & Future Launchpad',
      subtitle: 'Smart entrance & college shortlist strategy',
      icon: 'Rocket',
      color: 'rose',
      tasks: [
        {
          id: 'c10-8',
          title: 'Create a Balanced 3-Tier College & Exam Roadmap',
          description: 'Map 1 primary entrance exam + 2 strong backup pathways (e.g., CUET, IPMAT, state engineering, design entrances) so you never feel trapped.',
          timeEstimate: '45 mins',
          resourceHint: 'Ask Compass AI to build your customized entrance calendar.'
        }
      ]
    }
  ],

  'DEFAULT_COLLEGE': [
    {
      id: 'stage-1',
      number: 1,
      title: 'Clarity & Niche Lock-In',
      subtitle: 'Stop trying to learn everything; pick one high-ROI lane for 60 days',
      icon: 'Compass',
      color: 'indigo',
      tasks: [
        {
          id: 'col-1',
          title: 'Commit to ONE Primary Career Track for 60 Days',
          description: 'Choose between Full-Stack Web, AI/Data Analytics, UI/UX Design, or Product/Business Strategy based on your natural strengths.',
          timeEstimate: '20 mins',
          resourceHint: 'Unsure between two tracks? Ask Compass AI to compare them for your profile.'
        },
        {
          id: 'col-2',
          title: 'Audit & Clean Up Your Digital Presence',
          description: 'Set up a clean LinkedIn headline ("Aspiring [Role] | Building [Project]"), GitHub/Behance/Portfolio folder, and a distraction-free workspace.',
          timeEstimate: '30 mins',
          resourceHint: 'Recruiters check LinkedIn & GitHub before reading PDF resumes.'
        }
      ]
    },
    {
      id: 'stage-2',
      number: 2,
      title: 'Focused Skill Building (Zero Tutorial Hell)',
      subtitle: 'Learn the 20% core stack that powers 80% of real-world jobs',
      icon: 'Code2',
      color: 'emerald',
      tasks: [
        {
          id: 'col-3',
          title: 'Complete 1 Core Practical Fundamentals Sprint',
          description: 'Tech: JavaScript/React or Python + SQL. Non-Tech/Business: Advanced Excel, SQL basics, and Structured Problem Solving.',
          timeEstimate: '2–3 weeks',
          resourceHint: 'Rule: For every 1 hour of video, spend 2 hours building without pausing.'
        },
        {
          id: 'col-4',
          title: 'Solve 25 Curated Real-World Problems',
          description: 'Tech: Striver A2Z / NeetCode easy-medium patterns. Data/Business: Kaggle datasets or D2C product teardown decks.',
          timeEstimate: '3 weeks',
          resourceHint: 'Consistency (45 mins daily) beats 8-hour Sunday cramming.'
        }
      ]
    },
    {
      id: 'stage-3',
      number: 3,
      title: 'Proof of Work (Standout Projects)',
      subtitle: 'Replace generic clones with 2 real-problem projects',
      icon: 'FolderGit2',
      color: 'amber',
      tasks: [
        {
          id: 'col-5',
          title: 'Build Project #1: Solve a Real Campus or Local Problem',
          description: 'Build a working tool/app or analysis (e.g., Mess/Hostel expense splitter, UPI spend analyzer, or Quick-Commerce delivery comparison).',
          timeEstimate: '2 weeks',
          resourceHint: 'Deploy it live (Vercel/Render/Notion) so anyone can click and test it.'
        },
        {
          id: 'col-6',
          title: 'Document Your Build Story (Case Study / README)',
          description: 'Write a crisp 5-bullet explanation: Problem → Approach → Challenges Faced → Live Demo Link. Share a short post on LinkedIn.',
          timeEstimate: '45 mins',
          resourceHint: 'Sharing progress publicly attracts startup founders and peers.'
        }
      ]
    },
    {
      id: 'stage-4',
      number: 4,
      title: 'Arena & Community (Hackathons)',
      subtitle: 'Test your skills under deadlines & build your peer network',
      icon: 'Trophy',
      color: 'purple',
      tasks: [
        {
          id: 'col-7',
          title: 'Register for 1 Upcoming Hackathon or Case Competition',
          description: 'Check Smart India Hackathon (SIH), Devfolio/ETHIndia hackathons, Unstop B-School/Tech challenges, or Kaggle competitions.',
          timeEstimate: '30 mins',
          resourceHint: 'Even if you don’t win, a finished hackathon prototype counts as a strong project!'
        },
        {
          id: 'col-8',
          title: 'Form a 3-Person Complementary Team',
          description: 'Pair up with 1 builder, 1 designer/analyst, and 1 presenter from your college or Discord/LinkedIn communities.',
          timeEstimate: '1 day',
          resourceHint: 'Ask Compass AI for an outreach message to find hackathon teammates.'
        }
      ]
    },
    {
      id: 'stage-5',
      number: 5,
      title: 'Launchpad (Internships & First Job)',
      subtitle: 'Bypass crowded job portals with high-signal direct outreach',
      icon: 'Rocket',
      color: 'rose',
      tasks: [
        {
          id: 'col-9',
          title: 'Create a 1-Page Impact Resume (Proof-First)',
          description: 'Lead with live project links, measurable outcomes, and real skills—remove fluff objectives and irrelevant school hobbies.',
          timeEstimate: '1 hour',
          resourceHint: 'Keep it strictly 1 page, clean single-column layout.'
        },
        {
          id: 'col-10',
          title: 'Send 10 Personalized Cold Messages to Startup Founders',
          description: 'Find early-stage Indian startups on Wellfound, YC Directory, or LinkedIn. Send a 4-line note showing a small improvement or relevant project.',
          timeEstimate: '15 mins/day',
          resourceHint: 'Ask Compass AI to write a custom cold email/DM tailored to your project!'
        }
      ]
    }
  ]
};

// ============================================================================
// GEMINI API HELPER WITH EXPONENTIAL BACKOFF
// ============================================================================

async function callGeminiCompanion({ profile, completedTaskIds, allTasks, userMessage, chatHistory }) {
  const apiKey = "";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const completedCount = completedTaskIds.length;
  const totalCount = allTasks.length;
  const nextPendingTask = allTasks.find((t) => !completedTaskIds.includes(t.id));

  const systemInstruction = `You are "Disha AI", a deeply empathetic, practical, no-nonsense personal AI career mentor for Indian students.
Your mission is NOT to act like a generic chatbot or dump 20 overwhelming links. Your job is to understand this specific student, reduce their anxiety, and guide them step-by-step.

STUDENT PROFILE:
- Name: ${profile.name || 'Student'}
- Current Stage: ${profile.stage}
- Primary Interest: ${profile.interest}
- Current Mindset/Confusion: ${profile.confusionLevel}
- Stated Goal: ${profile.goal || 'Find career clarity and take practical next steps'}
- Roadmap Progress: ${completedCount}/${totalCount} milestones completed.
- Next Immediate Milestone on Roadmap: ${nextPendingTask ? `"${nextPendingTask.title}" (${nextPendingTask.description})` : 'All initial milestones completed!'}

GUIDELINES FOR YOUR RESPONSE:
1. Keep responses warm, encouraging, structured, and easy to scan (use short paragraphs, bullet points, and bold text).
2. Tailor advice specifically to the Indian education & hiring context (CBSE/ICSE/State boards, JEE/CUET/IPMAT, Tier-1/2/3 colleges, SIH, Unstop, Devfolio, Wellfound, Internshala, LinkedIn cold outreach, Indian startups).
3. Always end with ONE concrete, bite-sized "Next Micro-Step (15–30 mins)" the student can do right now so they never feel paralyzed.
4. Keep length concise (around 140–240 words) unless the student asks for a detailed project brief or cold email script.`;

  // Build conversation contents
  const contents = [];
  const recentHistory = chatHistory.slice(-6);
  for (const msg of recentHistory) {
    contents.push({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    });
  }
  contents.push({
    role: 'user',
    parts: [{ text: userMessage }]
  });

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    }
  };

  let delay = 1000;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
      throw new Error('Empty response');
    } catch (err) {
      if (attempt === 3) {
        return `I hit a temporary network hiccup connecting to my reasoning engine, ${profile.name || 'friend'}! Here is your immediate focus while I reconnect:\n\n**Your #1 Focus Right Now:**\n${
          nextPendingTask
            ? `Work on **"${nextPendingTask.title}"** — ${nextPendingTask.description}`
            : 'Review your completed projects and reach out to 2 mentors or founders on LinkedIn.'
        }\n\nTry asking me again in a moment!`;
      }
      await new Promise((r) => setTimeout(r, delay));
      delay *= 2;
    }
  }
}

// ============================================================================
// HELPER: LIGHTWEIGHT MARKDOWN FORMATTER FOR AI RESPONSES
// ============================================================================

function FormattedMessage({ text }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-2 text-sm leading-relaxed text-slate-700">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;

        // Bullet points
        const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('* ') || /^\d+\.\s/.test(trimmed);
        const content = isBullet ? trimmed.replace(/^(-|\*|\d+\.)\s+/, '') : trimmed;

        // Parse **bold** segments
        const parts = content.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={i} className="font-semibold text-slate-900">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return part;
        });

        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
              <span>{parts}</span>
            </div>
          );
        }

        return <p key={idx}>{parts}</p>;
      })}
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // App Mode: 'onboarding' | 'dashboard'
  const [view, setView] = useState('onboarding');

  // Student Profile State
  const [profile, setProfile] = useState({
    name: '',
    stage: '1st / 2nd Year College',
    interest: 'Building Things & Code',
    confusionLevel: 'Overwhelmed ("Too many websites, courses, and opinions")',
    goal: ''
  });

  // Onboarding Step (1: Quick Persona or Custom, 2: Fine-tune)
  const [onboardingStep, setOnboardingStep] = useState(1);

  // Roadmap Completion State
  const [completedTaskIds, setCompletedTaskIds] = useState([]);
  const [expandedStageId, setExpandedStageId] = useState('stage-1');

  // Companion Chat State
  const [chatHistory, setChatHistory] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [mobileTab, setMobileTab] = useState('roadmap'); // 'roadmap' | 'companion'
  const [copiedScript, setCopiedScript] = useState(false);

  const chatEndRef = useRef(null);

  // Determine active roadmap based on student's stage
  const roadmapStages = useMemo(() => {
    if (profile.stage === 'Class 10 / 11-12') {
      return ROADMAP_TEMPLATES['Class 10 / 11-12'];
    }
    return ROADMAP_TEMPLATES['DEFAULT_COLLEGE'];
  }, [profile.stage]);

  // Flatten all tasks for progress & "Today's Next Step" calculation
  const allTasks = useMemo(() => {
    return roadmapStages.flatMap((stage) =>
      stage.tasks.map((task) => ({ ...task, stageNumber: stage.number, stageTitle: stage.title }))
    );
  }, [roadmapStages]);

  const readinessScore = useMemo(() => {
    if (allTasks.length === 0) return 0;
    return Math.round((completedTaskIds.length / allTasks.length) * 100);
  }, [completedTaskIds, allTasks]);

  const todaysFocusTask = useMemo(() => {
    return allTasks.find((t) => !completedTaskIds.includes(t.id)) || null;
  }, [allTasks, completedTaskIds]);

  // Auto-scroll companion chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isAiThinking]);

  // Select Preset Persona and Jump Straight to Personalized Workspace
  const handleSelectPersona = (persona) => {
    const updatedProfile = {
      name: persona.name,
      stage: persona.stage,
      interest: persona.interest,
      confusionLevel: persona.confusionLevel,
      goal: persona.goal
    };
    setProfile(updatedProfile);
    setCompletedTaskIds([]);
    setExpandedStageId('stage-1');

    const welcomeMsg = {
      role: 'model',
      text: `Namaste **${persona.name}**! I've mapped out your step-by-step roadmap tailored for a **${persona.stage}** student interested in **${persona.interest}**.\n\nTake a deep breath—you don't need to figure out your entire life tonight. Look at **"Today's #1 Focus"** at the top of your roadmap. Want me to walk you through how to finish it in the next 20 minutes?`
    };
    setChatHistory([welcomeMsg]);
    setView('dashboard');
  };

  // Complete Custom Onboarding
  const handleStartCustomJourney = (e) => {
    e.preventDefault();
    const cleanName = profile.name.trim() || 'Explorer';
    const updatedProfile = { ...profile, name: cleanName };
    setProfile(updatedProfile);
    setCompletedTaskIds([]);
    setExpandedStageId('stage-1');

    const welcomeMsg = {
      role: 'model',
      text: `Welcome **${cleanName}**! I understand you're in **${updatedProfile.stage}** and currently feeling *${updatedProfile.confusionLevel.split('(')[0].trim()}*.\n\nInstead of sending you to 15 different websites, I've built one unified 5-stage path for you. Start with **Today's #1 Focus** card—or ask me anything right here if you're stuck choosing your direction.`
    };
    setChatHistory([welcomeMsg]);
    setView('dashboard');
  };

  // Toggle Task Completion
  const toggleTask = (taskId) => {
    setCompletedTaskIds((prev) => {
      const exists = prev.includes(taskId);
      const updated = exists ? prev.filter((id) => id !== taskId) : [...prev, taskId];

      // Auto-expand next stage if current stage becomes completely done
      if (!exists) {
        const currentStage = roadmapStages.find((s) => s.tasks.some((t) => t.id === taskId));
        if (currentStage) {
          const allStageDone = currentStage.tasks.every((t) => updated.includes(t.id));
          if (allStageDone) {
            const nextStage = roadmapStages.find((s) => s.number === currentStage.number + 1);
            if (nextStage) setExpandedStageId(nextStage.id);
          }
        }
      }
      return updated;
    });
  };

  // Send Prompt to Gemini Companion
  const handleSendMessage = async (customPrompt) => {
    const promptText = (customPrompt || chatInput).trim();
    if (!promptText || isAiThinking) return;

    const newUserMsg = { role: 'user', text: promptText };
    const updatedHistory = [...chatHistory, newUserMsg];
    setChatHistory(updatedHistory);
    if (!customPrompt) setChatInput('');
    setIsAiThinking(true);

    // Switch to companion tab on mobile if triggered from roadmap card
    setMobileTab('companion');

    const replyText = await callGeminiCompanion({
      profile,
      completedTaskIds,
      allTasks,
      userMessage: promptText,
      chatHistory: updatedHistory
    });

    setChatHistory((prev) => [...prev, { role: 'model', text: replyText }]);
    setIsAiThinking(false);
  };

  // Dynamic Quick-Prompt Chips based on Student Stage
  const quickPrompts = useMemo(() => {
    if (profile.stage === 'Class 10 / 11-12') {
      return [
        'I feel overwhelmed. What is my #1 task today?',
        'Compare PCM vs Commerce + Applied Maths for my future',
        'Help me explain my stream choice to my parents',
        'Give me a 1-weekend beginner project idea'
      ];
    }
    return [
      'I feel overwhelmed. What is my #1 task today?',
      'Help me pick ONE skill track without tutorial hell',
      'Give me a unique Indian problem-solving project brief',
      'Write a cold DM/email to an Indian startup founder'
    ];
  }, [profile.stage]);

  // ==========================================================================
  // RENDER: ONBOARDING VIEW ("Understand the Student")
  // ==========================================================================
  if (view === 'onboarding') {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
        {/* Top Minimal Brand Header */}
        <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm shadow-indigo-200">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <span className="font-bold text-lg tracking-tight text-slate-900">Disha AI</span>
                <span className="hidden sm:inline-block ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                  Personal Career Companion
                </span>
              </div>
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">
              From Confusion → Clarity → First Offer
            </div>
          </div>
        </header>

        {/* Main Onboarding Hero & Assessment */}
        <main className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12">
          {/* Hero Statement */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-4">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              Not another job portal or generic chatbot
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              Don’t know where to start? <br className="hidden sm:inline" />
              <span className="text-indigo-600">Let’s take it one clear step at a time.</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Whether you’re choosing a stream after Class 10 or hunting for your first college internship, Disha AI understands where you are and guides you through one unified path.
            </p>
          </div>

          {/* Quick-Start Student Personas (1-Click Demo / Instant Empathy) */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Try an Instant Student Journey (1-Click)
              </h2>
              <span className="text-xs text-slate-400">Or customize your own below</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PRESET_PERSONAS.map((persona) => (
                <button
                  key={persona.id}
                  onClick={() => handleSelectPersona(persona)}
                  className="group text-left bg-white rounded-2xl p-5 border border-slate-200 hover:border-indigo-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {persona.name}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                        {persona.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">{persona.summary}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-600">
                    <span>Explore {persona.name}’s Roadmap</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Student Assessment Card */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-slate-100 mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Build Your Personal Roadmap</h2>
                <p className="text-sm text-slate-500">
                  Tell Disha AI where you are right now—no pressure to have everything figured out.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full self-start">
                <span>Step {onboardingStep} of 2</span>
              </div>
            </div>

            <form onSubmit={handleStartCustomJourney} className="space-y-6">
              {onboardingStep === 1 ? (
                <>
                  {/* Name & Academic Stage */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        What should I call you?
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Ananya, Kabir, Siddharth..."
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm bg-slate-50/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Where are you right now?
                      </label>
                      <select
                        value={profile.stage}
                        onChange={(e) => setProfile({ ...profile, stage: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm bg-slate-50/50"
                      >
                        {STAGES_LIST.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Curiosity / Interest Areas */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                      Which area sparks even a tiny bit of curiosity?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {INTERESTS_LIST.map((item) => {
                        const Icon = item.icon;
                        const selected = profile.interest === item.label;
                        return (
                          <button
                            type="button"
                            key={item.label}
                            onClick={() => setProfile({ ...profile, interest: item.label })}
                            className={`p-3.5 rounded-xl border text-left transition-all flex items-start gap-3 ${
                              selected
                                ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                                : 'border-slate-200 hover:border-slate-300 bg-white'
                            }`}
                          >
                            <div
                              className={`p-2 rounded-lg shrink-0 ${
                                selected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-slate-900">{item.label}</div>
                              <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setOnboardingStep(2)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-colors"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* Step 2: Emotional State & Optional Goal */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                      How are you feeling about your career right now? (Be honest!)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {CONFUSION_LEVELS.map((lvl) => {
                        const selected = profile.confusionLevel === lvl;
                        return (
                          <button
                            type="button"
                            key={lvl}
                            onClick={() => setProfile({ ...profile, confusionLevel: lvl })}
                            className={`p-3.5 rounded-xl border text-left text-sm transition-all ${
                              selected
                                ? 'border-indigo-600 bg-indigo-50/70 font-semibold text-indigo-950'
                                : 'border-slate-200 hover:border-slate-300 text-slate-700'
                            }`}
                          >
                            {lvl}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Anything specific worrying you? <span className="font-normal text-slate-400">(Optional)</span>
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g., Everyone in my hostel is doing DSA, should I do it too? Or: I scored 82% in pre-boards and don't know whether to pick Commerce or Science..."
                      value={profile.goal}
                      onChange={(e) => setProfile({ ...profile, goal: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm bg-slate-50/50"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setOnboardingStep(1)}
                      className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-200 transition-all"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>Generate My Guided Roadmap</span>
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </main>

        <footer className="py-6 text-center text-xs text-slate-400">
          Built to replace career overwhelm with one clear next step.
        </footer>
      </div>
    );
  }

  // ==========================================================================
  // RENDER: MAIN GUIDED COMPANION WORKSPACE
  // ==========================================================================

  const getStageIcon = (iconName) => {
    switch (iconName) {
      case 'Compass':
        return Compass;
      case 'Code2':
        return Code2;
      case 'FolderGit2':
        return FolderGit2;
      case 'Trophy':
        return Trophy;
      case 'Rocket':
        return Rocket;
      default:
        return Compass;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Workspace Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand + Student Context */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-sm">
              <Compass className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-base sm:text-lg text-slate-900 truncate">
                  {profile.name}’s Career Compass
                </span>
                <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {profile.stage}
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate">Track: {profile.interest}</p>
            </div>
          </div>

          {/* Right Controls: Readiness Score + Reset Profile */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Career Readiness Progress Pill */}
            <div className="flex items-center gap-2.5 bg-slate-100/90 px-3 py-1.5 rounded-full border border-slate-200/80">
              <div className="relative h-6 w-6 flex items-center justify-center">
                <svg className="h-6 w-6 -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-200"
                    strokeWidth="4"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-emerald-500 transition-all duration-500"
                    strokeDasharray={`${readinessScore}, 100`}
                    strokeWidth="4"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
              </div>
              <div className="text-xs">
                <span className="font-bold text-slate-900">{readinessScore}%</span>
                <span className="hidden sm:inline text-slate-500 ml-1">Momentum</span>
              </div>
            </div>

            <button
              onClick={() => {
                setOnboardingStep(1);
                setView('onboarding');
              }}
              title="Switch student profile or stage"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Switch Profile</span>
            </button>
          </div>
        </div>

        {/* Mobile View Switcher (Roadmap vs Compass AI) */}
        <div className="lg:hidden grid grid-cols-2 border-t border-slate-200 bg-slate-50">
          <button
            onClick={() => setMobileTab('roadmap')}
            className={`py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
              mobileTab === 'roadmap'
                ? 'border-indigo-600 text-indigo-600 bg-white'
                : 'border-transparent text-slate-500'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Step-by-Step Roadmap ({completedTaskIds.length}/{allTasks.length})</span>
          </button>
          <button
            onClick={() => setMobileTab('companion')}
            className={`py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
              mobileTab === 'companion'
                ? 'border-indigo-600 text-indigo-600 bg-white'
                : 'border-transparent text-slate-500'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ask Disha AI Mentor</span>
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="max-w-7xl mx-auto w-full flex-1 px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ====================================================================
            LEFT COLUMN (7 cols): ANTI-OVERWHELM FOCUS + UNIFIED 5-STAGE ROADMAP
           ==================================================================== */}
        <div className={`lg:col-span-7 space-y-6 ${mobileTab === 'companion' ? 'hidden lg:block' : 'block'}`}>
          {/* 1. TODAY'S #1 NEXT STEP (ANTI-OVERWHELM FOCUS CARD) */}
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 text-white p-5 sm:p-6 shadow-md">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold text-indigo-100">
                <Zap className="h-3.5 w-3.5 text-amber-300" />
                Today’s #1 Focus • Anti-Overwhelm Mode
              </span>
              {todaysFocusTask && (
                <span className="text-xs font-medium text-indigo-200">
                  Est. {todaysFocusTask.timeEstimate}
                </span>
              )}
            </div>

            {todaysFocusTask ? (
              <>
                <div className="text-xs uppercase tracking-wider text-indigo-200 font-semibold mb-1">
                  Stage {todaysFocusTask.stageNumber}: {todaysFocusTask.stageTitle}
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white mb-2">
                  {todaysFocusTask.title}
                </h2>
                <p className="text-sm text-indigo-100/90 leading-relaxed mb-5">
                  {todaysFocusTask.description}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => toggleTask(todaysFocusTask.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-sm transition-colors"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Mark Today’s Step Done</span>
                  </button>

                  <button
                    onClick={() =>
                      handleSendMessage(
                        `Help me complete my current step: "${todaysFocusTask.title}". Break it down into a 20-minute micro-plan for me.`
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs sm:text-sm transition-colors"
                  >
                    <Sparkles className="h-4 w-4 text-amber-300" />
                    <span>Guide Me Through This Step</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="py-2">
                <h2 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                  <Award className="h-6 w-6 text-amber-300" />
                  All Core Milestones Completed!
                </h2>
                <p className="text-sm text-indigo-100 mb-4">
                  You’ve built clarity, skills, proof-of-work, and launchpad readiness. Ask Disha AI to generate custom advanced challenges or review your outreach.
                </p>
                <button
                  onClick={() =>
                    handleSendMessage(
                      'I completed all 5 stages on my roadmap! Give me 3 advanced next-level goals for this month.'
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-900 font-bold text-xs sm:text-sm"
                >
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <span>Unlock Next-Level Challenges</span>
                </button>
              </div>
            )}
          </section>

          {/* 2. UNIFIED 5-STAGE STEP-BY-STEP ROADMAP */}
          <section className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <div>
                <h3 className="text-base font-bold text-slate-900">Your Unified Career Path</h3>
                <p className="text-xs text-slate-500">
                  Everything in one sequence—no jumping across dozens of scattered websites.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                {completedTaskIds.length} of {allTasks.length} Done
              </span>
            </div>

            <div className="space-y-3">
              {roadmapStages.map((stage) => {
                const StageIcon = getStageIcon(stage.icon);
                const stageCompletedCount = stage.tasks.filter((t) =>
                  completedTaskIds.includes(t.id)
                ).length;
                const isStageComplete = stageCompletedCount === stage.tasks.length;
                const isExpanded = expandedStageId === stage.id;

                return (
                  <div
                    key={stage.id}
                    className={`rounded-2xl border transition-all bg-white overflow-hidden ${
                      isExpanded
                        ? 'border-indigo-300 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {/* Accordion Header */}
                    <button
                      onClick={() => setExpandedStageId(isExpanded ? null : stage.id)}
                      className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                            isStageComplete
                              ? 'bg-emerald-100 text-emerald-700'
                              : isExpanded
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {isStageComplete ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : (
                            <StageIcon className="h-5 w-5" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                              Stage {stage.number}
                            </span>
                            {isStageComplete && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                                Completed
                              </span>
                            )}
                          </div>
                          <h4 className="font-bold text-slate-900 text-sm sm:text-base truncate">
                            {stage.title}
                          </h4>
                          <p className="text-xs text-slate-500 truncate">{stage.subtitle}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-semibold text-slate-500">
                          {stageCompletedCount}/{stage.tasks.length}
                        </span>
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-slate-400" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {/* Stage Tasks List */}
                    {isExpanded && (
                      <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-slate-100 space-y-3 bg-slate-50/40">
                        {stage.tasks.map((task) => {
                          const done = completedTaskIds.includes(task.id);
                          return (
                            <div
                              key={task.id}
                              className={`p-4 rounded-xl border transition-all ${
                                done
                                  ? 'bg-emerald-50/40 border-emerald-200/80'
                                  : 'bg-white border-slate-200/90'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <button
                                  onClick={() => toggleTask(task.id)}
                                  className="mt-0.5 shrink-0 text-slate-400 hover:text-indigo-600 transition-colors"
                                  aria-label={done ? 'Mark incomplete' : 'Mark complete'}
                                >
                                  {done ? (
                                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                                  ) : (
                                    <Circle className="h-5 w-5" />
                                  )}
                                </button>

                                <div className="flex-1 min-w-0">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h5
                                      className={`text-sm font-bold ${
                                        done ? 'line-through text-slate-400' : 'text-slate-900'
                                      }`}
                                    >
                                      {task.title}
                                    </h5>
                                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                                      ⏱ {task.timeEstimate}
                                    </span>
                                  </div>

                                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                    {task.description}
                                  </p>

                                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                                      <Lightbulb className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                                      {task.resourceHint}
                                    </span>

                                    <button
                                      onClick={() =>
                                        handleSendMessage(
                                          `Can you help me with "${task.title}"? Give me specific Indian platforms, examples, or a quick template I can use right away.`
                                        )
                                      }
                                      className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                                    >
                                      <Sparkles className="h-3 w-3" />
                                      <span>Ask Disha AI</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* ====================================================================
            RIGHT COLUMN (5 cols): PROACTIVE AI CAREER MENTOR ("DISHA AI")
           ==================================================================== */}
        <div
          className={`lg:col-span-5 lg:sticky lg:top-22 flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-[calc(100vh-7.5rem)] min-h-[520px] ${
            mobileTab === 'roadmap' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Mentor Header */}
          <div className="px-4 py-3.5 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  Disha AI Mentor
                  <span className="h-2 w-2 rounded-full bg-emerald-500" title="Active" />
                </h3>
                <p className="text-[11px] text-slate-500">
                  Context-aware guidance for {profile.name}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                const lastModelMsg = [...chatHistory].reverse().find((m) => m.role === 'model');
                if (lastModelMsg) {
                  navigator.clipboard?.writeText(lastModelMsg.text);
                  setCopiedScript(true);
                  setTimeout(() => setCopiedScript(false), 2000);
                }
              }}
              className="text-xs text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-slate-200/60 transition-colors"
              title="Copy latest mentor advice"
            >
              {copiedScript ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Advice</span>
                </>
              )}
            </button>
          </div>

          {/* Chat Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatHistory.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-white text-sm shadow-sm'
                      : 'bg-slate-100/90 border border-slate-200/70 text-slate-800'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <p className="leading-relaxed">{msg.text}</p>
                  ) : (
                    <FormattedMessage text={msg.text} />
                  )}
                </div>
              </div>
            ))}

            {isAiThinking && (
              <div className="flex justify-start">
                <div className="bg-slate-100 border border-slate-200/70 rounded-2xl px-4 py-3 flex items-center gap-2 text-xs font-medium text-slate-600">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-indigo-600" />
                  <span>Thinking through your best next step...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Stage-Specific Quick-Prompt Chips */}
          <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/60">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Quick Clarity Prompts
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {quickPrompts.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  disabled={isAiThinking}
                  className="shrink-0 text-xs px-3 py-1.5 rounded-full bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 hover:border-indigo-300 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask anything: stream choice, project ideas, cold emails..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-100 focus:bg-white border border-transparent focus:border-indigo-400 focus:outline-none text-sm"
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || isAiThinking}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white transition-colors shrink-0"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}