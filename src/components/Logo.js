import React from 'react';

const Logo = ({ className = "", size = "large", variant = "full" }) => {
  const getSize = () => {
    switch (size) {
      case "small": return "w-12 h-12";
      case "medium": return "w-20 h-20";
      case "large": return "w-32 h-32";
      case "xl": return "w-48 h-48";
      default: return "w-32 h-32";
    }
  };

  return (
    <div className={`${getSize()} ${className}`}>
      {/* Logo Image */}
      <div className="w-full h-full flex items-center justify-center">
        <img 
          src="/LOGOMAIN.png" 
          alt="Davies FilmXtreme Logo" 
          className="w-full h-full object-contain"
        />
      </div>
      
    </div>
  );
};

export default Logo;
