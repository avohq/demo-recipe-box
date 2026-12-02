export interface CurrentUser {
  id: string;
  email: string;
  plan: "Free" | "Premium";
}

// Demo user; in production this comes from the auth session.
export const currentUser: CurrentUser = {
  id: "u-2048",
  email: "jordan.lee@example.com",
  plan: "Premium",
};
