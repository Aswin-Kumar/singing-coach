import React, { useState } from 'react';
import AudioRecorder from '../components/AudioRecorder';
import PitchGraph from '../components/PitchGraph';
import FeedbackPanel from '../components/FeedbackPanel';

const mockFeedback = `🎤 Nice job!
- Try to hold pitch steady longer.
- Practice your transitions.`;

const Record = () => {
  const [audioBlob, setAudioBlob] = useState(null);
  const [pitchData, setPitchData] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleRecordingComplete = (blob) => {
    setAudioBlob(blob);
    setShowResults(false);
  };

  const handlePitchExtracted = (data) => {
    console.log('🎯 Received pitch data:', data);
    setPitchData(data);
  };

  return (
    <div style={{
      backgroundColor: '#f0f4f8',
      minHeight: '100vh',
      padding: '3rem 1.5rem',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      color: '#1e293b',
    }}>
      <h1 style={{
        fontSize: '3rem',
        marginBottom: '1rem',
        color: '#2563eb',
        fontWeight: '700',
        textShadow: '0 2px 5px rgba(37, 99, 235, 0.3)',
      }}>
        AI Singing Coach 🎶
      </h1>

      <div style={{
        width: '100%',
        maxWidth: '480px',
        backgroundColor: '#fff',
        padding: '2rem',
        borderRadius: '16px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
        marginBottom: '2rem',
      }}>
        <h2 style={{
          fontSize: '1.8rem',
          fontWeight: '600',
          marginBottom: '1.5rem',
          color: '#1e40af',
          textAlign: 'center',
        }}>
          Record Your Singing
        </h2>

        <AudioRecorder
          onRecordingComplete={handleRecordingComplete}
          onPitchExtracted={handlePitchExtracted}
        />

        {audioBlob && (
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <audio
              controls
              src={URL.createObjectURL(audioBlob)}
              style={{
                width: '100%',
                borderRadius: '12px',
                outline: 'none',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              }}
            />
            <button
              onClick={() => setShowResults(!showResults)}
              style={{
                marginTop: '1.5rem',
                backgroundColor: '#2563eb',
                color: '#fff',
                border: 'none',
                padding: '12px 28px',
                borderRadius: '12px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 6px 15px rgba(37, 99, 235, 0.3)',
                transition: 'background-color 0.3s ease',
                userSelect: 'none',
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1e40af'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#2563eb'}
            >
              {showResults ? 'Hide Results' : 'See Results'}
            </button>
          </div>
        )}

        {showResults && (
          <div style={{ marginTop: '2rem' }}>
            {pitchData.length > 0 ? (
              <>
                <PitchGraph pitchData={pitchData} />
                <FeedbackPanel feedback={mockFeedback} />
              </>
            ) : (
              <p style={{
                color: '#dc2626',
                fontWeight: '600',
                fontSize: '1rem',
                textAlign: 'center',
                marginTop: '1rem'
              }}>
                ⚠️ No pitch data detected. Try singing louder or longer.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Record;


