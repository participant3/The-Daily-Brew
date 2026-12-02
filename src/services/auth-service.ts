export async function login(username: string, password: string) {
  const response = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: username,
      password: password,
      expiresInMins: 30,
    }),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  const user: { username: string; firstName: string } = await response.json();
  return { username: user.username, firstName: user.firstName };
}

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
