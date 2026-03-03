// src/pages/CollegeRecommendations.jsx

// src/pages/clg.jsx

import React, { useEffect, useState } from 'react';

export default function Clg() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await fetch('http://localhost:5000/recommend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ GPA: 3.8, essayrating: 4, lor: 4 }),
        });

        const data = await response.json();
        setResults(data);
      } catch (err) {
        console.error('Error fetching recommendations:', err);
      }
    };

    fetchRecommendations();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-800 to-indigo-900 text-white px-8 py-10">
      <h1 className="text-3xl font-bold mb-6">College Recommendations</h1>

      {results.length === 0 ? (
        <p>Loading recommendations...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {results.map((item, index) => (
            <div key={index} className="bg-navy p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold">{item.College}</h2>
              <p className="text-sm mt-2">Fee: ₹{item["Fee (Rupees)"]}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}