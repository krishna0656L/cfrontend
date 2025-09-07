import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Video,
  Upload,
  Download,
  ArrowLeft,
  Play,
  Users,
  
  Clock,
  CheckCircle
} from 'lucide-react';

const DetectVideo: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('video/')) {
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

  const processVideo = async () => {
    if (!selectedFile) return;
    setIsProcessing(true);
    setAnalysisResult(null);

    const formData = new FormData();
    formData.append('video', selectedFile);

    try {
      const response = await fetch('http://localhost:5000/detect-video', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      setAnalysisResult({
        duration: 'N/A',
        totalFrames: 'N/A',
        avgCrowdCount: data.crowdCount || 0,
        maxCrowdCount: 'N/A',
        minCrowdCount: 'N/A',
        peakTime: 'N/A',
        densityDistribution: {
          low: 0,
          medium: 0,
          high: 0
        },
        confidence: 'N/A',
        timestamp: new Date().toLocaleString()
      });
    } catch (error) {
      console.error('Error processing video:', error);
      alert("❌ Failed to process video.");
    }

    setIsProcessing(false);
  };

  const downloadReport = () => {
    if (!analysisResult) return;
    const report = `Crowd Analysis Report - Video
Generated: ${new Date().toLocaleString()}
Video File: ${selectedFile?.name}
Average Crowd Count: ${analysisResult.avgCrowdCount}
Timestamp: ${analysisResult.timestamp}
`;
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `video_report_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium mb-4">
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-purple-600 rounded-2xl text-white">
              <Video className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Video <span className="text-purple-600">Processing</span></h1>
              <p className="text-gray-600">Upload a video to analyze crowd density</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Panel */}
          <div className="space-y-6">
            <div className="bg-white shadow-xl border rounded-2xl p-8">
              <h2 className="text-xl font-semibold mb-6">Upload Video</h2>

              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center ${dragActive ? 'border-purple-500 bg-purple-50' : selectedFile ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-purple-400 hover:bg-purple-50'}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="video-upload"
                />
                <label htmlFor="video-upload" className="cursor-pointer block">
                  {selectedFile ? (
                    <div className="space-y-2">
                      <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
                      <p className="text-green-700 font-semibold">{selectedFile.name}</p>
                      <p className="text-green-600 text-sm">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                      <p className="text-gray-700 font-semibold">Click or drag & drop</p>
                      <p className="text-gray-500 text-sm">Accepts MP4, AVI, MOV up to 100MB</p>
                    </div>
                  )}
                </label>
              </div>

              {selectedFile && (
                <button
                  onClick={processVideo}
                  disabled={isProcessing}
                  className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-5 w-5" />
                      <span>Process Video</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {analysisResult && (
              <div className="bg-white shadow-xl border rounded-2xl p-8">
                <h2 className="text-xl font-semibold mb-6">Analysis Summary</h2>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <Users className="h-6 w-6 text-blue-600 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-blue-900">{analysisResult.avgCrowdCount}</p>
                    <p className="text-blue-700 text-sm">Average Count</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <Clock className="h-6 w-6 text-gray-500 mx-auto mb-1" />
                    <p className="text-sm text-gray-600">{analysisResult.timestamp}</p>
                  </div>
                </div>

                <button
                  onClick={downloadReport}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  <Download className="h-5 w-5" />
                  <span>Download Report</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetectVideo;
