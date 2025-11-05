import React from 'react';
import styles from './AlbumArt.module.css';

interface AlbumArtProps {
    imageSrc: string;
    altText: string;
}

const AlbumArt: React.FC<AlbumArtProps> = ({ imageSrc, altText }) => {
    return (
        <div className={styles.albumArtContainer}>
            <img src={imageSrc} alt={altText} className={styles.albumArtImage} />
        </div>
    );
};

export default AlbumArt;