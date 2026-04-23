import React from 'react';
import { Link } from 'react-router-dom';
import ScoreRing from './ScoreRing';
import { FiCalendar, FiTarget, FiTrash2 } from 'react-icons/fi';
import { formatDistanceToNow } from 'date-fns';

const HistoryCard = ({ resume, onDelete }) => {
  const date = new Date(resume.createdAt);
  const timeAgo = !isNaN(date) ? formatDistanceToNow(date, { addSuffix: true }) : 'Unknown date';

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all group relative">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 min-w-0 pr-4">
          <Link to={`/result/${resume._id}`} className="block">
            <h3 className="text-lg font-bold text-gray-900 truncate hover:text-blue-600 transition-colors">
              {resume.originalFileName}
            </h3>
          </Link>
          <div className="mt-2 flex items-center text-xs text-gray-500 gap-4">
            <span className="flex items-center gap-1">
              <FiCalendar /> {timeAgo}
            </span>
            {resume.jobDescription && (
              <span className="flex items-center gap-1 text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                <FiTarget /> Tailored
              </span>
            )}
          </div>
        </div>
        
        <div className="flex-shrink-0">
          <ScoreRing score={resume.atsScore || 0} size="sm" />
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
        <Link 
          to={`/result/${resume._id}`}
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          View Analysis &rarr;
        </Link>
        <button 
          onClick={(e) => {
            e.preventDefault();
            if (window.confirm('Are you sure you want to delete this resume?')) {
              onDelete(resume._id);
            }
          }}
          className="text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
        >
          <FiTrash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default HistoryCard;
