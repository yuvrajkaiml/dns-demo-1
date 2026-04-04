import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import FakeLogin from "./pages/FakeLogin";
import CapturedData from "./pages/CapturedData";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<FakeLogin />} />
          <Route path="/login" element={<FakeLogin />} />
          <Route path="/captured" element={<CapturedData />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}