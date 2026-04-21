import React, { useState } from "react";
import PropertyCard from "../components/PropertyCard";

const propertyList = [
  { id: "p1", name: "Green Residency", location: "Pune", price: 22000, image: "https://picsum.photos/600/400?4" },
  { id: "p2", name: "Sea View", location: "Goa", price: 55000, image: "https://picsum.photos/600/400?5" },
  { id: "p3", name: "Hilltop", location: "Manali", price: 30000, image: "https://picsum.photos/600/400?6" },
  { id: "p4", name: "Urban Heights", location: "Mumbai", price: 48000, image: "https://picsum.photos/600/400?7" },
  { id: "p5", name: "Royal Plaza", location: "Delhi", price: 36000, image: "https://picsum.photos/600/400?8" },
  { id: "p6", name: "City Pearl", location: "Hyderabad", price: 27000, image: "https://picsum.photos/600/400?9" },
];

export default function Properties() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Filtering logic
  const filtered = propertyList
    .filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-8">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          🏠 Explore All Properties
        </h2>

        {/* 🔍 Search & Filter */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
          <input
            type="text"
            placeholder="Search by name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Sort by</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* 💎 Property Grid */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {filtered.length > 0 ? (
            filtered.map((p) => (
              <div
                key={p.id}
                className="transform transition duration-300 hover:scale-105 hover:shadow-lg"
              >
                <div
                  onClick={() => setSelectedProperty(p)}
                  className="cursor-pointer"
                >
                  <PropertyCard property={p} />
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 mt-10">
              No properties found 😕
            </p>
          )}
        </div>
      </div>

      {/* 🏡 Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg p-6 max-w-lg w-full shadow-lg relative animate-fadeIn">
            <button
              onClick={() => setSelectedProperty(null)}
              className="absolute top-2 right-3 text-gray-500 hover:text-gray-800 text-xl"
            >
              ✕
            </button>
            <img
              src={selectedProperty.image}
              alt={selectedProperty.name}
              className="rounded-lg mb-4 w-full h-60 object-cover"
            />
            <h3 className="text-2xl font-bold mb-2 text-gray-800">
              {selectedProperty.name}
            </h3>
            <p className="text-gray-600 mb-1">
              📍 Location: {selectedProperty.location}
            </p>
            <p className="text-gray-600 mb-3">
              💰 Rent: ₹{selectedProperty.price.toLocaleString()}
            </p>
            <button
              onClick={() => alert('Booking Coming Soon!')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
