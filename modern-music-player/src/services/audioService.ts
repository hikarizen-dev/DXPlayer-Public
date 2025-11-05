import { useState, useEffect } from 'react';

const audioService = (() => {
    let audio: HTMLAudioElement | null = null;
    let currentTrackIndex: number = 0;
    const tracks: Array<{ title: string; artist: string; url: string }> = [];

    const initAudio = () => {
        audio = new Audio();
        audio.addEventListener('ended', handleTrackEnd);
    };

    const loadTracks = (trackList: Array<{ title: string; artist: string; url: string }>) => {
        tracks.push(...trackList);
    };

    const play = () => {
        if (audio) {
            audio.play();
        }
    };

    const pause = () => {
        if (audio) {
            audio.pause();
        }
    };

    const nextTrack = () => {
        if (tracks.length > 0) {
            currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
            loadCurrentTrack();
            play();
        }
    };

    const previousTrack = () => {
        if (tracks.length > 0) {
            currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
            loadCurrentTrack();
            play();
        }
    };

    const loadCurrentTrack = () => {
        if (audio && tracks[currentTrackIndex]) {
            audio.src = tracks[currentTrackIndex].url;
            audio.load();
        }
    };

    const handleTrackEnd = () => {
        nextTrack();
    };

    const getCurrentTrack = () => {
        return tracks[currentTrackIndex];
    };

    const getCurrentTime = () => {
        return audio ? audio.currentTime : 0;
    };

    const setVolume = (volume: number) => {
        if (audio) {
            audio.volume = volume;
        }
    };

    useEffect(() => {
        initAudio();
        return () => {
            if (audio) {
                audio.pause();
                audio.src = '';
            }
        };
    }, []);

    return {
        loadTracks,
        play,
        pause,
        nextTrack,
        previousTrack,
        getCurrentTrack,
        getCurrentTime,
        setVolume,
    };
})();

export default audioService;