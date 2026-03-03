// import React, { useState } from 'react';
// import axios from 'axios';

// const Profile = () => {
//   const [message, setMessage] = useState('');
//   const [response, setResponse] = useState('');
//   const [file, setFile] = useState(null);

//   const handleMessageSend = async () => {
//     if (!message) return;
//     try {
//       const res = await axios.post('http://localhost:5000/chat', { message });
//       setResponse(res.data.response);
//       setMessage('');
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//   };

//   const handleFileUpload = async () => {
//     if (!file) return;
//     const formData = new FormData();
//     formData.append('file', file);

//     try {
//       const res = await axios.post('http://localhost:5000/upload', formData, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });
//       alert('✅ File uploaded: ' + res.data.file.originalname);
//       setFile(null);
//     } catch (err) {
//       console.error(err);
//       alert('❌ Upload failed');
//     }
//   };

//   return (
//     <div className="min-h-screen flex bg-gradient-to-br from-[#0f172a] to-[#4c1d95] text-white">
//       {/* Left Sidebar */}
//       <aside className="w-full md:w-1/4 bg-[#0b1e36] p-6 border-r border-cyan-600 shadow-lg">
//         <h2 className="text-xl font-bold mb-6">📁 Profile Menu</h2>
//         <ul className="space-y-4">
//           <li className="hover:text-cyan-300 cursor-pointer">🔄 Upload Files</li>
//           <li className="hover:text-cyan-300 cursor-pointer">📜 Search History</li>
//           <li className="hover:text-cyan-300 cursor-pointer">📂 Saved Drafts</li>
//           <li className="hover:text-cyan-300 cursor-pointer">⚙️ Settings</li>
//         </ul>
//       </aside>

//       {/* Right Section */}
//       <main className="w-full md:w-3/4 p-4 flex flex-col justify-between">
//         {/* Display Chat Response */}
//         <div className="mb-4">
//           {response && <p className="bg-[#1e293b] p-4 rounded-md">{response}</p>}
//         </div>

//         {/* Input Section */}
//         <div className="mt-4 flex flex-col gap-4 bg-[#0f172a] rounded-xl shadow-md p-4">
//           <div className="flex items-center gap-2">
//             <input
//               type="text"
//               placeholder="Type your command here..."
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               className="flex-1 bg-transparent outline-none px-3 text-white placeholder-gray-400 border border-gray-600 rounded-md"
//             />
//             <button
//               onClick={handleMessageSend}
//               className="bg-cyan-600 px-4 py-2 rounded-md hover:bg-cyan-500"
//             >
//               Send
//             </button>
//           </div>

//           <div className="flex items-center gap-2">
//             <input type="file" onChange={handleFileChange} className="text-white" />
//             <button
//               onClick={handleFileUpload}
//               className="bg-purple-700 px-4 py-2 rounded-md hover:bg-purple-600"
//             >
//               Upload
//             </button>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Profile;
import React, { useState } from 'react';

export default function Dashboard() {
  const [results, setResults] = useState([]);

  const getRecommendations = async () => {
    const response = await fetch('http://127.0.0.1:5000', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ GPA: 3.8, essayrating: 4, lor: 4 }),
    });
    const data = await response.json();
    setResults(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-indigo-900 to-purple-800 text-white px-8 py-10">
      <h1 className="text-4xl font-bold mb-10 tracking-wide text-white">Dashboard</h1>
      <button
        onClick={getRecommendations}
        className="bg-white text-black px-4 py-2 rounded"
      >
        Get College Recommendations
      </button>

      {results.length > 0 && (
        <div className="mt-6">
          {results.map((item, index) => (
            <div key={index} className="mb-4">
              <p><strong>College:</strong> {item.College}</p>
              <p><strong>Fee:</strong> ₹{item["Fee (Rupees)"]}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}