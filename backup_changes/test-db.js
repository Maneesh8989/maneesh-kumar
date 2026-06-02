const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const user = {
    id: "cmpm89osz000chw0gxwe8aaw9",
    role: "PROPERTY_ADMIN",
    propertyId: "cmpm89ntm0004hw0g1ao921wn",
    organizationId: "cmpm89nt70000hw0gbhr3iy9q"
  };

  const where1 = {};
  where1.organizationId = user.organizationId;
  if (user.propertyId) {
    where1.propertyId = user.propertyId;
  }
  
  const users1 = await prisma.user.findMany({ where: where1 });
  console.log("Users/page.tsx query sees:", users1.map(u => u.email));

  const where2 = { ...where1, role: "SPA_MANAGER" };
  const users2 = await prisma.user.findMany({ where: where2 });
  console.log("Shifts/page.tsx query sees:", users2.map(u => u.email));
}

main().catch(console.error).finally(() => prisma.$disconnect());
