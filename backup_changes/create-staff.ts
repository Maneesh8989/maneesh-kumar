import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function hashPw(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

async function main() {
  console.log("Looking for Grand Palace Hyderabad property...");
  
  const property = await prisma.property.findFirst({
    where: { slug: "grand-palace-hyderabad" },
  });

  if (!property) {
    console.error("❌ Property 'grand-palace-hyderabad' not found!");
    return;
  }

  const staffToCreate = [
    {
      email: "bellboy@grandpalace.com",
      firstName: "Rahul",
      lastName: "Bellboy",
      role: "STAFF" as any,
    },
    {
      email: "concierge@grandpalace.com",
      firstName: "Sneha",
      lastName: "Concierge",
      role: "STAFF" as any,
    },
    {
      email: "maintenance@grandpalace.com",
      firstName: "Vikram",
      lastName: "Fixer",
      role: "STAFF" as any,
    },
    {
      email: "housekeeping@grandpalace.com",
      firstName: "Priya",
      lastName: "Cleaner",
      role: "STAFF" as any,
    }
  ];

  console.log("Creating new staff members...");

  for (const staff of staffToCreate) {
    try {
      const user = await prisma.user.upsert({
        where: { email: staff.email },
        update: {
          firstName: staff.firstName,
          lastName: staff.lastName,
          role: staff.role,
        },
        create: {
          organizationId: property.organizationId,
          propertyId: property.id,
          email: staff.email,
          password: await hashPw("Staff@2026"), // Standard demo password
          firstName: staff.firstName,
          lastName: staff.lastName,
          role: staff.role,
          phone: `+91-95555${Math.floor(10000 + Math.random() * 90000)}`,
        },
      });
      console.log(`✅ Created/Updated Staff: ${user.firstName} ${user.lastName} (${user.email})`);
    } catch (err: any) {
      console.error(`❌ Error creating ${staff.email}:`, err.message);
    }
  }

  console.log("\n🎉 All staff members have been added to the database!");
  console.log("They should now appear in the 'Assigned Staff' dropdown on your dashboard.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
