import React, {useState} from 'react';
import FileUpload from '../components/FileUpload';
import { postAuthFace } from '../api/api';

export default function Login({ onLogin }) {
  const [status, setStatus] = useState('');

  const handleUploaded = async (key) => {
    setStatus('Verifying face...');
    try {
      // send to backend for Rekognition compare
      const resp = await postAuthFace({ userId: 'user123', selfieKey: key });
      const data = resp.data;
      if (data.success) {
        // store token
        localStorage.setItem('cc_token', data.token);
        onLogin(data.token);
      } else {
        alert('Face not recognized: ' + (data.message || 'Try again'));
      }
    } catch (err) {
      console.error(err);
      alert('Login failed');
    } finally {
      setStatus('');
    }
  };

  return (
    <div>
      <h2>Face Login</h2>
      <FileUpload folder="uploads/documents" onUploaded={handleUploaded} />
      <div>{status}</div>
    </div>
  );
}
