const users: Array<Record<string, unknown>> = [];

export function registerUser(payload: Record<string, unknown>) {
  const user = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...payload
  };

  users.push(user);
  return user;
}

export function loginUser(email: string) {
  const user = users.find((entry) => entry.email === email);
  return user ?? { email, token: "demo-session-token" };
}
