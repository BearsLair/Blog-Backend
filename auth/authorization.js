import jwt from "jsonwebtoken";

export default async function JWTAuth(userId) {
  console.log("in JWT authorization", userId);
  try {
    const payload = {
      userId,
      exp: Math.floor(Date.now() / 1000) + 60 * 60,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      algorithm: "HS256",
    });
    return token;
  } catch (err) {
    throw err;
  }
}

// TODO: Verify token not in blacklist
