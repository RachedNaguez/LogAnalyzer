import { motion } from 'framer-motion';
import { 
  Activity, 
  ShieldAlert, 
  Clock, 
  ArrowUpRight,
  TrendingUp,
  FileText,
  Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { analysisService } from '../services/api';
import { DashboardData } from '../types';

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analysisService.getDashboardData()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  const stats = [
    { label: 'Total Analyses', value: data?.stats.total_analyses.toString() || '0', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Issues Found', value: data?.stats.issues_found.toString() || '0', icon: ShieldAlert, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Avg. Time', value: data?.stats.avg_time || '0s', icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Efficiency', value: data?.stats.efficiency || '0%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">System Overview</h1>
        <p className="text-slate-500">Welcome back, here's what's happening with your logs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-medium text-slate-400">Lifetime</span>
            </div>
            <div className="space-y-1">
              <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Recent Analyses</h2>
            <Link to="/history" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {data?.recent_analyses.length ? data.recent_analyses.map((item) => (
              <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{item.filename}</h4>
                    <p className="text-xs text-slate-500">{new Date(item.timestamp).toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    item.status === 'success' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {item.status}
                  </div>
                  <span className="text-sm font-medium text-slate-400">{item.file_size}</span>
                </div>
              </div>
            )) : (
              <div className="p-12 text-center text-slate-500 text-sm">
                No recent analyses found.
              </div>
            )}
          </div>
        </div>

        <div className="bg-indigo-600 rounded-2xl p-8 text-white flex flex-col justify-between relative overflow-hidden shadow-lg shadow-indigo-200">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-4">Start New Analysis</h2>
            <p className="text-indigo-100 mb-8">
              Upload your latest log files and get instant AI-driven insights and troubleshooting steps.
            </p>
          </div>
          <Link 
            to="/analyze"
            className="bg-white text-indigo-600 font-bold py-3 px-6 rounded-xl text-center hover:bg-indigo-50 transition-colors relative z-10"
          >
            Analyze Now
          </Link>
          <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute bottom-[-20%] left-[-20%] w-64 h-64 bg-indigo-400 rounded-full opacity-10 blur-3xl"></div>
        </div>
      </div>
    </div>
  );
}
