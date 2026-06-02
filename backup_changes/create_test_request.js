const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log("\n=== TRIPGZIO TEST REQUEST DISPATCHER ===\n");
  
  // 1. Find the property 'Grand Palace Hyderabad'
  const property = await prisma.property.findFirst({
    where: {
      slug: 'grand-palace-hyderabad'
    }
  });
  
  if (!property) {
    console.error("❌ Property 'grand-palace-hyderabad' not found in database!");
    return;
  }
  
  console.log(`✓ Target Property: ${property.name} (${property.id})`);
  
  // 2. Find a checked-in guest & room in this property
  const guest = await prisma.guest.findFirst({
    where: {
      isCheckedIn: true,
      room: {
        propertyId: property.id
      }
    },
    include: {
      room: true
    }
  });
  
  if (!guest || !guest.room) {
    console.error("❌ No checked-in guest or room found in Grand Palace Hyderabad!");
    return;
  }
  
  console.log(`✓ Guest Profile: ${guest.firstName} ${guest.lastName} (ID: ${guest.id})`);
  console.log(`✓ Assigned Room: ${guest.room.roomNumber} (ID: ${guest.room.id})`);
  
  // 3. Send the request via TV Guest API to trigger WebSocket broadcast & play notification chime
  const API_URL = 'http://localhost:4000/api/v1/tv/service-requests';
  const AUTH_HEADER = `Bearer demo_tv_token_${guest.room.roomNumber}_${Date.now()}`;
  
  console.log(`\nSending POST request to TV Guest API: ${API_URL}...`);
  console.log(`Headers: Authorization = ${AUTH_HEADER}`);
  
  const payload = {
    type: 'TOWELS',
    notes: `${guest.firstName} requested 2 fresh bath towels and a bottle of sparkling water. Please deliver ASAP.`
  };
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': AUTH_HEADER
      },
      body: JSON.stringify(payload)
    });
    
    const result = await response.json();
    
    if (result.success) {
      console.log('\n╔════════════════════════════════════════════════╗');
      console.log('║   ✓ TEST SERVICE REQUEST CREATED SUCCESSFULLY! ║');
      console.log('╚════════════════════════════════════════════════╝');
      console.log(`Request ID : ${result.data.id}`);
      console.log(`Type       : ${result.data.type}`);
      console.log(`Status     : ${result.data.status}`);
      console.log(`Room       : ${guest.room.roomNumber}`);
      console.log(`Guest      : ${guest.firstName} ${guest.lastName}`);
      console.log(`Notes      : "${result.data.notes}"`);
      console.log(`\n🛎️  SUCCESS! Check Sanya Kapoor's Operations Dashboard in your browser.`);
      console.log(`   It should have played a chime and updated the queue to show 1 active task!`);
    } else {
      console.error('❌ API returned an error:', result.message || result);
    }
  } catch (err) {
    console.error('❌ HTTP Connection failed:', err.message);
    console.log('\nAttempting direct database insertion fallback...');
    
    // Direct Prisma write fallback
    const serviceRequest = await prisma.serviceRequest.create({
      data: {
        roomId: guest.room.id,
        guestId: guest.id,
        type: 'TOWELS',
        notes: `${guest.firstName} requested towels (Direct DB Insertion Fallback)`,
        status: 'PENDING',
        priority: 'NORMAL',
        targetMinutes: 15
      }
    });
    
    console.log(`✓ Direct DB entry created successfully: ${serviceRequest.id}`);
    console.log(`   Note: DB insert succeeds, but will not trigger real-time websocket sounds without API running.`);
  }
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
