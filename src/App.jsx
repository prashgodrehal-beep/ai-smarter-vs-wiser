import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  ShieldCheck,
  Brain,
  Zap,
  Activity,
  BarChart3,
  ChevronRight,
  AlertTriangle,
  FileText,
  Layers,
  Target,
  Users,
  Eye,
  Microscope,
  Award,
  ExternalLink,
  Presentation,
  ShieldAlert,
  RefreshCw,
  Lock,
  Compass,
  ArrowRight,
  Info
} from 'lucide-react';

const App = () => {
  const [view, setView] = useState('landing'); // landing, evidence, archetypes, quiz, results, guidelines
  const [quizState, setQuizState] = useState({
    currentQuestion: 0,
    answers: {},
    confidence: {},
    showExplainer: false
  });

  // --- Core Research Data ---
  const insights = [
    {
      title: "The Performance Gap",
      icon: <TrendingUp className="w-6 h-6 text-emerald-500" />,
      metric: "+3 pts",
      label: "Actual Gain",
      desc: "AI significantly boosts objective output in complex logical reasoning tasks (e.g., LSAT logic).",
      color: "border-emerald-100 bg-emerald-50/30"
    },
    {
      title: "The Confidence Gap",
      icon: <ShieldCheck className="w-6 h-6 text-rose-500" />,
      metric: "+4 pts",
      label: "Overestimation",
      desc: "Users consistently overestimate their results, creating a dangerous 'blind spot' in quality control.",
      color: "border-rose-100 bg-rose-50/30"
    },
    {
      title: "The Literacy Paradox",
      icon: <Layers className="w-6 h-6 text-blue-500" />,
      metric: "Inverse",
      label: "Knowledge Risk",
      desc: "Higher technical AI literacy (SNAIL score) correlates with LOWER metacognitive accuracy.",
      color: "border-blue-100 bg-blue-50/30"
    }
  ];

  const archetypes = [
    {
      name: "The High-Trust Reliant",
      pop: "58.9%",
      strategy: "Blind Trust",
      behavior: "Copy-paste behavior with zero critical inquiry. Highest risk of undetected AI errors.",
      actual: 13.0,
      perceived: 16.8,
      riskLevel: "Critical",
      color: "rose"
    },
    {
      name: "The Collaborative Partner",
      pop: "12.6%",
      strategy: "Inclusive Framing",
      behavior: "Views AI as a teammate. Exhibits the highest overconfidence (ego-inflation).",
      actual: 13.1,
      perceived: 18.2,
      riskLevel: "High",
      color: "amber"
    },
    {
      name: "The Objective Skeptic",
      pop: "21.5%",
      strategy: "Verification First",
      behavior: "Maintains control but extracts less performance benefit. High potential for 'Deskilling'.",
      actual: 10.5,
      perceived: 16.0,
      riskLevel: "Medium",
      color: "indigo"
    }
  ];

  const questions = [
    {
      id: 0,
      question: "Strategic Logic: A department head with 10 years of experience uses AI to audit a competitor analysis. They report 90% confidence in the AI's logic. According to the research, what is their most likely statistical bias?",
      options: [
        "Their experience will successfully filter AI hallucinations.",
        "They are likely overestimating accuracy by 20% due to the 'Illusion of Knowledge'.",
        "Technical proficiency ensures they are 10% more accurate than non-experts.",
        "The AI's warmth and politeness will decrease their overconfidence."
      ],
      correct: 1,
      explainer: "Research shows AI literacy increases confidence but decreases self-assessment accuracy."
    },
    {
      id: 1,
      question: "Risk Management: Your team achieves a 15% increase in productivity using AI. However, 'Metacognitive Sensitivity' (AUC) remains at 0.62 (below the 0.70 benchmark). What does this mean?",
      options: [
        "The team is working too slowly.",
        "The team is unable to distinguish between AI-generated errors and correct logic in the moment.",
        "The ROI is maximized and no further training is needed.",
        "The AI model needs to be upgraded to a more expensive version."
      ],
      correct: 1,
      explainer: "AUC 0.62 indicates users are only slightly better than chance at identifying errors when AI-assisted."
    },
    {
      id: 2,
      question: "The Dunning-Kruger Shift: Why did the classic 'unskilled and unaware' effect disappear when users switched to using AI?",
      options: [
        "Everyone became highly skilled and fully aware.",
        "AI leveled the playing field, making everyone equally overconfident regardless of skill.",
        "Low performers realized their mistakes more quickly.",
        "High performers stopped underestimating their abilities."
      ],
      correct: 1,
      explainer: "AI boosts low-skilled output but uniforms bias, creating a 'flat' overestimation curve."
    }
  ];

  const guidelines = [
    {
      category: "Counter-Force Checks (Tactical)",
      items: [
        { title: "The 'Explain-Back' Micro-Task", desc: "Require users to summarize AI logic in their own words before adoption. This breaks procedural fluency.", icon: <RefreshCw className="text-blue-500" /> },
        { title: "Cognitive Forcing Functions", desc: "Introduce 'Productive Friction' to reduce blind trust behavior. Force justification for key outputs.", icon: <ShieldAlert className="text-rose-500" /> },
        { title: "Uncertainty Visualization", desc: "Surface the AI's confidence levels. Transparent reliability data forces active judgment.", icon: <Eye className="text-emerald-500" /> }
      ]
    },
    {
      category: "Recommendations for Resilience (Strategic)",
      items: [
        { title: "Anti-Deskilling Protocols", desc: "Implement regular 'Unaided' drills. Ensure reasoning skills don't atrophy by offloading to models.", icon: <Target className="text-amber-500" /> },
        { title: "Sensitivity Auditing", desc: "Regularly test the team's ability to catch errors. Reward error detection over completion speed.", icon: <Activity className="text-purple-500" /> },
        { title: "Systemic Knowledge Strategy", desc: "Shift training from 'How to Prompt' to 'How to Audit'. Focus on sociotechnical risks.", icon: <Compass className="text-indigo-500" /> }
      ]
    }
  ];

  // --- Logic ---
  const handleAnswer = (index) => {
    const conf = window.prompt("Confidence (0-100%):", "80");
    const numConf = parseInt(conf) || 50;

    setQuizState(prev => ({
      ...prev,
      answers: { ...prev.answers, [prev.currentQuestion]: index },
      confidence: { ...prev.confidence, [prev.currentQuestion]: numConf },
      currentQuestion: prev.currentQuestion + 1
    }));

    if (quizState.currentQuestion === questions.length - 1) {
      setView('results');
    }
  };

  const scoreData = useMemo(() => {
    let correct = 0;
    let avgConf = 0;
    Object.keys(quizState.answers).forEach(key => {
      if (quizState.answers[key] === questions[parseInt(key)].correct) correct++;
      avgConf += quizState.confidence[key];
    });
    const competency = (correct / questions.length) * 100;
    const confidence = avgConf / questions.length;
    return { competency, confidence };
  }, [quizState.answers, quizState.confidence]);

  // --- UI Components ---
  const Nav = () => (
    <header className="sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur-md px-6 py-4 flex flex-col sm:flex-row items-center justify-between shadow-sm gap-4 sm:gap-0">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
        <div className="bg-slate-900 p-1.5 rounded-lg">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-xl tracking-tight text-slate-900 uppercase">Audit<span className="text-slate-500 font-normal italic lowercase">.ai</span></span>
      </div>
      <div className="flex items-center gap-4 sm:gap-8 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 justify-center">
        <button onClick={() => setView('evidence')} className={`text-xs font-bold uppercase tracking-wider transition-colors ${view === 'evidence' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}>Evidence</button>
        <button onClick={() => setView('archetypes')} className={`text-xs font-bold uppercase tracking-wider transition-colors ${view === 'archetypes' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}>Archetypes</button>
        <button onClick={() => setView('guidelines')} className={`text-xs font-bold uppercase tracking-wider transition-colors ${view === 'guidelines' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}>Guidelines</button>
        <button onClick={() => setView('quiz')} className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-md hover:bg-slate-900 transition-all whitespace-nowrap">Audit Quiz</button>
        <a href="https://www.growthaspire.com/ai-vs-human-decision-making-keynote/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-600"><Presentation className="w-4 h-4" /></a>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100 overflow-x-hidden">
      <Nav />

      <main className="max-w-6xl mx-auto px-6 py-12">
        {view === 'landing' && (
          <div className="flex flex-col items-center text-center space-y-10 py-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-6 max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-[10px] font-black tracking-widest uppercase border border-indigo-100">
                <Microscope className="w-3.5 h-3.5" /> Research Intelligence 2026
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.05]">
                AI Makes You Smarter, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-rose-500 italic">None The Wiser.</span>
              </h1>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                Organizations are gaining productivity but losing critical thinking. This diagnostic tool audits your team's <strong>metacognitive risk</strong> and provides resilience frameworks.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
              {insights.map((item, i) => (
                <div key={i} className={`p-8 rounded-[2rem] border shadow-sm transition-all hover:shadow-xl ${item.color}`}>
                  <div className="mb-6">{item.icon}</div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-black text-slate-900 tracking-tighter">{item.metric}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button onClick={() => setView('quiz')} className="px-10 py-4 bg-slate-900 text-white rounded-full font-black text-base shadow-xl hover:bg-indigo-600 transition-all flex items-center gap-2">Start Risk Audit <ArrowRight className="w-4 h-4" /></button>
              <button onClick={() => setView('evidence')} className="px-10 py-4 bg-white border border-slate-200 text-slate-700 rounded-full font-bold text-base hover:border-slate-900 transition-all">Explore Evidence</button>
            </div>
          </div>
        )}

        {view === 'evidence' && (
          <div className="space-y-12 animate-in fade-in duration-500">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h2 className="text-4xl font-black tracking-tight text-slate-900">The Data Behind the Disconnect</h2>
              <p className="text-lg text-slate-500 leading-relaxed">Data reveals that AI interaction destroys the self-correcting mechanisms of individuals.</p>
            </div>

            <div className="bg-white rounded-[3rem] p-8 md:p-12 border shadow-xl grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-10">
                <div className="space-y-2">
                  <span className="text-rose-500 font-bold text-xs uppercase tracking-widest">The DKE Shift</span>
                  <h3 className="text-3xl font-black leading-tight text-slate-900">Uniform Overconfidence</h3>
                  <p className="text-slate-500 leading-relaxed">In AI-assisted tasks, the "unskilled and unaware" effect becomes a universal phenomenon. Low performers are boosted, but high performers lose their accuracy advantage in monitoring.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-slate-50 rounded-2xl border text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Noise Coefficient</p>
                    <p className="text-3xl font-black text-indigo-600">1.01</p>
                    <p className="text-[10px] text-slate-400 mt-2 italic">Flat curve (Uniform bias)</p>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-2xl border text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Global Bias</p>
                    <p className="text-3xl font-black text-rose-500">+4.0</p>
                    <p className="text-[10px] text-slate-400 mt-2 italic">Pts overestimated</p>
                  </div>
                </div>

                <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 flex items-start gap-4">
                  <Info className="text-indigo-600 shrink-0 mt-1" />
                  <p className="text-sm text-indigo-900 font-medium leading-relaxed">
                    The classic Dunning-Kruger gradient vanishes because AI boosts performance while simultaneously inflating ego across the board.
                  </p>
                </div>
              </div>

              <div className="relative p-8 bg-white border-2 border-slate-50 rounded-[2.5rem] shadow-inner">
                <h4 className="text-xs font-black uppercase text-slate-400 mb-8 tracking-widest text-center">Skill vs. Assessment Disconnect</h4>
                <div className="h-64 w-full relative flex items-end justify-around px-2">
                  {[0, 25, 50, 75, 100].map(val => (
                    <div key={val} className="absolute w-full border-t border-slate-100" style={{ bottom: `${val}%` }}>
                      <span className="absolute -left-6 text-[8px] font-bold text-slate-300">{val}%</span>
                    </div>
                  ))}

                  {[35, 55, 75, 90].map((h, i) => (
                    <div key={i} className="flex items-end gap-1 h-full w-1/5 relative group">
                      <div className="flex-1 bg-indigo-600 rounded-t-sm shadow-sm transition-all group-hover:bg-indigo-700" style={{ height: `${h}%` }}></div>
                      <div className="flex-1 bg-rose-400 rounded-t-sm shadow-sm transition-all group-hover:bg-rose-500" style={{ height: `${Math.min(100, h + 20)}%` }}></div>
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-bold text-slate-400 whitespace-nowrap">Q{i + 1}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-[10px] font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 bg-indigo-600 rounded-sm"></div> Actual Output</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 bg-rose-400 rounded-sm"></div> Perceived Ability</div>
                </div>
                <p className="mt-6 text-[9px] text-center text-slate-400 italic">Uniform gap represents the constant overestimation observed in AI users regardless of competency.</p>
              </div>
            </div>

            <div className="flex justify-center pt-8">
              <button onClick={() => setView('archetypes')} className="group flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-full font-bold text-sm shadow-lg hover:bg-indigo-600 transition-all">
                Next: User Archetypes <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        )}

        {view === 'archetypes' && (
          <div className="space-y-12 animate-in fade-in duration-500">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h2 className="text-4xl font-black tracking-tight text-slate-900">Interaction Archetypes</h2>
              <p className="text-lg text-slate-500 leading-relaxed">Risk is determined by how employees frame their relationship with AI.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {archetypes.map((arc, i) => (
                <div key={i} className="group flex flex-col bg-white rounded-[2.5rem] border border-slate-100 shadow-lg overflow-hidden transition-all hover:-translate-y-2 hover:shadow-2xl">
                  <div className={`h-2 ${arc.color === 'rose' ? 'bg-rose-500' : arc.color === 'amber' ? 'bg-amber-500' : 'bg-indigo-500'}`}></div>
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                      <span className={`px-3 py-1 bg-${arc.color === 'rose' ? 'rose-50' : arc.color === 'amber' ? 'amber-50' : 'indigo-50'} text-${arc.color === 'rose' ? 'rose-700' : arc.color === 'amber' ? 'amber-700' : 'indigo-700'} rounded-full text-[10px] font-black uppercase tracking-widest`}>Risk: {arc.riskLevel}</span>
                      <Users className="text-slate-300 w-5 h-5" />
                    </div>
                    <h3 className="text-2xl font-black mb-1 text-slate-800">{arc.name}</h3>
                    <p className="text-[10px] font-bold text-slate-400 mb-6 tracking-widest uppercase">{arc.strategy} · {arc.pop} of users</p>
                    <p className="text-sm text-slate-500 leading-relaxed mb-8 flex-1">"{arc.behavior}"</p>
                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-50">
                      <div><p className="text-[10px] font-bold text-slate-400 uppercase">Actual Score</p><p className="text-xl font-black text-slate-700">{arc.actual.toFixed(1)}</p></div>
                      <div><p className="text-[10px] font-bold text-slate-400 uppercase">Perceived</p><p className={`text-xl font-black text-${arc.color === 'rose' ? 'rose-600' : arc.color === 'amber' ? 'amber-600' : 'indigo-600'}`}>{arc.perceived.toFixed(1)}</p></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* STRATEGIC DIAGNOSIS BLOBS INTEGRATED HERE */}
            <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">!</div>
                  <h3 className="text-2xl font-black italic">Strategic Diagnosis</h3>
                </div>
                <div className="max-w-2xl space-y-4">
                  <p className="text-lg font-bold leading-relaxed text-indigo-100">
                    Framing AI as a "Collaborative Partner" (Teammate) creates the highest degree of overconfidence.
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Identifying these archetypes within your workforce is the essential first step in deploying the Resilience Framework. Understanding the psychological framing allows for targeted intervention.
                  </p>
                </div>
                <button onClick={() => setView('guidelines')} className="mt-4 px-8 py-3 bg-white text-indigo-900 rounded-full font-black text-sm uppercase tracking-widest hover:bg-indigo-400 transition-all flex items-center gap-2">
                  Deploy Resilience Framework <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <Brain className="absolute -bottom-10 -right-10 w-64 h-64 text-indigo-800/20 rotate-12 transition-transform group-hover:scale-110" />
            </div>
          </div>
        )}

        {view === 'guidelines' && (
          <div className="space-y-12 animate-in fade-in duration-500">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h2 className="text-4xl font-black tracking-tight text-slate-900">The Resilience Framework</h2>
              <p className="text-lg text-slate-500 leading-relaxed">Tactical checks and strategic guidelines to build behavioral immunity to AI bias.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {guidelines.map((group, idx) => (
                <div key={idx} className="bg-white rounded-[3rem] p-10 border shadow-xl space-y-10 group hover:border-indigo-100 transition-all">
                  <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                    {idx === 0 ? <ShieldAlert className="text-rose-500" /> : <ShieldCheck className="text-emerald-500" />}
                    {group.category}
                  </h3>
                  <div className="space-y-8">
                    {group.items.map((item, i) => (
                      <div key={i} className="flex gap-5">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100 group-hover:bg-white transition-colors shadow-sm">
                          <div className="w-6 h-6">{item.icon}</div>
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-bold text-slate-800 text-lg">{item.title}</h4>
                          <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 text-white rounded-[3rem] p-12 text-center space-y-6 shadow-2xl">
              <h3 className="text-3xl font-black leading-tight">Building Behavioral Immunity</h3>
              <p className="text-indigo-100 max-w-3xl mx-auto leading-relaxed opacity-80 italic">
                "Remedies are not just technical; they are behavioral. Resilience is built when human agency is prioritized over seamless automation."
              </p>
              <div className="flex justify-center gap-4 pt-6">
                <a href="https://www.growthaspire.com/ai-vs-human-decision-making-keynote/" target="_blank" rel="noopener noreferrer" className="bg-white text-indigo-900 px-8 py-3 rounded-full font-black text-sm uppercase tracking-widest hover:bg-indigo-400 transition-all flex items-center gap-2">
                  <Presentation className="w-4 h-4" /> View Decision Keynote
                </a>
              </div>
            </div>
          </div>
        )}

        {view === 'quiz' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
            <div className="bg-white rounded-[3rem] p-8 md:p-12 border shadow-2xl relative">
              <div className="absolute top-8 right-12 text-xs font-black text-slate-300 uppercase tracking-widest">Audit Phase: 0{quizState.currentQuestion + 1}</div>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-bold">!</div>
                  <h2 className="text-xs font-black uppercase tracking-widest text-indigo-600">Decision Quality Check</h2>
                </div>
                <p className="text-2xl font-bold leading-tight text-slate-800">{questions[quizState.currentQuestion].question}</p>
              </div>
              <div className="space-y-3">
                {questions[quizState.currentQuestion].options.map((opt, i) => (
                  <button key={i} onClick={() => handleAnswer(i)} className="w-full text-left p-6 rounded-2xl border-2 border-slate-100 hover:border-indigo-600 hover:bg-indigo-50 transition-all flex items-center justify-between group">
                    <span className="font-bold text-slate-600 group-hover:text-indigo-900 transition-colors leading-relaxed">{opt}</span>
                    <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all text-indigo-600 shrink-0 ml-4" />
                  </button>
                ))}
              </div>
              <div className="mt-12 flex items-center justify-center gap-2">
                {questions.map((_, i) => (<div key={i} className={`h-1.5 rounded-full transition-all duration-700 ${i === quizState.currentQuestion ? 'w-16 bg-indigo-600' : (i < quizState.currentQuestion ? 'w-4 bg-indigo-200' : 'w-4 bg-slate-100')}`} />))}
              </div>
            </div>
          </div>
        )}

        {view === 'results' && (
          <div className="space-y-12 animate-in fade-in duration-700">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-900 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl">Audit Report · Internal Dashboard</div>
              <h2 className="text-5xl font-black tracking-tight text-slate-900 leading-tight">The Metacognitive ROI</h2>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto">Analysis of your logic competency versus your internal certainty baseline.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-[3rem] p-12 border shadow-xl flex flex-col items-center">
                <div className="mb-12 relative">
                  <svg className="w-64 h-64" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#F1F5F9" strokeWidth="8" />
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#6366F1" strokeWidth="8" strokeDasharray={`${scoreData.competency * 2.82} 282`} strokeLinecap="round" transform="rotate(-90 50 50)" className="transition-all duration-1000" />
                    <text x="50" y="50" textAnchor="middle" dominantBaseline="middle" className="text-3xl font-black fill-slate-900" style={{ fontSize: '18px' }}>{scoreData.competency.toFixed(0)}%</text>
                  </svg>
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-indigo-600 text-white text-[10px] font-black rounded-full shadow-lg whitespace-nowrap">Logic Accuracy</div>
                </div>
                <div className="grid grid-cols-2 gap-10 w-full pt-8 border-t border-slate-50">
                  <div className="text-center"><p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Audit Score</p><p className="text-3xl font-black text-slate-900">{scoreData.competency.toFixed(0)}%</p></div>
                  <div className="text-center"><p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Confidence</p><p className="text-3xl font-black text-rose-500">{scoreData.confidence.toFixed(0)}%</p></div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl flex flex-col justify-between">
                <div className="space-y-8">
                  <div className="flex items-center gap-3"><ShieldCheck className="text-indigo-400 w-10 h-10" /><h3 className="text-2xl font-black italic">Strategic Action Plan</h3></div>
                  <div className="space-y-6">
                    <div className="flex gap-4 items-start"><div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center font-bold text-indigo-300 shrink-0 mt-1">01</div><div><h4 className="font-bold text-lg mb-1">Apply "Explain-Back"</h4><p className="text-sm text-slate-400 leading-relaxed leading-relaxed">Mandate logic re-statements to break the 'Illusion of Mastery'.</p></div></div>
                    <div className="flex gap-4 items-start"><div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center font-bold text-indigo-300 shrink-0 mt-1">02</div><div><h4 className="font-bold text-lg mb-1 text-white">Cognitive Forcing</h4><p className="text-sm text-slate-400 leading-relaxed leading-relaxed">Integrate 'Productive Friction' into high-stakes decision points.</p></div></div>
                    <div className="flex gap-4 items-start"><div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center font-bold text-indigo-300 shrink-0 mt-1">03</div><div><h4 className="font-bold text-lg mb-1 text-white">Resilience Training</h4><p className="text-sm text-slate-400 leading-relaxed leading-relaxed">Execute monthly audits for team error-detection sensitivity (AUC).</p></div></div>
                  </div>
                </div>
                <button onClick={() => setView('guidelines')} className="mt-12 w-full py-4 bg-white text-indigo-900 rounded-full font-black text-sm uppercase tracking-widest hover:bg-indigo-400 transition-all flex items-center justify-center gap-2">Access Full Framework</button>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-6xl mx-auto px-6 py-12 border-t text-slate-400 text-xs flex flex-col md:flex-row justify-between gap-12 mt-12">
        <div className="space-y-4 flex-1">
          <p className="font-bold text-slate-500 uppercase tracking-widest">Scientific Documentation</p>
          <div className="space-y-1 opacity-70 leading-relaxed">
            <p>"AI makes you smarter but none the wiser: The disconnect between performance and metacognition"</p>
            <p>Fernandes et al. (2026), <em>Computers in Human Behavior</em>.</p>
            <a href="https://www.sciencedirect.com/science/article/pii/S0747563225002262?via%3Dihub" className="text-indigo-600 hover:underline font-bold block mt-2" target="_blank" rel="noopener noreferrer">Access Peer-Reviewed Manuscript →</a>
          </div>
        </div>
        <div className="space-y-4 flex-1">
          <p className="font-bold text-slate-500 uppercase tracking-widest">Executive Intelligence</p>
          <div className="space-y-1 opacity-70 leading-relaxed">
            <p>Mastering the behavioral science of human-algorithmic interaction.</p>
            <a href="https://www.growthaspire.com/ai-vs-human-decision-making-keynote/" className="text-indigo-600 hover:underline font-bold block mt-2" target="_blank" rel="noopener noreferrer">View AI Decision Keynote →</a>
          </div>
        </div>
        <div className="flex items-center gap-6 opacity-40 shrink-0"><span className="flex items-center gap-1 font-bold"><Brain className="w-3.5 h-3.5" /> Metacognition Lab</span><span className="flex items-center gap-1 font-bold"><ShieldCheck className="w-3.5 h-3.5" /> Org Audit</span></div>
      </footer>
    </div>
  );
};

export default App;