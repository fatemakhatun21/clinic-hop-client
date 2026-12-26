import { createAuthClient } from "better-auth/react";

import { apiOrigin } from "./api-origin.mjs";
export { apiOrigin };

export const authClient = createAuthClient({
  baseURL: apiOrigin,
  fetchOptions: { credentials: "include" },
});
