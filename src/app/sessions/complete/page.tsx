'use client';

import Link from 'next/link';
import { CheckCircle, ArrowRight, BarChart3, Video } from 'lucide-react';

export default function SessionCompletePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-2xl w-full mx-4">
        <div className="bg-white rounded-lg p-8 shadow-lg text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 rounded-full p-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">Interview Completed!</h1>
          <p className="text-gray-600 mb-8">
            Great job! Your responses have been recorded and will be analyzed. You'll receive
            feedback and insights soon.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-purple-50 rounded-lg p-6">
              <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 mb-1">View Analytics</h3>
              <p className="text-sm text-gray-600">See your performance metrics</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-6">
              <Video className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 mb-1">Review Recording</h3>
              <p className="text-sm text-gray-600">Watch your interview responses</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/sessions"
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
            >
              View All Sessions
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/interviews"
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-all"
            >
              Start Another Interview
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
