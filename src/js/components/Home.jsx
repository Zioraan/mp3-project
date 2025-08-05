import React, { useState, useRef, useEffect } from "react";
import Song from "./Song.jsx";
import Controls from "./songControls.jsx";

const Home = () => {
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const [audioSrc, setAudioSrc] = useState("");

  const getSongs = async () => {
    const response = await fetch("https://playground.4geeks.com/sound/songs");
    if (response.ok) {
      const data = await response.json();
      setSongs(data.songs);
      if (data.songs && data.songs.length > 0) {
        setCurrentSong(0);
      }
      return;
    }
    alert("Error fetching songs");
  };

  useEffect(() => {
    getSongs();
  }, []);

  useEffect(() => {
    if (currentSong !== null && songs[currentSong]) {
      setAudioSrc("https://playground.4geeks.com" + songs[currentSong].url);
    }
  }, [currentSong, songs]);

  useEffect(() => {
    if (audioRef.current && audioSrc) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play();
      }
    }
  }, [audioSrc]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  return (
    <div className="container-fluid bg-dark d-flex justify-content-center align-items-center vh-100">
      <div className="bg-secondary text-white rounded shadow w-25">
        <h1 className="text-center">MP3</h1>
        <div>
          {songs.map((song, index) => (
            <Song
              key={song.id}
              song={song}
              selectSong={(idx) => {
                setCurrentSong(idx);
                setIsPlaying(true);
              }}
              index={index}
              setIsPlaying={setIsPlaying}
            />
          ))}
        </div>
        <Controls
          audioRef={audioRef}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          currentSong={currentSong}
          setCurrentSong={setCurrentSong}
          songs={songs.length}
        />
      </div>
      <audio
        ref={audioRef}
        preload="auto"
        src={currentSong !== null && songs[currentSong] ? audioSrc : undefined}
      />
    </div>
  );
};

export default Home;
