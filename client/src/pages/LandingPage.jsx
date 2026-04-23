import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import ResumeUploader from '../components/ResumeUploader';
import { FiCheckCircle, FiZap, FiTarget } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  const { user } = useAuth();
  const [mode, setMode] = useState('standard');

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col bg-white">
      {/* Hero Section */}
      <section className="flex-grow flex items-center justify-center pt-20 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full z-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 w-full max-w-5xl mx-auto text-center space-y-12">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Is your resume ready for <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                your dream job?
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-gray-600 leading-relaxed">
              Get instant, AI-powered feedback on your resume. Optimize for ATS systems, fix formatting issues, and discover exactly what recruiters are looking for.
            </p>
          </div>

          {!user ? (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/register" className="px-8 py-4 rounded-full text-white font-bold text-lg bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/30 transition-all hover:-translate-y-1">
                Get Started for Free
              </Link>
              <Link to="/login" className="px-8 py-4 rounded-full text-gray-700 font-bold text-lg bg-white border border-gray-200 hover:bg-gray-50 shadow-sm transition-all">
                Sign In
              </Link>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto bg-white/60 backdrop-blur-xl border border-white p-8 rounded-3xl shadow-2xl">
              <div className="flex flex-col sm:flex-row justify-center gap-3 mb-8 w-full">
                <button
                  onClick={() => setMode('standard')}
                  className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all w-full sm:w-auto ${
                    mode === 'standard' 
                      ? 'bg-blue-100 text-blue-700 shadow-inner' 
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <FiZap /> Standard Analysis
                </button>
                <button
                  onClick={() => setMode('tailored')}
                  className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all w-full sm:w-auto ${
                    mode === 'tailored' 
                      ? 'bg-purple-100 text-purple-700 shadow-inner' 
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <FiTarget /> Job Tailored
                </button>
              </div>

              <ResumeUploader mode={mode} />
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <FiCheckCircle size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">ATS Optimization</h3>
              <p className="text-gray-600">Ensure your resume passes Applicant Tracking Systems with our comprehensive formatting and keyword checks.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <FiZap size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Actionable Feedback</h3>
              <p className="text-gray-600">Get specific line-by-line recommendations on how to improve your bullet points and impact statements.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center mb-6">
                <FiTarget size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Job Targeting</h3>
              <p className="text-gray-600">Compare your resume against specific job descriptions to discover missing skills and keywords before you apply.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
