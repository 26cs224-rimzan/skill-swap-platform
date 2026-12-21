import React, { useState } from 'react';
import {
  Compass,
  BookOpen,
  Dna,
  TrendingUp,
  Palette,
  Sparkles,
  Search,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  Code2,
  Database,
  Cpu,
  Layers,
  Lightbulb,
  ExternalLink,
} from 'lucide-react';

interface RoadmapPath {
  id: string;
  title: string;
  targetAudience: string;
  iconName: string;
  badge: string;
  tagline: string;
  weeks: {
    week: string;
    focus: string;
    milestone: string;
    suggestedCourse: string;
    tips: string;
  }[];
}

const BEGINNER_ROADMAPS: RoadmapPath[] = [
  {
    id: 'bio-to-code',
    title: 'Biology & Life Sciences to Computational Bioinformatics',
    targetAudience: 'Biology, Biotech, Pre-Med & Chemistry Students',
    iconName: 'dna',
    badge: 'Popular for Non-CS',
    tagline: 'Transform from wet-lab benchwork to processing gene sequences, FASTA datasets, and genomic pipelines with Python.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Python Basics & Variables',
        milestone: 'Store DNA strings (A, T, C, G) in variables and calculate GC-content percentage.',
        suggestedCourse: 'Python Track (Beginner)',
        tips: 'Think of Python variables as labeled test tubes storing biological data.',
      },
      {
        week: 'Week 2',
        focus: 'Loops & Pattern Matching',
        milestone: 'Write a loop that scans a FASTA file for transcription start codons (ATG).',
        suggestedCourse: 'Python Track (Intermediate)',
        tips: 'Loops repeat identical assays automatically across millions of base pairs.',
      },
      {
        week: 'Week 3',
        focus: 'Data Structures & BioPython',
        milestone: 'Use dictionaries to map nucleotide codons to their corresponding Amino Acids.',
        suggestedCourse: 'Python & AI Track',
        tips: 'Dictionaries work like a genetic code translation lookup chart.',
      },
      {
        week: 'Week 4',
        focus: 'Data Visualizations & SQL',
        milestone: 'Query patient genomic tables in SQL and plot mutation distributions.',
        suggestedCourse: 'SQL & Database Track',
        tips: 'SQL filters clinical cohorts in milliseconds compared to Excel spreadsheets.',
      },
    ],
  },
  {
    id: 'business-to-sql',
    title: 'Business, Economics & Finance to Data Analytics',
    targetAudience: 'Economics, Marketing, Finance & Business Majors',
    iconName: 'chart',
    badge: 'High ROI Career Track',
    tagline: 'Move beyond Excel pivot tables to querying multi-million row SQL databases and financial modeling.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Relational Database Mental Models',
        milestone: 'Understand primary keys, foreign keys, and write SELECT, WHERE, and ORDER BY queries.',
        suggestedCourse: 'SQL & Relational Databases',
        tips: 'Tables are spreadsheets that talk to each other seamlessly without VLOOKUP breakages.',
      },
      {
        week: 'Week 2',
        focus: 'Multi-Table JOINs & Aggregations',
        milestone: 'Calculate quarterly customer lifetime value (LTV) using INNER and LEFT JOINs.',
        suggestedCourse: 'SQL Track (Intermediate)',
        tips: 'GROUP BY replaces pivot table dimensions with clean, reproducible scripts.',
      },
      {
        week: 'Week 3',
        focus: 'Python for Automated Financial Reports',
        milestone: 'Automate weekly revenue summaries into formatted CSVs and PDF exports.',
        suggestedCourse: 'Python Track (Beginner)',
        tips: 'Automate 10 hours of weekly manual reporting with a 20-line Python script.',
      },
      {
        week: 'Week 4',
        focus: 'TypeScript & Interactive Dashboards',
        milestone: 'Build an interactive web-based ROI forecast calculator for stakeholders.',
        suggestedCourse: 'TypeScript Track',
        tips: 'Present live interactive tools rather than static slide decks to executives.',
      },
    ],
  },
  {
    id: 'design-to-frontend',
    title: 'Design & Arts to Interactive Frontend Engineering',
    targetAudience: 'Graphic Design, UX/UI, Fine Arts & Architecture Majors',
    iconName: 'palette',
    badge: 'Creative Tech Track',
    tagline: 'Bring your Figma prototypes to life with production HTML5, Tailwind CSS, and interactive JavaScript.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Semantic HTML & Box Model CSS',
        milestone: 'Code a pixel-perfect, responsive portfolio page from scratch.',
        suggestedCourse: 'HTML & CSS Foundations',
        tips: 'Every web element is a nested rectangular box with padding, border, and margin.',
      },
      {
        week: 'Week 2',
        focus: 'Flexbox, Grid & Modern Styling',
        milestone: 'Build complex responsive navigation bars and bento-grid showcase cards.',
        suggestedCourse: 'HTML & CSS Track',
        tips: 'Flexbox handles 1-dimensional toolbars, CSS Grid rules 2-dimensional layouts.',
      },
      {
        week: 'Week 3',
        focus: 'JavaScript DOM & Micro-interactions',
        milestone: 'Implement dark mode toggles, modal dialogs, and smooth scroll animations.',
        suggestedCourse: 'JavaScript Fundamentals',
        tips: 'JavaScript is the nervous system that gives your static CSS visuals interactive behavior.',
      },
      {
        week: 'Week 4',
        focus: 'Component Architecture & TypeScript',
        milestone: 'Build reusable UI design systems with typed properties and state hooks.',
        suggestedCourse: 'TypeScript & Component Track',
        tips: 'Typed components ensure design tokens and variants are strictly enforced across apps.',
      },
    ],
  },
];

interface JargonTerm {
  term: string;
  field: string;
  simpleDefinition: string;
  realWorldAnalogy: string;
}

const JARGON_TERMS: JargonTerm[] = [
  {
    term: 'Variable',
    field: 'Core Programming',
    simpleDefinition: 'A named storage container in memory holding a specific value (like text or a number).',
    realWorldAnalogy: 'Like a labeled cardboard box on your shelf. You can replace what is inside without changing the label on the box.',
  },
  {
    term: 'Function',
    field: 'Core Programming',
    simpleDefinition: 'A reusable recipe of instructions that takes inputs, processes them, and returns an output.',
    realWorldAnalogy: 'Like a blender recipe: You toss in fruit (inputs), press blend, and get a smoothie (output).',
  },
  {
    term: 'API (Application Programming Interface)',
    field: 'Web & Systems',
    simpleDefinition: 'A secure messenger allowing two different software programs to exchange data.',
    realWorldAnalogy: 'Like a restaurant waiter: Takes your order to the kitchen and delivers food back to your table.',
  },
  {
    term: 'Loop (for / while)',
    field: 'Control Flow',
    simpleDefinition: 'A command that repeats a block of code until a specific condition is met.',
    realWorldAnalogy: 'Like a conveyor belt inspector checking every apple until the crate is completely filled.',
  },
  {
    term: 'Database & SQL',
    field: 'Data & Storage',
    simpleDefinition: 'An organized digital filing cabinet optimized for lightning-fast search and relationships.',
    realWorldAnalogy: 'Like a university library catalog with instant cross-referencing across authors, books, and checkout dates.',
  },
  {
    term: 'Frontend vs Backend',
    field: 'Web Architecture',
    simpleDefinition: 'Frontend is what users see and touch in their browser; Backend is the behind-the-scenes server engine.',
    realWorldAnalogy: 'Frontend is the car dashboard, steering wheel, and speedometer; Backend is the engine and fuel injection.',
  },
  {
    term: 'Git & Version Control',
    field: 'Software Engineering',
    simpleDefinition: 'A time machine for your codebase that records every snapshot and branch of changes.',
    realWorldAnalogy: 'Like save checkpoints in a video game with infinite undo if you make a mistake.',
  },
  {
    term: 'Algorithm',
    field: 'Computer Science',
    simpleDefinition: 'A step-by-step mathematical procedure for solving a particular computational problem.',
    realWorldAnalogy: 'Like Google Maps calculating the shortest driving route avoiding traffic jams and tolls.',
  },
];

interface GuidelinesPortalProps {
  onSelectCourse?: (trackId: string) => void;
}

export const GuidelinesPortal: React.FC<GuidelinesPortalProps> = ({ onSelectCourse }) => {
  const [selectedRoadmap, setSelectedRoadmap] = useState<RoadmapPath>(BEGINNER_ROADMAPS[0]);
  const [searchJargon, setSearchJargon] = useState('');
  const [activeTab, setActiveTab] = useState<'roadmaps' | 'jargon' | 'finder'>('roadmaps');

  // Smart Path Finder wizard state
  const [userBackground, setUserBackground] = useState('Biology / Pre-Med');
  const [userPrimaryGoal, setUserPrimaryGoal] = useState('Process lab data and build computational research workflows');
  const [wizardRecommendation, setWizardRecommendation] = useState<string | null>(null);

  const handleRunFinder = () => {
    if (userBackground.includes('Biology')) {
      setWizardRecommendation('Recommended: Python & AI Track (Bioinformatics) + SQL Track for Clinical Trials');
    } else if (userBackground.includes('Business') || userBackground.includes('Finance')) {
      setWizardRecommendation('Recommended: SQL & Relational Databases + Python for Automated Analytics');
    } else if (userBackground.includes('Design')) {
      setWizardRecommendation('Recommended: HTML & CSS Web Track + TypeScript UI Foundations');
    } else {
      setWizardRecommendation('Recommended: Python Track (Beginner) — The best universal starting point for zero-coders');
    }
  };

  const filteredJargon = JARGON_TERMS.filter(
    (j) =>
      j.term.toLowerCase().includes(searchJargon.toLowerCase()) ||
      j.simpleDefinition.toLowerCase().includes(searchJargon.toLowerCase()) ||
      j.field.toLowerCase().includes(searchJargon.toLowerCase())
  );

  return (
    <div id="guidelines-portal" className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo-600/10 via-purple-600/10 to-pink-600/10 border border-indigo-200 dark:border-indigo-900/40 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/80 border border-indigo-300 dark:border-indigo-800 text-indigo-800 dark:text-indigo-300 text-xs font-bold">
              <Compass size={14} className="text-indigo-500" />
              <span>Absolute Beginner Starting Guidelines & Roadmaps</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-slate-900 dark:text-white">
              Zero-Coding Student Jumpstart Center
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Never written a single line of code? Coming from Biology, Business, Literature, or Arts? Here are customized week-by-week learning roadmaps, plain-English jargon explanations, and automated learning paths.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('roadmaps')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'roadmaps' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Curated Roadmaps
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('jargon')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'jargon' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Jargon Buster
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('finder')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'finder' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Smart Path Finder
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: CURATED ROADMAPS */}
      {activeTab === 'roadmaps' && (
        <div className="space-y-6">
          {/* Roadmap Selector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BEGINNER_ROADMAPS.map((r) => {
              const isSelected = selectedRoadmap.id === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRoadmap(r)}
                  className={`p-5 rounded-3xl border-2 text-left transition-all cursor-pointer space-y-3 ${
                    isSelected
                      ? 'border-indigo-600 bg-white dark:bg-slate-900 shadow-lg shadow-indigo-500/10'
                      : 'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold">
                      {r.badge}
                    </span>
                    {r.iconName === 'dna' && <Dna className="text-pink-500" size={20} />}
                    {r.iconName === 'chart' && <TrendingUp className="text-emerald-500" size={20} />}
                    {r.iconName === 'palette' && <Palette className="text-indigo-500" size={20} />}
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{r.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{r.targetAudience}</p>
                </button>
              );
            })}
          </div>

          {/* Active Roadmap Timeline Detail */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4 space-y-1">
              <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white">
                {selectedRoadmap.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{selectedRoadmap.tagline}</p>
            </div>

            {/* 4-Week Step by Step Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedRoadmap.weeks.map((w, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-bold text-xs">
                      {w.week}
                    </span>
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {w.suggestedCourse}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{w.focus}</h4>

                  <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                    <p>
                      <strong>Milestone:</strong> {w.milestone}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
                    <Lightbulb size={14} className="text-amber-500 shrink-0 mt-0.5" />
                    <span>{w.tips}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PLAIN-ENGLISH JARGON BUSTER */}
      {activeTab === 'jargon' && (
        <div className="space-y-6">
          {/* Search bar */}
          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search concepts (e.g., Variable, API, Database, Git)..."
              value={searchJargon}
              onChange={(e) => setSearchJargon(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredJargon.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">{item.term}</h4>
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-bold">
                    {item.field}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.simpleDefinition}
                </p>

                <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 text-xs text-indigo-950 dark:text-indigo-200 space-y-1">
                  <span className="font-bold flex items-center gap-1 text-indigo-700 dark:text-indigo-300">
                    <Sparkles size={13} /> Real-World Analogy:
                  </span>
                  <p>{item.realWorldAnalogy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SMART PATH FINDER WIZARD */}
      {activeTab === 'finder' && (
        <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
          <div className="space-y-1 text-center">
            <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white">
              Smart Academic Path Finder Wizard
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Answer 2 quick questions to get an automated track recommendation tailored to your major.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-200">What is your current field of study?</label>
              <select
                value={userBackground}
                onChange={(e) => setUserBackground(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium"
              >
                <option value="Biology / Pre-Med">Biology / Pre-Med / Biotechnology</option>
                <option value="Business / Economics / Finance">Business / Economics / Finance</option>
                <option value="Graphic Design / Fine Arts">Graphic Design / Fine Arts / Architecture</option>
                <option value="Humanities / Literature / Languages">Humanities / Literature / Languages</option>
                <option value="Mechanical / Civil Engineering">Mechanical / Civil Engineering</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-200">What is your primary learning goal?</label>
              <select
                value={userPrimaryGoal}
                onChange={(e) => setUserPrimaryGoal(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium"
              >
                <option value="Process lab data and build computational research workflows">
                  Process scientific research & genomic lab datasets
                </option>
                <option value="Automate business spreadsheets & query SQL customer databases">
                  Automate business spreadsheets & query SQL customer databases
                </option>
                <option value="Build interactive websites and portfolio web apps">
                  Build interactive websites and portfolio web apps
                </option>
                <option value="Understand AI prompts, scripts, and software logic from scratch">
                  Understand AI prompts, scripts, and software logic from scratch
                </option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleRunFinder}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold shadow-md shadow-indigo-500/20 transition-all cursor-pointer"
            >
              Generate Tailored Learning Path
            </button>

            {wizardRecommendation && (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 space-y-2 animate-fadeIn">
                <span className="font-bold flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 size={16} /> Recommended Roadmap:
                </span>
                <p className="font-medium text-xs">{wizardRecommendation}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
