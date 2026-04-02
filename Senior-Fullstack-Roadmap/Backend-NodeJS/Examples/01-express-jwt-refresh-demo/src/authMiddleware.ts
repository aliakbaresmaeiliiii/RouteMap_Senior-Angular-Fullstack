import type { NextFunction, Request, Response } from "express";

type TokenService = {
  verifyAccessToken: (token: string) => { type?: string; sub?: string; email?: string } | string;
};

export function authMiddleware({ tokenService }: { tokenService: TokenService }) {
  return function requireAccessToken(req: Request, res: Response, next: NextFunction) {
    try {
      const header = req.headers["authorization"];
      if (!header || typeof header !== "string") {
        return res.status(401).json({ error: "Missing Authorization header" });
      }

      const [scheme, token] = header.split(" ");
      if (scheme !== "Bearer" || !token) {
        return res.status(401).json({ error: "Invalid Authorization header" });
      }

      const payload = tokenService.verifyAccessToken(token);
      if (typeof payload === "string" || payload?.type !== "access" || !payload.sub || !payload.email) {
        return res.status(401).json({ error: "Invalid access token" });
      }

      req.user = { id: payload.sub, email: payload.email };
      return next();
    } catch {
      return res.status(401).json({ error: "Unauthorized" });
    }
  };
}

