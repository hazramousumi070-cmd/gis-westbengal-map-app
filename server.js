const express = require("express");
const cors = require("cors");
const { Client } = require("pg");

const app = express();
app.use(cors());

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

client.connect();

app.get("/geojson", async (req, res) => {
  try {
    const result = await client.query(`
      SELECT id, name, ST_AsGeoJSON(geom) AS geometry
      FROM westbengal
    `);

    const geojson = {
      type: "FeatureCollection",
      features: result.rows.map(row => ({
        type: "Feature",
        properties: {
          id: row.id,
          name: row.name
        },
        geometry: JSON.parse(row.geometry)
      }))
    };

    res.json(geojson);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});