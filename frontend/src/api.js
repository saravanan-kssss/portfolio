const BASE = '/api';

async function fetchJSON(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json();
}

export const api = {
  getProfile: () => fetchJSON('/profile'),
  getProjects: () => fetchJSON('/projects'),
  getProject: (id) => fetchJSON(`/projects/${id}`),
  getSkills: () => fetchJSON('/skills'),
  getExperience: () => fetchJSON('/experience'),
};
