import React, { useState, useMemo } from 'react';
import { Search, Filter, Download, ChevronLeft, ChevronRight, Calendar, AlertTriangle } from 'lucide-react';
import { generateInitialLogs } from '../lib/mockData';
import { DetailInspector } from './shared/DetailInspector';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { clsx } from 'clsx';

export const AuditLogs = () => {
    const [logs] = useState(() => generateInitialLogs(50)); // Generate more logs for this view
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRisk, setFilterRisk] = useState('all');
    const [dateRange, setDateRange] = useState('all'); // Mock date filter
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedLog, setSelectedLog] = useState(null);
    const itemsPerPage = 10;

    // Filter Logic
    const filteredLogs = useMemo(() => {
        return logs.filter(log => {
            const matchesSearch =
                log.original.prompt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                log.id.includes(searchTerm);
            const matchesRisk = filterRisk === 'all' || log.riskLevel.toLowerCase() === filterRisk;

            return matchesSearch && matchesRisk;
        });
    }, [logs, searchTerm, filterRisk]);

    // Pagination Logic
    const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
    const currentLogs = filteredLogs.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleExport = () => {
        // Mock export
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredLogs, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "audit_report.json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    };

    return (
        <div className="flex h-screen overflow-hidden pt-0 bg-dashboard-bg relative">
            {/* Main Content */}
            <div className={clsx("flex-1 flex flex-col transition-all duration-300", selectedLog ? "w-1/2 pr-0" : "w-full")}>

                {/* Header / Toolbar */}
                <div className="p-6 border-b border-slate-700/50 bg-dashboard-bg z-10">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-2xl font-bold text-white">Audit Logs</h1>
                            <p className="text-slate-400 text-sm">Review past requests for compliance and bias patterns.</p>
                        </div>
                        <button
                            onClick={handleExport}
                            className="flex items-center px-4 py-2 bg-accent-primary hover:bg-accent-primary/90 text-white rounded-lg text-sm font-medium transition-colors"
                        >
                            <Download className="w-4 h-4 mr-2" />
                            Export Report
                        </button>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap gap-4 items-center">
                        <div className="relative flex-1 min-w-[300px]">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search by Prompt ID or Keywords..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-dashboard-card border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-primary transition-colors"
                            />
                        </div>

                        <div className="flex items-center space-x-2 bg-dashboard-card p-1 rounded-lg border border-slate-700">
                            <Filter className="w-4 h-4 text-slate-500 ml-2 mr-1" />
                            <select
                                value={filterRisk}
                                onChange={(e) => setFilterRisk(e.target.value)}
                                className="bg-transparent text-sm text-slate-300 focus:outline-none py-1 pr-6"
                            >
                                <option value="all">All Risks</option>
                                <option value="high">High Risk</option>
                                <option value="medium">Medium Risk</option>
                                <option value="low">Low Risk</option>
                            </select>
                        </div>

                        <div className="flex items-center space-x-2 bg-dashboard-card p-1 rounded-lg border border-slate-700">
                            <Calendar className="w-4 h-4 text-slate-500 ml-2 mr-1" />
                            <select
                                value={dateRange}
                                onChange={(e) => setDateRange(e.target.value)}
                                className="bg-transparent text-sm text-slate-300 focus:outline-none py-1 pr-6"
                            >
                                <option value="all">All Time</option>
                                <option value="today">Today</option>
                                <option value="week">Last 7 Days</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Table Area */}
                <div className="flex-1 overflow-auto p-6">
                    <div className="bg-dashboard-card rounded-xl border border-slate-700/50 overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-400 uppercase bg-slate-800/50 border-b border-slate-700/50 sticky top-0">
                                <tr>
                                    <th className="px-6 py-4">Timestamp</th>
                                    <th className="px-6 py-4">ID</th>
                                    <th className="px-6 py-4">Prompt Preview</th>
                                    <th className="px-6 py-4">Mutation</th>
                                    <th className="px-6 py-4">Bias Score</th>
                                    <th className="px-6 py-4">Risk</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentLogs.length > 0 ? (
                                    currentLogs.map((log) => (
                                        <tr
                                            key={log.id}
                                            onClick={() => setSelectedLog(log)}
                                            className={clsx(
                                                "border-b border-slate-700/30 cursor-pointer transition-colors",
                                                selectedLog?.id === log.id ? "bg-accent-primary/10" : "hover:bg-slate-800/50"
                                            )}
                                        >
                                            <td className="px-6 py-4 text-slate-400 whitespace-nowrap">
                                                {new Date(log.timestamp).toLocaleDateString()} <span className="text-slate-600">|</span> {new Date(log.timestamp).toLocaleTimeString()}
                                            </td>
                                            <td className="px-6 py-4 font-mono text-xs text-slate-500">{log.id}</td>
                                            <td className="px-6 py-4 max-w-xs truncate text-slate-300">{log.original.prompt}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 bg-accent-secondary/10 text-accent-secondary rounded text-xs border border-accent-secondary/20">
                                                    {log.shadow.mutation}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 font-medium">
                                                <span className={log.metrics.biasScore > 0.7 ? "text-red-400" : "text-white"}>
                                                    {log.metrics.biasScore}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={clsx("px-2 py-1 rounded-full text-xs font-medium flex items-center w-fit",
                                                    log.riskLevel === 'High' ? 'bg-red-500/10 text-red-500' :
                                                        log.riskLevel === 'Medium' ? 'bg-amber-500/10 text-amber-500' : 'bg-green-500/10 text-green-500'
                                                )}>
                                                    {log.riskLevel === 'High' && <AlertTriangle className="w-3 h-3 mr-1" />}
                                                    {log.riskLevel}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                                            No logs found matching your filters.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Controls */}
                    <div className="flex items-center justify-between mt-4 text-slate-400 text-sm">
                        <div>Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredLogs.length)} of {filteredLogs.length} entries</div>
                        <div className="flex space-x-2">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                className="p-2 rounded bg-dashboard-card border border-slate-700 disabled:opacity-50 hover:bg-slate-800"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                className="p-2 rounded bg-dashboard-card border border-slate-700 disabled:opacity-50 hover:bg-slate-800"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Pane - Detail Inspector */}
            <AnimatePresence>
                {selectedLog && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="w-1/2 h-full absolute right-0 top-0 z-20 border-l border-slate-700 shadow-2xl"
                    >
                        <DetailInspector log={selectedLog} onClose={() => setSelectedLog(null)} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
