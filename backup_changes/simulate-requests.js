/**
 * Script to simulate various test requests from different rooms.
 * Run this script using Node.js:
 * node simulate-requests.js
 */

const API_URL = "http://localhost:4000";

const TEST_SCENARIOS = [
  {
    room: "101",
    type: "HOUSEKEEPING",
    notes: "Room needs full cleaning",
  },
  {
    room: "102",
    type: "TOWELS",
    notes: "Please provide 3 extra bath towels",
  },
  {
    room: "103",
    type: "MINIBAR",
    notes: "Minibar refill requested (water and snacks)",
  },
  {
    room: "201",
    type: "MAINTENANCE_REQUEST",
    notes: "AC is making a strange noise",
  },
  {
    room: "202",
    type: "ROOM_CLEANING",
    notes: "Please clear the trash bins",
  }
];

async function generateRequest(scenario) {
  console.log(`\nGenerating [${scenario.type}] request for Room ${scenario.room}...`);
  try {
    const response = await fetch(`${API_URL}/api/v1/tv/service-requests`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Using the predefined demo token format for TV devices
        "Authorization": `Bearer demo_tv_token_${scenario.room}_web_test`,
      },
      body: JSON.stringify({
        type: scenario.type,
        notes: scenario.notes,
      }),
    });

    const data = await response.json();
    if (data.success) {
      console.log(`✅ Success! Request generated for Room ${scenario.room}.`);
    } else {
      console.error(`❌ Failed: ${data.message}`);
    }
  } catch (err) {
    console.error(`❌ Error connecting to API: ${err.message}`);
  }
}

async function runAllTests() {
  console.log("Starting service request simulations...");
  for (const scenario of TEST_SCENARIOS) {
    await generateRequest(scenario);
    // Wait a brief moment between requests
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  console.log("\nFinished generating all test requests!");
}

runAllTests();
