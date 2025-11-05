import React from 'react';
import styles from './Playlist.module.css';

interface Track {
  id: number;
  title: string;
  artist: string;
  duration: string;
}

interface PlaylistProps {
  tracks: Track[];
  onSelectTrack: (track: Track) => void;
}

const Playlist: React.FC<PlaylistProps> = ({ tracks, onSelectTrack }) => {
  return (
    <div className={styles.playlist}>
      <h2 className={styles.title}>Playlist</h2>
      <ul className={styles.trackList}>
        {tracks.map((track) => (
          <li key={track.id} className={styles.trackItem} onClick={() => onSelectTrack(track)}>
            <span className={styles.trackTitle}>{track.title}</span>
            <span className={styles.trackArtist}>{track.artist}</span>
            <span className={styles.trackDuration}>{track.duration}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Playlist;