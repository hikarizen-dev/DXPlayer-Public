import React from 'react';
import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentTime, duration, onSeek }) => {
  const progressPercentage = (currentTime / duration) * 100;

  const handleSeek = (event: React.MouseEvent<HTMLDivElement>) => {
    const { clientX } = event;
    const { left, width } = (event.target as HTMLDivElement).getBoundingClientRect();
    const offsetX = clientX - left;
    const newTime = (offsetX / width) * duration;
    onSeek(newTime);
  };

  return (
    <div className={styles.progressBar} onClick={handleSeek}>
      <div className={styles.progress} style={{ width: `${progressPercentage}%` }} />
    </div>
  );
};

export default ProgressBar;