import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import bcrypt from "bcryptjs";

async function main() {
  const hashedPassword = await bcrypt.hash("Admin@123", 10);

  const admin = await prisma.user.upsert({
    where: {
      email: "admin@addisababa.gov.et",
    },
    update: {
      name: "System Administrator",
      password: hashedPassword,
      role: "ADMIN",
    },
    create: {
      name: "System Administrator",
      email: "admin@addisababa.gov.et",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("Administrator created:", admin.email);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });