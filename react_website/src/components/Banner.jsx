import React, { useState } from 'react';
import './Banner.css';

const Banner = ({ message }) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="banner">
      <div className="banner-content">
        <p>{message}</p>
        <button onClick={handleClose} className="close-btn">
          &times; {/* This is an 'X' character */}
        </button>
      </div>
    </div>
  );
};

export default Banner;
