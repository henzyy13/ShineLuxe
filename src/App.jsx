import React from "react";
import Sidebar from "./Components/Sidebar";
import HomePage from "./Pages/HomePage";
import NecklacePage from "./Pages/NecklacePage";
import RingPage from "./Pages/RingPage";
import EarringPage from "./Pages/EarringPage";
import WatchPage from "./Pages/WatchPage";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <div className="app">
        <Sidebar />

      
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/necklace" element={<NecklacePage />} />
          <Route path="/ring" element={<RingPage />} />
          <Route path="/earring" element={<EarringPage />} />
          <Route path="/watch" element={<WatchPage />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
