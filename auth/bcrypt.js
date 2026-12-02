import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";

export async function hashedPassword(password) {
  console.log("password sent to bycrypt: ", password);
  const hashedPass = await bcrypt.hash(password, 10);
  console.log("hashedPass", hashedPass);
  return hashedPass;
}

export async function passwordAuth(input, password) {
  console.log("input: ", input, " password: ", password);
  const validPass = await bcrypt.compare(input, password);
  console.log("bcrypt compare: ", validPass);
  return validPass;
}
