import React, { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please upload a file first!");
      return;
    }
    // Mock result for now
    setResult("Prediction: This file looks SAFE ✅");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex flex-col">
      <header className="bg-white shadow py-4">
        <h1 className="text-3xl font-bold text-center text-blue-700 flex items-center justify-center gap-2">
          <span role="img" aria-label="magnifier">🔍</span>
          Malware File Checker
        </h1>
      </header>

      <main className="flex flex-1 items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md flex flex-col gap-6"
        >
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">
              Upload a file to check for malware
            </label>
            <input
              type="file"
              onChange={handleFileChange}
              className="block w-full text-gray-700 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
          >
            Run Prediction
          </button>
          {result && (
            <div className="mt-2 p-4 bg-blue-50 border border-blue-200 rounded text-center">
              <p className="text-lg font-semibold text-blue-800">{result}</p>
            </div>
          )}
        </form>
      </main>

      <footer className="text-center text-gray-400 py-4 text-sm">
        &copy; {new Date().getFullYear()} Malware File Checker. All rights reserved.
      </footer>
    </div>
  );
}

export default App;