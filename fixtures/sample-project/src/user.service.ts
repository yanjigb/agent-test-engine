export interface User {
  id: string;
  email: string;
  age: number;
}

export function validateUser(user: User): boolean {
  if (!user.id) {
    throw new Error("User ID is required");
  }

  if (!user.email.includes("@")) {
    throw new Error("Invalid email");
  }

  if (user.age < 18) {
    return false;
  }

  return true;
}

export function getUser(users: User[], id: string): User | undefined {
  return users.find((user) => user.id === id);
}