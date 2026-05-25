import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, AlertCircle, Loader2, CheckCircle2, FileText, Terminal, BrainCircuit, Zap } from 'lucide-react';
import { analysisService } from '../services/api';
export default function Analyze() {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [analysis, setAnalysis] = useState(null);
    const [error, setError] = useState(null);
    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            if (selectedFile.name.endsWith('.txt') || selectedFile.name.endsWith('.log')) {
                setFile(selectedFile);
                setError(null);
            }
            else {
                setError('Please select a .txt or .log file');
                setFile(null);
            }
        }
    };
    const handleUpload = async () => {
        if (!file)
            return;
        setLoading(true);
        setError(null);
        setAnalysis(null);
        try {
            const result = await analysisService.analyzeFile(file);
            setAnalysis(result.analysis);
        }
        catch (err) {
            setError(err.response?.data?.error || 'An error occurred during analysis');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("div", { className: "space-y-8", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-2xl font-bold text-slate-900", children: "Analyze Logs" }), _jsx("p", { className: "text-slate-500", children: "Upload your log files for AI-powered troubleshooting." })] }), _jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-8", children: [_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-8", children: [_jsxs("div", { className: `border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center transition-all duration-200 ${file ? 'border-indigo-300 bg-indigo-50/30' : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'}`, children: [_jsx("input", { type: "file", id: "file-upload", className: "hidden", onChange: handleFileChange, accept: ".txt,.log" }), _jsxs("label", { htmlFor: "file-upload", className: "cursor-pointer flex flex-col items-center group text-center", children: [_jsx("div", { className: `w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-200 ${file ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-white shadow-sm border border-slate-200 text-slate-400 group-hover:text-slate-600'}`, children: file ? _jsx(FileText, { className: "w-8 h-8" }) : _jsx(Upload, { className: "w-8 h-8" }) }), _jsx("span", { className: "text-lg font-bold text-slate-700", children: file ? file.name : 'Upload log file' }), _jsx("p", { className: "text-sm text-slate-500 mt-2 max-w-[200px]", children: "Drag and drop or click to browse files" })] })] }), _jsx(AnimatePresence, { children: error && (_jsxs(motion.div, { initial: { opacity: 0, height: 0 }, animate: { opacity: 1, height: 'auto' }, exit: { opacity: 0, height: 0 }, className: "mt-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-700", children: [_jsx(AlertCircle, { className: "w-5 h-5 mt-0.5 shrink-0" }), _jsx("p", { className: "text-sm font-semibold", children: error })] })) }), _jsx("button", { onClick: handleUpload, disabled: !file || loading, className: "w-full mt-8 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-indigo-100 transition-all duration-200 flex items-center justify-center gap-2 group", children: loading ? (_jsxs(_Fragment, { children: [_jsx(Loader2, { className: "w-5 h-5 animate-spin" }), "Processing..."] })) : (_jsxs(_Fragment, { children: [_jsx(BrainCircuit, { className: "w-5 h-5 transition-transform group-hover:scale-110" }), "Start Analysis"] })) })] }), _jsxs("div", { className: "bg-slate-900 rounded-2xl p-6 text-white shadow-xl", children: [_jsxs("h3", { className: "text-sm font-bold text-indigo-400 uppercase tracking-wider mb-4 flex items-center gap-2", children: [_jsx(Zap, { className: "w-4 h-4 fill-indigo-400" }), "Pro Tips"] }), _jsx("ul", { className: "space-y-4", children: [
                                            'Include timestamps for better context',
                                            'Upload relevant error stack traces',
                                            'Combine multiple logs into one file',
                                        ].map((tip, i) => (_jsxs("li", { className: "flex items-start gap-3 text-sm text-slate-300", children: [_jsx("div", { className: "w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500 shrink-0", children: i + 1 }), tip] }, i))) })] })] }), _jsxs("div", { className: "bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]", children: [_jsxs("div", { className: "p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Terminal, { className: "w-5 h-5 text-slate-400" }), _jsx("h2", { className: "text-sm font-bold text-slate-700", children: "Analysis Output" })] }), analysis && (_jsxs("span", { className: "flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md", children: [_jsx(CheckCircle2, { className: "w-3.5 h-3.5" }), "Completed"] }))] }), _jsx("div", { className: "flex-1 p-6 font-mono text-sm overflow-auto", children: analysis ? (_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "text-slate-700 whitespace-pre-wrap leading-relaxed", children: analysis })) : (_jsxs("div", { className: "h-full flex flex-col items-center justify-center text-slate-400 space-y-4", children: [_jsx("div", { className: "w-12 h-12 rounded-full border-2 border-slate-100 flex items-center justify-center", children: _jsx(BrainCircuit, { className: "w-6 h-6 opacity-20" }) }), _jsx("p", { className: "text-center max-w-[200px]", children: "No analysis results yet. Upload a file to see the AI magic." })] })) })] })] })] }));
}
