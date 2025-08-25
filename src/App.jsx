import { OpenCvProvider } from "opencv-react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import EdgeDetector from "./EdgeDetector";
import "./App.css";

function Home() {
  return (
    <div className="container">
      <h1>Welcome to OpenCV Edge Detector</h1>
      <p>Click below to start detecting edges in your images.</p>
      <Link to="/edge-detector">Go to Edge Detector</Link>
    </div>
  );
}

function App() {
  return (
    <OpenCvProvider openCvPath="/src/lib/opencv.js">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/edge-detector" element={<EdgeDetector />} />
        </Routes>
      </Router>
    </OpenCvProvider>
  );
}

export default App;
