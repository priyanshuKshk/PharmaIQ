import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import UploadPage from "./pages/Upload";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/upload" element={<UploadPage />} />

        {/* Future Pages */}
        <Route path="/analytics" element={<h1>Analytics</h1>} />
        <Route path="/ai" element={<h1>AI Insights</h1>} />
        <Route path="/forecast" element={<h1>Forecast</h1>} />
        <Route path="/settings" element={<h1>Settings</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;