import React from 'react';

export default function College() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-indigo-900 to-purple-800 text-white px-6 py-10 space-y-12">
      {/* Colleges and Exams Section */}
      <section>
        <h1 className="text-4xl font-bold mb-10 tracking-wide text-white">Top Abroad Colleges & Exams for Higher Studies</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-navy text-softWhite p-6 rounded-xl shadow-glow hover:scale-105 transition-transform">
            <h2 className="text-2xl font-semibold mb-2">Top Universities</h2>
            <ul className="list-disc pl-5">
              <li>Massachusetts Institute of Technology (MIT)</li>
              <li>Stanford University</li>
              <li>University of Toronto</li>
              <li>University of Cambridge</li>
            </ul>
          </div>

          <div className="bg-navy text-softWhite p-6 rounded-xl shadow-glow hover:scale-105 transition-transform">
            <h2 className="text-2xl font-semibold mb-2">Examinations</h2>
            <ul className="list-disc pl-5">
              <li>GRE – Graduate Record Examination</li>
              <li>IELTS – English Proficiency</li>
              <li>TOEFL – Test of English as a Foreign Language</li>
              <li>GMAT – For MBA Abroad</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section>
        <h1 className="text-4xl font-bold mb-10 tracking-wide text-white">Recommended Courses for Abroad Studies</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-navy text-softWhite p-6 rounded-xl shadow-glow hover:scale-105 transition-transform">
            <h2 className="text-2xl font-semibold mb-2">MS in Artificial Intelligence</h2>
            <p>Top Universities: MIT, Stanford, ETH Zurich</p>
          </div>

          <div className="bg-navy text-softWhite p-6 rounded-xl shadow-glow hover:scale-105 transition-transform">
            <h2 className="text-2xl font-semibold mb-2">MEng in Data Science</h2>
            <p>Top Universities: UBC, TU Munich, Georgia Tech</p>
          </div>

          <div className="bg-navy text-softWhite p-6 rounded-xl shadow-glow hover:scale-105 transition-transform">
            <h2 className="text-2xl font-semibold mb-2">MBA in Tech Management</h2>
            <p>Top Universities: INSEAD, Harvard, ISB</p>
          </div>

          <div className="bg-navy text-softWhite p-6 rounded-xl shadow-glow hover:scale-105 transition-transform">
            <h2 className="text-2xl font-semibold mb-2">MS in Cybersecurity</h2>
            <p>Top Universities: NYU, Purdue, EPFL</p>
          </div>
        </div>
      </section>
    </div>
  );
}
