import React, { useState } from 'react';
import axios from 'axios';
import './KeywordResearch.css';

const KeywordResearch = () => {
    const [topic, setTopic] = useState('');
    const [numKeywords, setNumKeywords] = useState(60);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [results, setResults] = useState([]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResults([]);

        try {
            const response = await axios.post('https://eliteassociate1.app.n8n.cloud/webhook/keywords', {
                "topic": topic,
                "No of Keywords": numKeywords
            });

            if (Array.isArray(response.data)) {
                setResults(response.data);
            } else {
                setError('Unexpected response format from server.');
            }
        } catch (err) {
            setError('Failed to fetch keywords. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="keyword-research-container">
            <header className="header">
                <h1>Keyword Research Tool</h1>
                <p>Generate high-quality keywords for your content.</p>
            </header>

            <div className="search-section">
                <form onSubmit={handleSubmit} className="search-form">
                    <div className="form-group">
                        <label htmlFor="topic">Topic</label>
                        <input
                            type="text"
                            id="topic"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g. Software course in Nagpur"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="numKeywords">Number of Keywords</label>
                        <input
                            type="number"
                            id="numKeywords"
                            value={numKeywords}
                            onChange={(e) => setNumKeywords(parseInt(e.target.value))}
                            min="1"
                            max="100"
                            required
                        />
                    </div>
                    <button type="submit" disabled={loading} className="submit-btn">
                        {loading ? 'Generating...' : 'Get Keywords'}
                    </button>
                </form>
            </div>

            {error && <div className="error-message">{error}</div>}

            {results.length > 0 && (
                <div className="results-section">
                    <h2>Results ({results.length})</h2>
                    <div className="table-container">
                        <table className="results-table">
                            <thead>
                                <tr>
                                    <th>Sr. No.</th>
                                    <th>Topic</th>
                                    <th>Keyword</th>
                                </tr>
                            </thead>
                            <tbody>
                                {results.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item['Sr. No.']}</td>
                                        <td>{item['Topic']}</td>
                                        <td>{item['Keyword']}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default KeywordResearch;
