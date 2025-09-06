import store from "../../store/authtokenstore.js";
import { setAccessToken, clearAccessToken } from "../../store/authtokenslice.js";
import { BASE_URL } from "./ApiConstant";

export async function apiFetch(path, content) {
  let token = store.getState().auth.accessToken;

  if (content.auth && !token) {
    try {
      console.log("[apiFetch] No access token — attempting refresh...");

      const refreshRes = await fetch(`${BASE_URL}/user/refresh`, {
        method: "POST",
        credentials: "include", 
      });

      if (!refreshRes.ok) throw new Error("Token refresh failed");

      const data = await refreshRes.json();
      token = data.accessToken;
      store.dispatch(setAccessToken(token));

      console.log("[apiFetch] Token refreshed successfully.");
    } catch (err) {
      store.dispatch(clearAccessToken());
      throw new Error("Session expired. Please log in again.");
    }
  }

  const headers = {
    "Content-Type": "application/json",
    ...(content.auth && token ? { Authorization: token } : {}),
  };

  const res = await fetch(`${BASE_URL}${path}`, {
    method: content.method,
    headers,
    body: content.body ? JSON.stringify(content.body) : undefined,
    credentials: "include", 
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || `Request failed with status ${res.status}`);
  }

  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return res.json();
  }

  return res.text();
}
