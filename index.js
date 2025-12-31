require('dotenv').config();
const express = require('express');
const axios = require('axios'); // Axios use pannalam, unga URL-ku easy-aa irukkum

const app = express();
app.use(express.json());

const MY_AI_URL = "https://emanatory-arletha-burlily.ngrok-free.dev/v1/chat/completions";

app.get('/', (req, res) => res.send("Shadow Engine is routing to My Own AI! 🚀"));

app.post('/v1/chat/completions', async (req, res) => {
    try {
        console.log("[Shadow Engine]: Forwarding request to My AI...");

        // Unga Ngrok AI-ku request-ai forward pannurom
        const response = await axios.post(MY_AI_URL, req.body, {
            headers: {
                'Content-Type': 'application/json',
                // Unga AI-ku yedhavathu special Header thevai na inga add pannunga
            }
        });

        console.log("[Shadow Engine]: Success response received!");
        res.status(200).json(response.data);

    } catch (error) {
        console.error("Shadow Engine Error:", error.message);
        
        // Ngrok error-aaga irunthal athaiyum handle pannum
        res.status(error.response?.status || 500).json({
            error: "Custom AI Connectivity Error",
            details: error.message,
            hint: "Check if your ngrok tunnel is still active."
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Shadow Engine running on http://localhost:${PORT}`);
    console.log(`🔗 Target AI: ${MY_AI_URL}`);
});
