export default async function handler(req, res) {
    // Vercel Dashboard থেকে এই কি (Key) টি আসবে
    const API_KEY = process.env.GEMINI_API_KEY; 
    const MODEL = "gemini-1.5-flash-lite"; 

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: "API connection failed" });
    }
              }
