import axios from 'axios';
export const API_BASE = 'https://xlkff71eif.execute-api.ap-south-1.amazonaws.com';

export const postPresign = (folder, filename) =>
  axios.post(`${API_BASE}/upload/presign`, { folder, filename });

export const postAuthFace = (payload, token=null) =>
  axios.post(`${API_BASE}/auth/face`, payload, token ? { headers: { Authorization: `Bearer ${token}` } } : {});

export const postInterview = (payload, token) =>
  axios.post(`${API_BASE}/interview/generate`, payload, { headers:{ Authorization:`Bearer ${token}` } });

export const postResumeGenerate = (payload, token) =>
  axios.post(`${API_BASE}/resume/generate`, payload, { headers:{ Authorization:`Bearer ${token}` } });

export const postVerifyDocs = (payload, token) =>
  axios.post(`${API_BASE}/verify/docs`, payload, { headers:{ Authorization:`Bearer ${token}` } });

export const getHealth = () => axios.get(`${API_BASE}/health`);
