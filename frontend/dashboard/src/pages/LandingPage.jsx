
import React from 'react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-indigo-900 to-purple-800 text-white flex flex-col justify-center items-center px-4">
      <h1 className="text-5xl font-extrabold mb-6 drop-shadow-md text-center">Gradsynapse</h1>
      <p className="text-lg max-w-xl mx-auto mb-8 text-white/90 text-center">
        Your AI-powered companion to explore, track, and apply to universities across the globe.
      </p>

      {/* Login and Register Buttons */}
      <div className="flex space-x-6">
        <a
          href="/signin"
          className="px-6 py-3 bg-white text-navy font-semibold rounded-full hover:bg-blue-100 transition duration-300"
        >
          Login
        </a>
        <a
          href="/signup"
          className="px-6 py-3 bg-white text-navy font-semibold rounded-full hover:bg-blue-100 transition duration-300"
        >
          Register
        </a>
      </div>
    </div>
  );
}
