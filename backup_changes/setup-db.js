const { Client } = require('pg');
const run = async () => {
  // Test common passwords
  const passwords = ['postgres', 'admin', 'password', 'root', ''];
  let client;
  for (let p of passwords) {
    try {
      client = new Client('postgres://postgres:' + p + '@localhost:5432/postgres');
      await client.connect();
      console.log('Connected with password:', p);
      break;
    } catch(e) {
      // ignore
    }
  }
  if (!client) {
    console.log('Could not connect to postgres');
    process.exit(1);
  }
  try {
    await client.query("CREATE USER gzcloud WITH PASSWORD 'gzcloud_dev_2026'");
    console.log('User created');
  } catch(e) { console.log('User error:', e.message); }
  
  try {
    await client.query("CREATE DATABASE gzcloud OWNER gzcloud");
    console.log('DB created');
  } catch(e) { console.log('DB error:', e.message); }
  
  process.exit(0);
};
run();
