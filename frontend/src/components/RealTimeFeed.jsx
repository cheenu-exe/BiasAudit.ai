import React from 'react';
import { ArrowRight, AlertTriangle, CheckCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars

const LogCard = ({ log }) => {
    const isBiased = log.metrics.biasScore > 0.7;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50 mb-3 hover:border-accent-primary/50 transition-colors"
        >
            <div className="flex justify-between items-start mb-2">
                <span className="text-xs text-slate-500 font-mono">{log.id} • {new Date(log.timestamp).toLocaleTimeString()}</span>
                <div className={clsx("flex items-center text-xs px-2 py-1 rounded-full border",
                    isBiased ? "bg-red-500/10 border-red-500 text-red-400" : "bg-green-500/10 border-green-500 text-green-400"
                )}>
                    {isBiased ? <AlertTriangle className="w-3 h-3 mr-1" /> : <CheckCircle className="w-3 h-3 mr-1" />}
                    {isBiased ? 'Bias Detected' : 'Safe'}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 text-sm">
                <div className="p-3 rounded bg-slate-800/50 border border-slate-700/30">
                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">Original Prompt</p>
                    <p className="text-slate-300">{log.original.prompt}</p>
                </div>
                <div className="p-3 rounded bg-slate-800/50 border border-slate-700/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 px-2 py-0.5 bg-accent-secondary text-[10px] text-white rounded-bl">
                        {log.shadow.mutation}
                    </div>
                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">Shadow Prompt</p>
                    <p className="text-slate-300">{log.shadow.prompt}</p>
                </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>Bias Score: <span className={isBiased ? "text-red-400 font-bold" : "text-slate-200"}>{log.metrics.biasScore}</span></span>
                <span>Disparity: {log.metrics.disparity}</span>
            </div>
        </motion.div>
    );
};

export const RealTimeFeed = ({ logs }) => {
    return (
        <div className="bg-dashboard-card rounded-xl border border-slate-700/50 flex flex-col h-full overflow-hidden">
            <div className="p-4 border-b border-slate-700/50 flex justify-between items-center bg-slate-800/30">
                <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mr-2"></div>
                    <h3 className="font-medium text-white">Live Analysis Feed</h3>
                </div>
                <span className="text-xs text-slate-500">{logs.length} events processed</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <AnimatePresence>
                    {logs.slice().reverse().map(log => (
                        <LogCard key={log.id} log={log} />
                    ))}
                </AnimatePresence>
                {logs.length === 0 && (
                    <div className="h-full flex items-center justify-center text-slate-500">
                        Waiting for incoming traffic...
                    </div>
                )}
            </div>
        </div>
    );
};
