'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Video, VideoOff, Mic, MicOff, Play, Pause, SkipForward, CheckCircle } from 'lucide-react';
import Link from 'next/link';

interface Question {
  id: string;
  text: string;
  type: string;
  timeLimit: number;
}

export default function InterviewSessionPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [sessionStarted, setSessionStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    // Fetch interview questions
    fetchInterview();
  }, [params.id]);

  useEffect(() => {
    if (sessionStarted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => Math.max(0, prev - 1));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [sessionStarted, timeRemaining]);

  const fetchInterview = async () => {
    try {
      const response = await fetch(`/api/interviews/${params.id}`);
      if (response.ok) {
        const interview = await response.json();
        // Mock questions for now
        setQuestions([
          { id: '1', text: 'Tell me about yourself', type: 'BEHAVIORAL', timeLimit: 120 },
          { id: '2', text: 'What are your strengths?', type: 'BEHAVIORAL', timeLimit: 90 },
        ]);
      }
    } catch (error) {
      console.error('Error fetching interview:', error);
    } finally {
      setLoading(false);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Could not access camera and microphone');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const toggleVideo = () => {
    if (streamRef.current) {
      const videoTrack = streamRef.current.getVideoTracks()[0];
      videoTrack.enabled = !videoTrack.enabled;
      setVideoEnabled(videoTrack.enabled);
    }
  };

  const toggleAudio = () => {
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0];
      audioTrack.enabled = !audioTrack.enabled;
      setAudioEnabled(audioTrack.enabled);
    }
  };

  const startRecording = () => {
    if (streamRef.current) {
      recordedChunksRef.current = [];
      const mediaRecorder = new MediaRecorder(streamRef.current, {
        mimeType: 'video/webm',
      });

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      setIsRecording(true);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      // In production, upload recorded video to server
      setTimeout(() => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        console.log('Recording completed, size:', blob.size);
      }, 100);
    }
  };

  const handleStartSession = async () => {
    await startCamera();
    setSessionStarted(true);
    if (questions.length > 0) {
      setTimeRemaining(questions[0].timeLimit);
      startRecording();
    }
  };

  const handleNextQuestion = () => {
    stopRecording();
    
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setTimeRemaining(questions[currentQuestionIndex + 1].timeLimit);
      startRecording();
    } else {
      handleCompleteInterview();
    }
  };

  const handleCompleteInterview = () => {
    stopRecording();
    stopCamera();
    router.push(`/sessions/complete`);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading interview...</div>
      </div>
    );
  }

  if (!sessionStarted) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="max-w-2xl w-full mx-4">
          <div className="bg-white rounded-lg p-8 shadow-2xl">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start?</h1>
            <p className="text-gray-600 mb-6">
              This interview has {questions.length} questions. Make sure you're in a quiet environment
              with good lighting. Your camera and microphone will be used to record your responses.
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-900 mb-2">Tips for success:</h3>
              <ul className="list-disc list-inside text-blue-800 space-y-1">
                <li>Speak clearly and maintain eye contact with the camera</li>
                <li>Take a moment to think before answering</li>
                <li>Keep your answers concise and relevant</li>
                <li>You can skip questions if needed</li>
              </ul>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleStartSession}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-4 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                Start Interview
              </button>
              <Link
                href="/interviews"
                className="px-6 py-4 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-all"
              >
                Cancel
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 text-white">
          <div>
            <p className="text-sm text-gray-400">Question {currentQuestionIndex + 1} of {questions.length}</p>
            <div className="w-64 h-2 bg-gray-700 rounded-full mt-2">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-full transition-all"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">Time Remaining</p>
            <p className="text-3xl font-bold">
              {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video Feed */}
          <div className="lg:col-span-2">
            <div className="bg-black rounded-lg overflow-hidden aspect-video relative">
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              {!videoEnabled && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
                  <VideoOff className="w-16 h-16 text-gray-400" />
                </div>
              )}
              {isRecording && (
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                  <span className="text-sm font-medium">Recording</span>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={toggleVideo}
                className={`p-4 rounded-full transition-all ${
                  videoEnabled ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {videoEnabled ? (
                  <Video className="w-6 h-6 text-white" />
                ) : (
                  <VideoOff className="w-6 h-6 text-white" />
                )}
              </button>
              <button
                onClick={toggleAudio}
                className={`p-4 rounded-full transition-all ${
                  audioEnabled ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {audioEnabled ? (
                  <Mic className="w-6 h-6 text-white" />
                ) : (
                  <MicOff className="w-6 h-6 text-white" />
                )}
              </button>
            </div>
          </div>

          {/* Question Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                  {currentQuestion.type}
                </span>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {currentQuestion.text}
              </h2>

              <div className="space-y-3">
                <button
                  onClick={handleNextQuestion}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                >
                  {currentQuestionIndex < questions.length - 1 ? (
                    <>
                      <SkipForward className="w-5 h-5" />
                      Next Question
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Complete Interview
                    </>
                  )}
                </button>

                <button
                  onClick={handleCompleteInterview}
                  className="w-full px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-all"
                >
                  End Interview
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-2">Tips:</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Take your time to think</li>
                  <li>• Use the STAR method</li>
                  <li>• Be specific with examples</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
