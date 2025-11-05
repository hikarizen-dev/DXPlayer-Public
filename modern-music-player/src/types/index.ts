export interface Track {
    id: string;
    title: string;
    artist: string;
    duration: number; // duration in seconds
    album: string;
    coverArt: string; // URL to the album cover art
}

export interface PlayerState {
    currentTrack: Track | null;
    isPlaying: boolean;
    volume: number; // volume level from 0 to 100
    currentTime: number; // current time in seconds
    duration: number; // total duration in seconds
    isRepeating: boolean;
    isShuffling: boolean;
}

export interface Playlist {
    tracks: Track[];
}