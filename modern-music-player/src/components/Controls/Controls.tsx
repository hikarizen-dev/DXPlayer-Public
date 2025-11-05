import React from 'react';
import { usePlayerContext } from '../../context/PlayerContext';
import IconButton from '../UI/IconButton';
import styles from './Controls.module.css';
import playIcon from '../../assets/icons/play.svg';
import pauseIcon from '../../assets/icons/pause.svg';
import nextIcon from '../../assets/icons/next.svg';
import prevIcon from '../../assets/icons/prev.svg';

const Controls: React.FC = () => {
    const { isPlaying, play, pause, nextTrack, prevTrack } = usePlayerContext();

    return (
        <div className={styles.controls}>
            <IconButton onClick={prevTrack} icon={prevIcon} aria-label="Previous track" />
            <IconButton onClick={isPlaying ? pause : play} icon={isPlaying ? pauseIcon : playIcon} aria-label={isPlaying ? "Pause" : "Play"} />
            <IconButton onClick={nextTrack} icon={nextIcon} aria-label="Next track" />
        </div>
    );
};

export default Controls;