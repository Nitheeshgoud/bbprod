// Smart nudge bar component with positive messaging and Gen-Z styling

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';
import { NudgeMessage } from '@/types/customer';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NudgeBarProps {
  nudges: NudgeMessage[];
  onDismiss?: (nudgeId: string) => void;
  onAction?: (nudgeId: string, action: string) => void;
  className?: string;
}

export function NudgeBar({ nudges, onDismiss, onAction, className }: NudgeBarProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dismissedNudges, setDismissedNudges] = useState<Set<string>>(new Set());

  const visibleNudges = nudges.filter(nudge => !dismissedNudges.has(nudge.id));
  
  if (visibleNudges.length === 0) return null;

  const currentNudge = visibleNudges[currentIndex];

  const handleDismiss = (nudgeId: string) => {
    setDismissedNudges(prev => new Set([...prev, nudgeId]));
    onDismiss?.(nudgeId);
    
    // Move to next nudge or reset to 0
    if (currentIndex >= visibleNudges.length - 1) {
      setCurrentIndex(0);
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % visibleNudges.length);
  };

  const handleAction = (action: string) => {
    onAction?.(currentNudge.id, action);
  };

  const getBackgroundStyle = (nudge: NudgeMessage) => {
    // Parse gradient or solid color
    if (nudge.backgroundColor.includes('gradient')) {
      return { background: nudge.backgroundColor };
    }
    return { backgroundColor: nudge.backgroundColor };
  };

  return (
    <div className={cn("w-full", className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentNudge.id}
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="relative overflow-hidden rounded-2xl shadow-lg backdrop-blur-md border border-white/10"
          style={getBackgroundStyle(currentNudge)}
        >
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-32 h-32 bg-white/20 rounded-full blur-2xl animate-pulse" />
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl animate-pulse delay-1000" />
          </div>

          <div className="relative z-10 p-6">
            <div className="flex items-start justify-between gap-4">
              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{currentNudge.emoji}</span>
                  <h3 
                    className="font-bold text-lg"
                    style={{ color: currentNudge.textColor }}
                  >
                    {currentNudge.title}
                  </h3>
                </div>
                
                <p 
                  className="text-base leading-relaxed mb-4"
                  style={{ color: currentNudge.textColor }}
                >
                  {currentNudge.message}
                </p>

                {/* Action button */}
                {currentNudge.actionButton && (
                  <Button
                    onClick={() => handleAction(currentNudge.actionButton!.action)}
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white font-semibold"
                  >
                    {currentNudge.actionButton.text}
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2">
                {/* Next button (if multiple nudges) */}
                {visibleNudges.length > 1 && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleNext}
                    className="h-8 w-8 p-0 text-white/70 hover:text-white hover:bg-white/20"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                )}

                {/* Dismiss button */}
                {currentNudge.dismissible && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDismiss(currentNudge.id)}
                    className="h-8 w-8 p-0 text-white/70 hover:text-white hover:bg-white/20"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* Progress dots (if multiple nudges) */}
            {visibleNudges.length > 1 && (
              <div className="flex items-center justify-center gap-2 mt-4">
                {visibleNudges.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      index === currentIndex 
                        ? "bg-white scale-125" 
                        : "bg-white/40 hover:bg-white/60"
                    )}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
