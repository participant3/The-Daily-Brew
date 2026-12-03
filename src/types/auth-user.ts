export interface AuthUser {
  accessToken: string;
  refreshToken: string;
  username: string;
  firstName: string;
  lastName: string;
  image: string;
}

export type AuthProfile = Omit<AuthUser, "accessToken" | "refreshToken">;
