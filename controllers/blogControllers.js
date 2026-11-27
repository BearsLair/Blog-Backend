import { prisma } from "../lib/prisma.js";

export async function createUser(req, res) {
  const { firstName, lastName, username, password, email, author, admin } =
    req.body;

  try {
    await prisma.user.create({
      data: {
        FirstName: firstName,
        LastName: lastName,
        Username: username,
        Password: password,
        Email: email,
        Author: author,
        Admin: admin,
      },
    });
  } catch (err) {
    console.error("error creating new user: ", err);
  } finally {
    console.log(`user ${username} added to db`);
    res.json({
      FirstName: firstName,
      LastName: lastName,
      Username: username,
      Password: password,
      Email: email,
      Author: author,
      Admin: admin,
    });
  }
}

export async function getAllPublishedPosts(req, res) {
  try {
    const allPosts = await prisma.post.findMany({
      where: {
        Published: true,
      },
      orderBy: {
        id: "asc",
      },
    });

    res.json(allPosts);
  } catch (err) {
    console.error("error retrieving all posts", err);
  }
}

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
