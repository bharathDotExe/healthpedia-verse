
import React, { useEffect, useRef } from 'react';

// Add TypeScript declaration for custom element
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'spline-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
        url: string;
        style?: React.CSSProperties;
      }, HTMLElement>;
    }
  }
}

const SplineAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // We need to dynamically import the Spline script to inject it
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://unpkg.com/@splinetool/viewer@0.9.416/build/spline-viewer.js';
    document.head.appendChild(script);
    
    // Clean up script on unmount
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-[450px] relative">
      <spline-viewer 
        url="https://app.spline.design/community/file/615b9422-9985-43f6-8593-d7d7bc3b0be1" 
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default SplineAnimation;
