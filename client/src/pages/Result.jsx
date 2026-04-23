import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useResume } from '../hooks/useResume';
import ScoreRing from '../components/ScoreRing';
import AnalysisTabs from '../components/AnalysisTabs';
import { FiArrowLeft, FiDownload, FiFileText } from 'react-icons/fi';

const Result = () => {
  const { id } = useParams();
  const { fetchOne, loading, error } = useResume();
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const loadResume = async () => {
      const data = await fetchOne(id);
      setResume(data);
    };
    if (id) loadResume();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 font-medium animate-pulse">Loading analysis results...</p>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiFileText size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Resume Not Found</h2>
        <p className="text-gray-600 mb-8">{error || "We couldn't find the requested analysis."}</p>
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full font-medium transition-colors">
          <FiArrowLeft /> Back to Dashboard
        </Link>
      </div>
    );
  }

  // Parse analysis JSON if it's stored as a string
  let parsedAnalysis = {};
  try {
    parsedAnalysis = typeof resume.analysis === 'string' ? JSON.parse(resume.analysis) : (resume.analysis || {});
  } catch (e) {
    console.error("Failed to parse analysis JSON", e);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 print:hidden">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors font-medium">
          <FiArrowLeft /> Back to Dashboard
        </Link>
        <div className="flex gap-3">
          {resume.jobDescription && (
            <span className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-bold">
              Tailored Mode
            </span>
          )}
          <button 
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 shadow-sm transition-all text-sm font-medium"
          >
            <FiDownload /> Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Score & Details */}
        <div className="lg:col-span-1 space-y-6">
          {/* Score Card */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
            <h2 className="text-xl font-bold text-gray-800 mb-6">ATS Match Score</h2>
            <div className="flex justify-center mb-6">
              <ScoreRing score={resume.atsScore || 0} size="xl" />
            </div>
            <p className="text-gray-600 mb-2 font-medium">{resume.originalFileName}</p>
            <p className="text-sm text-gray-400">
              Analyzed on {new Date(resume.createdAt).toLocaleDateString()}
            </p>
          </div>

          {/* Job Description (if applicable) */}
          {resume.jobDescription && (
            <div className="bg-purple-50 rounded-3xl p-6 border border-purple-100">
              <h3 className="font-bold text-purple-900 mb-3">Target Job Description</h3>
              <p className="text-sm text-purple-800/80 line-clamp-6 leading-relaxed">
                {resume.jobDescription}
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Detailed Analysis */}
        <div className="lg:col-span-2">
          <AnalysisTabs analysisData={parsedAnalysis} />
        </div>
      </div>
    </div>
  );
};

export default Result;
