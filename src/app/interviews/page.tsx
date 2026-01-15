import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PlusCircle, Video, Clock, Calendar } from 'lucide-react';

interface Interview {
  id: string;
  title: string;
  description: string;
  duration: number;
  questionCount: number;
}

export default async function InterviewsPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in');
  }

  // In production, fetch from API
  const interviews: Interview[] = [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Interviews</h1>
            <p className="mt-2 text-gray-600">Manage and practice your interviews</p>
          </div>
          <Link
            href="/interviews/create"
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <PlusCircle className="w-5 h-5" />
            Create Interview
          </Link>
        </div>

        {/* Interviews Grid */}
        {interviews.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Video className="w-20 h-20 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No interviews yet</h3>
            <p className="text-gray-600 mb-6">Create your first interview template to get started</p>
            <Link
              href="/interviews/create"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all"
            >
              <PlusCircle className="w-5 h-5" />
              Create Your First Interview
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interviews.map((interview) => (
              <div
                key={interview.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all p-6 border-2 border-transparent hover:border-purple-500"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{interview.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{interview.description}</p>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{interview.duration} min</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Video className="w-4 h-4" />
                    <span>{interview.questionCount} questions</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/interviews/${interview.id}/start`}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-center px-4 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all"
                  >
                    Start Interview
                  </Link>
                  <Link
                    href={`/interviews/${interview.id}/edit`}
                    className="px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-all"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
