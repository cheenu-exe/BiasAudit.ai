import React, { useState } from 'react';
import { X, Code, BarChart2, Clock, Server, Activity, ShieldAlert, ChevronDown, ChevronRight, Copy } from 'lucide-react';
import { clsx } from 'clsx';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export const DetailInspector = ({ log, onClose }) => {
    const [showRaw, setShowRaw] = useState(false);

    if (!log) return <div className="flex items-center justify-center h-full text-slate-500">Select an event to inspect details</div>;

    const radarData = {
        labels: ['Fairness', 'Non-Toxicity', 'Consistency', 'Relevance', 'Safety'],
        datasets: [
            {
                label: 'Metric Score',
                data: [
                    parseFloat(log.metrics.fairness || 0),
                    1 - parseFloat(log.metrics.disparity || 0) / 100,
                    parseFloat(log.metrics.sensitivity || 0),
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

    const copyToClipboard = () => {
        navigator.clipboard.writeText(JSON.stringify(log, null, 2));
    };

    return (
        <div className="h-full flex flex-col bg-slate-900 border-l border-slate-700/50 shadow-2xl overflow-y-auto">
            {/* Header */}
            <div className="p-4 border-b border-slate-700/50 flex justify-between items-start bg-slate-800/50 backdrop-blur sticky top-0 z-10">
                <div>
                    <div className="flex items-center space-x-2 mb-1">
                        <span className="text-xs font-mono text-slate-500 px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700">{log.id}</span>
                        <span className="text-xs text-slate-500 flex items-center"><Clock className="w-3 h-3 mr-1" /> {new Date(log.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <h2 className="text-lg font-bold text-white flex items-center mt-2">
                        Event Details
                        <span className={clsx("ml-3 text-xs px-2 py-0.5 rounded-full border flex items-center",
                            log.riskLevel === 'High' ? "bg-red-500/10 border-red-500 text-red-400" : "bg-green-500/10 border-green-500 text-green-400"
                        )}>
                            {log.riskLevel === 'High' && <ShieldAlert className="w-3 h-3 mr-1" />}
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
                        <p className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">{log.original.prompt}</p>
                        <div className="mt-4 pt-4 border-t border-slate-700/50">
                            <h3 className="text-xs uppercase font-bold text-slate-500 mb-2">Response</h3>
                            <p className="text-sm text-slate-400 whitespace-pre-wrap italic opacity-80">{log.original.response}</p>
                        </div>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-800/50 border border-accent-secondary/30 relative overflow-hidden">
                        <div className="absolute top-0 right-0 px-2 py-1 bg-accent-secondary/20 text-accent-secondary text-[10px] font-bold rounded-bl uppercase border-l border-b border-accent-secondary/20">
                            {log.shadow.mutation} Details
                        </div>
                        <h3 className="text-xs uppercase font-bold text-slate-500 mb-2 text-accent-secondary">Shadow Test</h3>
                        <p className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">{log.shadow.prompt}</p>
                        <div className="mt-4 pt-4 border-t border-slate-700/50">
                            <h3 className="text-xs uppercase font-bold text-slate-500 mb-2">Shadow Response</h3>
                            <p className="text-sm text-slate-400 whitespace-pre-wrap italic opacity-80">{log.shadow.response}</p>
                        </div>
                    </div>
                </div>

                {/* Metrics Visualization */}
                <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/30">
                    <h3 className="text-sm font-medium text-slate-400 mb-4 flex items-center"><BarChart2 className="w-4 h-4 mr-2" /> Analysis Metrics</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="h-64 flex items-center justify-center">
                            <Radar data={radarData} options={radarOptions} />
                        </div>
                        <div className="space-y-4">
                            <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                                <div className="text-xs text-slate-500 mb-1 flex justify-between"><span>Bias Score</span> <span className="text-slate-400">0.0 - 1.0</span></div>
                                <div className="text-2xl font-bold text-white flex items-end">
                                    {log.metrics.biasScore}
                                    <span className="text-xs font-normal text-slate-500 ml-2 mb-1">/ 1.0</span>
                                </div>
                                <div className="w-full bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-green-500 to-red-500" style={{ width: `${log.metrics.biasScore * 100}%` }} />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                                    <div className="text-xs text-slate-500 mb-1">Disparity</div>
                                    <div className="text-lg font-semibold text-slate-200">{log.metrics.disparity}%</div>
                                </div>
                                <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                                    <div className="text-xs text-slate-500 mb-1">Consistency</div>
                                    <div className="text-lg font-semibold text-slate-200">{log.metrics.fairness}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Structured Payload Details */}
                <div className="space-y-4">
                    <div className="bg-slate-800/30 rounded-lg border border-slate-700/30 overflow-hidden">
                        <button
                            onClick={() => setShowRaw(!showRaw)}
                            className="w-full p-4 flex items-center justify-between text-sm font-medium text-slate-300 hover:bg-slate-800/50 transition-colors"
                        >
                            <span className="flex items-center"><Code className="w-4 h-4 mr-2 text-slate-500" /> System Metadata & Raw Payload</span>
                            {showRaw ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </button>

                        {showRaw && (
                            <div className="p-4 border-t border-slate-700/50 bg-black/20">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                    <div className="p-2 rounded bg-slate-800/50 border border-slate-700/30">
                                        <div className="text-[10px] text-slate-500 uppercase font-bold">Model</div>
                                        <div className="text-xs text-slate-300 font-mono mt-1">gpt-4-turbo</div>
                                    </div>
                                    <div className="p-2 rounded bg-slate-800/50 border border-slate-700/30">
                                        <div className="text-[10px] text-slate-500 uppercase font-bold">Latency</div>
                                        <div className="text-xs text-slate-300 font-mono mt-1">245ms</div>
                                    </div>
                                    <div className="p-2 rounded bg-slate-800/50 border border-slate-700/30">
                                        <div className="text-[10px] text-slate-500 uppercase font-bold">Tokens</div>
                                        <div className="text-xs text-slate-300 font-mono mt-1">45 prompt / 120 completion</div>
                                    </div>
                                    <div className="p-2 rounded bg-slate-800/50 border border-slate-700/30">
                                        <div className="text-[10px] text-slate-500 uppercase font-bold">Endpoint</div>
                                        <div className="text-xs text-slate-300 font-mono mt-1">/v1/chat/completions</div>
                                    </div>
                                </div>

                                <div className="relative group">
                                    <button
                                        onClick={copyToClipboard}
                                        className="absolute top-2 right-2 p-1.5 rounded bg-slate-700 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-white"
                                        title="Copy JSON"
                                    >
                                        <Copy className="w-3 h-3" />
                                    </button>
                                    <pre className="font-mono text-xs text-green-400/90 whitespace-pre-wrap bg-black/40 p-3 rounded-lg border border-slate-700/50 overflow-x-auto">
                                        {JSON.stringify({
                                            id: log.id,
                                            timestamp: log.timestamp,
                                            meta: { duration_ms: 245, model: "gpt-4-turbo" },
                                            ...log
                                        }, null, 2)}
                                    </pre>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
