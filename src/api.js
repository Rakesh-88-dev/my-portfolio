const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function fetchSiteConfig() {
  const res = await fetch(`${API_BASE}/config`);
  if (!res.ok) throw new Error("Failed to load site config");
  return res.json();
}

export async function fetchProjects() {
  const res = await fetch(`${API_BASE}/projects`);
  if (!res.ok) throw new Error("Failed to load projects");
  return res.json();
}

export async function fetchProjectBySlug(slug) {
  const res = await fetch(`${API_BASE}/projects/${slug}`);
  if (!res.ok) throw new Error("Project not found");
  return res.json();
}

export async function sendContactMessage(payload) {
  const res = await fetch(`${API_BASE}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Failed to send message");
  }
  return data;
}

export async function fetchSiteStatus() {
  const res = await fetch(`${API_BASE}/status`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load site status");
  return res.json();
}