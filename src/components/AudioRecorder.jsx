import React, { useState, useRef } from 'react';

const AudioRecorder = ({ onRecordingComplete, recordedAudioUrl }) => {
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorderRef.current = new MediaRecorder(stream);
    mediaRecorderRef.current.ondataavailable = e => {
      audioChunksRef.current.push(e.data);
    };
    mediaRecorderRef.current.onstop = () => {
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
      onRecordingComplete(audioBlob);
      audioChunksRef.current = [];
    };
    mediaRecorderRef.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '2rem',
      backgroundColor: '#f5f5f5',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      width: '90%',
      maxWidth: '400px',
      margin: '2rem auto',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2 style={{ color: '#333', marginBottom: '1rem' }}>
        🎤 AI Singing Coach - Recorder
      </h2>

      <button
        onClick={recording ? stopRecording : startRecording}
        style={{
          padding: '12px 24px',
          backgroundColor: recording ? '#ff4d4f' : '#4CAF50',
          color: '#fff',
          border: 'none',
          borderRadius: '10px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'background 0.3s ease',
          marginBottom: '1rem'
        }}
      >
        {recording ? '⏹️ Stop Recording' : '🎙️ Start Recording'}
      </button>

      <p style={{ color: '#666', fontSize: '14px', marginBottom: '1.5rem' }}>
        {recording ? 'Recording in progress...' : 'Click to start singing!'}
      </p>

      {/* Centered audio player container */}
      {recordedAudioUrl && (
        <div style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          marginTop: '1rem',
          marginBottom: '1rem'
        }}>
          <audio
            controls
            src={recordedAudioUrl}
            style={{
              width: '100%',
              maxWidth: '320px',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              outline: 'none',
            }}
          />
        </div>
      )}
    </div>
  );
};

export default AudioRecorder;

