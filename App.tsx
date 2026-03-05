import React, { useState } from 'react';
import { View } from './types';
import { MOCK_USER } from './constants';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import RepositoryView from './views/RepositoryView';
import AIInsights from './views/AIInsights';
import Landing from './views/Landing';
import PullRequestView from './views/PullRequestView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.LANDING);

  if (currentView === View.LANDING) {
    return <Landing onEnter={() => setCurrentView(View.DASHBOARD)} />;
  }

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard />;
      case View.REPOSITORY:
        return <RepositoryView />;
      case View.AI_INSIGHTS:
        return <AIInsights />;
      case View.PULL_REQUESTS:
        return <PullRequestView />;
      case View.SETTINGS:
        return (
          <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
            <h2 className="text-2xl font-bold text-slate-900">System Settings</h2>
            <div className="space-y-6">
               <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
                 <h4 className="font-bold text-slate-800">API Configuration</h4>
                 <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Gemini Integration</p>
                      <p className="text-xs text-slate-500">Connected to gemini-3-flash-preview</p>
                    </div>
                    <span className="px-2 py-1 bg-green-50 text-green-700 text-[10px] font-bold rounded uppercase tracking-widest">Active</span>
                 </div>
               </div>
               
               <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
                 <h4 className="font-bold text-slate-800">Notification Routing</h4>
                 <div className="flex items-center justify-between">
                    <p className="text-sm">AI Noise Reduction Level</p>
                    <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-200">
                      <option>High (Essential only)</option>
                      <option>Medium (Balanced)</option>
                      <option>Low (Verbose)</option>
                    </select>
                 </div>
               </div>

               <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
                 <h4 className="font-bold text-slate-800">Account</h4>
                 <div className="flex items-center gap-4">
                   <img src={MOCK_USER.avatar} className="w-12 h-12 rounded-full border border-slate-200" alt="avatar" />
                   <div>
                     <p className="text-sm font-bold text-slate-900">{MOCK_USER.name}</p>
                     <p className="text-xs text-slate-500">Free Tier Account</p>
                   </div>
                   <button className="ml-auto text-xs font-bold text-indigo-600 hover:underline">Upgrade to Pro</button>
                 </div>
               </div>
            </div>
          </div>
        );
      case View.NOTIFICATIONS:
        return (
          <div className="max-w-xl mx-auto space-y-4 animate-in fade-in duration-500">
            <h2 className="text-xl font-bold text-slate-900">Notifications</h2>
            <div className="space-y-2">
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl flex gap-3 items-start">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <span className="text-lg">🤖</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">AI Analysis Ready</p>
                  <p className="text-xs text-slate-600">The health report for <span className="font-mono">quantum-core</span> has been updated with new metrics.</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">2 minutes ago</span>
                </div>
              </div>
              <div className="p-4 bg-white border border-slate-100 rounded-xl flex gap-3 items-start opacity-70">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <span className="text-lg">📦</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">New Deployment</p>
                  <p className="text-xs text-slate-600">Branch <span className="font-mono">main</span> successfully deployed to production.</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">1 hour ago</span>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentView={currentView} setView={setCurrentView} user={MOCK_USER}>
      {renderView()}
    </Layout>
  );
};

export default App;
