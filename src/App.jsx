import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import ModelsList from "@/pages/ModelsList";
import ModelViewer from "@/pages/ModelViewer";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#FAF9F6]">
        <Navbar />
        <Routes>
          <Route path="/" element={<ModelsList />} />
          <Route path="/models/:modelId" element={<ModelViewer />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
