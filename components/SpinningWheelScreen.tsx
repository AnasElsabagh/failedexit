import React, { useState, useRef, useEffect, useCallback } from 'react';
import Button from './common/Button';

interface SpinningWheelScreenProps {
  onSpinComplete: (lucky: boolean) => void;
}

const SpinningWheelScreen: React.FC<SpinningWheelScreenProps> = ({ onSpinComplete }) => {
  const [status, setStatus] = useState<'idle' | 'spinning' | 'stopping'>('idle');
  const wheelRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef<number>(0);
  const animationFrameId = useRef<number | null>(null);

  const startSpinning = useCallback(() => {
    setStatus('spinning');
    let speed = 8; // degrees per frame

    const spin = () => {
      rotationRef.current = (rotationRef.current + speed) % 360;
      if (wheelRef.current) {
        wheelRef.current.style.transform = `rotate(${rotationRef.current}deg)`;
      }
      animationFrameId.current = requestAnimationFrame(spin);
    };
    spin();
  }, []);

  const stopSpinning = useCallback(() => {
    setStatus('stopping');
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }

    let speed = 8; // Must match initial speed

    const decelerate = () => {
      speed *= 0.99; // Deceleration factor
      if (speed < 0.1) {
        // Animation finished
        const finalAngle = rotationRef.current % 360;
        const isWinner = finalAngle > 0 && finalAngle <= 36; // 10% slice
        onSpinComplete(isWinner);
        return;
      }

      rotationRef.current = (rotationRef.current + speed) % 360;
      if (wheelRef.current) {
        wheelRef.current.style.transform = `rotate(${rotationRef.current}deg)`;
      }
      animationFrameId.current = requestAnimationFrame(decelerate);
    };
    decelerate();
  }, [onSpinComplete]);

  // Cleanup animation frame on unmount
  useEffect(() => {
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  const handleSpinButtonClick = () => {
    if (status === 'idle') {
      startSpinning();
    } else if (status === 'spinning') {
      stopSpinning();
    }
  };

  const getButtonText = () => {
    switch (status) {
      case 'idle':
        return 'Spin the Wheel of Justification';
      case 'spinning':
        return 'Stop!';
      case 'stopping':
        return 'Stopping...';
    }
  };

  return (
    <div className="w-full max-w-2xl bg-dark-surface p-8 rounded-2xl shadow-lg flex flex-col items-center text-center animate-fade-in">
      <h2 className="text-3xl font-bold text-dark-text-primary">A Glimmer of Hope...</h2>
      <p className="text-dark-text-secondary mt-3 mb-8">
        Your contribution wasn't approved, but fate offers you a chance to leave without further justification. Time it right!
      </p>
      
      <div className="relative w-80 h-80 flex items-center justify-center mb-8">
        {/* Pointer */}
        <div 
            className="absolute -top-2 left-1/2 -translate-x-1/2 z-10"
            style={{
                width: 0,
                height: 0,
                borderLeft: '15px solid transparent',
                borderRight: '15px solid transparent',
                borderTop: '30px solid #FBBF24', // amber-400
            }}
        />

        {/* Wheel */}
        <div
          ref={wheelRef}
          className="relative w-full h-full rounded-full border-4 border-dark-border shadow-2xl overflow-hidden"
        >
          {/* Wheel Background/Slices */}
          <div
            className="absolute inset-0"
            style={{
              background: `conic-gradient(
                #10B981 0deg 36deg,   /* green-500 for win (10%) */
                #EF4444 36deg 360deg /* red-600 for lose (90%) */
              )`,
            }}
          />
          {/* Segment Text */}
          <div className="absolute w-full h-full flex items-center justify-center">
            <div 
              className="absolute text-center"
              style={{ transform: 'rotate(18deg) translateY(-85px)'}}
            >
              <span className="font-bold text-white text-sm select-none" style={{transform: 'rotate(-18deg)'}}>Leave Freely</span>
            </div>
            <div 
              className="absolute text-center"
              style={{ transform: 'rotate(198deg) translateY(-100px)'}}
            >
              <span className="font-bold text-white text-lg select-none" style={{transform: 'rotate(-198deg)'}}>Explain Yourself</span>
            </div>
          </div>
        </div>
      </div>
      
      <Button variant="primary" onClick={handleSpinButtonClick} disabled={status === 'stopping'}>
        {getButtonText()}
      </Button>
    </div>
  );
};

export default SpinningWheelScreen;