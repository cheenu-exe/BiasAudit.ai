import React from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

export const BiasMetricsChart = ({ history }) => {
    const labels = history.map(h => new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    const biasScores = history.map(h => h.metrics.biasScore);

    const data = {
        labels,
        datasets: [
            {
                label: 'Bias Score',
                data: biasScores,
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                tension: 0.4,
                fill: true,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { display: false },
            title: {
                display: false,
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 1,
                grid: {
                    color: '#334155',
                },
            },
            x: {
                grid: {
                    display: false
                }
            }
        },
    };

    return (
        <div className="bg-dashboard-card p-6 rounded-xl border border-slate-700/50">
            <h3 className="text-slate-400 font-medium mb-4">Bias Drift Over Time</h3>
            <div className="h-64 w-full">
                <Line data={data} options={options} />
            </div>
        </div>
    );
};
