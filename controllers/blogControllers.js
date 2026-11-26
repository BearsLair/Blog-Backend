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
    // For testing, remove later:
    res.json({
      Title: title,
      Text: text,
      UserId: userId,
    });
  }
}

export async function commentCreation(req, res) {
  const { text, userId, postId } = req.body;

  try {
    await prisma.comment.create({
      data: {
        Text: text,
        UserId: userId,
        PostId: postId,
      },
    });
  } catch (error) {
    console.error("Error creating post on db, ", error);
  } finally {
    console.log(`Comment with '${text}' added to post`);

    // For testing, remove later:
    res.json({
      Text: text,
      UserId: userId,
      PostId: postId,
    });
  }
}
