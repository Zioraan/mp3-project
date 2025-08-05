import React from "react";

const Song = ({ song, selectSong, index, setIsPlaying }) => {
  return (
    <div
      className="song-item d-flex justify-content-start align-items-center border-bottom p-2 bg-dark"
      onClick={() => {
        selectSong(index);
        setIsPlaying(true);
      }}
    >
      <span>{song.id}</span>
      <p className="mb-0 ms-5">{song.name} -</p>
    </div>
  );
};

export default Song;
