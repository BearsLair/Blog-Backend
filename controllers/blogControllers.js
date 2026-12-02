import { prisma } from "../lib/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function createUser(req, res) {
  console.log("req.body: ", req.body);
  const { firstName, lastName, username, password, email, author, admin } =
    req.body;

  console.log("Password: ", password);

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await prisma.user.create({
      data: {
        FirstName: firstName,
        LastName: lastName,
        Username: username,
        Password: hashedPassword,
        Email: email,
        Author: author,
        Admin: admin,
      },
    });
  } catch (err) {
    console.error("error creating new user: ", err);
  } finally {
    console.log(`user ${username} added to db`);
    res.status(201).json({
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

export async function logIn(req, res) {}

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

// Create post
export async function postCreation(req, res) {
  const { title, text, published, userId } = req.body;

  try {
    if (published === true) {
      await prisma.post.create({
        data: {
          Title: title,
          Text: text,
          Published: published,
          UserId: userId,
        },
      });
    } else {
      await prisma.post.create({
        data: {
          Title: title,
          Text: text,
          UserId: userId,
        },
      });
    }
  } catch (error) {
    console.error("Error creating post on db, ", error);
  } finally {
    console.log(`Post with ${title} added`);
    // For testing, remove later:
    res.status(201).json({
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
    res.status(201).json({
      Text: text,
      UserId: userId,
      PostId: postId,
    });
  }
}
