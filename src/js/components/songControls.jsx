import React from "react";

const Controls = ({
  audioRef,
  isPlaying,
  setIsPlaying,
  currentSong,
  setCurrentSong,
  songs,
}) => {
  const togglePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    console.log("handleNext called", currentSong, songs);
    if (currentSong === songs - 1) {
      setCurrentSong(0);
    } else {
      setCurrentSong(currentSong + 1);
    }
  };

  const handlePrevious = () => {
    if (currentSong === 0) {
      setCurrentSong(songs - 1);
    } else {
      setCurrentSong(currentSong - 1);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center my-3">
      <button
        className="btn btn-secondary me-2 border"
        onClick={() => handlePrevious()}
      >
        Previous
      </button>
      <button className="btn btn-primary" onClick={togglePlayPause}>
        {isPlaying ? "Pause" : "Play"}
      </button>
      <button
        className="btn btn-secondary ms-2 border"
        onClick={() => handleNext()}
      >
        Next
      </button>
    </div>
  );
};

export default Controls;
