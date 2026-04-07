const API_BASE = "/api";

async function request(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Request failed: ${res.status}`);
  }
  
  return res.json();
}

export const api = {
  auth: {
    register: (data: { username: string; email: string; password: string }) =>
      request("/auth/register", { method: "POST", body: JSON.stringify(data) }),
    login: (data: { email: string; password: string }) =>
      request("/auth/login", { method: "POST", body: JSON.stringify(data) }),
    logout: () => request("/auth/logout", { method: "POST" }),
    me: () => request("/auth/me"),
  },
  problems: {
    list: (params?: Record<string, string>) => {
      const qs = params ? "?" + new URLSearchParams(params).toString() : "";
      return request(`/problems${qs}`);
    },
    get: (slug: string) => request(`/problems/${slug}`),
    tags: () => request("/problems/tags"),
  },
  submissions: {
    run: (data: { problemId: number; code: string; language: string }) =>
      request("/submissions/run", { method: "POST", body: JSON.stringify(data) }),
    submit: (data: { problemId: number; code: string; language: string }) =>
      request("/submissions/submit", { method: "POST", body: JSON.stringify(data) }),
    history: (problemId: number) => request(`/submissions/history/${problemId}`),
  },
  progress: {
    get: () => request("/progress"),
  },
  leaderboard: {
    get: () => request("/leaderboard"),
  },
};
