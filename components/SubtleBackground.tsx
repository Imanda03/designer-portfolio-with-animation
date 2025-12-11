import React from 'react';

const SubtleBackground: React.FC = () => {
  return (
    <div className="fixed left-0 top-0 -z-10 h-full w-full">
      <div className="absolute top-0 z-[-2] h-screen w-screen bg-dark-bg bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      <div 
        className="absolute inset-0 -z-10 h-full w-full animate-aurora bg-[background-image:radial-gradient(at_21%_33%,hsl(217.14,79%,53%,0.25)_0px,transparent_50%),radial-gradient(at_79%_53%,hsl(283.08,72%,55%,0.25)_0px,transparent_50%),radial-gradient(at_38%_87%,hsl(235.00,80%,60%,0.25)_0px,transparent_50%)]"
        style={{ backgroundSize: '200% 200%' }}
      />
    </div>
  );
};

export default SubtleBackground;