import { useEffect, useRef, useState } from 'react';

const useAudio = (url: string) => {
    const [audio] = useState(new Audio(url));
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);

    const togglePlay = () => {
        setIsPlaying(prev => !prev);
    };

    useEffect(() => {
        isPlaying ? audio.play() : audio.pause();
    }, [isPlaying, audio]);

    useEffect(() => {
        const updateCurrentTime = () => {
            setCurrentTime(audio.currentTime);
        };

        audio.addEventListener('timeupdate', updateCurrentTime);
        audio.addEventListener('loadedmetadata', () => {
            setDuration(audio.duration);
        });

        return () => {
            audio.removeEventListener('timeupdate', updateCurrentTime);
        };
    }, [audio]);

    const seek = (time: number) => {
        audio.currentTime = time;
    };

    const nextTrack = (nextUrl: string) => {
        audio.src = nextUrl;
        audio.play();
    };

    const prevTrack = (prevUrl: string) => {
        audio.src = prevUrl;
        audio.play();
    };

    return {
        isPlaying,
        duration,
        currentTime,
        togglePlay,
        seek,
        nextTrack,
        prevTrack,
    };
};

export default useAudio;