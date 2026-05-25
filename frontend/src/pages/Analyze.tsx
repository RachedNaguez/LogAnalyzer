import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  AlertCircle, 
  Loader2, 
  CheckCircle2, 
  FileText,
  Terminal,
  BrainCircuit,
  Zap
} from 'lucide-react';
import { analysisService } from '../services/api';

export default function Analyze() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.name.endsWith('.txt') || selectedFile.name.endsWith('.log')) {
        setFile(selectedFile);
        setError(null);
      } else {
        setError('Please select a .txt or .log file');
        setFile(null);
      }
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analysisService.analyzeFile(file);
      setAnalysis(result.analysis);
    } catch (err: any) {
      setError(err.response?.data?.error || 'An error occurred during analysis');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analyze Logs</h1>
        <p className="text-slate-500">Upload your log files for AI-powered troubleshooting.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-8">
            <div 
              className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center transition-all duration-200 ${
                file ? 'border-indigo-300 bg-indigo-50/30' : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
              }`}
            >
              <input 
                type="file" 
                id="file-upload" 
                className="hidden" 
                onChange={handleFileChange}
                accept=".txt,.log"
              />
              <label 
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center group text-center"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-200 ${
                  file ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-white shadow-sm border border-slate-200 text-slate-400 group-hover:text-slate-600'
                }`}>
                  {file ? <FileText className="w-8 h-8" /> : <Upload className="w-8 h-8" />}
                </div>
                <span className="text-lg font-bold text-slate-700">
                  {file ? file.name : 'Upload log file'}
                </span>
                <p className="text-sm text-slate-500 mt-2 max-w-[200px]">
                  Drag and drop or click to browse files
                </p>
              </label>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-700"
                >
                  <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                  <p className="text-sm font-semibold">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={handleUpload}
              disabled={!file || loading}
              className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-indigo-100 transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <BrainCircuit className="w-5 h-5 transition-transform group-hover:scale-110" />
                  Start Analysis
                </>
              )}
            </button>
          </div>

          {/* Tips Card */}
          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl">
            <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 fill-indigo-400" />
              Pro Tips
            </h3>
            <ul className="space-y-4">
              {[
                'Include timestamps for better context',
                'Upload relevant error stack traces',
                'Combine multiple logs into one file',
              ].map((tip, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                  <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500 shrink-0">
                    {i + 1}
                  </div>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Results Section */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-slate-400" />
              <h2 className="text-sm font-bold text-slate-700">Analysis Output</h2>
            </div>
            {analysis && (
              <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Completed
              </span>
            )}
          </div>
          <div className="flex-1 p-6 font-mono text-sm overflow-auto">
            {analysis ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-slate-700 whitespace-pre-wrap leading-relaxed"
              >
                {analysis}
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                <div className="w-12 h-12 rounded-full border-2 border-slate-100 flex items-center justify-center">
                  <BrainCircuit className="w-6 h-6 opacity-20" />
                </div>
                <p className="text-center max-w-[200px]">
                  No analysis results yet. Upload a file to see the AI magic.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
