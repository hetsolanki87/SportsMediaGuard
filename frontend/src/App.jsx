import React, { useState } from 'react';
import axios from 'axios';

export default function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('media', file);

    try {
      const response = await axios.post('http://localhost:5000/api/analyze', formData);
      setResult(response.data);
    } catch (error) {
      alert("Backend Connection Failed! Ensure 'node server.js' is running in Terminal 1.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#e2e8f0', minHeight: '100vh', padding: '40px', fontFamily: 'sans-serif' }}>
      {/* Header */}
      <header style={{ maxWidth: '1000px', margin: '0 auto 50px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span style={{ fontSize: '40px' }}>🛡️</span>
          <h1 style={{ fontSize: '28px', margin: 0, fontWeight: 'bold', color: 'white' }}>SportsMediaGuard</h1>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ margin: 0, fontWeight: 'bold' }}>Het Solanki</p>
          <p style={{ margin: 0, fontSize: '12px', color: '#60a5fa' }}>SYNTAX SQUAD</p>
        </div>
      </header>

      <main style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Upload Card */}
        <div style={{ backgroundColor: '#1e293b', borderRadius: '24px', padding: '40px', textAlign: 'center', border: '1px solid #334155', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
          <div style={{ fontSize: '50px', marginBottom: '20px' }}>📁</div>
          <h2 style={{ color: 'white', marginBottom: '10px' }}>Secure Asset Upload</h2>
          <p style={{ color: '#94a3b8', marginBottom: '30px' }}>Upload media for forensic analysis and blockchain check.</p>
          
          <input 
            type="file" 
            onChange={(e) => setFile(e.target.files[0])}
            style={{ marginBottom: '30px', display: 'block', width: '100%', color: '#94a3b8' }}
          />

          <button 
            onClick={handleUpload}
            disabled={!file || loading}
            style={{ 
                backgroundColor: '#2563eb', 
                color: 'white', 
                padding: '15px 40px', 
                borderRadius: '12px', 
                fontWeight: 'bold', 
                border: 'none', 
                cursor: file && !loading ? 'pointer' : 'not-allowed',
                opacity: file && !loading ? 1 : 0.5
            }}
          >
            {loading ? "Analyzing..." : "Start Forensic Scan"}
          </button>
        </div>

        {/* Results */}
        {result && (
          <div style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div style={{ backgroundColor: '#1e293b', padding: '30px', borderRadius: '20px', border: '1px solid #334155' }}>
              <p style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 'bold' }}>RISK SCORE</p>
              <h3 style={{ fontSize: '48px', margin: '10px 0', color: '#4ade80' }}>{result.visionAnalysis.riskScore}/100</h3>
              <p style={{ fontSize: '14px', color: '#4ade80' }}>✅ Asset Verified</p>
            </div>
            <div style={{ backgroundColor: '#1e293b', padding: '30px', borderRadius: '20px', border: '1px solid #334155' }}>
              <p style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 'bold' }}>BLOCKCHAIN HASH</p>
              <p style={{ fontSize: '11px', fontFamily: 'monospace', wordBreak: 'break-all', backgroundColor: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '8px', color: '#93c5fd' }}>
                {result.logEntry.hash}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}