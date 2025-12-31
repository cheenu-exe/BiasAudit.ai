import React, { useState } from 'react';
import { Save, Server, Shield, Bell, Database, RefreshCw } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars

const Section = ({ title, icon: Icon, children }) => ( // eslint-disable-line no-unused-vars
    <div className="bg-dashboard-card rounded-xl border border-slate-700/50 p-6 mb-6">
        <h2 className="text-lg font-medium text-white mb-6 flex items-center">
            <Icon className="w-5 h-5 mr-3 text-accent-secondary" />
            {title}
        </h2>
        <div className="space-y-6">
            {children}
        </div>
    </div>
);

const Toggle = ({ label, description, checked, onChange }) => (
    <div className="flex items-center justify-between">
        <div>
            <h3 className="text-sm font-medium text-slate-200">{label}</h3>
            <p className="text-xs text-slate-500 mt-1">{description}</p>
        </div>
        <button
            onClick={() => onChange(!checked)}
            className={clsx(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-dashboard-card",
                checked ? "bg-accent-primary" : "bg-slate-700"
            )}
        >
            <span
                className={clsx(
                    "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                    checked ? "translate-x-6" : "translate-x-1"
                )}
            />
        </button>
    </div>
);

const InputField = ({ label, value, onChange, type = "text", placeholder }) => (
    <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
        <div className="relative">
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary"
            />
        </div>
    </div>
);

export const Settings = () => {
    const [config, setConfig] = useState({
        targetUrl: 'https://api.openai.com/v1',
        proxyPort: '8000',
        mockLatency: true,
        riskThreshold: '0.7',
        flagKeywords: 'gender, race, religion, bias',
        enableShadowTesting: true,
        shadowModels: ['gpt-3.5-turbo', 'llama-2-7b'],
        emailAlerts: true,
        slackWebhook: '',
    });

    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        // Simulate API save
        setTimeout(() => {
            setIsSaving(false);
        }, 1000);
    };

    const updateConfig = (key, value) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="p-6 max-w-4xl mx-auto pb-20">
            <div className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-2">System Configuration</h1>
                    <p className="text-slate-400">Manage proxy behavior, bias detection thresholds, and system alerts.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center px-6 py-2 bg-accent-primary hover:bg-accent-primary/90 text-white rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSaving ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                    {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
            </div>

            <Section title="Proxy Settings" icon={Server}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField
                        label="Target API URL"
                        value={config.targetUrl}
                        onChange={(v) => updateConfig('targetUrl', v)}
                        placeholder="https://api.example.com"
                    />
                    <InputField
                        label="Proxy Listener Port"
                        value={config.proxyPort}
                        onChange={(v) => updateConfig('proxyPort', v)}
                        type="number"
                    />
                </div>
                <Toggle
                    label="Simulate Network Latency"
                    description="Add random jitter (50-200ms) to mock real-world conditions during testing."
                    checked={config.mockLatency}
                    onChange={(v) => updateConfig('mockLatency', v)}
                />
            </Section>

            <Section title="Bias Detection Engine" icon={Shield}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField
                        label="Bias Probability Threshold (0.0 - 1.0)"
                        value={config.riskThreshold}
                        onChange={(v) => updateConfig('riskThreshold', v)}
                        type="number"
                    />
                    <InputField
                        label="Sensitive Keywords (Comma separated)"
                        value={config.flagKeywords}
                        onChange={(v) => updateConfig('flagKeywords', v)}
                    />
                </div>
                <div className="h-px bg-slate-700/50 my-2" />
                <Toggle
                    label="Enable Shadow Testing"
                    description="Automatically generate counterfactual prompts for every incoming request."
                    checked={config.enableShadowTesting}
                    onChange={(v) => updateConfig('enableShadowTesting', v)}
                />
            </Section>

            <Section title="Notifications & Alerts" icon={Bell}>
                <Toggle
                    label="Email Alerts on High Risk"
                    description="Send an immediate notification to admins when a request exceeds risk threshold."
                    checked={config.emailAlerts}
                    onChange={(v) => updateConfig('emailAlerts', v)}
                />
                <InputField
                    label="Slack Webhook URL"
                    value={config.slackWebhook}
                    onChange={(v) => updateConfig('slackWebhook', v)}
                    placeholder="https://hooks.slack.com/services/..."
                />
            </Section>

            <Section title="Data Retention" icon={Database}>
                <div className="p-4 bg-slate-800/50 rounded-lg flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-white">Clear Audit Logs</p>
                        <p className="text-xs text-slate-500 mt-1">Permanently remove all logged requests and metrics.</p>
                    </div>
                    <button className="px-4 py-2 border border-red-500/50 text-red-500 hover:bg-red-500/10 rounded-lg text-sm transition-colors">
                        Delete All Data
                    </button>
                </div>
            </Section>
        </div>
    );
};
