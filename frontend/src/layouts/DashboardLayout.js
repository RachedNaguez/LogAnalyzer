import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileSearch, History, Settings, LogOut, Menu, X, FileText } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
function cn(...inputs) {
    return twMerge(clsx(inputs));
}
export default function DashboardLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: FileSearch, label: 'Analyze Logs', path: '/analyze' },
        { icon: History, label: 'History', path: '/history' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];
    return (_jsxs("div", { className: "min-h-screen bg-slate-50 flex", children: [_jsx("aside", { className: cn("fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0", !isSidebarOpen && "-translate-x-full"), children: _jsxs("div", { className: "flex flex-col h-full", children: [_jsx("div", { className: "h-16 flex items-center px-6 border-b border-slate-100", children: _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("div", { className: "w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center", children: _jsx(FileText, { className: "w-5 h-5 text-white" }) }), _jsx("span", { className: "text-xl font-bold text-slate-900 tracking-tight", children: "LogAnalyzer" })] }) }), _jsx("nav", { className: "flex-1 p-4 space-y-1", children: navItems.map((item) => (_jsxs(NavLink, { to: item.path, className: ({ isActive }) => cn("flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors", isActive
                                    ? "bg-indigo-50 text-indigo-700"
                                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"), children: [_jsx(item.icon, { className: "w-5 h-5" }), item.label] }, item.path))) }), _jsx("div", { className: "p-4 border-t border-slate-100", children: _jsxs("button", { className: "flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors", children: [_jsx(LogOut, { className: "w-5 h-5" }), "Sign Out"] }) })] }) }), _jsxs("div", { className: "flex-1 flex flex-col min-w-0 overflow-hidden", children: [_jsxs("header", { className: "h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8", children: [_jsx("button", { className: "lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg", onClick: () => setIsSidebarOpen(!isSidebarOpen), children: isSidebarOpen ? _jsx(X, { className: "w-6 h-6" }) : _jsx(Menu, { className: "w-6 h-6" }) }), _jsxs("div", { className: "flex items-center gap-4 ml-auto", children: [_jsxs("div", { className: "text-right hidden sm:block", children: [_jsx("p", { className: "text-sm font-semibold text-slate-900", children: "Admin User" }), _jsx("p", { className: "text-xs text-slate-500", children: "Premium Plan" })] }), _jsx("div", { className: "w-10 h-10 bg-indigo-100 rounded-full border-2 border-white flex items-center justify-center text-indigo-700 font-bold shadow-sm", children: "AD" })] })] }), _jsx("main", { className: "flex-1 overflow-y-auto p-4 lg:p-8", children: _jsx("div", { className: "max-w-6xl mx-auto", children: children }) })] })] }));
}
