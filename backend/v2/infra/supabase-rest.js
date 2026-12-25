function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    const error = new Error("Backend Supabase configuration is missing SUPABASE_URL or SUPABASE_ANON_KEY.");
    error.status = 503;
    throw error;
  }
  return { url: url.replace(/\/+$/, ""), anonKey };
}

function createSupabaseRestClient(accessToken) {
  const { url, anonKey } = getSupabaseConfig();

  async function request(path, { method = "GET", query, body, prefer } = {}) {
    const target = new URL(url + "/rest/v1/" + path.replace(/^\/+/, ""));
    if (query) {
      for (const [key, value] of Object.entries(query)) {
        if (value !== undefined && value !== null) target.searchParams.set(key, String(value));
      }
    }

    const headers = {
      apikey: anonKey,
      Authorization: "Bearer " + accessToken,
      Accept: "application/json"
    };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (prefer) headers.Prefer = prefer;

    const response = await fetch(target, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body)
    });
    const raw = await response.text();
    let data = null;
    if (raw) {
      try { data = JSON.parse(raw); } catch { data = raw; }
    }

    if (!response.ok) {
      const message = data && typeof data === "object" ? (data.message || data.error_description || data.hint) : data;
      const error = new Error(message || "Supabase request failed.");
      error.status = response.status;
      error.code = data && typeof data === "object" ? data.code : undefined;
      throw error;
    }
    return data;
  }

  return {
    select: (table, query) => request(table, { query }),
    rpc: (functionName, body) => request("rpc/" + functionName, { method: "POST", body }),
    request
  };
}

module.exports = { createSupabaseRestClient, getSupabaseConfig };
