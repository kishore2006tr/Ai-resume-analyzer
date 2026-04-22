import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useResume } from '../hooks/useResume';
import HistoryCard from '../components/HistoryCard';
import ResumeUploader from '../components/ResumeUploader';
import { FiPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const { fetchHistory, deleteResume, loading } = useResume();
  const [resumes, setResumes] = useState([]);
  const [showUploader, setShowUploader] = useState(false);

  const loadHistory = async () => {
    const data = await fetchHistory();
    setResumes(data);
  };

  useEffect(() => {
    loadHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id) => {
    const success = await deleteResume(id);
    if (success) {
      toast.success('Resume deleted');
      setResumes(resumes.filter(r => r._id !== id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name?.split(' ')[0]}!</h1>
          <p className="mt-2 text-gray-600">Track your resume performance and improve your chances.</p>
        </div>
        <button
          onClick={() => setShowUploader(!showUploader)}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
            showUploader 
              ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
              : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg hover:-translate-y-0.5'
          }`}
        >
          {showUploader ? 'Cancel Upload' : <><FiPlus /> New Analysis</>}
        </button>
      </div>

      {showUploader && (
        <div className="mb-12 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-fadeIn">
          <h2 className="text-xl font-bold mb-6 text-center text-gray-800">Upload a New Resume</h2>
          <ResumeUploader />
        </div>
      )}

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          Your Resume History
          <span className="bg-blue-100 text-blue-700 text-sm py-1 px-3 rounded-full font-semibold">
            {resumes.length}
          </span>
        </h2>
        
        {loading && resumes.length === 0 ? (
          <div className="flex justify-center items-center h-40">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : resumes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map(resume => (
              <HistoryCard 
                key={resume._id} 
                resume={resume} 
                onDelete={handleDelete} 
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-gray-300">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <FiPlus size={32} />
            </div>
            <h3 className="text-lg font-medium text-gray-900">No resumes yet</h3>
            <p className="mt-1 text-gray-500 max-w-md mx-auto">
              Upload your first resume to get started with our AI-powered analysis and see your score improve.
            </p>
            <button
              onClick={() => setShowUploader(true)}
              className="mt-6 inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-800"
            >
              Upload a resume <FiPlus />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
