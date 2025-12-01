import { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, FileText, ShieldCheck, Search, BarChart2 } from 'lucide-react';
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

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo flex items-center gap-2">
          <Activity size={28} />
          <span>OncoGraph-RAG</span>
        </div>

        <nav className="flex gap-4">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            <ShieldCheck size={18} /> RCP Dashboard
          </button>
          <button
            onClick={() => setActiveTab('search')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${activeTab === 'search' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            <Search size={18} /> Knowledge Base
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${activeTab === 'stats' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            <BarChart2 size={18} /> Analytics
          </button>
        </nav>

        <div className="user-profile flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-sm">Dr</div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden">
        {activeTab === 'dashboard' && (
          <div className="grid-layout h-full">
            {/* Left Panel: Transcripts List & View */}
            <div className="glass-panel p-4 flex flex-col gap-4 h-full">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <FileText size={20} /> RCP Cases
              </h2>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {transcripts.map(t => (
                  <button
                    key={t.id}
                    onClick={() => handleAnalyze(t)}
                    className={`btn whitespace-nowrap ${selectedTranscript?.id === t.id ? 'btn-primary' : 'bg-slate-700 hover:bg-slate-600'}`}
                  >
                    {t.patient_id}
                  </button>
                ))}
              </div>

              <div className="flex-1 scrollable bg-slate-900/50 rounded-lg p-4">
                {selectedTranscript ? (
                  <TranscriptView transcript={selectedTranscript} />
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-500">
                    Select a patient case to start analysis
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel: Compliance & Graph */}
            <div className="glass-panel p-4 flex flex-col gap-4 h-full">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <ShieldCheck size={20} /> Compliance Analysis
              </h2>
              <div className="flex-1 scrollable">
                {loading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                  </div>
                ) : analysisResult ? (
                  <CompliancePanel result={analysisResult} />
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-500">
                    Waiting for analysis...
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'search' && (
          <div className="p-8 h-full overflow-hidden">
            <div className="glass-panel h-full overflow-hidden">
              <SearchPage />
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="p-8 h-full overflow-y-auto">
            <StatsDashboard />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
