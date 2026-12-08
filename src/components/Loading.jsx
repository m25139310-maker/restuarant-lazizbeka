import React from 'react';

const Loading = ({ message = 'Preparing your AROMA ROYALE experience...' }) => {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="spinner" />
      <p className="text-muted" style={{ fontSize: '0.92rem', letterSpacing: '0.04em' }}>
        {message}
      </p>
    </div>
  );
};

export default Loading;
