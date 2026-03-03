import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import CollegeRecommendations from './pages/CollegeRecommendations';
// import CourseRecommendations from './pages/CourseRecommendations';
// import Checklist from './pages/Checklist';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';

import Tracker from './pages/Tracker';

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/college" element={<CollegeRecommendations />} />
        {/* <Route path="/course" element={<CourseRecommendations />} />
        <Route path="/checklist" element={<Checklist />} /> */}
        <Route path="/tracker" element={<Tracker />} />
      </Routes>
    </>
  );
};

export default App;
