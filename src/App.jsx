import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MatchProvider } from './context/MatchContext.jsx';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Landing from './pages/Landing.jsx';
import LiveMatch from './pages/LiveMatch.jsx';
import Predictions from './pages/Predictions.jsx';
import Discussions from './pages/Discussions.jsx';
import WatchParty from './pages/WatchParty.jsx';
import MemeHub from './pages/MemeHub.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <MatchProvider>
        <div className="app-layout">
          <Navbar />
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/live" element={<LiveMatch />} />
              <Route path="/predictions" element={<Predictions />} />
              <Route path="/discussions" element={<Discussions />} />
              <Route path="/watchparty" element={<WatchParty />} />
              <Route path="/memes" element={<MemeHub />} />
            </Routes>
          </main>
        </div>
      </MatchProvider>
    </BrowserRouter>
  );
}
