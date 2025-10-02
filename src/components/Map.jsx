import React from 'react';
import { MapContainer, Marker, Popup, TileLayer, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { LatLngBounds } from 'leaflet';

const Map = () => {
    const branches = [
        {
            name: "Main Branch - King George",
            position: [31.776686, 35.218520], // קינג ג'ורג'
            popupText: "Our main branch, right in the city center!",
            tooltipText: "King George St."
        },
        {
            name: "German Colony Branch",
            position: [31.761017, 35.219500], // המושבה הגרמנית
            popupText: "Enjoy our unique selection in the German Colony.",
            tooltipText: "Emek Refaim St."
        },
        {
            name: "Talpiot Industrial Zone Branch",
            position: [31.751336, 35.218320], // אזור תעשייה תלפיות
            popupText: "The largest store, with a huge variety of products.",
            tooltipText: "HaUman St."
        }
    ];

    const bounds = new LatLngBounds(branches.map(branch => branch.position));
    const mapClass = "rounded-3 shadow-sm";

    return (
        <div className="container-fluid my-5">
            <h2 className="text-center mb-4">Our Jerusalem Branches</h2>
            <MapContainer 
                bounds={bounds}
                zoom={13} 
                className={mapClass}
                style={{ height: '500px', width: '100%' }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' 
                />
                {branches.map((branch, index) => (
                    <Marker key={index} position={branch.position}>
                        <Popup>
                            {branch.popupText}
                        </Popup>
                        <Tooltip>
                            {branch.tooltipText}
                        </Tooltip>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default Map;