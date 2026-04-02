import crypto from "crypto";

function sha256Hex(input: unknown) {
  return crypto.createHash("sha256").update(String(input)).digest("hex");
}

export type User = {
  id: string;
  email: string;
  passwordHash: string;
};

// In-memory store for demo purposes only.
// In real systems, store users + refresh token state in a DB (and hash refresh tokens).
export function createUserStore() {
  const usersByEmail = new Map<string, User>(); // email -> user
  const refreshTokenHashesByUserId = new Map<string, Set<string>>(); // userId -> set<sha256(refreshToken)>

  function createUser({ email, passwordHash }: { email: string; passwordHash: string }): User {
    if (usersByEmail.has(email)) {
      throw new Error("User already exists");
    }
    const id = crypto.randomBytes(8).toString("hex");
    const user: User = { id, email, passwordHash };
    usersByEmail.set(email, user);
    refreshTokenHashesByUserId.set(id, new Set());
    return user;
  }

  function findUserByEmail(email: string): User | null {
    return usersByEmail.get(email) || null;
  }

  function verifyRefreshTokenHash({
    userId,
    refreshToken,
  }: {
    userId: string;
    refreshToken: string;
  }) {
    const set = refreshTokenHashesByUserId.get(userId);
    if (!set) return false;
    const hash = sha256Hex(refreshToken);
    return set.has(hash);
  }

  function rotateRefreshToken({
    userId,
    oldRefreshToken,
    newRefreshToken,
  }: {
    userId: string;
    oldRefreshToken: string;
    newRefreshToken: string;
  }) {
    const set = refreshTokenHashesByUserId.get(userId);
    if (!set) throw new Error("Unknown user");

    const oldHash = sha256Hex(oldRefreshToken);
    const newHash = sha256Hex(newRefreshToken);

    // Reject re-use of old refresh token.
    if (!set.has(oldHash)) {
      return false;
    }

    set.delete(oldHash);
    set.add(newHash);
    return true;
  }

  function revokeRefreshToken({
    userId,
    refreshToken,
  }: {
    userId: string;
    refreshToken: string;
  }) {
    const set = refreshTokenHashesByUserId.get(userId);
    if (!set) return false;
    const hash = sha256Hex(refreshToken);
    return set.delete(hash);
  }

  function issueRefreshTokenState({ userId, refreshToken }: { userId: string; refreshToken: string }) {
    const set = refreshTokenHashesByUserId.get(userId);
    if (!set) throw new Error("Unknown user");
    set.add(sha256Hex(refreshToken));
  }

  function getUserById(userId: string): User | null {
    for (const [, user] of usersByEmail.entries()) {
      if (user.id === userId) return user;
    }
    return null;
  }

  return {
    createUser,
    findUserByEmail,
    verifyRefreshTokenHash,
    rotateRefreshToken,
    revokeRefreshToken,
    issueRefreshTokenState,
    getUserById,
  };
}

