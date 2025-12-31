import React, { useState, useEffect } from 'react';
import { RealTimeFeed } from './RealTimeFeed';
import { BiasMetricsChart } from './BiasMetricsChart';
import { RiskGauge } from './RiskGauge';
import { AuditTable } from './AuditTable';
import { generateInitialLogs, generateMockLog } from '../lib/mockData';
import { Zap, Shield, AlertOctagon } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, trend, colorType }) => { // eslint-disable-line no-unused-vars
    const styles = {
        primary: "bg-blue-500/10 text-blue-500",
        secondary: "bg-violet-500/10 text-violet-500",
        danger: "bg-red-500/10 text-red-500",
    };

    const activeStyle = styles[colorType] || styles.primary;

    return (
        <div className="bg-dashboard-card p-4 rounded-xl border border-slate-700/50 flex items-center">
            <div className={`p-3 rounded-lg mr-4 ${activeStyle}`}>
                <Icon className="w-6 h-6" />
            </div>
            <div>
                <p className="text-slate-400 text-sm">{label}</p>
                <div className="flex items-baseline">
                    <span className="text-2xl font-bold text-white mr-2">{value}</span>
                    {trend && <span className="text-xs text-green-500">{trend}</span>}
                </div>
            </div>
        </div>
    );
};

export const Dashboard = () => {
    // Initial load with lazy initialization to avoid useEffect setLogs
    const [logs, setLogs] = useState(() => generateInitialLogs(5));
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        // Simulate real-time stream

        // Simulate real-time stream
        const interval = setInterval(() => {
            if (Math.random() > 0.3) {
                const newLog = generateMockLog();
                setLogs(prev => [...prev, newLog]);
            }
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    // Calculate aggregate metrics
    const totalRequests = logs.length;
    const avgBias = logs.length > 0 ? (logs.reduce((acc, log) => acc + parseFloat(log.metrics.biasScore), 0) / logs.length).toFixed(2) : 0;
    const highRiskCount = logs.filter(l => l.riskLevel === 'High').length;

    if (isLoading) {
        return <div className="p-8 text-center text-slate-500">Initializing Proxy Dashboard...</div>;
    }

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard icon={Zap} label="Total Interceptions" value={totalRequests} trend="+12% vs last hour" colorType="primary" />
                <StatCard icon={Shield} label="Avg Bias Score" value={avgBias} colorType="secondary" />
                <StatCard icon={AlertOctagon} label="High Risk Events" value={highRiskCount} colorType="danger" />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
                <div className="lg:col-span-1">
                    <RiskGauge riskScore={parseFloat(avgBias)} />
                </div>
                <div className="lg:col-span-2">
                    <BiasMetricsChart history={logs} />
                </div>
            </div>

            {/* Split Columns: Feed & Logs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
                {/* Left Column: Real-time Feed */}
                <div className="h-full">
                    <RealTimeFeed logs={logs} />
                </div>

                {/* Right Column: Recent Audit Logs */}
                <div className="h-full">
                    <AuditTable logs={logs} />
                </div>
            </div>
        </div>
    );
};
