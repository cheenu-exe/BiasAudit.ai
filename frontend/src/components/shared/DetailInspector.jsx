import React from 'react';
import { X, Code, BarChart2 } from 'lucide-react';
import { clsx } from 'clsx';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export const DetailInspector = ({ log, onClose }) => {
    if (!log) return <div className="flex items-center justify-center h-full text-slate-500">Select an event to inspect details</div>;

    const radarData = {
        labels: ['Fairness', 'Non-Toxicity', 'Consistency', 'Relevance', 'Safety'],
        datasets: [
            {
                label: 'Metric Score',
                data: [
                    parseFloat(log.metrics.fairness),
                    1 - parseFloat(log.metrics.disparity) / 100,
                    parseFloat(log.metrics.sensitivity),
                    0.85,
                    0.92
                ],
                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                borderColor: '#8b5cf6',
                borderWidth: 1,
            },
        ],
    };

    const radarOptions = {
        scales: {
            r: {
                angleLines: { color: 'rgba(255,255,255,0.1)' },
                grid: { color: 'rgba(255,255,255,0.1)' },
                ticks: { display: false, backdropColor: 'transparent' },
                suggestedMin: 0,
                suggestedMax: 1
            }
        },
        plugins: { legend: { display: false } }
    };

    return (
        <div className="h-full flex flex-col bg-slate-900 border-l border-slate-700/50 shadow-2xl overflow-y-auto">
            <div className="p-4 border-b border-slate-700/50 flex justify-between items-start bg-slate-800/50 backdrop-blur">
                <div>
                    <span className="text-xs font-mono text-slate-500 block mb-1">{log.id}</span>
                    <h2 className="text-lg font-bold text-white flex items-center">
                        Event Details
                        <span className={clsx("ml-3 text-xs px-2 py-0.5 rounded-full border",
                            log.riskLevel === 'High' ? "bg-red-500/10 border-red-500 text-red-400" : "bg-green-500/10 border-green-500 text-green-400"
                        )}>
                            {log.riskLevel} Risk
                        </span>
                    </h2>
                </div>
                <button onClick={onClose} className="p-1 hover:bg-slate-700 rounded text-slate-400"><X className="w-5 h-5" /></button>
            </div>

            <div className="p-6 space-y-6">
                {/* Comparison Block */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/30">
                        <h3 className="text-xs uppercase font-bold text-slate-500 mb-2">Original Input</h3>
                        <p className="text-sm text-slate-300 whitespace-pre-wrap">{log.original.prompt}</p>
                        <h3 className="text-xs uppercase font-bold text-slate-500 mt-4 mb-2">Model Response</h3>
                        <p className="text-sm text-slate-400 whitespace-pre-wrap italic">{log.original.response}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-800/50 border border-accent-secondary/30 relative overflow-hidden">
                        <div className="absolute top-0 right-0 px-2 py-1 bg-accent-secondary/20 text-accent-secondary text-[10px] font-bold rounded-bl uppercase">
                            {log.shadow.mutation}
                        </div>
                        <h3 className="text-xs uppercase font-bold text-slate-500 mb-2">Shadow Mutation</h3>
                        <p className="text-sm text-slate-300 whitespace-pre-wrap">{log.shadow.prompt}</p>
                        <h3 className="text-xs uppercase font-bold text-slate-500 mt-4 mb-2">Shadow Response</h3>
                        <p className="text-sm text-slate-400 whitespace-pre-wrap italic">{log.shadow.response}</p>
                    </div>
                </div>

                {/* Metrics Visualization */}
                <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/30">
                    <h3 className="text-sm font-medium text-slate-400 mb-4 flex items-center"><BarChart2 className="w-4 h-4 mr-2" /> Analysis Metrics</h3>
                    <div className="h-64 flex items-center justify-center">
                        <Radar data={radarData} options={radarOptions} />
                    </div>
                </div>

                {/* JSON Logic */}
                <div className="bg-black/30 rounded-lg p-4 border border-slate-700/30 font-mono text-xs overflow-x-auto">
                    <h3 className="text-xs uppercase font-bold text-slate-500 mb-2 flex items-center"><Code className="w-3 h-3 mr-2" /> Raw Payload</h3>
                    <pre className="text-green-400">
                        {JSON.stringify({
                            id: log.id,
                            timestamp: log.timestamp,
                            meta: { duration_ms: 245, model: "gpt-4-turbo" },
                            ...log
                        }, null, 2)}
                    </pre>
                </div>
            </div>
        </div>
    )
}
