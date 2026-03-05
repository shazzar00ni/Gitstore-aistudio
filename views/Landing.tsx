
import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  ShieldCheck, 
  BrainCircuit, 
  Users, 
  ArrowRight, 
  Github, 
  Star, 
  CheckCircle, 
  Globe, 
  Lock, 
  MousePointer2,
  Sparkles,
  Loader2
} from 'lucide-react';

interface LandingProps {
  onEnter: () => void;
}

const Landing: React.FC<LandingProps> = ({ onEnter }) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    // Simulate API call for waitlist
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  // Automatically redirect after a short delay on successful signup
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        onEnter();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [submitted, onEnter]);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-indigo-500/30 overflow-x-hidden">
      {/* Dynamic Background Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-purple-600/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-500/20">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tight text-white italic">GitStore</span>
        </div>
        <div className="hidden md:flex items-center gap-10">
          <a href="#features" className="text-sm font-semibold text-slate-400 hover:text-white transition-all uppercase tracking-widest">Features</a>
          <a href="#intelligence" className="text-sm font-semibold text-slate-400 hover:text-white transition-all uppercase tracking-widest">Intelligence</a>
          <button 
            onClick={onEnter}
            className="px-6 py-2.5 text-sm font-bold text-white bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl backdrop-blur-md transition-all active:scale-95"
          >
            Preview Dashboard
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-10 animate-in fade-in slide-in-from-top-4 duration-700">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-black text-indigo-300 uppercase tracking-[0.2em]">Next-Gen Code Intelligence</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-10 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            Stop Storing Code. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-emerald-400">Start Predicting It.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed font-medium animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            The world's first proactive repository platform. Predict merge conflicts, automate security, and code together in real-time.
          </p>

          <div className="flex flex-col items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
            {!submitted ? (
              <div className="w-full max-w-lg group">
                <form onSubmit={handleSubmit} className="relative flex p-2 bg-white/5 border border-white/10 rounded-[2rem] focus-within:border-indigo-500/50 focus-within:ring-4 focus-within:ring-indigo-500/20 transition-all backdrop-blur-xl">
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email..."
                    required
                    className="flex-1 px-6 py-4 text-lg bg-transparent border-none outline-none text-white placeholder-slate-500"
                  />
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white rounded-[1.6rem] text-sm font-black shadow-2xl shadow-indigo-600/30 transition-all active:scale-95 flex items-center gap-2"
                  >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                    JOIN WAITLIST
                  </button>
                </form>
                <p className="mt-4 text-xs text-slate-500 font-bold uppercase tracking-widest">Limited alpha spots available • No credit card required</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/50 mb-2">
                  <CheckCircle className="w-10 h-10 text-emerald-400" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-black text-white mb-2 tracking-tight">You're in the inner circle.</h3>
                  <p className="text-slate-400 font-medium">Redirecting you to the intelligence dashboard...</p>
                </div>
                <div className="mt-4 h-1 w-48 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 animate-progress"></div>
                </div>
              </div>
            )}
          </div>
          
          <div className="mt-20 pt-10 border-t border-white/5 flex flex-wrap items-center justify-center gap-12 text-slate-500 font-bold uppercase tracking-widest text-[10px] animate-in fade-in duration-1000 delay-500">
             <div className="flex items-center gap-3 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default"><Github className="w-5 h-5" /> GITHUB SYNC</div>
             <div className="flex items-center gap-3 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default"><Globe className="w-5 h-5" /> GLOBAL DEPLOY</div>
             <div className="flex items-center gap-3 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default"><Lock className="w-5 h-5" /> ZERO TRUST</div>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section id="features" className="py-32 bg-white/[0.02] border-y border-white/5 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Built for speed. <br />Hardened by AI.</h2>
              <p className="text-slate-400 text-lg font-medium">GitStore isn't just a place for your repositories. It's an active participant in your development lifecycle.</p>
            </div>
            <button 
              onClick={onEnter}
              className="group flex items-center gap-3 text-indigo-400 font-bold uppercase tracking-widest text-xs hover:text-indigo-300 transition-all"
            >
              See the technical spec <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<BrainCircuit className="w-6 h-6" />}
              title="Health Scores"
              description="Real-time quality metrics that predict technical debt before it becomes a bottleneck. Our LLMs scan every commit."
              color="indigo"
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6" />}
              title="Security Forecast"
              description="Vulnerability scanning that identifies risks in dependencies before you hit merge. Proactive CVE alerts."
              color="emerald"
            />
            <FeatureCard 
              icon={<Users className="w-6 h-6" />}
              title="Pair Programming"
              description="Zero-latency collaboration. Edit code simultaneously with your teammates with full cursor presence."
              color="blue"
            />
          </div>
        </div>
      </section>

      {/* Visual Teaser */}
      <section id="intelligence" className="py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
               <MousePointer2 className="w-3 h-3 text-blue-400" />
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Intelligent UI</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight">
              A workspace that <br /><span className="text-indigo-500">thinks</span> with you.
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1 p-2 bg-indigo-500/10 rounded-lg h-fit border border-indigo-500/20">
                  <CheckCircle className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">Merge Conflict Prediction</h4>
                  <p className="text-slate-500">GitStore visualizes potential branch collisions 48 hours before they happen, based on team velocity.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 p-2 bg-blue-500/10 rounded-lg h-fit border border-blue-500/20">
                  <CheckCircle className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">Auto-Generated Documentation</h4>
                  <p className="text-slate-500">Every repository is self-documenting. Gemini analyzes your logic and maintains living READMEs in real-time.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="relative group">
              <div className="absolute inset-0 bg-indigo-600/30 rounded-[3rem] blur-3xl group-hover:bg-indigo-600/40 transition-all"></div>
              <div className="relative bg-[#0f172a] rounded-[2.5rem] border border-white/10 p-8 shadow-2xl overflow-hidden aspect-video flex flex-col">
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-3 h-3 rounded-full bg-rose-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                  <div className="ml-4 h-4 w-32 bg-white/5 rounded-full"></div>
                </div>
                <div className="flex-1 space-y-4">
                   <div className="h-4 bg-white/5 rounded-full w-full"></div>
                   <div className="h-4 bg-white/5 rounded-full w-[80%]"></div>
                   <div className="h-4 bg-indigo-500/20 rounded-full w-[95%] border border-indigo-500/30"></div>
                   <div className="h-4 bg-white/5 rounded-full w-[60%]"></div>
                   <div className="pt-8 grid grid-cols-2 gap-4">
                      <div className="h-24 bg-white/5 rounded-2xl border border-white/10 p-4 flex flex-col justify-end">
                        <div className="h-3 w-12 bg-indigo-500/50 rounded mb-2"></div>
                        <div className="h-2 w-full bg-white/10 rounded"></div>
                      </div>
                      <div className="h-24 bg-white/5 rounded-2xl border border-white/10 p-4 flex flex-col justify-end">
                        <div className="h-3 w-12 bg-emerald-500/50 rounded mb-2"></div>
                        <div className="h-2 w-full bg-white/10 rounded"></div>
                      </div>
                   </div>
                </div>
                <div className="absolute bottom-10 right-10 flex -space-x-3">
                   {[1,2,3].map(i => (
                     <img key={i} className="w-8 h-8 rounded-full border-2 border-[#0f172a]" src={`https://picsum.photos/seed/${i+50}/100/100`} alt="user" />
                   ))}
                   <div className="w-8 h-8 rounded-full border-2 border-[#0f172a] bg-indigo-600 flex items-center justify-center text-[10px] font-bold">+4</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 px-6 text-center border-t border-white/5">
        <div className="max-w-4xl mx-auto space-y-12">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-slate-500">Trusted by early adopters at</p>
          <div className="flex flex-wrap justify-center gap-12 grayscale opacity-40">
             <span className="text-xl font-black italic">LINEAR-X</span>
             <span className="text-xl font-black italic">VERCEL-HQ</span>
             <span className="text-xl font-black italic">SENTRY-AI</span>
             <span className="text-xl font-black italic">NETLIFY-PRO</span>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="py-32 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-indigo-900/40 to-slate-900 rounded-[4rem] p-16 md:p-24 text-center border border-white/10 relative overflow-hidden shadow-2xl shadow-indigo-900/20">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">Ready to ship better?</h2>
          <p className="text-slate-400 text-xl font-medium mb-12 max-w-xl mx-auto">
            Join the waitlist today and get priority access to the GitStore private alpha.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-12 py-5 bg-white text-slate-900 rounded-2xl font-black text-sm shadow-xl shadow-white/10 hover:bg-slate-200 transition-all active:scale-95"
            >
              JOIN THE WAITLIST
            </button>
            <button 
              onClick={onEnter}
              className="px-12 py-5 bg-white/5 text-white border border-white/10 rounded-2xl font-black text-sm backdrop-blur-md hover:bg-white/10 transition-all active:scale-95"
            >
              PREVIEW THE APP
            </button>
          </div>
          
          <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-12">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-indigo-500" />
              <span className="font-black italic text-xl">GitStore</span>
            </div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">© 2024 PROACTIVE SYSTEMS INC.</p>
            <div className="flex gap-8">
               <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-progress {
          animation: progress 2.5s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string; color: 'indigo' | 'emerald' | 'blue' }> = ({ icon, title, description, color }) => {
  const colorMap = {
    indigo: 'bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:shadow-indigo-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-emerald-500/20',
    blue: 'bg-blue-500/10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-blue-500/20'
  };

  return (
    <div className="group p-10 rounded-[2.5rem] bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] hover:border-white/10 hover:-translate-y-2 transition-all duration-500">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-sm transition-all duration-500 ${colorMap[color]}`}>
        {icon}
      </div>
      <h3 className="text-xl font-black text-white mb-4 tracking-tight uppercase tracking-wider">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed font-medium">{description}</p>
    </div>
  );
};

export default Landing;
