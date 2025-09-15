// Eco impact counter component with animated numbers

import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Leaf, TreePine, Droplets, Zap } from 'lucide-react';
import { EcoImpact } from '@/types/customer';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface EcoCounterProps {
  impact: EcoImpact;
  animated?: boolean;
  className?: string;
}

export function EcoCounter({ impact, animated = true, className }: EcoCounterProps) {
  const [displayValues, setDisplayValues] = useState({
    paperSaved: 0,
    treesSaved: 0,
    carbonReduced: 0,
    waterSaved: 0
  });

  const controls = useAnimation();

  useEffect(() => {
    if (animated) {
      // Animate counters
      const duration = 2000; // 2 seconds
      const steps = 60; // 60 FPS
      const stepDuration = duration / steps;

      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        setDisplayValues({
          paperSaved: Math.floor(impact.paperSaved * easeOutQuart),
          treesSaved: Math.floor(impact.treesSaved * easeOutQuart * 100) / 100,
          carbonReduced: Math.floor(impact.carbonReduced * easeOutQuart * 100) / 100,
          waterSaved: Math.floor(impact.waterSaved * easeOutQuart)
        });

        if (currentStep >= steps) {
          clearInterval(interval);
          setDisplayValues({
            paperSaved: impact.paperSaved,
            treesSaved: impact.treesSaved,
            carbonReduced: impact.carbonReduced,
            waterSaved: impact.waterSaved
          });
        }
      }, stepDuration);

      return () => clearInterval(interval);
    } else {
      setDisplayValues({
        paperSaved: impact.paperSaved,
        treesSaved: impact.treesSaved,
        carbonReduced: impact.carbonReduced,
        waterSaved: impact.waterSaved
      });
    }
  }, [impact, animated]);

  const counters = [
    {
      icon: Leaf,
      value: displayValues.paperSaved,
      unit: 'sheets',
      label: 'Paper Saved',
      color: 'from-green-400 to-emerald-500',
      emoji: '📄'
    },
    {
      icon: TreePine,
      value: displayValues.treesSaved,
      unit: 'trees',
      label: 'Trees Saved',
      color: 'from-emerald-400 to-green-600',
      emoji: '🌳'
    },
    {
      icon: Zap,
      value: displayValues.carbonReduced,
      unit: 'kg CO₂',
      label: 'Carbon Reduced',
      color: 'from-blue-400 to-cyan-500',
      emoji: '🌍'
    },
    {
      icon: Droplets,
      value: displayValues.waterSaved,
      unit: 'liters',
      label: 'Water Saved',
      color: 'from-cyan-400 to-blue-500',
      emoji: '💧'
    }
  ];

  return (
    <div className={cn("grid grid-cols-2 md:grid-cols-4 gap-4", className)}>
      {counters.map((counter, index) => {
        const Icon = counter.icon;
        
        return (
          <motion.div
            key={counter.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border-white/10 hover:border-white/20 transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                {/* Icon */}
                <div className={cn(
                  "w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform",
                  counter.color
                )}>
                  <span className="text-3xl">{counter.emoji}</span>
                </div>

                {/* Value */}
                <motion.div
                  animate={controls}
                  className="mb-2"
                >
                  <div className="text-3xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all">
                    {counter.value.toLocaleString()}
                  </div>
                  <div className="text-sm text-white/60">
                    {counter.unit}
                  </div>
                </motion.div>

                {/* Label */}
                <div className="text-sm font-medium text-white/80">
                  {counter.label}
                </div>

                {/* Progress indicator */}
                <div className="mt-3 w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: index * 0.2 + 0.5, duration: 1 }}
                    className={cn("h-full rounded-full bg-gradient-to-r", counter.color)}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
