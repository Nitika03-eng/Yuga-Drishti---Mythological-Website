// src/pages/Map.jsx (Updated to make all cards clickable and embed a map image)

import React from "react";
import "../styles/Map.css";
import { Link } from "react-router-dom";

export default function Map() {
    
    // --- Data for all locations ---
    const locations = [
        { name: "Ayodhya", region: "Northern Kingdom", desc: "The ancient city where Rama was born and ruled", epic: "Ramayana", significance: "Religious & Political Center" },
        { name: "Lanka", region: "Island Kingdom", desc: "The realm of Ravana, protected by powerful magic", epic: "Ramayana", significance: "Spiritual Battle Grounds" },
        { name: "Hastinapura", region: "Gangetic Plains", desc: "The capital of the Kuru kingdom, seat of the Kauravas", epic: "Mahabharata", significance: "Political & Military Center" },
        { name: "Indraprastha", region: "Central Region", desc: "The magnificent city built for the Pandavas", epic: "Mahabharata", significance: "Capital of the Pandavas" },
        { name: "Kurukshetra", region: "Northern Plains", desc: "The sacred battlefield where the Great War was fought", epic: "Mahabharata", significance: "Most Important Battle Site" },
        { name: "Chitrakuta", region: "Central Forests", desc: "The ashram where Rama lived during his exile", epic: "Ramayana", significance: "Spiritual Retreat" },
    ];

    // --- Map Click Function ---
    const handleLocationClick = (destination) => {
        // Generates a Google Maps URL for directions from the user's current location 
        // (the 'saddr=' part is used by Google to prompt for a starting location).
        const googleMapsUrl = `https://www.google.com/maps/dir/Current+Location/${destination}`;
        
        // Open the link in a new tab
        window.open(googleMapsUrl, '_blank');
        
        console.log(`Redirecting to Google Maps for directions to: ${destination}`);
    };
    // ----------------------------

    return (
        <div className="map-page">
            {/* Back to Home */}
            <div className="back-home">
                <Link to="/">← Back to Home</Link>
            </div>

            {/* Title */}
            <h1 className="map-title">Sacred Locations</h1>
            <p className="map-subtitle">
                Discover the kingdoms, cities, and battlefields where mythological events unfolded
            </p>

            {/* Locations Grid */}
            <div className="locations-grid">
                {locations.map((loc) => (
                    // Applying the clickable styles and function to ALL cards
                    <div 
                        key={loc.name} 
                        className={`location-card clickable-location`} // All cards are now clickable
                        onClick={() => handleLocationClick(loc.name)} // All cards call the click handler
                        style={{ cursor: 'pointer' }}
                    >
                        <h2>{loc.name}</h2>
                        <p className="region">{loc.region}</p>
                        <p>{loc.desc}</p>
                        <p><strong>Epic:</strong> {loc.epic}</p>
                        <p><strong>Significance:</strong> {loc.significance}</p>
                        <div className="click-note">
                            Click to find distance from your location!
                        </div>
                    </div>
                ))}
            </div>

            {/* Ancient Map Section - Now with a concrete placeholder for the image */}
            <div className="ancient-map-container">
                <h2 className="section-title-gold">Ancient Mythology Map</h2>
                <p>A visualization of the important locations marked on a map of the Indian Subcontinent.</p>
                
                <div className="map-placeholder">
                    {/* TO DISPLAY THE MAP: 
                      Replace the 'src' value below with a publicly accessible URL 
                      of an ancient map image that you have uploaded or found.
                      I'm using a high-quality placeholder image for now.
                    */}
                    <img
                        src="/map.png"
                        alt="Map showing ancient mythological locations"
                        className="ancient-map-image"
                    />

                </div>
            </div>
        </div>
    );
}