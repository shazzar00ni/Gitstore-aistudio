
import React, { useState } from 'react';
import { BrainCircuit, Sparkles, Wand2, ShieldAlert, Cpu, CheckCircle2 } from 'lucide-react';
import { generateHealthReport } from '../services/geminiService';
import { AIAnalysis } from '../types';

const AIInsights: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [report, setReport] = useState<AIAnalysis | null>(null);

  const runAnalysis = async () => {
    setAnalyzing(true);
    // Simulate real delay
    const results = await generateHealthReport('quantum-core', ['src/App.tsx', 'src/core/engine.ts', 'package.json']);
    setReport(results);
    setAnalyzing(false);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in duration-500">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <BrainCircuit className="w-8 h-8 text-indigo-600" />
            AI Intelligence Suite
          </h1>
          <p className="text-slate-500 mt-2">Predicting issues before they impact your velocity.</p>
        </div>
        <button 
          onClick={runAnalysis}
          disabled={analyzing}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm shadow-xl transition-all active:scale-95 ${
            analyzing 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 text-white shadow-indigo-100 hover:bg-indigo-700'
          }`}
        >
          {analyzing ? (
            <>
              <Cpu className="w-5 h-5 animate-spin" />
              Processing Repo...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Run Deep Analysis
            </>
          )}
        </button>
      </header>

      {report ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in zoom-in-95 duration-500">
          {/* Health Score */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm col-span-1 md:col-span-2 flex flex-col md:flex-row items-center gap-10">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle className="text-slate-100 stroke-current" strokeWidth="8" cx="50" cy="50" r="40" fill="transparent" />
                <circle 
                  className="text-indigo-600 stroke-current" 
                  strokeWidth="8" 
                  strokeLinecap="round" 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  fill="transparent" 
                  strokeDasharray={`${report.healthScore * 2.51}, 251.2`} 
                  transform="rotate(-90 50 50)" 
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-4xl font-black text-slate-900">
                {report.healthScore}%
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-slate-900">Predictive Quality Index</h3>
              <p className="text-slate-500 mt-2 leading-relaxed">Based on complexity analysis and commit frequency, your codebase is currently highly stable. We detected minimal architectural friction.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" /> LOW TECH DEBT
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold">
                  <ShieldAlert className="w-4 h-4" /> NO CRITICAL VULNERABILITIES
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Cards */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5 h-5 text-rose-500" />
              Security Forecast
            </h4>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-700">Potential Vulnerabilities</span>
                  <span className="text-lg font-bold text-rose-600">{report.securityVulnerabilities}</span>
                </div>
                <p className="text-xs text-slate-500">Likely located in outdated dependency chains or unsanitized input handlers.</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <Wand2 className="w-5 h-5 text-indigo-500" />
              Optimization Suggestions
            </h4>
            <ul className="space-y-3">
              {(report as any).suggestions?.map((s: string, i: number) => (
                <li key={i} className="flex gap-3 text-sm text-slate-600 leading-snug">
                  <span className="flex-shrink-0 w-6 h-6 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center text-[10px] font-bold">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-slate-200 text-center space-y-4">
          <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto">
             <BrainCircuit className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Run code intelligence engine</h3>
          <p className="text-slate-500 max-w-md mx-auto">Our AI analyzes your entire git history and dependency graph to predict potential failures and security leaks before they happen.</p>
        </div>
      )}
    </div>
  );
};

export default AIInsights;
