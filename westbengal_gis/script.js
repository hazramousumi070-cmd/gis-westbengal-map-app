// Create Map
var map = L.map('map').setView([22.9868, 87.8550], 7);

// OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Supabase API URL
const url = "https://egjltmarzyczgjtlrebe.supabase.co/rest/v1/westbengal_geojson?select=*";

// YOUR REAL KEY
const API_KEY = "sb_publishable_37jZbtHtZ4Jn9hhDE-WwfQ_zhTVYp-m";

fetch(url, {
    method: "GET",
    headers: {
        apikey: API_KEY,
        Authorization: `Bearer ${API_KEY}`
    }
})
.then(res => res.json())
.then(rows => {

    console.log("DB DATA:", rows);

    if (!rows || rows.length === 0) {
        alert("No data found in database!");
        return;
    }

    const geojson = {
        type: "FeatureCollection",
        features: rows.map(row => ({
            type: "Feature",
            geometry: row.geometry,
            properties: {
                id: row.id,
                name: row.name
            }
        }))
    };

    var wbLayer = L.geoJSON(geojson, {
        style: {
            color: "#2E86C1",
            weight: 2,
            fillColor: "#F39C12",
            fillOpacity: 0.5
        },
        onEachFeature: function(feature, layer) {
            layer.bindPopup(feature.properties.name || "West Bengal");
        }
    }).addTo(map);

    map.fitBounds(wbLayer.getBounds());

})
.catch(err => {
    console.error("API ERROR:", err);
    alert("Boundary load failed. Check API / RLS / Key");
});