
import React, { useState, useEffect } from 'react';
import Spline from '@splinetool/react-spline';

const SplineAnimation = () => {
  const [hasWebGLError, setHasWebGLError] = useState(false);

  // Check if WebGL is supported
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGLError(true);
      }
    } catch (e) {
      setHasWebGLError(true);
      console.error('WebGL detection failed:', e);
    }
  }, []);

  // Handle errors from Spline
  const handleError = () => {
    setHasWebGLError(true);
    console.log("Spline loading error occurred");
  };

  if (hasWebGLError) {
    // Fallback content when WebGL is not available
    return (
      <div className="w-full h-[450px] flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
        <div className="text-center p-6">
          <img 
            src="/placeholder.svg" 
            alt="Medical illustration" 
            className="w-48 h-48 mx-auto mb-4 opacity-70"
          />
          <h3 className="text-xl font-semibold text-medico-700 mb-2">Interactive 3D Content</h3>
          <p className="text-gray-600">
            We couldn't load our 3D health visualization. Your browser might not support WebGL, or you might need to enable hardware acceleration.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[450px] relative">
      <Spline 
        scene="https://prod.spline.design/hx4cFlMNnUB2isNT/scene.splinecode" 
        style={{ width: '100%', height: '100%' }}
        onError={handleError}
      />
    </div>
  );
};

export default SplineAnimation;
