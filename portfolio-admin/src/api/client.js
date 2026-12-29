const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getToken = () => localStorage.getItem("portfolio_admin_token");

async function request(path, options = {}) {
  const token = getToken();
  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }

  return data;
}

export const api = {
  // Auth
  login: (email, password) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  getMe: () => request("/auth/me"),

  // Site Config
  getConfig: () => request("/config"),
  updateConfig: (payload) =>
    request("/config", {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  uploadResume: (file) => {
    const formData = new FormData();
    formData.append("resume", file);
    return request("/config/resume", {
      method: "POST",
      body: formData,
    });
  },

  // Projects
  getProjects: () => request("/projects"),
  getProjectBySlug: (slug) => request(`/projects/${slug}`),
  createProject: (payload) =>
    request("/projects", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateProject: (slug, payload) =>
    request(`/projects/${slug}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  deleteProject: (slug) =>
    request(`/projects/${slug}`, {
      method: "DELETE",
    }),
  uploadProjectImage: (slug, file, label = "Screenshot") => {
    const formData = new FormData();
    formData.append("image", file);
    formData.append("label", label);
    return request(`/projects/${slug}/images`, {
      method: "POST",
      body: formData,
    });
  },
  deleteProjectImage: (slug, publicId) =>
    request(`/projects/${slug}/images`, {
      method: "DELETE",
      body: JSON.stringify({ publicId }),
    }),

  // Messages
  sendMessage: (payload) =>
    request("/messages", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getMessages: (params = "") =>
    request(`/messages${params ? `?${params}` : ""}`),
  updateMessage: (id, payload) =>
    request(`/messages/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  deleteMessage: (id) =>
    request(`/messages/${id}`, {
      method: "DELETE",
    }),

    getStatus: () => request("/status"),
updateStatus: (isLive) =>
  request("/status", {
    method: "PUT",
    body: JSON.stringify({ isLive }),
  }),
};


