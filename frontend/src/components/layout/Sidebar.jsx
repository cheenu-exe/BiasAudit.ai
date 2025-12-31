import React from 'react';
import { LayoutDashboard, FileText, Activity, Settings, ShieldAlert, GitCompare } from 'lucide-react';
import { clsx } from 'clsx';

const SidebarItem = ({ icon: Icon, label, active, onClick }) => ( // eslint-disable-line no-unused-vars
    <button
        onClick={onClick}
        className={clsx(
            "flex items-center w-full px-4 py-3 text-sm font-medium transition-colors rounded-lg",
            active
                ? "bg-accent-primary/10 text-accent-primary"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
        )}
    >
        <Icon className="w-5 h-5 mr-3" />
        {label}
    </button>
);

export const Sidebar = ({ activeTab, onTabChange }) => {
    return (
        <aside className="fixed left-0 top-0 h-full w-64 bg-dashboard-card border-r border-slate-700/50 flex flex-col">
            <div className="p-6 border-b border-slate-700/50">
                <h1 className="text-xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                    BiasAudit.ai
                </h1>
                <p className="text-xs text-slate-500 mt-1">Real-time Proxy Interceptor</p>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                <SidebarItem
                    icon={LayoutDashboard}
                    label="Dashboard"
                    active={activeTab === 'dashboard'}
                    onClick={() => onTabChange('dashboard')}
                />
                <SidebarItem
                    icon={Activity}
                    label="Live Analysis"
                    active={activeTab === 'analysis'}
                    onClick={() => onTabChange('analysis')}
                />
                <SidebarItem
                    icon={FileText}
                    label="Audit Logs"
                    active={activeTab === 'logs'}
                    onClick={() => onTabChange('logs')}
                />
                <SidebarItem
                    icon={GitCompare}
                    label="Compare Models"
                    active={activeTab === 'compare'}
                    onClick={() => onTabChange('compare')}
                />
            </nav>

            <div className="p-4 border-t border-slate-700/50">
                <SidebarItem
                    icon={Settings}
                    label="Settings"
                    active={activeTab === 'settings'}
                    onClick={() => onTabChange('settings')}
                />
            </div>
        </aside>
    );
};
