const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const user = await prisma.user.findFirst({where: {firstName: 'Sreeja'}});
  console.log("User:", user);
}
main();
