import React, {useState} from 'react';
import axios from 'axios';
import { postPresign } from '../api/api';

export default function FileUpload({ folder, onUploaded }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert('Pick a file first');
    setUploading(true);
    try {
      const resp = await postPresign(folder, file.name);
      const { url, key } = resp.data;
      // PUT the file directly to S3
      await axios.put(url, file, { headers: { 'Content-Type': file.type } });
      onUploaded(key);
    } catch (err) {
      console.error(err);
      alert('Upload failed');
    } finally { setUploading(false); }
  };

  return (
    <div>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={handleUpload} disabled={!file || uploading}>
        {uploading ? 'Uploading...' : 'Upload'}
      </button>
    </div>
  );
}
