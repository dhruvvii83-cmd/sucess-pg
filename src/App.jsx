import { Routes, Route } from "react-router-dom";
import Success from "./pages/Success";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<div className="p-10 text-xl">Home Page</div>} />
      <Route path="/success" element={<Success />} />
    </Routes>
  );
}
