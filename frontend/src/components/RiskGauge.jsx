import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export const RiskGauge = ({ riskScore }) => {
    // riskScore is 0 to 1
    const score = Math.round(riskScore * 100);

    const data = {
        labels: ['Risk', 'Safe'],
        datasets: [
            {
                data: [score, 100 - score],
                backgroundColor: [
                    score > 70 ? '#ef4444' : score > 40 ? '#f59e0b' : '#10b981',
                    '#334155',
                ],
                borderWidth: 0,
                cutout: '75%',
            },
        ],
    };

    const options = {
        plugins: {
            legend: { display: false },
            tooltip: { enabled: false },
        },
        rotation: -90,
        circumference: 180,
    };

    return (
        <div className="bg-dashboard-card p-6 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center relative">
            <h3 className="text-slate-400 font-medium absolute top-6 left-6">Current Risk Score</h3>
            <div className="w-48 h-24 mt-8 relative">
                <Doughnut data={data} options={options} />
                <div className="absolute inset-0 flex items-end justify-center pb-2">
                    <div className="text-center">
                        <span className="text-3xl font-bold text-white">{score}</span>
                        <span className="text-slate-500 text-sm ml-1">/ 100</span>
                    </div>
                </div>
            </div>
            <p className="mt-2 text-sm text-slate-400">
                {score > 70 ? 'High Risk Detected' : score > 40 ? 'Moderate Risk Monitor' : 'System Healthy'}
            </p>
        </div>
    );
};
