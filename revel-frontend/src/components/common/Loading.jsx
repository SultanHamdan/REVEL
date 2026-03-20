import React from 'react';

const Loading = ({
  size = 'md',
  text = 'Loading...',
  fullScreen = false
}) => {
  const sizeClasses = {
    sm: 'loading-spinner-sm',
    md: '',
    lg: 'loading-spinner-lg',
  };

  const content = (
    <div className="loading-container">
      <div className={`loading-spinner ${sizeClasses[size]}`} />
      {text && <p className="loading-text">{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(11, 17, 32, 0.95)',
          backdropFilter: 'blur(8px)',
          zIndex: 9999,
        }}
      >
        {content}
      </div>
    );
  }

  return content;
};

export default Loading;