import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-indigo-900 to-purple-800 text-white px-8 py-10">
      <h1 className="text-4xl font-bold mb-10 tracking-wide text-white">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Profile Card */}
        <div
          onClick={() => navigate('/profile')}
          className="cursor-pointer bg-navy text-softWhite p-6 rounded-2xl shadow-glow hover:scale-105 transition duration-300 flex flex-col justify-between"
        >
          <img
            src="/pro.jpg"
            alt="Profile"
            className="w-full h-40 object-cover rounded-xl mb-4"
          />
          <h2 className="text-2xl font-bold mb-3">AI-Documentations</h2>
          <p className="mb-4">Your personal details, preferences, and scores.</p>
          <button className="mt-auto self-start bg-accent text-primary px-4 py-2 rounded hover:bg-hover transition">Go to Profile →</button>
        </div>

        {/* RIGHT SIDE - College Recommendations & Tracker */}
        <div className="flex flex-col gap-10">
          {/* College Recommendation Card */}
          <div
            onClick={() => navigate('/college')}
            className="cursor-pointer relative rounded-2xl overflow-hidden shadow-glow group hover:scale-105 transition duration-300 h-64"
          >
            <img
              src="/college.jpg"
              alt="Recommendations"
              className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-40 transition" />
            <div className="relative z-10 p-6 flex flex-col justify-end h-full text-white">
              <h2 className="text-2xl font-bold mb-2">College & Course Recommendations</h2>
              <p className="mb-4 text-sm">Tailored suggestions based on your profile and interests.</p>
              <button className="bg-accent text-primary px-4 py-2 rounded hover:bg-hover transition w-fit">Explore Colleges →</button>
            </div>
          </div>

          {/* Tracker Card */}
          <div
            onClick={() => navigate('/tracker')}
            className="cursor-pointer relative rounded-2xl overflow-hidden shadow-glow group hover:scale-105 transition duration-300 h-64"
          >
            <img
              src="/tra.jpg"
              alt="Tracker"
              className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-40 transition" />
            <div className="relative z-10 p-6 flex flex-col justify-end h-full text-white">
              <h2 className="text-2xl font-bold mb-2">Application Tracker</h2>
              <p className="mb-4 text-sm">Monitor your applications, deadlines, and progress.</p>
              <button className="bg-accent text-primary px-4 py-2 rounded hover:bg-hover transition w-fit">View Tracker →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}