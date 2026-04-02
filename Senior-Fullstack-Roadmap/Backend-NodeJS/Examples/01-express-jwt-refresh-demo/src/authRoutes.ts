import express, { type Request, type Response } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import type { User } from "./userStore";

type TokenService = {
  signAccessToken: (user: { id: string; email: string }) => string;
  signRefreshToken: (user: { id: string }) => { token: string; jti: string };
  verifyRefreshToken: (token: string) => { type?: string; sub?: string } | string;
};

type UserStore = {
  createUser: (args: { email: string; passwordHash: string }) => User;
  findUserByEmail: (email: string) => User | null;
  issueRefreshTokenState: (args: { userId: string; refreshToken: string }) => void;
  getUserById: (userId: string) => User | null;
  rotateRefreshToken: (args: {
    userId: string;
    oldRefreshToken: string;
    newRefreshToken: string;
  }) => boolean;
  revokeRefreshToken: (args: { userId: string; refreshToken: string }) => boolean;
};

export function authRoutes({ userStore, tokenService }: { userStore: UserStore; tokenService: TokenService }) {
  const router = express.Router();

  const signupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8).max(72),
  });

  const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8).max(72),
  });

  const refreshSchema = z.object({
    refreshToken: z.string().min(20),
  });

  router.post("/signup", async (req: Request, res: Response) => {
    try {
      const body = signupSchema.parse(req.body);
      const passwordHash = await bcrypt.hash(body.password, 10);
      const user = userStore.createUser({ email: body.email, passwordHash });

      const accessToken = tokenService.signAccessToken({ id: user.id, email: user.email });
      const { token: refreshToken } = tokenService.signRefreshToken({ id: user.id });
      userStore.issueRefreshTokenState({ userId: user.id, refreshToken });

      return res.status(201).json({ accessToken, refreshToken });
    } catch (e: any) {
      const message = e?.message ? String(e.message) : "Signup failed";
      return res.status(400).json({ error: message });
    }
  });

  router.post("/login", async (req: Request, res: Response) => {
    try {
      const body = loginSchema.parse(req.body);
      const user = userStore.findUserByEmail(body.email);

      // Avoid account enumeration by using one generic error message.
      if (!user) {
        return res.status(401).json({ error: "Invalid email or password" });
      }

      const ok = await bcrypt.compare(body.password, user.passwordHash);
      if (!ok) {
        return res.status(401).json({ error: "Invalid email or password" });
      }

      const accessToken = tokenService.signAccessToken({ id: user.id, email: user.email });
      const { token: refreshToken } = tokenService.signRefreshToken({ id: user.id });
      userStore.issueRefreshTokenState({ userId: user.id, refreshToken });

      return res.status(200).json({ accessToken, refreshToken });
    } catch (e: any) {
      const message = e?.message ? String(e.message) : "Login failed";
      return res.status(400).json({ error: message });
    }
  });

  router.post("/refresh", (req: Request, res: Response) => {
    try {
      const body = refreshSchema.parse(req.body);
      const payload = tokenService.verifyRefreshToken(body.refreshToken);

      if (typeof payload === "string" || payload?.type !== "refresh" || !payload.sub) {
        return res.status(401).json({ error: "Invalid refresh token" });
      }

      const userId = payload.sub;
      const user = userStore.getUserById(userId);
      if (!user) {
        return res.status(401).json({ error: "Invalid refresh token" });
      }

      const { token: newRefreshToken } = tokenService.signRefreshToken({ id: user.id });

      // Rotation: if old refresh token was already used, reject.
      const ok = userStore.rotateRefreshToken({
        userId,
        oldRefreshToken: body.refreshToken,
        newRefreshToken,
      });
      if (!ok) {
        return res.status(401).json({ error: "Refresh token reused or invalid" });
      }

      const newAccessToken = tokenService.signAccessToken({ id: user.id, email: user.email });
      return res.status(200).json({ accessToken: newAccessToken, refreshToken: newRefreshToken });
    } catch {
      return res.status(401).json({ error: "Invalid refresh token" });
    }
  });

  router.post("/logout", (req: Request, res: Response) => {
    try {
      const body = refreshSchema.parse(req.body);
      const payload = tokenService.verifyRefreshToken(body.refreshToken);

      if (typeof payload === "string" || payload?.type !== "refresh" || !payload.sub) {
        return res.status(401).json({ error: "Invalid refresh token" });
      }

      const userId = payload.sub;
      userStore.revokeRefreshToken({ userId, refreshToken: body.refreshToken });

      return res.status(200).json({ ok: true });
    } catch {
      // Don't leak info during logout
      return res.status(200).json({ ok: true });
    }
  });

  return router;
}

