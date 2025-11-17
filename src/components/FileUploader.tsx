import React, {useState, useRef, useEffect} from "react";

const FileUploader = () => {
  const [selectedFile, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!selectedFile) {
      setPreview("");
      return;
    }
    const objectURL = URL.createObjectURL(selectedFile);
    setPreview(objectURL);

    return () => URL.revokeObjectURL(objectURL);
  }, [selectedFile]);

  const onSelectedFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) {
      setFile(null);
      return;
    }
    setFile(e.target.files[0]);
    setIsVisible(false);
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      {isVisible ? (
        <button className="upload-button" onClick={handleButtonClick}>
          UPLOAD IMAGE...
        </button>
      ) : (
        <button className="upload-button" onClick={handleButtonClick}>
          USE ANOTHER IMAGE
        </button>
      )}
      <input type="file" onChange={onSelectedFile} ref={fileInputRef} style={{display: "none"}} accept="image/*" />
      {selectedFile && <img className="preview-img" src={preview} alt="Preview" />}
      <div>{selectedFile?.name}</div>
    </>
  );
};

export default FileUploader;
