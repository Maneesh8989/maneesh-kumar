const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const users = await prisma.user.findMany({
    where: {
      role: 'SPA_MANAGER',
      propertyId: 'cmpm89nth0002hw0gij72xf28'
    },
    select: { email: true, propertyId: true, role: true }
  });
  console.log(users);
}
main();
