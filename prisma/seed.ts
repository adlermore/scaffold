import { prisma } from "../lib/prisma";

async function main() {
  console.log("🌱 Seeding database...");

  // Example seed
  const user = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@example.com",
    },
  });

  console.log("✅ Created user:", user.email);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
