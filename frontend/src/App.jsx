import React, { useEffect, useState } from 'react';

function App() {
    const [message, setMessage] = useState('Connecting...');
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');

    useEffect(() => {
        fetch('/api/')
            .then(res => res.json())
            .then(data => setMessage(data.message))
            .catch(() => setMessage('Backend connection failed'));
    }, []);

    const askAI = async () => {
        try {
            const response = await fetch('/api/ask', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ question })
            });

            const data = await response.json();
            setAnswer(data.answer || data.error);
        } catch {
            setAnswer('Unable to connect to backend');
        }
    };

    return (
        <div className="container">
            <h1>AI Scholars</h1>

            <p>Welcome to your AI-powered learning platform.</p>

            <div className="status">
                Backend Status: {message}
            </div>

            <div className="chat">
                <h2>AI Learning Assistant</h2>

                <input
                    type="text"
                    placeholder="Ask your learning question..."
                    value={question}
                    onChange={e => setQuestion(e.target.value)}
                />

                <button onClick={askAI} disabled={!question.trim()}>
                    Ask AI
                </button>

                <div className="answer">
                    {answer}
                </div>
            </div>
        </div>
    );
}

export default App;
