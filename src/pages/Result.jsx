import React from 'react';
import PitchGraph from '../components/PitchGraph';
import FeedbackPanel from '../components/FeedbackPanel';

const mockPitchData = [
  { time: 0.0, pitch: 220 },
  { time: 0.5, pitch: 240 },
  { time: 1.0, pitch: 200 },
  { time: 1.5, pitch: 260 },
  { time: 2.0, pitch: 250 },
];

const mockFeedback = `🎤 Great try!
- Pitch slightly off in the middle.
- Try steady breathing.`;

const Result = () => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc, #e0e7ff)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '3rem 1.5rem',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: '#1e293b',
      gap: '2.5rem',
    }}>
      <h2 style={{
        fontSize: '3rem',
        fontWeight: '800',
        color: '#3730a3',
        textShadow: '0 3px 6px rgba(55, 48, 163, 0.3)',
        marginBottom: '1rem',
        userSelect: 'none',
      }}>
        Your Singing Results
      </h2>

      <div style={{
        width: '100%',
        maxWidth: '700px',
        backgroundColor: '#fff',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: '0 10px 30px rgba(99, 102, 241, 0.15)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2rem',
      }}>
        <PitchGraph pitchData={mockPitchData} />

        <FeedbackPanel feedback={mockFeedback} />
      </div>

      <footer style={{
        marginTop: '3rem',
        fontSize: '0.95rem',
        color: '#64748b',
        userSelect: 'none',
      }}>
        © 2025 AI Singing Coach. Keep improving your voice! 🎶
      </footer>
    </div>
  );
};

export default Result;

