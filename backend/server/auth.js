import crypto from "node:crypto";

const TOKEN_TTL_SECONDS = 8 * 60 * 60;

function safeCompare(left, right) {
  const leftHash = crypto.createHash("sha256").update(String(left)).digest();
  const rightHash = crypto.createHash("sha256").update(String(right)).digest();
  return crypto.timingSafeEqual(leftHash, rightHash);
}

function createToken(secret, now = Date.now()) {
  const payload = Buffer.from(
    JSON.stringify({ sub: "admin", exp: Math.floor(now / 1000) + TOKEN_TTL_SECONDS })
  ).toString("base64url");
  const signature = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

function verifyToken(token, secret, now = Date.now()) {
  if (typeof token !== "string") return false;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return false;

  const expected = crypto.createHmac("sha256", secret).update(payload).digest();
  let actual;
  try {
    actual = Buffer.from(signature, "base64url");
  } catch {
    return false;
  }
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return decoded.sub === "admin" && Number.isInteger(decoded.exp) && decoded.exp > now / 1000;
  } catch {
    return false;
  }
}

function isAdminConfigured(config) {
  return (
    typeof config.adminPassword === "string" &&
    config.adminPassword.length >= 12 &&
    !config.adminPassword.startsWith("replace_with_") &&
    typeof config.adminTokenSecret === "string" &&
    config.adminTokenSecret.length >= 32 &&
    !config.adminTokenSecret.startsWith("replace_with_")
  );
}

function requireAdmin(config) {
  return (req, res, next) => {
    if (!isAdminConfigured(config)) {
      return res.status(503).json({ detail: "Admin authentication is not configured." });
    }
    const authorization = req.get("authorization") || "";
    const match = authorization.match(/^Bearer\s+(.+)$/i);
    if (!match || !verifyToken(match[1], config.adminTokenSecret)) {
      return res.status(401).json({ detail: "Authentication required." });
    }
    return next();
  };
}

export { createToken, isAdminConfigured, requireAdmin, safeCompare, verifyToken };
