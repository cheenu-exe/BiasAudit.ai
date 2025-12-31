const API_BASE_URL = 'http://localhost:8000';

export const api = {
    startAudit: async (prompt, model = 'gpt-4-turbo') => {
        try {
            const response = await fetch(`${API_BASE_URL}/audit/start`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // 'X-API-Key': 'bias-audit-demo-key-123' // Add if enforcement enabled
                },
                body: JSON.stringify({ prompt, model })
            });
            if (!response.ok) throw new Error('Failed to start audit');
            return await response.json();
        } catch (error) {
            console.error("API Error:", error);
            throw error;
        }
    },

    getAuditParams: async (auditId) => {
        try {
            const response = await fetch(`${API_BASE_URL}/audit/${auditId}`, {
                headers: {
                    // 'X-API-Key': 'bias-audit-demo-key-123'
                },
            });
            if (!response.ok) throw new Error('Failed to fetch audit results');
            return await response.json();
        } catch (error) {
            console.error("API Error:", error);
            throw error;
        }
    }
};
