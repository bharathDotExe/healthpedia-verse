
import React from 'react';
import Spline from '@splinetool/react-spline';

const SplineAnimation = () => {
  return (
    <div className="w-full h-[450px] relative">
      <Spline 
        scene="https://prod.spline.design/hx4cFlMNnUB2isNT/scene.splinecode" 
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default SplineAnimation;
