import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'AutoDrive';
    const timer = setTimeout(() => {
      navigate('/home', { replace: true });
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-page">
      <div className="loading-glow" aria-hidden="true"></div>

      <div className="loading-container">
        <div className="loading-logo">
          Auto<span>Drive</span>
        </div>
        <p className="loading-subtitle">Luxury Performance Showroom</p>

        <div
          className="loading-track"
          role="progressbar"
          aria-valuenow={100}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="loading-bar"></div>
        </div>

        <div className="loading-status-box">
          <div className="loading-status-text"></div>
        </div>

        <Link to="/home" className="skip-btn">
          Enter Showroom Immediately &rarr;
        </Link>
      </div>
    </div>
  );
}
