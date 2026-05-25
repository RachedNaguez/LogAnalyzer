import { 
  User, 
  Bell, 
  Shield, 
  Database, 
  Globe,
  Cpu
} from 'lucide-react';

export default function Settings() {
  const sections = [
    { title: 'Profile', icon: User, desc: 'Manage your account details and preferences' },
    { title: 'Notifications', icon: Bell, desc: 'Configure how you receive alerts and reports' },
    { title: 'Security', icon: Shield, desc: 'Password, 2FA, and session management' },
    { title: 'API Configuration', icon: Cpu, desc: 'Manage API keys and AI model settings' },
    { title: 'Data Management', icon: Database, desc: 'Export or delete your analysis history' },
    { title: 'Localization', icon: Globe, desc: 'Language, timezone, and regional formats' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500">Configure your personal and system-wide preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section) => (
          <button 
            key={section.title}
            className="flex items-start gap-4 p-6 bg-white border border-slate-200 rounded-2xl hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-500/5 transition-all text-left group"
          >
            <div className="p-3 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
              <section.icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">{section.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{section.desc}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-amber-900">Privacy Mode</h4>
            <p className="text-sm text-amber-700">All log data is processed locally and never stored on our servers.</p>
          </div>
        </div>
        <button className="px-6 py-2.5 bg-amber-600 text-white font-bold rounded-xl hover:bg-amber-700 transition-colors whitespace-nowrap">
          Enable Privacy
        </button>
      </div>
    </div>
  );
}
