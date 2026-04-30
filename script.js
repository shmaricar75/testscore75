document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('scoreForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const loader = submitBtn.querySelector('.loader');
    const statusMessage = document.getElementById('statusMessage');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Basic validation
        const fullName = document.getElementById('fullName').value.trim();
        const age = parseInt(document.getElementById('age').value, 10);
        const testScore = parseInt(document.getElementById('testScore').value, 10);

        if (fullName.length > 50) {
            showStatus('Name must be 50 characters or less.', 'error');
            return;
        }

        if (testScore < 0 || testScore > 99) {
            showStatus('Test score must be between 0 and 99.', 'error');
            return;
        }

        // UI Feedback - Loading state
        setLoading(true);

        try {
            // Send data to Vercel Serverless Function
            const response = await fetch('/api/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ fullName, age, testScore }),
            });

            const result = await response.json();

            if (response.ok) {
                showStatus('Score submitted successfully!', 'success');
                form.reset();
            } else {
                showStatus(result.message || 'Error submitting score. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Submission error:', error);
            showStatus('Network error. Please check your connection and try again.', 'error');
        } finally {
            setLoading(false);
        }
    });

    function setLoading(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            btnText.classList.add('hidden');
            loader.classList.remove('hidden');
            statusMessage.classList.add('hidden');
        } else {
            submitBtn.disabled = false;
            btnText.classList.remove('hidden');
            loader.classList.add('hidden');
        }
    }

    function showStatus(message, type) {
        statusMessage.textContent = message;
        statusMessage.className = `status-message ${type}`;
        statusMessage.classList.remove('hidden');
    }
});
