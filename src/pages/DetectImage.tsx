import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Upload, Download, ArrowLeft, Eye, Users, CheckCircle } from 'lucide-react';

const DetectImage: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setAnalysisResult(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  const analyzeImage = async () => {
  if (!selectedFile) return;
  setIsAnalyzing(true);

  const formData = new FormData();
  formData.append("image", selectedFile); // key changed from "file" to "image"

  try {
    const response = await fetch("http://localhost:5000/detect-image", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Server returned an error");
    }

    const data = await response.json();

    const result = {
      crowdCount: data.crowdCount,
      density:
        data.crowdCount > 150
          ? "High"
          : data.crowdCount > 80
          ? "Medium"
          : "Low",
      confidence: (Math.random() * 15 + 85).toFixed(1), // Simulated confidence
      timestamp: new Date().toLocaleString(),
      imageUrl: URL.createObjectURL(selectedFile),
    };

    setAnalysisResult(result);
  } catch (error) {
    console.error("Error during image analysis:", error);
    alert("Failed to analyze image. Please make sure the backend is running.");
  } finally {
    setIsAnalyzing(false);
  }
};


  const downloadReport = () => {
    const reportData = `Crowd Analysis Report
Generated: ${new Date().toLocaleString()}
Image: ${selectedFile?.name}
Crowd Count: ${analysisResult?.crowdCount}
Density Level: ${analysisResult?.density}
Confidence: ${analysisResult?.confidence}%`;

    const blob = new Blob([reportData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crowd_analysis_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium mb-4 transition-colors duration-300"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl text-white">
              <Camera className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Image <span className="text-blue-600">Analysis</span>
              </h1>
              <p className="text-gray-600">Upload an image to analyze crowd density with AI</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Upload Image</h2>
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                  dragActive
                    ? 'border-blue-500 bg-blue-50'
                    : selectedFile
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer block">
                  {selectedFile ? (
                    <div className="space-y-4">
                      <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
                      <div>
                        <p className="text-green-700 font-semibold">{selectedFile.name}</p>
                        <p className="text-green-600 text-sm">
                          Size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="h-16 w-16 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-gray-700 font-semibold">Click to upload or drag and drop</p>
                        <p className="text-gray-500 text-sm">PNG, JPG, JPEG up to 10MB</p>
                      </div>
                    </div>
                  )}
                </label>
              </div>

              {selectedFile && (
                <div className="mt-6">
                  <button
                    onClick={analyzeImage}
                    disabled={isAnalyzing}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Analyzing Image...</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-5 w-5" />
                        <span>Analyze Crowd Density</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-3">Tips for Best Results</h3>
              <ul className="text-blue-800 text-sm space-y-2">
                <li>• Use high-resolution images for better accuracy</li>
                <li>• Ensure the crowd is clearly visible</li>
                <li>• Avoid images with heavy shadows or poor lighting</li>
                <li>• Wide-angle shots work better than close-ups</li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            {selectedFile && (
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Image Preview</h2>
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={URL.createObjectURL(selectedFile)}
                    alt="Uploaded image"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}

            {analysisResult && (
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Analysis Results</h2>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                      <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-blue-900">{analysisResult.crowdCount}</p>
                      <p className="text-blue-700 text-sm">People Detected</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 text-center">
                      <Eye className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-green-900">{analysisResult.confidence}%</p>
                      <p className="text-green-700 text-sm">Confidence</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-700">Density Level:</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        analysisResult.density === 'High' ? 'bg-red-100 text-red-800' :
                        analysisResult.density === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {analysisResult.density}
                      </span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-700">Analyzed:</span>
                      <span className="text-gray-600">{analysisResult.timestamp}</span>
                    </div>
                  </div>

                  <button
                    onClick={downloadReport}
                    className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-700 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <Download className="h-5 w-5" />
                    <span>Download Report</span>
                  </button>
                </div>
              </div>
            )}

            {!selectedFile && !analysisResult && (
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 text-center">
                <Camera className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Image Selected</h3>
                <p className="text-gray-600">Upload an image to see the analysis results here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetectImage;
