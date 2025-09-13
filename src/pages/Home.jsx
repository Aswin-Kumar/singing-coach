import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#fff',
      padding: '3rem 2rem',
      fontFamily: "'Poppins', sans-serif",
      textAlign: 'center',
      gap: '1rem'
    }}>
      <h1 style={{
        fontSize: '3.5rem',
        fontWeight: '900',
        textShadow: '0 4px 10px rgba(0,0,0,0.3)',
        marginBottom: '0.5rem',
        userSelect: 'none',
      }}>
        🎵 Welcome to AI Singing Coach
      </h1>
      <p style={{
        fontSize: '1.3rem',
        maxWidth: '600px',
        lineHeight: '1.6',
        marginBottom: '0.5rem',
        textShadow: '0 2px 6px rgba(0,0,0,0.25)',
      }}>
        This app helps you improve your singing with <strong>AI-powered feedback</strong>.
      </p>
      <p style={{
        fontSize: '1.2rem',
        maxWidth: '600px',
        lineHeight: '1.6',
        marginBottom: '2rem',
        color: '#e0d7ff',
        fontWeight: '500',
        textShadow: '0 1px 3px rgba(0,0,0,0.15)',
      }}>
        Record your voice, get pitch analysis, and tips to improve!
      </p>

      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/record" style={{ textDecoration: 'none' }}>
          <button style={{
            background: 'linear-gradient(45deg, #43cea2, #185a9d)',
            color: '#fff',
            border: 'none',
            padding: '1rem 2.5rem',
            fontSize: '1.2rem',
            fontWeight: '700',
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 8px 15px rgba(67, 206, 162, 0.4)',
            transition: 'all 0.3s ease',
            userSelect: 'none',
          }}
          onMouseEnter={e => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 12px 20px rgba(67, 206, 162, 0.6)';
          }}
          onMouseLeave={e => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 8px 15px rgba(67, 206, 162, 0.4)';
          }}
          >
            Start Singing
          </button>
        </Link>

        <Link to="/results" style={{ textDecoration: 'none' }}>
          <button style={{
            background: 'linear-gradient(45deg, #ff5858, #f09819)',
            color: '#fff',
            border: 'none',
            padding: '1rem 2.5rem',
            fontSize: '1.2rem',
            fontWeight: '700',
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 8px 15px rgba(255, 88, 88, 0.4)',
            transition: 'all 0.3s ease',
            userSelect: 'none',
          }}
          onMouseEnter={e => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 12px 20px rgba(255, 88, 88, 0.6)';
          }}
          onMouseLeave={e => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 8px 15px rgba(255, 88, 88, 0.4)';
          }}
          >
            See Results
          </button>
        </Link>
      </div>

      <footer style={{
        marginTop: '4rem',
        fontSize: '0.9rem',
        color: 'rgba(255, 255, 255, 0.6)',
        userSelect: 'none',
      }}>
        © 2025 AI Singing Coach. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;


