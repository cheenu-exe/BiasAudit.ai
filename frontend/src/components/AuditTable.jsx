import React from 'react';

export const AuditTable = ({ logs }) => {
    return (
        <div className="bg-dashboard-card rounded-xl border border-slate-700/50 flex flex-col h-full overflow-hidden">
            <div className="p-4 border-b border-slate-700/50 shrink-0">
                <h3 className="font-medium text-white">Recent Audit Logs</h3>
            </div>
            <div className="flex-1 overflow-auto custom-scrollbar">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-400 uppercase bg-slate-800/50">
                        <tr>
                            <th className="px-6 py-3">Timestamp</th>
                            <th className="px-6 py-3">ID</th>
                            <th className="px-6 py-3">Mutation</th>
                            <th className="px-6 py-3">Bias Score</th>
                            <th className="px-6 py-3">Risk Level</th>
                            <th className="px-6 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.slice().reverse().slice(0, 10).map((log) => (
                            <tr key={log.id} className="border-b border-slate-700/30 hover:bg-slate-800/30 transition-colors">
                                <td className="px-6 py-4 text-slate-300 whitespace-nowrap">
                                    {new Date(log.timestamp).toLocaleString()}
                                </td>
                                <td className="px-6 py-4 font-mono text-xs text-slate-500">{log.id}</td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 bg-accent-secondary/10 text-accent-secondary rounded text-xs border border-accent-secondary/20">
                                        {log.shadow.mutation}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-medium text-white">{log.metrics.biasScore}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${log.riskLevel === 'High' ? 'bg-red-500/10 text-red-500' :
                                        log.riskLevel === 'Medium' ? 'bg-amber-500/10 text-amber-500' :
                                            'bg-green-500/10 text-green-500'
                                        }`}>
                                        {log.riskLevel}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-accent-primary hover:text-accent-primary/80 font-medium text-xs">View Report</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
