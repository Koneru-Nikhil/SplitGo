import React, { useState } from "react";
import LadakhPangongImage from "../assets/pansangtsolake.jpg";
import LadakhNubraImage from "../assets/Nubravalley.jpg";
// ... import other images similarly

function FamousPlaces() {
  const [searchQuery, setSearchQuery] = useState("");

  const famousPlacesData = {
    "Leh Ladakh": [
      {
        name: "Pangong Tso Lake",
        timings: "Sunrise to Sunset",
        bestMonthToVisit: "May to September",
        details: "High-altitude lake known for its changing colors.",
        image: LadakhPangongImage,
        mapLink: "https://www.google.com/maps/place/Pangong+Lake",
      },
      {
        name: "Nubra Valley",
        timings: "Daytime",
        bestMonthToVisit: "June to September",
        details: "Picturesque valley with sand dunes and monasteries.",
        image: LadakhNubraImage,
        mapLink: "https://www.google.com/maps/place/Nubra+Valley",
      },
    ],
    // Add other states and places similarly...
  };

  // Flatten all places into one array for search
  const allPlaces = Object.entries(famousPlacesData).flatMap(
    ([state, places]) => places.map(place => ({ ...place, state }))
  );

  const filteredPlaces = allPlaces.filter(place =>
    place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Famous Places in India</h1>
      <input
        type="text"
        placeholder="Search by place or state..."
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
      />

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {filteredPlaces.map((place, index) => (
          <div
            key={index}
            style={{
              width: "300px",
              border: "1px solid #ccc",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)"
            }}
          >
            <img
              src={place.image}
              alt={place.name}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div style={{ padding: "10px" }}>
              <h3>{place.name}</h3>
              <p><b>State:</b> {place.state}</p>
              <p><b>Timings:</b> {place.timings}</p>
              <p><b>Best Month:</b> {place.bestMonthToVisit}</p>
              <p>{place.details}</p>
              <a
                href={place.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "white",
                  backgroundColor: "#007BFF",
                  padding: "5px 10px",
                  borderRadius: "5px",
                  textDecoration: "none"
                }}
              >
                View on Map
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FamousPlaces;
