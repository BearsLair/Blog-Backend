import { prisma } from "./prisma.js";

async function main() {
  // Admin user (Blog author and can write comments)
  // Only admins can remove users
  await prisma.user.create({
    data: {
      FirstName: "Alice",
      LastName: "Brosky",
      Username: "Birdy",
      Password: "aohfjo-ewj@sfjsef.aflksanf$#.Wals#j$fs",
      Email: "alice@prisma.io",
      Author: true,
      Admin: true,
    },
  });

  // Not admin, but still a blog author (and can write comments)
  await prisma.user.create({
    data: {
      FirstName: "Patrick",
      LastName: "Gross",
      Username: "Bear",
      Password: "jaasdf-@aldskjs-$asdjflksj-efes@#f",
      Email: "patrick@fakeemail.com",
      Author: true,
      Admin: false,
    },
  });

  // Not admin or blog author, can only write comments
  // to posts.
  await prisma.user.create({
    data: {
      FirstName: "Jason",
      LastName: "Smith",
      Username: "Catman",
      Password: "jfklsj-elfekas-$@alsjfks-aeojf$%fs",
      Email: "jason@fakeemail.com",
      Author: false,
      Admin: false,
    },
  });

  console.log("db populated");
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
