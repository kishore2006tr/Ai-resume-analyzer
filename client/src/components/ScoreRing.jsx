import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const ScoreRing = ({ score, size = "md" }) => {
  // Determine color based on score
  let pathColor = '#10B981'; // Green for 80+
  if (score < 60) pathColor = '#EF4444'; // Red for < 60
  else if (score < 80) pathColor = '#F59E0B'; // Yellow for 60-79

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48'
  };

  return (
    <div className={`${sizeClasses[size]} relative flex items-center justify-center`}>
      <CircularProgressbar
        value={score}
        text={`${score}`}
        styles={buildStyles({
          textSize: '24px',
          pathTransitionDuration: 1,
          pathColor: pathColor,
          textColor: '#1F2937',
          trailColor: '#F3F4F6',
          backgroundColor: '#ffffff',
        })}
      />
    </div>
  );
};

export default ScoreRing;
