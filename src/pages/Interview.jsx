import React, {useState} from 'react';
import { postInterview } from '../api/api';

export default function Interview({ token }) {
  const [company,setCompany] = useState('Amazon');
  const [role,setRole] = useState('SDE');
  const [questions,setQuestions] = useState(null);

  const generate = async () => {
    try {
      const resp = await postInterview({ company, role }, token);
      setQuestions(resp.data.questions || []);
    } catch (err) {
      console.error(err);
      alert('Failed to generate');
    }
  };

  return (
    <div>
      <h2>Interview Prep</h2>
      <select value={company} onChange={e=>setCompany(e.target.value)}>
        <option>Amazon</option><option>Google</option><option>Microsoft</option>
      </select>
      <select value={role} onChange={e=>setRole(e.target.value)}>
        <option>SDE</option><option>ML Engineer</option><option>Data Scientist</option>
      </select>
      <button onClick={generate}>Generate</button>

      {questions && questions.map((q,i)=>(
        <div key={i}>
          <h4>{q.question} <small>({q.difficulty})</small></h4>
          <pre>{q.answer}</pre>
          {q.followups?.map((f,fi)=> <div key={fi}>— {f}</div>)}
        </div>
      ))}
    </div>
  );
}
