import { prisma } from "../lib/prisma.js";

export async function postCreation(req, res) {
  const { title, text, userId } = req.body;

  try {
    await prisma.post.create({
      data: {
        Title: title,
        Text: text,
        UserId: userId,
      },
    });
  } catch (error) {
    console.error("Error creating post on db, ", error);
  } finally {
    console.log(`Post with ${title} added`);

    res.json({
      Title: title,
      Text: text,
      UserId: userId,
    });
  }
}
