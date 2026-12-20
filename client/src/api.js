export const getAdminPassword = () => sessionStorage.getItem("apex_admin") || "";
export const setAdminPassword = (p) => sessionStorage.setItem("apex_admin", p);
export const clearAdminPassword = () => sessionStorage.removeItem("apex_admin");

async function request(path, options) {
  const res = await fetch("/api/" + path, {
    headers: { "Content-Type": "application/json", ...(getAdminPassword() ? { "x-admin-password": getAdminPassword() } : {}), ...(options && options.headers ? options.headers : {}) },
    ...options,
    body: options && options.body ? JSON.stringify(options.body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export const list   = (c, query)   => request(c + (query ? "?" + new URLSearchParams(query) : ""));
export const create = (c, doc)     => request(c, { method: "POST", body: doc });
export const update = (c, id, doc, headers) => request(`${c}/${id}`, { method: "PUT", body: doc, headers });
export const remove = (c, id, headers) => request(`${c}/${id}`, { method: "DELETE", headers });
