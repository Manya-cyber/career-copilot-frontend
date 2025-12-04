import React, {useState} from 'react';
import Login from './pages/Login';
import Interview from './pages/Interview';
import ResumeBuilder from './pages/ResumeBuilder';
import VerifyDocs from './pages/VerifyDocs';

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('cc_token'));
  const [view, setView] = useState('landing'); // Changed from 'interview'

  // Show Landing Page first
  if (!token && view === 'landing') {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h1>Welcome to Career Copilot 🚀</h1>
        <p>Your AI-powered career assistant</p>
        
        <div style={{ marginTop: '30px' }}>
          <button 
            onClick={() => setView('login')}
            style={{ 
              padding: '12px 24px', 
              fontSize: '16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Get Started
          </button>
        </div>
        
        <div style={{ marginTop: '50px' }}>
          <h3>Features:</h3>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
            <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', width: '200px' }}>
              <h4>🤖 AI Interviews</h4>
              <p>Practice with AI interviewers</p>
            </div>
            <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', width: '200px' }}>
              <h4>📄 Resume Builder</h4>
              <p>Create professional resumes</p>
            </div>
            <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', width: '200px' }}>
              <h4>🔍 Document Verify</h4>
              <p>Verify your documents</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show Login Page
  if (!token) {
    return <Login onLogin={t => {
      setToken(t);
      setView('interview'); // Redirect to dashboard after login
    }} />;
  }

  // Show Dashboard (after login)
  return (
    <div>
      <h1>Career Copilot</h1>
      <nav style={{ marginBottom: '20px' }}>
        <button 
          onClick={()=>setView('interview')}
          style={{ margin: '5px', padding: '8px 16px' }}
        >
          Interview
        </button>
        <button 
          onClick={()=>setView('resume')}
          style={{ margin: '5px', padding: '8px 16px' }}
        >
          Resume
        </button>
        <button 
          onClick={()=>setView('verify')}
          style={{ margin: '5px', padding: '8px 16px' }}
        >
          Verify Docs
        </button>
        <button 
          onClick={() => {
            localStorage.removeItem('cc_token');
            setToken(null);
            setView('landing'); // Go back to landing on logout
          }}
          style={{ margin: '5px', padding: '8px 16px', backgroundColor: '#ff4444', color: 'white' }}
        >
          Logout
        </button>
      </nav>
      
      {view === 'interview' && <Interview token={token} />}
      {view === 'resume' && <ResumeBuilder token={token} />}
      {view === 'verify' && <VerifyDocs token={token} />}
    </div>
  );
}