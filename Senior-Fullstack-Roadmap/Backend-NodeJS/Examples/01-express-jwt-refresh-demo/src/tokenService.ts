import crypto from "crypto";
import jwt from "jsonwebtoken";
import type { JwtPayload, SignOptions } from "jsonwebtoken";

function getEnv(name: string, fallback?: string) {
  const v = process.env[name];
  if (v == null || v === "") return fallback;
  return v;
}

type AccessTokenPayload = JwtPayload & {
  type: "access";
  email: string;
  sub: string;
};

type RefreshTokenPayload = JwtPayload & {
  type: "refresh";
  jti: string;
  sub: string;
};

export function createTokenService() {
  const accessSecret = getEnv("ACCESS_TOKEN_SECRET");
  const refreshSecret = getEnv("REFRESH_TOKEN_SECRET");

  if (!accessSecret || !refreshSecret) {
    throw new Error("Missing ACCESS_TOKEN_SECRET or REFRESH_TOKEN_SECRET");
  }

  // `jsonwebtoken` types restrict `expiresIn` to a narrower template-string union.
  // Env vars are plain `string`, so we cast to the supported type.
  const accessExpiresIn = getEnv("ACCESS_TOKEN_EXPIRES_IN", "15m") as SignOptions["expiresIn"];
  const refreshExpiresIn = getEnv("REFRESH_TOKEN_EXPIRES_IN", "7d") as SignOptions["expiresIn"];

  function signAccessToken(user: { id: string; email: string }): string {
    return jwt.sign(
      {
        sub: user.id,
        email: user.email,
        type: "access",
      },
      accessSecret,
      { expiresIn: accessExpiresIn },
    );
  }

  function signRefreshToken(user: { id: string }): { token: string; jti: string } {
    // Using a jti lets us rotate and invalidate refresh tokens safely.
    const jti = crypto.randomBytes(16).toString("hex");
    return {
      token: jwt.sign(
        {
          sub: user.id,
          type: "refresh",
          jti,
        },
        refreshSecret,
        { expiresIn: refreshExpiresIn },
      ),
      jti,
    };
  }

  function verifyAccessToken(token: string): AccessTokenPayload {
    return jwt.verify(token, accessSecret) as AccessTokenPayload;
  }

  function verifyRefreshToken(token: string): RefreshTokenPayload {
    return jwt.verify(token, refreshSecret) as RefreshTokenPayload;
  }

  return { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken };
}

