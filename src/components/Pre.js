import React, { useState, useEffect } from "react";

function Pre(props) {
  const [progress, setProgress] = useState(0);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    if (props.load) {
      const interval = setInterval(() => {
        setProgress((prevProgress) => {
          if (prevProgress >= 95) {
            clearInterval(interval);
            return 95;
          }
          return prevProgress + Math.random() * 10;
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [props.load]);

  useEffect(() => {
    if (!props.load) {
      setProgress(100);
      // Remove the overlay once the fade-out finishes so it can't sit over the page
      const timer = setTimeout(() => setUnmounted(true), 600);
      return () => clearTimeout(timer);
    }
  }, [props.load]);

  if (unmounted) return null;

  return (
    <div 
      id={props.load ? "preloader" : "preloader-none"}
      className={props.load ? "preloader-visible" : "preloader-hidden"}
    >
      <div className="preloader-content">
        <div className="preloader-logo">
          <div className="loader-pulse"></div>
          <h2 className="preloader-text">MIHIR RAJ</h2>
          <p className="preloader-subtitle">Software Engineer</p>
        </div>
        
        <div className="preloader-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="progress-text">{Math.round(progress)}%</span>
        </div>

        <div className="loading-dots">
          <div className="dot dot1"></div>
          <div className="dot dot2"></div>
          <div className="dot dot3"></div>
        </div>
      </div>
    </div>
  );
}

export default Pre;
