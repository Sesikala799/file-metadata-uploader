import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);

  const loadFiles = async () => {
    const res = await axios.get("http://localhost:5000/files");
    setFiles(res.data);
  };

  useEffect(() => {
    loadFiles();
  }, []);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    await axios.post(
      "http://localhost:5000/upload",
      formData
    );

    alert("File metadata uploaded");

    setFile(null);
    loadFiles();
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>File Metadata Uploader</h1>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button
        onClick={handleUpload}
        style={{
          marginLeft: "10px",
          padding: "8px 15px"
        }}
      >
        Upload
      </button>

      <h2 style={{ marginTop: "30px" }}>
        Uploaded Files
      </h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>File Name</th>
            <th>Size (Bytes)</th>
            <th>Type</th>
            <th>Uploaded At</th>
          </tr>
        </thead>

        <tbody>
          {files.length === 0 ? (
            <tr>
              <td colSpan="4">
                No files uploaded
              </td>
            </tr>
          ) : (
            files.map((file, index) => (
              <tr key={index}>
                <td>{file.name}</td>
                <td>{file.size}</td>
                <td>{file.type}</td>
                <td>{file.uploadedAt}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;