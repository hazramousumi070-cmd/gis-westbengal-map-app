const fs = require("fs");
const { Client } = require("pg");

const client = new Client({
  host: "aws-1-ap-south-1.pooler.supabase.com",
  port: 6543,
  database: "postgres",
  user: "postgres.egjltmarzyczgjtlrebe",
  password: "gis@2026newproject",
  ssl: {
    rejectUnauthorized: false,
  },
});

async function upload() {
  await client.connect();

  const geojson = JSON.parse(
    fs.readFileSync("westbengal.geojson", "utf8")
  );

  for (const feature of geojson.features) {
    await client.query(
      `INSERT INTO westbengal (name, geom)
       VALUES ($1, ST_SetSRID(ST_GeomFromGeoJSON($2),4326))`,
      [
        feature.properties?.name || "West Bengal",
        JSON.stringify(feature.geometry),
      ]
    );
  }

  console.log("Upload Successful!");

  await client.end();
}

upload();