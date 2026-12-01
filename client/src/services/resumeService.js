import api, { getErrorMessage } from './api';

// All resume CRUD calls. Every request automatically carries the JWT
// via the axios interceptor in api.js.
export const listResumes = () => api.get('/resumes').then((r) => r.data.resumes);
export const getResume = (id) => api.get(`/resumes/${id}`).then((r) => r.data.resume);
export const createResume = (data = {}) =>
  api.post('/resumes', data).then((r) => r.data.resume);
export const updateResume = (id, data) =>
  api.put(`/resumes/${id}`, data).then((r) => r.data.resume);
export const deleteResume = (id) =>
  api.delete(`/resumes/${id}`).then((r) => r.data);
export const updateSections = (id, sectionOrder, hiddenSections) =>
  api
    .patch(`/resumes/${id}/sections`, { sectionOrder, hiddenSections })
    .then((r) => r.data);
export const updateTemplate = (id, template) =>
  api.patch(`/resumes/${id}/template`, { template }).then((r) => r.data);
export const duplicateResume = (id) =>
  api.post(`/resumes/${id}/duplicate`, {}).then((r) => r.data.resume);

export { getErrorMessage };
