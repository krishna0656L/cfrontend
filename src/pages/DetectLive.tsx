import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Wifi, ArrowLeft, Play, Square, Users, AlertTriangle, Download, Eye } from 'lucide-react';

const DetectLive: React.FC = () => {
  const [isStreaming, setIsStreaming] = useState(false);
  const [currentCount, setCurrentCount] = useState(0);
  const [crowdLimit, setCrowdLimit] = useState(100);
  const [showAlert, setShowAlert] = useState(false);
  const [streamDuration, setStreamDuration] = useState(0);
  const [peakCount, setPeakCount] = useState(0);
  const [videoSrc, setVideoSrc] = useState("");

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (isStreaming) {
      setVideoSrc("http://localhost:5000/video-feed");

      interval = setInterval(() => {
        fetch("http://localhost:5000/predict-frame")
          .then(res => res.json())
          .then(data => {
            const count = data.crowdCount || 0;
            setCurrentCount(count);
            setPeakCount(prev => Math.max(prev, count));

            if (count > crowdLimit) {
              setShowAlert(true);
              new Audio('/alarm.mp3').play();
              setTimeout(() => setShowAlert(false), 5000);
            }

            setStreamDuration(prev => prev + 2);
          })
          .catch(err => {
            console.error("Error fetching live prediction:", err);
          });
      }, 2000);
    }

    return () => {
      if (interval) clearInterval(interval);
      setVideoSrc("");
    };
  }, [isStreaming, crowdLimit]);

  const startStream = () => {
    setIsStreaming(true);
    setStreamDuration(0);
    setPeakCount(0);
    setCurrentCount(0);
  };

  const stopStream = () => {
    setIsStreaming(false);
    setShowAlert(false);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const downloadLiveReport = () => {
    const reportData = `Live Stream Analysis Report\nGenerated: ${new Date().toLocaleString()}\nStream Duration: ${formatDuration(streamDuration)}\nCurrent Count: ${currentCount}\nPeak Count: ${peakCount}\nCrowd Limit: ${crowdLimit}\nAlert Status: ${currentCount > crowdLimit ? 'EXCEEDED' : 'NORMAL'}`;

    const blob = new Blob([reportData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `live_stream_report_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto">
        {showAlert && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg animate-pulse">
            <div className="flex items-center">
              <AlertTriangle className="h-6 w-6 text-red-500 mr-3" />
              <div>
                <h3 className="text-red-800 font-semibold">🚨 Crowd Limit Exceeded!</h3>
                <p className="text-red-700">Current count: {currentCount} | Limit: {crowdLimit}</p>
              </div>
            </div>
          </div>
        )}

        <Link to="/" className="text-blue-600 hover:text-blue-800 flex items-center mb-4">
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Home
        </Link>

        <div className="bg-white rounded-xl shadow-lg border p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Live Camera Feed</h2>
            {isStreaming && (
              <span className="text-red-600 font-medium flex items-center space-x-2">
                <span className="w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
                <span>LIVE</span>
              </span>
            )}
          </div>

          <div className="aspect-video bg-black rounded-md overflow-hidden">
            {isStreaming ? (
              <img
                src={videoSrc}
                alt="Live Stream"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex justify-center items-center h-full text-white text-center">
                <Eye className="h-12 w-12 text-gray-500" />
                <p className="ml-4 text-lg">Camera ready — Start to begin detection</p>
              </div>
            )}
          </div>

          <div className="flex justify-center gap-4">
            {!isStreaming ? (
              <button
                onClick={startStream}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2"
              >
                <Play className="h-5 w-5" />
                Start Stream
              </button>
            ) : (
              <button
                onClick={stopStream}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2"
              >
                <Square className="h-5 w-5" />
                Stop Stream
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center mt-6">
            <div className="bg-blue-50 rounded-md p-4">
              <p className="text-sm text-blue-700">Current Count</p>
              <p className="text-2xl font-bold">{currentCount}</p>
            </div>
            <div className="bg-purple-50 rounded-md p-4">
              <p className="text-sm text-purple-700">Peak Count</p>
              <p className="text-2xl font-bold">{peakCount}</p>
            </div>
            <div className="bg-yellow-50 rounded-md p-4">
              <p className="text-sm text-yellow-700">Limit</p>
              <input
                type="number"
                value={crowdLimit}
                onChange={e => setCrowdLimit(Number(e.target.value))}
                className="mt-1 text-center border rounded px-2 py-1 w-full"
              />
            </div>
            <div className="bg-gray-100 rounded-md p-4">
              <p className="text-sm text-gray-700">Duration</p>
              <p className="text-2xl font-bold">{formatDuration(streamDuration)}</p>
            </div>
          </div>

          <button
            onClick={downloadLiveReport}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
            disabled={streamDuration === 0}
          >
            <Download className="h-5 w-5" />
            Download Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetectLive;
