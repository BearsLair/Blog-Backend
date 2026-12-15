import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";

export async function JWTLogin(user) {
  console.log("in JWT authorization", user);
  try {
    // Create token payload
    const payload = {
      id: user.id,
      Admin: user.Admin,
      Author: user.Author,
    };

    // Create token
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "1hr",
    });

    const decoded = jwt.decode(token);
    const expiresAt = new Date(decoded.exp * 1000);

    await prisma.token.create({
      data: {
        token,
        expiresAt,
      },
    });

    // Add token and its expiration to database
    return token;
  } catch (err) {
    throw err;
  }
}

export async function JWTVerify(token) {
  jwt.verify(token, function (err, decoded) {
    if (err) {
      console.error("Error verifying token", err);
    }
    return decoded.userId;
  });
}
