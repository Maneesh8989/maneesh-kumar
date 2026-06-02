import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const guests = await prisma.guest.findMany({
    include: {
      room: {
        include: {
          property: true
        }
      }
    }
  });
  console.log("Current guests in DB:");
  console.log(JSON.stringify(guests.map(g => ({
    id: g.id,
    firstName: g.firstName,
    lastName: g.lastName,
    roomNumber: g.room?.roomNumber,
    propertyName: g.room?.property?.name,
    activationCode: g.activationCode,
    isCheckedIn: g.isCheckedIn
  })), null, 2));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
