const { Client } = require('pg');
const run = async () => {
  const client = new Client('postgres://postgres:postgres@localhost:5432/postgres');
  await client.connect();
  try {
    await client.query("GRANT ALL PRIVILEGES ON DATABASE gzcloud TO gzcloud");
    await client.query("ALTER DATABASE gzcloud OWNER TO gzcloud");
    console.log('Granted privileges');
  } catch(e) { console.log('Error:', e.message); }
  process.exit(0);
};
run();
