import React from 'react';

export default function Tracker() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-indigo-900 to-purple-800 text-white px-8 py-10">
      <h1 className="text-4xl font-bold mb-6 text-neon">Application Tracker</h1>
      <p className="mb-6 text-lg">
        Track your college/university applications, deadlines, and status here.
      </p>

      <div className="bg-navy text-softWhite p-6 rounded-xl shadow-glow">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-softWhite text-accent">
              <th className="py-2">Institution</th>
              <th className="py-2">Course</th>
              <th className="py-2">Status</th>
              <th className="py-2">Deadline</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-500 hover:bg-hover">
              <td className="py-2">MIT</td>
              <td>MS AI</td>
              <td>Pending</td>
              <td>15 Aug 2025</td>
            </tr>
            <tr className="border-b border-gray-500 hover:bg-hover">
              <td className="py-2">Stanford</td>
              <td>MEng CS</td>
              <td>Submitted</td>
              <td>20 Aug 2025</td>
            </tr>
            <tr className="hover:bg-hover">
              <td className="py-2">ETH Zurich</td>
              <td>MS Robotics</td>
              <td>Shortlisted</td>
              <td>10 Sept 2025</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
