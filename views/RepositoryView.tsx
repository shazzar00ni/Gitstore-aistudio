
import React, { useState, useEffect } from 'react';
import { MOCK_FILE_TREE, MOCK_COMMITS } from '../constants';
import { 
  Folder, 
  FileCode, 
  History, 
  ChevronRight, 
  Plus, 
  Download, 
  Users,
  MessageSquare,
  Search,
  Code,
  Sparkles,
  X,
  Loader2,
  FileText,
  ClipboardList
} from 'lucide-react';
import { FileNode } from '../types';
import { generateDocumentation, generatePullRequestSummary } from '../services/geminiService';

const CODE_CONTENT = `import React from 'react';
import { Engine } from './core/engine';

export const QuantumProcessor = () => {
  const [result, setResult] = React.useState(null);

  React.useEffect(() => {
    // Initializing quantum core engine...
    Engine.boot().then(res => {
      console.log("Core online");
      setResult(res);
    });
  }, []);

  return (
    <div className="processor">
      <h1>Status: {result ? 'READY' : 'BOOTING...'}</h1>
    </div>
  );
};`;

const RepositoryView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'code' | 'commits' | 'collab'>('code');
  const [isGeneratingDocs, setIsGeneratingDocs] = useState(false);
  const [generatedDocs, setGeneratedDocs] = useState<string | null>(null);
  const [isGeneratingPR, setIsGeneratingPR] = useState(false);
  const [generatedPR, setGeneratedPR] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleGenerateDocs = async () => {
    setIsGeneratingDocs(true);
    try {
      const docs = await generateDocumentation('App.tsx', CODE_CONTENT);
      setGeneratedDocs(docs || 'Failed to generate documentation.');
    } catch (error) {
      setGeneratedDocs('An error occurred during documentation generation.');
    } finally {
      setIsGeneratingDocs(false);
    }
  };

  const handleGeneratePR = async () => {
    setIsGeneratingPR(true);
    try {
      const prSummary = await generatePullRequestSummary('App.tsx', CODE_CONTENT, MOCK_COMMITS);
      setGeneratedPR(prSummary || 'Failed to generate PR summary.');
    } catch (error) {
      setGeneratedPR('An error occurred during PR summary generation.');
    } finally {
      setIsGeneratingPR(false);
    }
  };

  const filterTree = (nodes: FileNode[], query: string): FileNode[] => {
    if (!query) return nodes;
    const lowerQuery = query.toLowerCase();
    return nodes.reduce<FileNode[]>((acc, node) => {
      const isMatch = node.name.toLowerCase().includes(lowerQuery);
      if (node.type === 'folder' && node.children) {
        const filteredChildren = filterTree(node.children, query);
        if (filteredChildren.length > 0 || isMatch) {
          acc.push({ ...node, children: filteredChildren });
        }
      } else if (isMatch) {
        acc.push(node);
      }
      return acc;
    }, []);
  };

  const filteredTree = filterTree(MOCK_FILE_TREE, searchTerm);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
            <span>GitStore</span>
            <ChevronRight className="w-3 h-3" />
            <span className="font-semibold text-slate-900">quantum-core</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">quantum-core</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-all">
            <Download className="w-3.5 h-3.5" /> Clone
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700 transition-all">
            <Plus className="w-3.5 h-3.5" /> New Pull Request
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200">
        {[
          { id: 'code', label: 'Code', icon: Code },
          { id: 'commits', label: 'Commit History', icon: History },
          { id: 'collab', label: 'Collaboration', icon: Users }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-3 text-sm font-medium flex items-center gap-2 transition-all border-b-2 ${
              activeTab === tab.id 
                ? 'border-indigo-600 text-indigo-600' 
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-200'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {activeTab === 'code' && (
          <div className="flex h-[600px]">
            {/* File Explorer */}
            <div className="w-1/3 border-r border-slate-200 flex flex-col">
              <div className="p-4 border-b border-slate-100 flex items-center gap-2">
                <Search className="w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Filter files..." 
                  className="text-sm bg-transparent outline-none w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button onClick={() => setSearchTerm('')} className="p-1 hover:bg-slate-100 rounded-full">
                    <X className="w-3 h-3 text-slate-400" />
                  </button>
                )}
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-1">
                {filteredTree.length > 0 ? (
                  filteredTree.map((node, i) => (
                    <FileItem key={i} node={node} depth={0} isSearching={!!searchTerm} />
                  ))
                ) : (
                  <div className="text-center py-10">
                    <p className="text-xs text-slate-400">No files match "{searchTerm}"</p>
                  </div>
                )}
              </div>
            </div>
            {/* Code Viewer */}
            <div className="flex-1 bg-slate-900 overflow-hidden flex flex-col">
              <div className="bg-slate-800 px-4 py-2 border-b border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 font-mono">App.tsx</span>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={handleGenerateDocs}
                      disabled={isGeneratingDocs || isGeneratingPR}
                      className="flex items-center gap-1.5 px-2 py-1 bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-400 rounded text-[10px] font-bold uppercase tracking-wider transition-all disabled:opacity-50"
                    >
                      {isGeneratingDocs ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3 h-3" />
                      )}
                      {isGeneratingDocs ? 'Generating...' : 'AI Documentation'}
                    </button>
                    <button 
                      onClick={handleGeneratePR}
                      disabled={isGeneratingPR || isGeneratingDocs}
                      className="flex items-center gap-1.5 px-2 py-1 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 rounded text-[10px] font-bold uppercase tracking-wider transition-all disabled:opacity-50"
                    >
                      {isGeneratingPR ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <ClipboardList className="w-3 h-3" />
                      )}
                      {isGeneratingPR ? 'Summarizing...' : 'Create PR Summary'}
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                   <div className="flex -space-x-2 mr-2">
                     <img className="w-5 h-5 rounded-full border border-slate-800" src="https://picsum.photos/seed/1/50/50" alt="u" />
                     <img className="w-5 h-5 rounded-full border border-slate-800" src="https://picsum.photos/seed/2/50/50" alt="u" />
                   </div>
                   <span className="text-[10px] text-green-400 font-bold uppercase">Live Pairing</span>
                </div>
              </div>
              <div className="flex-1 p-6 font-mono text-sm text-slate-300 overflow-auto leading-relaxed">
                <pre>
                  <code>{CODE_CONTENT}</code>
                </pre>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'commits' && (
          <div className="p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Activity</h3>
            <div className="space-y-6">
              {MOCK_COMMITS.map((commit) => (
                <div key={commit.id} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-indigo-500 border-2 border-white ring-4 ring-indigo-50 group-hover:ring-indigo-100 transition-all"></div>
                    <div className="w-px flex-1 bg-slate-100 my-1"></div>
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-900">{commit.message}</p>
                      <span className="text-xs font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded">{commit.sha}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <img src={`https://picsum.photos/seed/${commit.author}/30/30`} className="w-5 h-5 rounded-full" alt="author" />
                      <span className="text-xs text-slate-500"><span className="font-medium text-slate-700">{commit.author}</span> committed {commit.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'collab' && (
          <div className="p-8 text-center max-w-lg mx-auto space-y-4">
             <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
               <Users className="w-8 h-8 text-indigo-600" />
             </div>
             <h3 className="text-xl font-bold text-slate-900">Real-time Pair Programming</h3>
             <p className="text-sm text-slate-500">Enable live cursor tracking and simultaneous editing for this repository. All changes are automatically suggested as shared commits.</p>
             <button className="mt-4 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all active:scale-95">
               Start Collaboration Session
             </button>
          </div>
        )}
      </div>

      {/* AI Documentation Modal */}
      {generatedDocs && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-300">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-indigo-100 rounded-lg text-indigo-600">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900">AI Documentation: App.tsx</h3>
              </div>
              <button 
                onClick={() => setGeneratedDocs(null)}
                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 prose prose-slate prose-sm max-w-none">
              <div className="whitespace-pre-wrap font-sans text-slate-600 leading-relaxed">
                {generatedDocs}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setGeneratedDocs(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-semibold transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI PR Summary Modal */}
      {generatedPR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-300">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-100 rounded-lg text-blue-600">
                  <ClipboardList className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900">Predictive PR Summary: quantum-core</h3>
              </div>
              <button 
                onClick={() => setGeneratedPR(null)}
                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 prose prose-slate prose-sm max-w-none">
              <div className="whitespace-pre-wrap font-sans text-slate-600 leading-relaxed">
                {generatedPR}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setGeneratedPR(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-semibold transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const FileItem: React.FC<{ node: FileNode; depth: number; isSearching: boolean }> = ({ node, depth, isSearching }) => {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = node.type === 'folder' ? Folder : FileCode;

  useEffect(() => {
    if (isSearching) {
      setIsOpen(true);
    }
  }, [isSearching]);

  return (
    <div>
      <div 
        onClick={() => node.type === 'folder' && setIsOpen(!isOpen)}
        className={`flex items-center gap-2 py-1.5 px-2 rounded-md cursor-pointer transition-colors ${
          node.type === 'file' ? 'hover:bg-slate-50 text-slate-600' : 'text-slate-700 font-medium'
        }`}
        style={{ paddingLeft: `${depth * 1.25}rem` }}
      >
        {node.type === 'folder' && (
          <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-90 text-indigo-500' : 'text-slate-400'}`} />
        )}
        <Icon className={`w-4 h-4 ${node.type === 'folder' ? 'text-indigo-400' : 'text-slate-400'}`} />
        <span className="text-sm">{node.name}</span>
      </div>
      {isOpen && node.children && (
        <div className="animate-in slide-in-from-left-2 duration-200">
          {node.children.map((child, i) => (
            <FileItem key={i} node={child} depth={depth + 1} isSearching={isSearching} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RepositoryView;
