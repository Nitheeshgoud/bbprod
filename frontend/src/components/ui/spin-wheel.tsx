// Spin wheel component for gamified rewards

import React, { useState, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';
import { SpinWheelReward } from '@/types/customer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import confetti from 'canvas-confetti';

interface SpinWheelProps {
  rewards: SpinWheelReward[];
  onSpin?: (reward: SpinWheelReward) => void;
  disabled?: boolean;
  className?: string;
}

export function SpinWheel({ rewards, onSpin, disabled = false, className }: SpinWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedReward, setSelectedReward] = useState<SpinWheelReward | null>(null);
  const controls = useAnimation();
  const wheelRef = useRef<HTMLDivElement>(null);

  const segmentAngle = 360 / rewards.length;
  
  const handleSpin = async () => {
    if (isSpinning || disabled) return;

    setIsSpinning(true);
    setSelectedReward(null);

    // Select random reward
    const randomIndex = Math.floor(Math.random() * rewards.length);
    const selectedReward = rewards[randomIndex];
    
    // Calculate rotation to land on selected segment
    const targetAngle = 360 - (randomIndex * segmentAngle + segmentAngle / 2);
    const spins = 5; // Number of full rotations
    const finalRotation = spins * 360 + targetAngle;

    try {
      await controls.start({
        rotate: finalRotation,
        transition: {
          duration: 3,
          ease: [0.23, 1, 0.32, 1], // Custom easing for realistic spin
        }
      });

      // Show result
      setSelectedReward(selectedReward);
      onSpin?.(selectedReward);

      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

    } catch (error) {
      console.error('Spin animation failed:', error);
    } finally {
      setIsSpinning(false);
    }
  };

  const resetWheel = () => {
    controls.set({ rotate: 0 });
    setSelectedReward(null);
  };

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <Card className="bg-white/5 backdrop-blur-md border-white/10 p-8">
        <CardContent className="flex flex-col items-center space-y-6">
          {/* Wheel Container */}
          <div className="relative">
            {/* Pointer */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10">
              <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-white"></div>
            </div>

            {/* Wheel */}
            <motion.div
              ref={wheelRef}
              animate={controls}
              className="relative w-80 h-80 rounded-full overflow-hidden shadow-2xl"
              style={{
                background: 'conic-gradient(from 0deg, #06b6d4, #8b5cf6, #10b981, #f59e0b, #ef4444, #ec4899, #6366f1, #84cc16)'
              }}
            >
              {/* Segments */}
              {rewards.map((reward, index) => {
                const rotation = index * segmentAngle;
                return (
                  <div
                    key={reward.id}
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      transform: `rotate(${rotation}deg)`,
                      clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.cos((segmentAngle * Math.PI) / 180)}% ${50 - 50 * Math.sin((segmentAngle * Math.PI) / 180)}%)`
                    }}
                  >
                    <div 
                      className="text-center text-white font-bold text-sm px-2"
                      style={{ transform: `rotate(${segmentAngle / 2}deg)` }}
                    >
                      <div className="text-2xl mb-1">{reward.emoji}</div>
                      <div className="text-xs">{reward.label}</div>
                    </div>
                  </div>
                );
              })}

              {/* Center circle */}
              <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                <div className="text-2xl">🎯</div>
              </div>
            </motion.div>
          </div>

          {/* Controls */}
          <div className="flex gap-4">
            <Button
              onClick={handleSpin}
              disabled={isSpinning || disabled}
              className="bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-semibold hover:from-cyan-300 hover:to-purple-400 disabled:opacity-50"
            >
              {isSpinning ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="mr-2"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </motion.div>
                  Spinning...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Spin Wheel
                </>
              )}
            </Button>

            {selectedReward && (
              <Button
                onClick={resetWheel}
                variant="outline"
                className="border-white/20 bg-white/5 hover:bg-white/10 text-white"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            )}
          </div>

          {/* Result */}
          {selectedReward && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-6 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 rounded-2xl border border-white/20"
            >
              <div className="text-4xl mb-2">{selectedReward.emoji}</div>
              <h3 className="text-xl font-bold text-white mb-2">
                Congratulations! 🎉
              </h3>
              <p className="text-white/80 mb-2">
                You won: <span className="font-semibold">{selectedReward.label}</span>
              </p>
              <p className="text-sm text-white/60">
                {selectedReward.description}
              </p>
            </motion.div>
          )}

          {/* Spin Cost */}
          {disabled && (
            <p className="text-sm text-white/50 text-center">
              Need more points to spin again
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
