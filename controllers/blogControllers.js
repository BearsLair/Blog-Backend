import { prisma } from "../lib/prisma.js";
import jwt from "jsonwebtoken";
import { JWTLogin, JWTVerify } from "../auth/authorization.js";
import { passwordAuth, hashedPassword } from "../auth/bcrypt.js";
import { validationResult } from "express-validator";

// TODO: Needs role validation
export async function createUser(req, res) {
  console.log("req.body: ", req.body);
  const {
    firstName,
    lastName,
    username,
    password,
    confirmpass,
    email,
    author,
    admin,
  } = req.body;

  console.log("Password: ", password);

  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
        input: {
          firstName: firstName,
          lastName: lastName,
          username: username,
          email: email,
        },
      });
    }

    // Note: Need to add await to imported async function
    const hashedPass = await hashedPassword(password);
    console.log("hashedPass in blogControllers, ", hashedPass);

    await prisma.user.create({
      data: {
        FirstName: firstName,
        LastName: lastName,
        Username: username,
        Password: hashedPass,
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

export async function logIn(req, res) {
  const { username, password } = req.body;
  console.log("username: ", username, "password:", password);
  try {
    const user = await prisma.user.findFirstOrThrow({
      where: {
        Username: username,
      },
    });

    console.log("user: ", user);

    const validPass = passwordAuth(password, user.Password);

    if (!validPass) {
      res.json({ message: "Password incorrect" });
    } else {
      // NOTE: Put AWAIT BEFORE EXTERNAL ASYNC FUNCTIONS!!!
      const token = await JWTLogin(user);
      console.log("token: ", token);

      // TODO: token stored in localStorage, change to HTTP Cookie
      res.json({ token: token });
    }
  } catch (error) {
    res.json({ message: "Username not found" });
    console.error(error);
  }
}

// User logout
export async function logoutUser(req, res) {
  const token = req.body.token;
  // TODO: delete token on client

  // Delete token from db
  try {
    await prisma.token.deleteMany({
      where: {
        token: token,
      },
    });

    res.json({ message: "user logged out" });
  } catch (error) {
    console.error("Error loggout out user: ", error);
  }
}

// Get all published posts viewable by all users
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

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
      input: {
        title: title,
        text: text,
        published: published,
      },
    });
  }

  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
        input: {
          title: title,
          text: text,
          published: published,
        },
      });
    }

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

// Edit post
export async function editPost(req, res) {
  const { id, newText } = req.body;

  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
        input: {
          newText: newText,
        },
      });
    }

    await prisma.post.update({
      where: { id: id },
      data: { Text: newText },
    });

    res.status(201).json({ Text: newText });
  } catch (error) {
    console.error(`Error editing post ${id}: `, error);
    res.json("Sorry, unable to update the post at this time.");
  }
}

// Delete single post
export async function deletePost(req, res) {
  const { id } = req.body;

  console.log(typeof id);

  // Delete the post
  try {
    // See if the post has any comments
    const comments = await prisma.comment.findMany({
      where: {
        PostId: id,
      },
    });

    console.log("comments: ", comments);

    // Delete the comments, if they exist, connected to that post.
    if (comments.length > 0) {
      await prisma.comment.deleteMany({
        where: {
          PostId: id,
        },
      });
    }

    // Then delete the post itself.
    await prisma.post.delete({
      where: {
        id: id,
      },
    });

    res.status(200).json({ message: "Post and comments successfuly deleted." });
  } catch (error) {
    console.error(`Error deleting post with id ${id} `, error);
  }
}

// Get single post and its comments
export async function singlePostAndComments(req, res) {
  const id = parseInt(req.params.id);

  try {
    // Get post based on post id
    const post = await prisma.post.findUnique({
      where: {
        id: id,
      },
    });

    console.log(post);
    // Get comments base on post id
    const comments = await prisma.comment.findMany({
      where: {
        PostId: id,
      },
    });
    // Send post/comments in json response
    res.json({
      post: post,
      comments: comments,
    });
  } catch (error) {
    console.error("Error getting a post and its comments", error);
  }
}

// Edit a comment
export async function editComment(req, res) {
  const { id, newText } = req.body;

  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
        input: {
          newText: newText,
        },
      });
    }

    await prisma.comment.update({
      where: { id: id },
      data: { Text: newText },
    });

    res.status(201).json({ CommentText: newText });
  } catch (error) {
    console.error(`Error editing comment ${id}: `, error);
    res.json("Sorry, unable to update the comment at this time.");
  }
}

// Create comment on post
export async function commentCreation(req, res) {
  const { text, userId, postId } = req.body;

  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
        input: {
          text: text,
        },
      });
    }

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

// Delete a comment
export async function deleteComment(req, res) {
  const { id } = req.body;

  try {
    // Delete the comment
    await prisma.comment.delete({
      where: {
        id: id,
      },
    });

    res.status(200).json({ message: "Comment was successfuly deleted." });
  } catch (error) {
    console.error(`Error deleting comment with id ${id} `, error);
  }
}

// Blacklist user
export async function blacklistUser(req, res) {
  const { id } = req.body;

  try {
    const user = await prisma.user.update({
      where: {
        id: id,
      },
      data: {
        Blacklisted: true,
      },
    });

    res.status(201).json({ message: `User with id ${id} blacklisted` });
  } catch (error) {
    console.error("Error blacklisting user: ", error);
  }
}
