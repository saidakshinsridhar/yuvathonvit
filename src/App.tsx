// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import AIAgent from "./pages/AIAgent";   // Import the new page
 // Import the new page

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/aiagent" element={<AIAgent />} /> {/* Add the new route */}
     
      </Routes>
    </BrowserRouter>
  );
}

export default App;