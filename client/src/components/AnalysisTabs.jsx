import React, { useState } from 'react';
import { FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi';

const AnalysisTabs = ({ analysisData }) => {
  const [activeTab, setActiveTab] = useState('summary');

  if (!analysisData) return null;

  const tabs = [
    { id: 'summary', label: 'Executive Summary' },
    { id: 'improvements', label: 'Key Improvements' },
    { id: 'keywords', label: 'ATS Keywords' },
    { id: 'formatting', label: 'Formatting' }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex overflow-x-auto border-b border-gray-100">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap py-4 px-6 font-medium text-sm transition-all focus:outline-none ${
              activeTab === tab.id
                ? 'border-b-2 border-blue-600 text-blue-600 bg-blue-50/50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-6 md:p-8">
        {/* Summary Tab */}
        {activeTab === 'summary' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Overall Impression</h3>
              <p className="text-gray-600 leading-relaxed">
                {analysisData.summary || "Your resume has a solid foundation but could benefit from stronger action verbs and quantified achievements. It highlights your technical skills reasonably well but may struggle to pass stringent ATS filters without better keyword alignment."}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 rounded-xl p-5 border border-green-100">
                <h4 className="flex items-center gap-2 text-green-800 font-semibold mb-3">
                  <FiCheckCircle className="text-green-500" /> Strengths
                </h4>
                <ul className="space-y-2 text-sm text-green-900">
                  {analysisData.strengths && analysisData.strengths.length > 0 ? analysisData.strengths.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1 text-green-500">•</span>
                      <span><strong>{item.title}:</strong> {item.description}</span>
                    </li>
                  )) : (
                    <>
                      <li className="flex items-start gap-2"><span className="mt-1 text-green-500">•</span> Clear contact information</li>
                      <li className="flex items-start gap-2"><span className="mt-1 text-green-500">•</span> Good educational background listed</li>
                    </>
                  )}
                </ul>
              </div>
              
              <div className="bg-amber-50 rounded-xl p-5 border border-amber-100">
                <h4 className="flex items-center gap-2 text-amber-800 font-semibold mb-3">
                  <FiAlertCircle className="text-amber-500" /> Critical Areas
                </h4>
                <ul className="space-y-2 text-sm text-amber-900">
                  {analysisData.weaknesses && analysisData.weaknesses.length > 0 ? analysisData.weaknesses.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1 text-amber-500">•</span>
                      <span><strong>{item.title}:</strong> {item.description}</span>
                    </li>
                  )) : (
                    <>
                      <li className="flex items-start gap-2"><span className="mt-1 text-amber-500">•</span> Lacks quantifiable metrics</li>
                      <li className="flex items-start gap-2"><span className="mt-1 text-amber-500">•</span> Weak action verbs in experience section</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Improvements Tab */}
        {activeTab === 'improvements' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Recommended Changes</h3>
            <div className="space-y-4">
              {analysisData.suggestions && analysisData.suggestions.length > 0 ? analysisData.suggestions.map((imp, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  <p className="text-gray-700 mt-1"><strong>{imp.title}:</strong> {imp.description}</p>
                </div>
              )) : (
                <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <p className="text-gray-700 mt-1">Add more quantified achievements to your bullet points.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Keywords Tab */}
        {activeTab === 'keywords' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Found Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {(analysisData.keywordsPresent && analysisData.keywordsPresent.length > 0 ? analysisData.keywordsPresent : ['JavaScript', 'React']).map((kw, i) => (
                  <span key={i} className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm font-medium border border-green-200">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Suggested Additions</h3>
              <p className="text-sm text-gray-500 mb-3 flex items-center gap-1">
                <FiInfo /> Consider adding these if you have the experience
              </p>
              <div className="flex flex-wrap gap-2">
                {(analysisData.keywordsMissing && analysisData.keywordsMissing.length > 0 ? analysisData.keywordsMissing : ['TypeScript', 'Docker']).map((kw, i) => (
                  <span key={i} className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium border border-gray-200 border-dashed">
                    + {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Formatting Tab */}
        {activeTab === 'formatting' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Structure & Formatting</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(analysisData.formatting || [
                { aspect: 'Length', status: 'Good', detail: '1 page is optimal for your experience level.' },
                { aspect: 'Font', status: 'Warning', detail: 'Ensure font size is at least 11pt.' },
                { aspect: 'Sections', status: 'Good', detail: 'Standard sections are present.' },
                { aspect: 'File Type', status: 'Good', detail: 'PDF format preserves styling for ATS.' }
              ]).map((item, i) => (
                <div key={i} className="p-4 rounded-xl border border-gray-100 flex items-start gap-3">
                  <div className="mt-0.5">
                    {item.status === 'Good' ? (
                      <FiCheckCircle className="text-green-500" size={20} />
                    ) : item.status === 'Warning' ? (
                      <FiAlertCircle className="text-amber-500" size={20} />
                    ) : (
                      <FiAlertCircle className="text-red-500" size={20} />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{item.aspect}</h4>
                    <p className="text-sm text-gray-500 mt-1">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisTabs;
