import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PlusCircle, Video, FileText, TrendingUp, Clock } from 'lucide-react';

export default async function Dashboard() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in');
  }

  // In production, fetch real stats from API
  const stats = {
    totalInterviews: 0,
    completedSessions: 0,
    totalQuestions: 0,
    averageScore: 0,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back!</h1>
          <p className="mt-2 text-gray-600">Ready to practice your next interview?</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            href="/interviews/create"
            className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 text-white hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
          >
            <PlusCircle className="w-8 h-8 mb-3" />
            <h3 className="text-xl font-semibold mb-2">Create Interview</h3>
            <p className="text-purple-100">Set up a new interview template</p>
          </Link>

          <Link
            href="/interviews"
            className="bg-white rounded-lg p-6 border-2 border-gray-200 hover:border-purple-500 transition-all shadow-md hover:shadow-lg"
          >
            <Video className="w-8 h-8 mb-3 text-purple-600" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Start Interview</h3>
            <p className="text-gray-600">Begin your practice session</p>
          </Link>

          <Link
            href="/questions"
            className="bg-white rounded-lg p-6 border-2 border-gray-200 hover:border-purple-500 transition-all shadow-md hover:shadow-lg"
          >
            <FileText className="w-8 h-8 mb-3 text-purple-600" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Question Bank</h3>
            <p className="text-gray-600">Manage your questions</p>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Interviews</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalInterviews}</p>
              </div>
              <FileText className="w-12 h-12 text-purple-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed Sessions</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.completedSessions}</p>
              </div>
              <Clock className="w-12 h-12 text-blue-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Questions Created</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalQuestions}</p>
              </div>
              <Video className="w-12 h-12 text-green-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Score</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.averageScore}%</p>
              </div>
              <TrendingUp className="w-12 h-12 text-yellow-600 opacity-20" />
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
          <div className="text-center py-12 text-gray-500">
            <Video className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p>No recent activity yet</p>
            <p className="text-sm mt-2">Start your first interview to see your progress here</p>
          </div>
        </div>
      </div>
    </div>
  );
}
