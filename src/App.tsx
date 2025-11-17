// import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import FileUpload from "./components/FileUploader";
import ImageCropper from "./components/ImageCropper";

function App() {
  return (
    <>
      <h1>Image Croppler</h1>
      <FileUpload />
      <ImageCropper />
    </>
  );
}

export default App;
