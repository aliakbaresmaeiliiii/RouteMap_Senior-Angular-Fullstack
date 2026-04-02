import type { AuthenticatedUser } from "../userTypes";

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export {};

