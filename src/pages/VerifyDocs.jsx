import React, {useState} from 'react';
import FileUpload from '../components/FileUpload';
import { postVerifyDocs } from '../api/api';

export default function VerifyDocs({ token }) {
  const [keys, setKeys] = useState([]);
  const [result, setResult] = useState(null);

  const onUploaded = (key) => setKeys(prev => [...prev, key]);

  const verify = async () => {
    const resp = await postVerifyDocs({ userId:'user123', documents: keys }, token);
    setResult(resp.data);
  };

  return (
    <div>
      <h2>Upload Documents</h2>
      <FileUpload folder="uploads/documents" onUploaded={onUploaded} />
      <FileUpload folder="uploads/documents" onUploaded={onUploaded} />
      <FileUpload folder="uploads/documents" onUploaded={onUploaded} />
      <div>Uploaded: {keys.join(', ')}</div>
      <button onClick={verify} disabled={keys.length===0}>Verify</button>

      {result && (
        <div>
          <h3>Credibility: {result.credibilityScore}</h3>
          <pre>{JSON.stringify(result.mismatches, null, 2)}</pre>
          <p>{result.summary}</p>
        </div>
      )}
    </div>
  );
}
