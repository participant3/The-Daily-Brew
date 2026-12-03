/// send the login credentials to the server
export async function login(username: string, password: string): Promise<DemoSession> {
  const response = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,
      password,
      expiresInMins: 30,
    }),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  const { accessToken }: { accessToken?: string } = await response.json();
  if (typeof accessToken !== "string" || !accessToken.trim()) {
    throw new Error("Access token is missing");
  }

  // get the current user's profile
  const profile = await getCurrentUser(accessToken);
  if (!profile) throw new Error("Unable to verify the user");

  return { accessToken, ...profile };
}

/// can include more user attributes here if incase i want to create the profile page
export interface DemoProfile {
  username: string;
  firstName: string;
  image: string;
}

export interface DemoSession extends DemoProfile {
  accessToken: string;
}

export async function getCurrentUser(accessToken: string): Promise<DemoProfile | null> {
  const profileResponse = await fetch("https://dummyjson.com/auth/me", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (profileResponse.status === 401 || profileResponse.status === 403)
    return null;

  if (!profileResponse.ok) {
    throw new Error("Unable to verify the signed-in user");
  }

  const profile: Partial<DemoProfile> = await profileResponse.json();

  if (!profile.username) {
    throw new Error("Current user response did not include a username");
  }

  return {
    username: profile.username,
    firstName: profile.firstName ?? "",
    image: typeof profile.image === "string" ? profile.image.trim() : "",
  };
}

/// data to be displayed in the drop down

export interface DemoUser {
  username: string;
  firstName: string;
  lastName: string;
  password: string;
}

export async function getDemoUsers(): Promise<DemoUser[]> {
  const response = await fetch(
    "https://dummyjson.com/users?limit=0&select=username,firstName,lastName,password",
  );
  if (!response.ok) throw new Error("Unable to load demo users");

  const { users }: { users: DemoUser[] } = await response.json();
  return users;
}
