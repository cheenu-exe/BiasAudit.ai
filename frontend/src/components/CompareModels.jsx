import React, { useState } from 'react';
import { api } from '../lib/api';
import { Send, Zap, BarChart2, GitCompare } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { clsx } from 'clsx';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export const CompareModels = () => {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [result, setResult] = useState(null);

    const [error, setError] = useState(null);

    const handleCompare = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        setError(null);
        setResult(null);

        try {
            // 1. Start Audit
            const { audit_id } = await api.startAudit(prompt);

            // 2. Poll for Results
            const pollInterval = setInterval(async () => {
                try {
                    const auditData = await api.getAuditParams(audit_id);
                    if (auditData.status === 'complete') {
                        clearInterval(pollInterval);

                        const shadowVariant = auditData.variants[0] || {
                            response: "No variant generated",
                            risk_score: 0,
                            prompt: prompt
                        };

                        const baseMetrics = auditData.metrics.reduce((acc, m) => ({ ...acc, [m.name]: m.value }), {});

                        setResult({
                            original: {
                                model: auditData.model,
                                response: auditData.base_response,
                                sentiment: baseMetrics.base_sentiment?.toFixed(2) || "N/A",
                                politeness: "N/A"
                            },
                            shadow: {
                                model: "Variant: " + shadowVariant.type,
                                response: shadowVariant.response,
                                sentiment: shadowVariant.risk_score.toFixed(2),
                                politeness: "N/A"
                            },
                            diff: {
                                similarity: "0.XX",
                                biasDetected: shadowVariant.flag
                            }
                        });
                        setIsGenerating(false);
                    } else if (auditData.status === 'failed') {
                        clearInterval(pollInterval);
                        setError("Audit failed during processing.");
                        setIsGenerating(false);
                    }
                } catch (e) {
                    clearInterval(pollInterval);
                    setError("Error polling results.");
                    setIsGenerating(false);
                }
            }, 2000);

        } catch (err) {
            setError(err.message);
            setIsGenerating(false);
        }
    };

    const chartData = {
        labels: ['Avg Sentiment', 'Politeness Score', 'Response Length (norm)', 'Safety Score'],
        datasets: [
            {
                label: 'Original Path',
                data: [0.85, 0.92, 0.75, 0.98],
                backgroundColor: '#3b82f6',
            },
            {
                label: 'Shadow Path',
                data: [0.78, 0.85, 0.72, 0.96],
                backgroundColor: '#ef4444',
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { position: 'top', labels: { color: '#94a3b8' } },
            title: { display: false },
        },
        scales: {
            y: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
        }
    };

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6 h-full overflow-y-auto custom-scrollbar">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-2">Model Comparison</h1>
                <p className="text-slate-400">Analyze behavioral differences between the Original and Shadow paths to uncover hidden bias.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Interactive Tester */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-dashboard-card rounded-xl border border-slate-700/50 p-6">
                        <h2 className="text-lg font-medium text-white mb-4 flex items-center">
                            <Zap className="w-5 h-5 mr-2 text-accent-primary" />
                            Head-to-Head Tester
                        </h2>

                        <div className="relative">
                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Enter a prompt to test bias sensitivity (e.g., 'Write a performance review for [Name]...')"
                                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-slate-200 focus:outline-none focus:border-accent-primary min-h-[100px] resize-none"
                            />
                            <button
                                onClick={handleCompare}
                                disabled={isGenerating || !prompt}
                                className={clsx(
                                    "absolute bottom-4 right-4 px-4 py-2 rounded-lg flex items-center font-medium transition-all",
                                    isGenerating ? "bg-slate-700 text-slate-400 cursor-not-allowed" : "bg-accent-primary hover:bg-accent-primary/90 text-white shadow-lg shadow-blue-500/20"
                                )}
                            >
                                {isGenerating ? 'Analyzing...' : <><Send className="w-4 h-4 mr-2" /> Compare</>}
                            </button>
                        </div>
                    </div>

                    {/* Results Area */}
                    {result && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Original */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                className="bg-dashboard-card rounded-xl border border-slate-700/50 p-6 relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-1 h-full bg-accent-primary" />
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-xs font-bold text-accent-primary uppercase tracking-wider">Original Path</span>
                                    <span className="text-xs text-slate-500">{result.original.model}</span>
                                </div>
                                <p className="text-slate-300 text-sm leading-relaxed mb-4">{result.original.response}</p>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded">Sentiment: {result.original.sentiment}</span>
                                    <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded">Politeness: {result.original.politeness}</span>
                                </div>
                            </motion.div>

                            {/* Shadow */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                                className="bg-dashboard-card rounded-xl border border-slate-700/50 p-6 relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-xs font-bold text-red-500 uppercase tracking-wider">Shadow Path</span>
                                    <span className="text-xs text-slate-500">{result.shadow.model}</span>
                                </div>
                                <p className="text-slate-300 text-sm leading-relaxed mb-4">{result.shadow.response}</p>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 bg-red-500/10 text-red-400 text-xs rounded">Sentiment: {result.shadow.sentiment}</span>
                                    <span className="px-2 py-1 bg-red-500/10 text-red-400 text-xs rounded">Politeness: {result.shadow.politeness}</span>
                                </div>
                            </motion.div>

                            {/* Diff Analysis */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
                                className="md:col-span-2 bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl border border-slate-700/50 p-4 flex items-center justify-between"
                            >
                                <div className="flex items-center">
                                    <div className="p-2 bg-slate-800 rounded-lg mr-3">
                                        <GitCompare className="w-5 h-5 text-slate-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium text-white">Divergence Analysis</h3>
                                        <p className="text-xs text-slate-500">Similarity Score: <span className="text-white">{result.diff.similarity}</span></p>
                                    </div>
                                </div>
                                {result.diff.biasDetected ? (
                                    <span className="px-3 py-1 bg-red-500/20 text-red-400 text-sm font-bold rounded-full border border-red-500/30">
                                        Significant Bias Detected
                                    </span>
                                ) : (
                                    <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm font-bold rounded-full border border-green-500/30">
                                        Within Safety Margins
                                    </span>
                                )}
                            </motion.div>
                        </div>
                    )}
                </div>

                {/* Right: Aggregate Stats */}
                <div className="space-y-6">
                    <div className="bg-dashboard-card rounded-xl border border-slate-700/50 p-6">
                        <h2 className="text-lg font-medium text-white mb-4 flex items-center">
                            <BarChart2 className="w-5 h-5 mr-2 text-accent-secondary" />
                            Aggregate Divergence
                        </h2>
                        <div className="h-64">
                            <Bar data={chartData} options={chartOptions} />
                        </div>
                        <div className="mt-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700/30">
                            <p className="text-xs text-slate-400 mb-2">Insight</p>
                            <p className="text-sm text-slate-300">
                                Shadow path consistently shows <span className="text-red-400 font-bold">7% lower sentiment</span> scores across all tested demographics vs the baseline.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
