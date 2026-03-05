import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { PullRequest, ReviewIssue, ChatMessage } from '../types';
import { MOCK_PULL_REQUESTS, CODING_STANDARDS } from '../constants';
import { GitPullRequest, MessageSquare, AlertCircle, CheckCircle2, Code2, Sparkles, ChevronRight, ArrowLeft, Loader2, Send, BookOpen, FileText } from 'lucide-react';
import { performCodeReview, chatWithAssistant, generateAIReviewSummary } from '../services/geminiService';

const PullRequestView: React.FC = () => {
  const [selectedPR, setSelectedPR] = useState<PullRequest | null>(null);
  const [reviewResults, setReviewResults] = useState<ReviewIssue[] | null>(null);
  const [isReviewing, setIsReviewing] = useState(false);
  const [activeTab, setActiveTab] = useState<'review' | 'chat' | 'standards' | 'summary'>('review');
  const [prSummary, setPrSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  
  // Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isChatting, setIsChatting] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleReview = async (pr: PullRequest) => {
    setIsReviewing(true);
    setReviewResults(null);
    setActiveTab('review');
    try {
      const result = await performCodeReview(pr.title, pr.description, pr.diff || '');
      setReviewResults(result.issues);
    } catch (error) {
      console.error("Review failed", error);
    } finally {
      setIsReviewing(false);
    }
  };

  const handleGenerateSummary = async (pr: PullRequest) => {
    setIsSummarizing(true);
    setPrSummary(null);
    setActiveTab('summary');
    try {
      const summary = await generateAIReviewSummary(pr.title, pr.description, pr.diff || '');
      setPrSummary(summary || "Could not generate summary.");
    } catch (error) {
      console.error("Summary failed", error);
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleSendMessage = async () => {
    if (!userInput.trim() || isChatting) return;

    const userMsg: ChatMessage = {
      role: 'user',
      content: userInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setUserInput('');
    setIsChatting(true);

    try {
      const response = await chatWithAssistant([], userInput);
      const assistantMsg: ChatMessage = {
        role: 'assistant',
        content: response || "I'm sorry, I couldn't process that.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Chat failed", error);
    } finally {
      setIsChatting(false);
    }
  };

  if (selectedPR) {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
        <button 
          onClick={() => { 
            setSelectedPR(null); 
            setReviewResults(null); 
            setChatMessages([]);
            setPrSummary(null);
            setActiveTab('review');
          }}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors text-sm font-medium"
        >
          <ArrowLeft size={16} />
          Back to Pull Requests
        </button>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase tracking-wider">Open</span>
                    <span className="text-slate-400 text-sm">#{selectedPR.id}</span>
                  </div>
                  <h1 className="text-2xl font-bold text-slate-900">{selectedPR.title}</h1>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => handleGenerateSummary(selectedPR)}
                    disabled={isSummarizing}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-sm transition-all"
                  >
                    {isSummarizing ? <Loader2 size={16} className="animate-spin" /> : <FileText size={16} />}
                    AI Summary
                  </button>
                  <button 
                    onClick={() => handleReview(selectedPR)}
                    disabled={isReviewing}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white rounded-xl font-semibold text-sm transition-all shadow-lg shadow-indigo-100"
                  >
                    {isReviewing ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                    AI Code Review
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-slate-500 border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-1.5">
                  <img src={selectedPR.author.avatar} className="w-5 h-5 rounded-full" alt="" />
                  <span className="font-medium text-slate-900">{selectedPR.author.name}</span>
                </div>
                <span>•</span>
                <span>{selectedPR.createdAt}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-xs">{selectedPR.baseBranch}</span>
                  <ChevronRight size={12} />
                  <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-xs">{selectedPR.headBranch}</span>
                </div>
              </div>

              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">{selectedPR.description}</p>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
              <div className="px-4 py-3 bg-slate-800/50 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300 text-xs font-mono">
                  <Code2 size={14} />
                  <span>diff --git a/src/logic.ts b/src/logic.ts</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-green-400 font-mono">+{selectedPR.additions}</span>
                  <span className="text-[10px] text-red-400 font-mono">-{selectedPR.deletions}</span>
                </div>
              </div>
              <div className="p-4 overflow-x-auto">
                <pre className="text-xs font-mono text-slate-300 leading-relaxed">
                  {selectedPR.diff}
                </pre>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-96 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col h-[600px]">
              <div className="p-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles size={18} className="text-indigo-600" />
                  AI Assistant
                </h3>
              </div>
              
              <div className="flex border-b border-slate-100">
                <button 
                  onClick={() => setActiveTab('review')}
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider transition-colors ${activeTab === 'review' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Review
                </button>
                <button 
                  onClick={() => setActiveTab('summary')}
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider transition-colors ${activeTab === 'summary' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Summary
                </button>
                <button 
                  onClick={() => setActiveTab('chat')}
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider transition-colors ${activeTab === 'chat' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Chat
                </button>
                <button 
                  onClick={() => setActiveTab('standards')}
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider transition-colors ${activeTab === 'standards' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Standards
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                {activeTab === 'review' && (
                  <div className="space-y-4">
                    {isReviewing ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center space-y-3">
                        <Loader2 size={32} className="text-indigo-600 animate-spin" />
                        <p className="text-sm text-slate-500 animate-pulse">Analyzing code patterns...</p>
                      </div>
                    ) : reviewResults ? (
                      <div className="space-y-3">
                        <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl">
                          <p className="text-xs font-bold text-indigo-700 uppercase tracking-wider mb-1">Summary</p>
                          <p className="text-sm text-slate-700">AI found {reviewResults.length} potential issues.</p>
                        </div>
                        {reviewResults.map((issue, idx) => (
                          <div key={idx} className={`p-4 rounded-xl border ${
                            issue.severity === 'high' ? 'bg-red-50 border-red-100' : 
                            issue.severity === 'medium' ? 'bg-amber-50 border-amber-100' : 
                            'bg-blue-50 border-blue-100'
                          }`}>
                            <div className="flex items-start gap-3">
                              <div className={`mt-0.5 ${
                                issue.severity === 'high' ? 'text-red-600' : 
                                issue.severity === 'medium' ? 'text-amber-600' : 
                                'text-blue-600'
                              }`}>
                                {issue.type === 'bug' ? <AlertCircle size={16} /> : 
                                 issue.type === 'style' ? <MessageSquare size={16} /> : 
                                 <CheckCircle2 size={16} />}
                              </div>
                              <div className="space-y-1">
                                <p className="text-sm font-bold text-slate-900">{issue.message}</p>
                                <div className="bg-white/50 p-2 rounded border border-black/5">
                                  <p className="text-[10px] font-mono text-slate-600 italic">Suggestion:</p>
                                  <p className="text-xs font-mono text-slate-800">{issue.suggestion}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Sparkles size={20} className="text-slate-300" />
                        </div>
                        <p className="text-sm text-slate-500">Run AI review to see potential improvements.</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'summary' && (
                  <div className="space-y-4">
                    {isSummarizing ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center space-y-3">
                        <Loader2 size={32} className="text-indigo-600 animate-spin" />
                        <p className="text-sm text-slate-500 animate-pulse">Generating summary...</p>
                      </div>
                    ) : prSummary ? (
                      <div className="prose prose-sm prose-slate max-w-none">
                        <ReactMarkdown>{prSummary}</ReactMarkdown>
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                          <FileText size={20} className="text-slate-300" />
                        </div>
                        <p className="text-sm text-slate-500">Generate an AI summary of this PR.</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'chat' && (
                  <div className="flex flex-col h-full">
                    <div className="flex-1 space-y-4 mb-4">
                      {chatMessages.length === 0 && (
                        <div className="text-center py-12">
                          <MessageSquare size={32} className="text-slate-200 mx-auto mb-3" />
                          <p className="text-sm text-slate-500">Ask me anything about this Pull Request.</p>
                        </div>
                      )}
                      {chatMessages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                            msg.role === 'user' 
                              ? 'bg-indigo-600 text-white rounded-tr-none' 
                              : 'bg-slate-100 text-slate-800 rounded-tl-none'
                          }`}>
                            <p className="leading-relaxed">{msg.content}</p>
                            <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                              {msg.timestamp}
                            </p>
                          </div>
                        </div>
                      ))}
                      {isChatting && (
                        <div className="flex justify-start">
                          <div className="bg-slate-100 p-3 rounded-2xl rounded-tl-none flex gap-1">
                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                          </div>
                        </div>
                      )}
                      <div ref={chatEndRef} />
                    </div>
                    
                    <div className="flex gap-2 mt-auto pt-4 border-t border-slate-100">
                      <input 
                        type="text" 
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Type your question..."
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                      />
                      <button 
                        onClick={handleSendMessage}
                        disabled={!userInput.trim() || isChatting}
                        className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 transition-all"
                      >
                        <Send size={18} />
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'standards' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-indigo-600 mb-2">
                      <BookOpen size={18} />
                      <h4 className="font-bold text-sm">Repository Coding Standards</h4>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                      <pre className="text-xs text-slate-600 whitespace-pre-wrap font-sans leading-relaxed">
                        {CODING_STANDARDS}
                      </pre>
                    </div>
                    <p className="text-[10px] text-slate-400 italic">
                      AI analysis is performed based on these standards.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pull Requests</h1>
          <p className="text-slate-500 text-sm">Review and merge code changes from your team.</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm transition-all shadow-lg shadow-indigo-100">
          New Pull Request
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="divide-y divide-slate-100">
          {MOCK_PULL_REQUESTS.map((pr) => (
            <div 
              key={pr.id} 
              onClick={() => setSelectedPR(pr)}
              className="p-4 hover:bg-slate-50 transition-colors cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 text-green-600">
                  <GitPullRequest size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                      {pr.title}
                    </h3>
                    <span className="text-slate-400 text-xs">#{pr.id}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <img src={pr.author.avatar} className="w-4 h-4 rounded-full" alt="" />
                      {pr.author.name}
                    </span>
                    <span>•</span>
                    <span>{pr.createdAt}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1 font-mono">
                      <span>{pr.baseBranch}</span>
                      <ChevronRight size={10} />
                      <span>{pr.headBranch}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <span className="text-green-600">+{pr.additions}</span>
                  <span className="text-red-600">-{pr.deletions}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PullRequestView;
