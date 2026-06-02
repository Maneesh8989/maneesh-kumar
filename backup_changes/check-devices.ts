import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const devices = await prisma.device.findMany({
    include: {
      room: true
    }
  });
  console.log("Current devices in DB:");
  console.log(JSON.stringify(devices.map(d => ({
    id: d.id,
    serialNumber: d.serialNumber,
    roomId: d.roomId,
    roomNumber: d.room?.roomNumber,
    pairingCode: d.pairingCode,
    pairingCodeExpiresAt: d.pairingCodeExpiresAt,
    pairedAt: d.pairedAt,
    status: d.status,
    wifiSignal: d.wifiSignal
  })), null, 2));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
