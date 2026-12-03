import type { AuthProfile, AuthUser } from "../types/auth-user";

const apiUrl = "https://dummyjson.com";

async function post(path: string, data: Record<string, string | number>) {
  return fetch(`${apiUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

async function readTokens(response: Response) {
  const { accessToken, refreshToken } = await response.json();
  if (
    typeof accessToken !== "string" || !accessToken ||
    typeof refreshToken !== "string" || !refreshToken
  ) {
    throw new Error("Authentication response is missing tokens");
  }
  return { accessToken, refreshToken };
}

export async function signIn(username: string, password: string): Promise<AuthUser> {
  const response = await post("/auth/login", { username, password, expiresInMins: 30 });
  if (!response.ok) throw new Error("Login failed");

  const tokens = await readTokens(response);
  const profile = await getCurrentUser(tokens.accessToken);
  if (!profile) throw new Error("Unable to verify the signed-in user");

  return { ...profile, ...tokens };
}

export async function signUp(firstName: string, lastName: string, username: string, password: string) {
  const response = await post("/users/add", { firstName, lastName, username, password });
  if (!response.ok) throw new Error("Registration failed");
}

export async function getCurrentUser(accessToken: string): Promise<AuthProfile | null> {
  const response = await fetch(`${apiUrl}/auth/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (response.status === 401 || response.status === 403) return null;
  if (!response.ok) throw new Error("Unable to verify the signed-in user");

  const { username, firstName, lastName, image }: Partial<AuthProfile> = await response.json();
  if (typeof username !== "string" || !username) {
    throw new Error("Current user response did not include a username");
  }
  return { username, firstName: firstName ?? "", lastName: lastName ?? "", image: image ?? "" };
}

export async function refreshSession(refreshToken: string) {
  const response = await post("/auth/refresh", { refreshToken, expiresInMins: 30 });
  if ([400, 401, 403].includes(response.status)) return null;
  if (!response.ok) throw new Error("Unable to refresh the session");
  return readTokens(response);
}
