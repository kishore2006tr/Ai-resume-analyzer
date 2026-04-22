import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { FiUploadCloud, FiFileText, FiX } from 'react-icons/fi';
import { useResume } from '../hooks/useResume';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const ResumeUploader = ({ mode = "standard" }) => {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const { uploadResume, loading } = useResume();
  const navigate = useNavigate();

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024 // 5MB
  });

  const handleUpload = async () => {
    if (!file) return;
    
    try {
      const resume = await uploadResume(file, mode, jobDescription);
      toast.success('Resume analyzed successfully!');
      navigate(`/result/${resume._id}`);
    } catch (error) {
      // Error is handled in the hook, toast can just show a fallback if needed
      toast.error(error.message || 'Analysis failed');
    }
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setFile(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div 
        {...getRootProps()} 
        className={`relative group border-2 border-dashed rounded-2xl p-10 transition-all duration-300 cursor-pointer text-center
          ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}
          ${isDragReject ? 'border-red-500 bg-red-50' : ''}
          ${file ? 'border-green-500 bg-green-50/30' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        {file ? (
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center shadow-inner">
              <FiFileText size={32} />
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-800">{file.name}</p>
              <p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button 
              onClick={removeFile}
              className="mt-2 inline-flex items-center gap-2 text-sm text-red-500 hover:text-red-700 transition-colors"
            >
              <FiX /> Remove file
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-colors
              ${isDragActive ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-500'}
            `}>
              <FiUploadCloud size={40} />
            </div>
            <div>
              <p className="text-xl font-semibold text-gray-700 mb-2">
                {isDragActive ? 'Drop your resume here' : 'Drag & drop your resume'}
              </p>
              <p className="text-sm text-gray-500">
                or click to browse (PDF, DOCX up to 5MB)
              </p>
            </div>
          </div>
        )}
      </div>

      {mode === 'tailored' && (
        <div className="space-y-2 animate-fadeIn">
          <label className="block text-sm font-medium text-gray-700">
            Job Description (Optional but recommended)
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="w-full h-32 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow resize-none"
            placeholder="Paste the job description here for tailored feedback..."
          ></textarea>
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="w-full py-4 px-6 rounded-xl text-white font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
      >
        {loading ? (
          <div className="flex items-center justify-center gap-3">
            <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
            Analyzing Resume...
          </div>
        ) : (
          'Analyze My Resume'
        )}
      </button>
    </div>
  );
};

export default ResumeUploader;
