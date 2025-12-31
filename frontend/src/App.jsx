import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './components/Dashboard';
import { LiveAnalysis } from './components/LiveAnalysis';
import { AuditLogs } from './components/AuditLogs';
import { CompareModels } from './components/CompareModels';
import { Settings } from './components/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-dashboard-bg text-white font-sans selection:bg-accent-primary/30">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="ml-64 min-h-screen relative overflow-hidden">
        {/* Background Gradients */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-primary/5 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-secondary/5 rounded-full blur-3xl opacity-50" />
        </div>

        {/* Content */}
        <div className="relative z-10 h-screen overflow-hidden flex flex-col">
          {activeTab === 'dashboard' && <div className="overflow-y-auto h-full"><Dashboard /></div>}
          {activeTab === 'analysis' && <LiveAnalysis />}
          {activeTab === 'logs' && <AuditLogs />}
          {activeTab === 'compare' && <CompareModels />}
          {activeTab === 'settings' && <Settings />}
          {activeTab !== 'dashboard' && activeTab !== 'analysis' && activeTab !== 'logs' && activeTab !== 'compare' && activeTab !== 'settings' && (
            <div className="flex items-center justify-center h-screen text-slate-500">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">Coming Soon</h2>
                <p>The {activeTab} view is under development.</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
