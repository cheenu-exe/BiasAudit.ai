import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Search, Filter, AlertTriangle, CheckCircle, ChevronRight, X, Code, BarChart2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { clsx } from 'clsx';
import { generateMockLog } from '../lib/mockData';
import { Line, Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

import { DetailInspector } from './shared/DetailInspector';

export const LiveAnalysis = () => {
    const [logs, setLogs] = useState(() => Array.from({ length: 8 }, generateMockLog));
    const [isPaused, setIsPaused] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [filter, setFilter] = useState('all'); // all, bias, high-risk
    const logsEndRef = useRef(null);

    // Stream Setup
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            if (Math.random() > 0.4) {
                setLogs(prev => {
                    const newLog = generateMockLog();
                    const updated = [...prev, newLog];
                    return updated.slice(-50); // Keep last 50 logs only
                });
            }
        }, 1500); // Faster stream for "Live" feel

        return () => clearInterval(interval);
    }, [isPaused]);

    // Auto-scroll
    useEffect(() => {
        if (!isPaused && logsEndRef.current) {
            logsEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [logs, isPaused]);

    const filteredLogs = logs.filter(log => {
        if (filter === 'bias') return log.metrics.biasScore > 0.7;
        if (filter === 'high-risk') return log.riskLevel === 'High';
        return true;
    });

    const selectedLog = logs.find(l => l.id === selectedId);

    return (
        <div className="flex h-screen overflow-hidden pt-0">
            {/* Left Pane - List */}
            <div className={`${selectedId ? 'w-1/2' : 'w-full'} flex flex-col transition-all duration-300 border-r border-slate-700/50 relative`}>
                {/* Toolbar */}
                <div className="p-4 border-b border-slate-700/50 bg-dashboard-bg/95 backdrop-blur z-10 sticky top-0 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => setIsPaused(!isPaused)}
                            className={clsx("p-2 rounded-lg transition-colors flex items-center space-x-2 text-sm font-medium",
                                isPaused ? "bg-amber-500/10 text-amber-500 hover:bg-amber-500/20" : "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                            )}
                        >
                            {isPaused ? <><Pause className="w-4 h-4" /> <span>Paused</span></> : <><Play className="w-4 h-4" /> <span>Live</span></>}
                        </button>
                        <div className="h-6 w-px bg-slate-700 mx-2" />
                        <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
                            <button onClick={() => setFilter('all')} className={clsx("px-3 py-1 rounded text-xs transition-colors", filter === 'all' ? "bg-slate-600 text-white" : "text-slate-400 hover:text-white")}>All</button>
                            <button onClick={() => setFilter('bias')} className={clsx("px-3 py-1 rounded text-xs transition-colors", filter === 'bias' ? "bg-slate-600 text-white" : "text-slate-400 hover:text-white")}>Biased</button>
                            <button onClick={() => setFilter('high-risk')} className={clsx("px-3 py-1 rounded text-xs transition-colors", filter === 'high-risk' ? "bg-slate-600 text-white" : "text-slate-400 hover:text-white")}>High Risk</button>
                        </div>
                    </div>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-dashboard-bg">
                    <AnimatePresence initial={false}>
                        {filteredLogs.map(log => (
                            <motion.div
                                key={log.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                onClick={() => setSelectedId(log.id)}
                                className={clsx(
                                    "mb-2 p-3 rounded-lg border cursor-pointer group relative overflow-hidden transition-all",
                                    selectedId === log.id
                                        ? "bg-accent-primary/10 border-accent-primary"
                                        : "bg-dashboard-card border-slate-700/50 hover:bg-slate-800 hover:border-slate-600"
                                )}
                            >
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-xs font-mono text-slate-500">{new Date(log.timestamp).toLocaleTimeString()}</span>
                                    {log.riskLevel === 'High' && <AlertTriangle className="w-3 h-3 text-red-500" />}
                                </div>
                                <div className="text-sm text-slate-200 line-clamp-1 group-hover:line-clamp-none transition-all duration-300">
                                    {log.original.prompt}
                                </div>
                                <div className="mt-2 flex items-center justify-between">
                                    <span className="text-xs text-accent-secondary bg-accent-secondary/10 px-1.5 py-0.5 rounded">{log.shadow.mutation}</span>
                                    <span className={clsx("text-xs font-bold", log.metrics.biasScore > 0.7 ? "text-red-400" : "text-slate-500")}>
                                        Bias: {log.metrics.biasScore}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    <div ref={logsEndRef} />
                </div>
            </div>

            {/* Right Pane - Detail */}
            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="w-1/2 h-full absolute right-0 top-0 z-20"
                    >
                        <DetailInspector log={selectedLog} onClose={() => setSelectedId(null)} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
