// Vercel Serverless Function
// This function handles the form submission.

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    try {
        const { fullName, age, testScore } = req.body;

        // Basic validation
        if (!fullName || typeof age !== 'number' || typeof testScore !== 'number') {
            return res.status(400).json({ message: 'Missing or invalid fields' });
        }

        if (fullName.length > 50) {
            return res.status(400).json({ message: 'Name too long' });
        }

        if (testScore < 0 || testScore > 99) {
            return res.status(400).json({ message: 'Test score must be 0-99' });
        }

        // Check if the Database connection string is available
        if (process.env.DATABASE_URL) {
            const { neon } = require('@neondatabase/serverless');
            const sql = neon(process.env.DATABASE_URL);

            await sql`
                INSERT INTO DietScores (FullName, Age, TestScore) 
                VALUES (${fullName}, ${age}, ${testScore})
            `;
        } else {
            // Simulate database latency if not configured
            console.log("DATABASE_URL not found. Simulating DB insert...");
            await new Promise(resolve => setTimeout(resolve, 800));
        }

        // Return success response
        return res.status(200).json({ 
            message: 'Score submitted successfully!',
            data: { fullName, age, testScore }
        });

    } catch (error) {
        console.error('API Error:', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}
