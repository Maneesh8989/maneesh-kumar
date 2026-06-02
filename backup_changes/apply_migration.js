import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

async function main() {
  const sql = fs.readFileSync(path.join(process.cwd(), 'prisma/migrations/20260525164834_add_hotel_staff_roles/migration.sql'), 'utf-8');
  const statements = sql.split(';').map(s => s.trim()).filter(s => s.length > 0);

  for (const statement of statements) {
    try {
      await prisma.$executeRawUnsafe(statement);
      console.log('Success:', statement.split('\n')[0].substring(0, 50));
    } catch (error) {
      if (error.message.includes('already exists') || error.message.includes('already a column') || error.message.includes('relation') && error.message.includes('already exists')) {
        console.log('Skipped (already exists):', statement.split('\n')[0].substring(0, 50));
      } else {
        console.error('Error executing:', statement.split('\n')[0].substring(0, 50));
        console.error(error.message);
      }
    }
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
