import React, { useState, useEffect } from "react";

function Pre(props) {
  const [progress, setProgress] = useState(0);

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
    }
  }, [props.load]);

  return (
    <div 
      id={props.load ? "preloader" : "preloader-none"}
      className={props.load ? "preloader-visible" : "preloader-hidden"}
    >
      <div className="preloader-content">
        <div className="preloader-logo">
          <div className="loader-pulse"></div>
          <h2 className="preloader-text">MIHIR RAJ</h2>
          <p className="preloader-subtitle">Associate Software Engineer</p>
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
