import React, {useState} from 'react';
import { postResumeGenerate } from '../api/api';

export default function ResumeBuilder({ token }) {
  const [form, setForm] = useState({name:'Test', skills:'React,AWS', projects:'Proj1'});
  const [resumes, setResumes] = useState([]);

  const submit = async () => {
    const body = {
      userId: 'user123',
      personal: { name: form.name },
      skills: form.skills.split(','),
      projects: form.projects.split(',')
    };
    const resp = await postResumeGenerate(body, token);
    setResumes(resp.data.versions || []);
  };

  return (
    <div>
      <h2>Resume Builder</h2>
      <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
      <input value={form.skills} onChange={e=>setForm({...form,skills:e.target.value})} />
      <input value={form.projects} onChange={e=>setForm({...form,projects:e.target.value})} />
      <button onClick={submit}>Generate</button>

      {resumes.map((r,i)=>(
        <div key={i}>
          <h4>{r.title}</h4>
          <div dangerouslySetInnerHTML={{__html: r.content_html}} />
          {r.pdfKey && <a href={`https://s3.${REGION}.amazonaws.com/${S3_BUCKET}/${r.pdfKey}`} target="_blank">Download PDF</a>}
        </div>
      ))}
    </div>
  );
}
