
import React from 'react';
import { Repository } from '../types';
import { MOCK_REPOS } from '../constants';
import { Star, GitFork, ArrowUpRight, ShieldCheck, Activity, AlertTriangle } from 'lucide-react';
import HealthChart from '../components/HealthChart';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Global Code Health</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">87.4%</h3>
            <p className="text-xs text-green-600 font-medium mt-2 flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" /> +2.4% from last week
            </p>
          </div>
          <HealthChart score={87} />
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-slate-500">Active Vulnerabilities</p>
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold text-slate-900">12</h3>
            <span className="text-sm text-slate-400">across 3 projects</span>
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-rose-500 w-[15%]"></div>
            </div>
            <div className="flex justify-between text-xs font-medium">
              <span className="text-rose-600">2 Critical</span>
              <span className="text-slate-400">10 Low Risk</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-slate-500">Predictive Conflicts</p>
            <AlertTriangle className="w-5 h-5 text-amber-500" />
          </div>
          <h3 className="text-3xl font-bold text-slate-900">4</h3>
          <p className="text-xs text-slate-500 mt-2">Potential merges blocked by complexity</p>
          <div className="mt-6 flex items-center gap-2">
             <div className="flex -space-x-2">
               {[1,2,3].map(i => (
                 <img key={i} className="w-7 h-7 rounded-full border-2 border-white" src={`https://picsum.photos/seed/${i+10}/50/50`} alt="user" />
               ))}
             </div>
             <span className="text-xs text-indigo-600 font-semibold underline cursor-pointer">View active collisions</span>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Popular Repositories</h2>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">View All</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {MOCK_REPOS.map((repo) => (
            <div key={repo.id} className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold uppercase tracking-wider">
                      {repo.language}
                    </span>
                    {repo.isPrivate && <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-[10px] font-bold uppercase tracking-wider">Private</span>}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{repo.name}</h4>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-2">{repo.description}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-3 text-slate-500">
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4" /> {repo.stars}
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <GitFork className="w-4 h-4" /> {repo.forks}
                    </div>
                  </div>
                  <div className="mt-2 text-right">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">AI Health</div>
                    <div className={`text-sm font-bold ${repo.healthScore > 90 ? 'text-green-600' : 'text-amber-500'}`}>
                      {repo.healthScore}/100
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400">Last update: {repo.lastUpdated}</span>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <Activity className="w-3 h-3 text-indigo-500" /> 
                  Active Pipeline
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
