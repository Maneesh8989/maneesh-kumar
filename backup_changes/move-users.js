const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const goaPropertyId = "cmpm89ntm0004hw0g1ao921wn";
  
  const emailsToMove = [
    "reception@grandpalace.com",
    "spa@grandpalace.com",
    "kitchen@grandpalace.com",
    "staff@grandpalace.com"
  ];

  await prisma.user.updateMany({
    where: { email: { in: emailsToMove } },
    data: { propertyId: goaPropertyId }
  });

  console.log("Moved employees to Goa property so Vikram Patel can see them.");
}

main().catch(console.error).finally(() => prisma.$disconnect());
