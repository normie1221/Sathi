import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PlusCircle, FileText, Search, Filter } from 'lucide-react';

interface Question {
  id: string;
  text: string;
  type: string;
  difficulty: string;
  expectedAnswer?: string;
}

export default async function QuestionsPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in');
  }

  // In production, fetch from API
  const questions: Question[] = [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Question Bank</h1>
            <p className="mt-2 text-gray-600">Manage your interview questions</p>
          </div>
          <Link
            href="/questions/create"
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <PlusCircle className="w-5 h-5" />
            Add Question
          </Link>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search questions..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                <option value="">All Types</option>
                <option value="TECHNICAL">Technical</option>
                <option value="BEHAVIORAL">Behavioral</option>
                <option value="SYSTEM_DESIGN">System Design</option>
                <option value="CODING">Coding</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                <option value="">All Difficulties</option>
                <option value="EASY">Easy</option>
                <option value="MEDIUM">Medium</option>
                <option value="HARD">Hard</option>
              </select>
            </div>
          </div>
        </div>

        {/* Questions Grid */}
        {questions.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <FileText className="w-20 h-20 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No questions yet</h3>
            <p className="text-gray-600 mb-6">Create your first question to build your question bank</p>
            <Link
              href="/questions/create"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all"
            >
              <PlusCircle className="w-5 h-5" />
              Create Your First Question
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {questions.map((question) => (
              <div
                key={question.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6 border-2 border-transparent hover:border-purple-500"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          question.type === 'TECHNICAL'
                            ? 'bg-blue-100 text-blue-700'
                            : question.type === 'BEHAVIORAL'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-purple-100 text-purple-700'
                        }`}
                      >
                        {question.type}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          question.difficulty === 'EASY'
                            ? 'bg-green-100 text-green-700'
                            : question.difficulty === 'MEDIUM'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {question.difficulty}
                      </span>
                    </div>
                    <p className="text-lg text-gray-900 mb-2">{question.text}</p>
                    {question.expectedAnswer && (
                      <p className="text-sm text-gray-600 line-clamp-2">
                        Expected: {question.expectedAnswer}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Link
                      href={`/questions/${question.id}/edit`}
                      className="px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-all"
                    >
                      Edit
                    </Link>
                    <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-all">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
