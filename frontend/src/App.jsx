import { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, FileText, ShieldCheck, Search, BarChart2, Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import TranscriptView from './components/TranscriptView';
import CompliancePanel from './components/CompliancePanel';
import StatsDashboard from './components/StatsDashboard';
import SearchPage from './components/SearchPage';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'search', 'stats'
  const [transcripts, setTranscripts] = useState([]);
  const [selectedTranscript, setSelectedTranscript] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8002/transcripts')
      .then(res => setTranscripts(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleAnalyze = async (transcript) => {
    setSelectedTranscript(transcript);
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8002/analyze', {
        transcript_text: transcript.transcript
      });
      setAnalysisResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'RCP Dashboard', icon: ShieldCheck },
    { id: 'search', label: 'Knowledge Base', icon: Search },
    { id: 'stats', label: 'Analytics', icon: BarChart2 },
  ];

  return (
    <div className="flex h-screen bg-background text-slate-100 overflow-hidden font-sans">
      {/* Sidebar */}
      <motion.aside
        initial={{ width: 240 }}
        animate={{ width: isSidebarOpen ? 240 : 80 }}
        className="bg-surface border-r border-border flex flex-col z-20 transition-all duration-300 ease-in-out"
      >
        <div className="p-4 flex items-center justify-between border-b border-border h-16">
          <motion.div
            className="flex items-center gap-2 overflow-hidden whitespace-nowrap"
            animate={{ opacity: isSidebarOpen ? 1 : 0, width: isSidebarOpen ? 'auto' : 0 }}
          >
            <Activity className="text-primary w-6 h-6" />
            <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-400">
              OncoGraph
            </span>
          </motion.div>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 py-6 px-3 flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={clsx(
                "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden",
                activeTab === item.id
                  ? "bg-primary/10 text-primary"
                  : "text-slate-400 hover:text-slate-100 hover:bg-slate-800"
              )}
              title={!isSidebarOpen ? item.label : ''}
            >
              {activeTab === item.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary/10 border-r-4 border-primary rounded-r-sm"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon size={22} className={clsx("flex-shrink-0", activeTab === item.id && "text-primary")} />
              {isSidebarOpen && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-medium whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <div className={clsx("flex items-center gap-3", !isSidebarOpen && "justify-center")}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-violet-500 flex items-center justify-center font-bold text-white shadow-lg">
              Dr
            </div>
            {isSidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-white">Dr. Smith</p>
                <p className="text-xs text-slate-400">Oncologist</p>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header Background Effect */}
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none" />

        <div className="flex-1 overflow-hidden p-6 relative z-10">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="h-full grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                {/* Left Panel: Transcripts List & View */}
                <div className="lg:col-span-5 flex flex-col gap-6 h-full">
                  <div className="glass-panel p-5 flex flex-col h-full overflow-hidden">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-bold flex items-center gap-2 text-white">
                        <FileText className="text-blue-400" size={24} />
                        Patient Cases
                      </h2>
                      <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded text-slate-400">
                        {transcripts.length} CASES
                      </span>
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-2">
                      {transcripts.map(t => (
                        <button
                          key={t.id}
                          onClick={() => handleAnalyze(t)}
                          className={clsx(
                            "px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap border",
                            selectedTranscript?.id === t.id
                              ? "bg-primary text-white border-primary shadow-lg shadow-blue-500/20"
                              : "bg-slate-800/50 text-slate-400 border-slate-700 hover:border-slate-500 hover:text-white"
                          )}
                        >
                          {t.patient_id}
                        </button>
                      ))}
                    </div>

                    <div className="flex-1 overflow-hidden bg-slate-950/30 rounded-xl border border-slate-800/50 relative">
                      {selectedTranscript ? (
                        <div className="absolute inset-0 overflow-y-auto custom-scrollbar p-4">
                          <TranscriptView transcript={selectedTranscript} />
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-3">
                          <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center">
                            <FileText size={32} className="opacity-50" />
                          </div>
                          <p>Select a patient case to view transcript</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Panel: Compliance & Graph */}
                <div className="lg:col-span-7 h-full">
                  <div className="glass-panel p-5 h-full flex flex-col overflow-hidden">
                    <h2 className="text-xl font-bold flex items-center gap-2 text-white mb-4">
                      <ShieldCheck className="text-emerald-400" size={24} />
                      Compliance Analysis
                    </h2>

                    <div className="flex-1 overflow-hidden relative rounded-xl bg-slate-950/30 border border-slate-800/50">
                      {loading ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                          <div className="relative w-16 h-16">
                            <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                          </div>
                          <p className="text-slate-400 animate-pulse">Analyzing transcript...</p>
                        </div>
                      ) : analysisResult ? (
                        <div className="absolute inset-0 overflow-y-auto custom-scrollbar p-4">
                          <CompliancePanel result={analysisResult} />
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-3">
                          <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center">
                            <Activity size={32} className="opacity-50" />
                          </div>
                          <p>Run analysis to see compliance results</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'search' && (
              <motion.div
                key="search"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <div className="glass-panel h-full overflow-hidden p-6">
                  <SearchPage />
                </div>
              </motion.div>
            )}

            {activeTab === 'stats' && (
              <motion.div
                key="stats"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="h-full overflow-y-auto custom-scrollbar"
              >
                <StatsDashboard />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default App;

