import { prisma } from "./prisma.js";

async function main() {
  // Create a new user with a post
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

  await prisma.user.create({
    data: {
      FirstName: "Jason",
      LastName: "Smith",
      Username: "Catman",
      Password: "jfklsj-elfekas-$@alsjfks-aeojf$%fs",
      Email: "jason@fakeemail.com",
      Author: true,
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
