import { useState, useRef, useEffect } from "react";
import { useOpenCv } from "opencv-react";
import { Link } from "react-router-dom";
import "./App.css";

function EdgeDetector() {
  const { loaded: cvLoaded, cv } = useOpenCv();
  const [imageSrc, setImageSrc] = useState(null);
  const canvasRef = useRef(null);

  // Handle image upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImageSrc(url);
    }
  };

  // Process image for edge detection
  useEffect(() => {
    if (!cvLoaded || !cv || !imageSrc) return;

    const img = new Image();
    img.src = imageSrc;
    img.onload = () => {
      // Load image into OpenCV
      const mat = cv.imread(img);
      const gray = new cv.Mat();
      const edges = new cv.Mat();

      // Convert to grayscale
      cv.cvtColor(mat, gray, cv.COLOR_RGBA2GRAY);
      // Apply Canny edge detection
      cv.Canny(gray, edges, 100, 200);

      // Display edges on canvas
      cv.imshow(canvasRef.current, edges);

      // Clean up
      mat.delete();
      gray.delete();
      edges.delete();
    };

    // Cleanup URL object
    return () => URL.revokeObjectURL(imageSrc);
  }, [cvLoaded, cv, imageSrc]);

  return (
    <div className="container">
      <h1>Edge Detection with OpenCV</h1>
      <Link to="/">Back to Home</Link>
      {!cvLoaded && (
        <div className="flex items-center justify-center mt-4">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
          <span className="ml-2">Loading OpenCV...</span>
        </div>
      )}
      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="mt-4"
      />
      {imageSrc && (
        <>
          <h2>Original Image</h2>
          <img src={imageSrc} alt="Uploaded" />
          <h2>Edges</h2>
          <canvas ref={canvasRef}></canvas>
        </>
      )}
    </div>
  );
}

export default EdgeDetector;
