import React from 'react';

const FeedbackPanel = ({ feedback }) => {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '14px',
      boxShadow: '0 8px 24px rgba(0, 123, 255, 0.15)',
      padding: '2rem',
      maxWidth: '620px',
      width: '100%',
      margin: '2rem auto',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: '#1e293b',
      textAlign: 'left',
    }}>
      <h3 style={{
        fontSize: '1.8rem',
        fontWeight: '700',
        color: '#2563eb',
        marginBottom: '1rem',
        textShadow: '0 1px 3px rgba(37, 99, 235, 0.3)',
      }}>
        AI Feedback
      </h3>
      <div style={{
        backgroundColor: '#e0f2fe',
        borderLeft: '6px solid #3b82f6',
        padding: '1.25rem 1.75rem',
        borderRadius: '10px',
        fontSize: '1.15rem',
        lineHeight: '1.7',
        color: '#334155',
        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)',
        whiteSpace: 'pre-wrap', // to preserve line breaks if feedback contains them
      }}>
        <strong style={{ fontWeight: '700', marginRight: '0.5rem' }}>Feedback:</strong> {feedback || 'No feedback yet.'}
      </div>
    </div>
  );
};

export default FeedbackPanel;
