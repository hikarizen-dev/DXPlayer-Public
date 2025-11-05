import React from 'react';
import AlbumArt from '../components/AlbumArt/AlbumArt';
import Controls from '../components/Controls/Controls';
import Equalizer from '../components/Equalizer/Equalizer';
import Playlist from '../components/Playlist/Playlist';
import ProgressBar from '../components/ProgressBar/ProgressBar';
import VolumeControl from '../components/VolumeControl/VolumeControl';
import { usePlayerContext } from '../context/PlayerContext';
import './Home.module.css';

const Home: React.FC = () => {
    const { currentTrack } = usePlayerContext();

    return (
        <div className="home-container">
            {currentTrack && (
                <>
                    <AlbumArt imageSrc={currentTrack.albumArt} />
                    <h2>{currentTrack.title}</h2>
                    <h3>{currentTrack.artist}</h3>
                    <ProgressBar />
                    <Equalizer />
                    <Controls />
                    <VolumeControl />
                    <Playlist />
                </>
            )}
        </div>
    );
};

export default Home;