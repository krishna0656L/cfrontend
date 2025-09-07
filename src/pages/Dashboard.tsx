import React, { useState } from 'react';
import { Camera, Video, Wifi, Upload, Download, AlertTriangle, Users, TrendingUp, Eye, Settings } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [crowdLimit, setCrowdLimit] = useState(100);
  const [currentCrowdCount, setCurrentCrowdCount] = useState(85);
  const [showAlert, setShowAlert] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      // Simulate analysis
      setTimeout(() => {
        setAnalysisResult({
          type: 'image',
          crowdCount: Math.floor(Math.random() * 150) + 20,
          density: 'Medium',
          timestamp: new Date().toLocaleString()
        });
      }, 2000);
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
      // Simulate analysis
      setTimeout(() => {
        setAnalysisResult({
          type: 'video',
          avgCrowdCount: Math.floor(Math.random() * 120) + 30,
          maxCrowdCount: Math.floor(Math.random() * 180) + 50,
          duration: '5:32',
          timestamp: new Date().toLocaleString()
        });
      }, 3000);
    }
  };

  const startLiveStream = () => {
    setActiveFeature('live');
    // Simulate live crowd counting
    const interval = setInterval(() => {
      const newCount = Math.floor(Math.random() * 140) + 40;
      setCurrentCrowdCount(newCount);
      
      if (newCount > crowdLimit) {
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 5000);
      }
    }, 3000);

    // Clean up interval after 30 seconds for demo
    setTimeout(() => clearInterval(interval), 30000);
  };

  const downloadExcelReport = (type: string) => {
    // Simulate download
    const blob = new Blob(['Sample Excel Report Data'], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crowd_analysis_${type}_${Date.now()}.xlsx`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const features = [
    {
      id: 'image',
      icon: <Camera className="h-8 w-8" />,
      title: 'Upload Image',
      description: 'Analyze crowd density from static images',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'video',
      icon: <Video className="h-8 w-8" />,
      title: 'Upload Video',
      description: 'Process video files for crowd estimation',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'live',
      icon: <Wifi className="h-8 w-8" />,
      title: 'Live Camera Stream',
      description: 'Real-time crowd monitoring',
      color: 'from-green-500 to-green-600'
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Alert Banner */}
        {showAlert && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg animate-pulse">
            <div className="flex items-center">
              <AlertTriangle className="h-6 w-6 text-red-500 mr-3" />
              <div>
                <h3 className="text-red-800 font-semibold">🚨 Alarm Triggered: Crowd Exceeded Limit!</h3>
                <p className="text-red-700">Current count: {currentCrowdCount} | Limit: {crowdLimit}</p>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
            AI Crowd <span className="text-blue-600">Dashboard</span>
          </h1>
          <p className="text-gray-600">Monitor and analyze crowd density with advanced AI technology</p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Current Count</p>
                <p className="text-2xl font-bold text-gray-900">{currentCrowdCount}</p>
              </div>
              <Users className="h-10 w-10 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Set Limit</p>
                <p className="text-2xl font-bold text-gray-900">{crowdLimit}</p>
              </div>
              <Settings className="h-10 w-10 text-orange-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Density Level</p>
                <p className="text-2xl font-bold text-gray-900">
                  {currentCrowdCount > crowdLimit ? 'High' : currentCrowdCount > 50 ? 'Medium' : 'Low'}
                </p>
              </div>
              <TrendingUp className="h-10 w-10 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Status</p>
                <p className="text-2xl font-bold text-gray-900">Active</p>
              </div>
              <Eye className="h-10 w-10 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Crowd Limit Setting */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Crowd Limit Configuration</h2>
          <div className="flex items-center space-x-4">
            <label htmlFor="crowdLimit" className="text-gray-700 font-medium">
              Maximum Crowd Capacity:
            </label>
            <input
              type="number"
              id="crowdLimit"
              value={crowdLimit}
              onChange={(e) => setCrowdLimit(Number(e.target.value))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-32"
              min="1"
              max="1000"
            />
            <span className="text-gray-600">people</span>
          </div>
        </div>

        {/* Main Features */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className={`bg-gradient-to-r ${feature.color} p-6 text-white`}>
                <div className="flex items-center space-x-4">
                  {feature.icon}
                  <div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="opacity-90">{feature.description}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                {feature.id === 'image' && (
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="cursor-pointer">
                        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600">Click to upload image</p>
                        <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                      </label>
                    </div>
                    
                    {imageFile && (
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-blue-800 font-medium">Uploaded: {imageFile.name}</p>
                        {analysisResult?.type === 'image' && (
                          <div className="mt-2 space-y-1">
                            <p className="text-blue-700">Crowd Count: <span className="font-semibold">{analysisResult.crowdCount}</span></p>
                            <p className="text-blue-700">Density: <span className="font-semibold">{analysisResult.density}</span></p>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <button
                      onClick={() => downloadExcelReport('image')}
                      className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      <Download className="h-5 w-5" />
                      <span>Download Excel Report</span>
                    </button>
                  </div>
                )}

                {feature.id === 'video' && (
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple-400 transition-colors">
                      <input
                        type="file"
                        accept="video/*"
                        onChange={handleVideoUpload}
                        className="hidden"
                        id="video-upload"
                      />
                      <label htmlFor="video-upload" className="cursor-pointer">
                        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600">Click to upload video</p>
                        <p className="text-sm text-gray-500">MP4, AVI up to 100MB</p>
                      </label>
                    </div>
                    
                    {videoFile && (
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <p className="text-purple-800 font-medium">Uploaded: {videoFile.name}</p>
                        {analysisResult?.type === 'video' && (
                          <div className="mt-2 space-y-1">
                            <p className="text-purple-700">Avg Count: <span className="font-semibold">{analysisResult.avgCrowdCount}</span></p>
                            <p className="text-purple-700">Max Count: <span className="font-semibold">{analysisResult.maxCrowdCount}</span></p>
                            <p className="text-purple-700">Duration: <span className="font-semibold">{analysisResult.duration}</span></p>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <button
                      onClick={() => downloadExcelReport('video')}
                      className="w-full flex items-center justify-center space-x-2 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
                    >
                      <Download className="h-5 w-5" />
                      <span>Download Excel Report</span>
                    </button>
                  </div>
                )}

                {feature.id === 'live' && (
                  <div className="space-y-4">
                    <div className="bg-gray-100 rounded-lg p-6 text-center">
                      <div className="w-full h-48 bg-gray-800 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                        <div className="text-white text-lg font-medium">
                          {activeFeature === 'live' ? (
                            <div className="space-y-2">
                              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse mx-auto"></div>
                              <p>LIVE STREAM</p>
                              <p className="text-2xl font-bold">{currentCrowdCount} people</p>
                            </div>
                          ) : (
                            'Camera feed will appear here'
                          )}
                        </div>
                        {activeFeature === 'live' && (
                          <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-medium animate-pulse">
                            LIVE
                          </div>
                        )}
                      </div>
                      
                      {activeFeature !== 'live' ? (
                        <button
                          onClick={startLiveStream}
                          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                        >
                          Start Live Monitoring
                        </button>
                      ) : (
                        <div className="bg-green-50 p-4 rounded-lg">
                          <p className="text-green-800 font-medium">Live monitoring active</p>
                          <p className="text-green-700">Real-time crowd count: {currentCrowdCount}</p>
                        </div>
                      )}
                    </div>
                    
                    <button
                      onClick={() => downloadExcelReport('live')}
                      className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                      <Download className="h-5 w-5" />
                      <span>Download Excel Report</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Recent Analysis Results */}
        {analysisResult && (
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Latest Analysis Results</h2>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Analysis Type</p>
                  <p className="font-semibold capitalize">{analysisResult.type}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Timestamp</p>
                  <p className="font-semibold">{analysisResult.timestamp}</p>
                </div>
                {analysisResult.type === 'image' && (
                  <>
                    <div>
                      <p className="text-sm text-gray-600">Crowd Count</p>
                      <p className="font-semibold">{analysisResult.crowdCount} people</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Density Level</p>
                      <p className="font-semibold">{analysisResult.density}</p>
                    </div>
                  </>
                )}
                {analysisResult.type === 'video' && (
                  <>
                    <div>
                      <p className="text-sm text-gray-600">Average Count</p>
                      <p className="font-semibold">{analysisResult.avgCrowdCount} people</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Peak Count</p>
                      <p className="font-semibold">{analysisResult.maxCrowdCount} people</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;