import { prisma } from "./prisma.js";

async function main() {
  // Create a new user with a post
  const user = await prisma.user.create({
    data: {
      FirstName: "Alice",
      LastName: "Brosky",
      Username: "Birdy",
      Password: "aohfjo-ewj@sfjsef.aflksanf$#.Wals#j$fs",
      Email: "alice@prisma.io",
      Author: true,
      Admin: true,
      post: {
        create: {
          Title: "Hello World",
          Text: "This is my first post!",
          Published: true,
        },
      },
    },
    include: {
      post: true,
    },
  });
  console.log("Created user:", user);

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
    include: {
      post: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
