import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

import { createTokenService } from "./tokenService";
import { createUserStore } from "./userStore";
import { authRoutes } from "./authRoutes";
import { authMiddleware } from "./authMiddleware";

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

const tokenService = createTokenService();
const userStore = createUserStore();

app.get("/health", (_req, res) => res.status(200).json({ ok: true }));

app.use("/auth", authRoutes({ userStore, tokenService }));

app.get("/auth/me", authMiddleware({ tokenService }), (req, res) => {
  return res.status(200).json({ user: req.user });
});

// Central error handler (defensive).
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`JWT refresh demo listening on http://localhost:${port}`);
});

