const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const p = await prisma.property.findUnique({where: {id: 'cmpm89nth0002hw0gij72xf28'}});
  console.log("Property:", p);
}
main().finally(() => prisma.$disconnect());
