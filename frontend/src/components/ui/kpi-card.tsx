// KPI card component with Gen-Z styling and animations

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  emoji: string;
  change?: {
    value: number;
    type: 'increase' | 'decrease' | 'neutral';
    period: string;
  };
  gradient?: string;
  onClick?: () => void;
  className?: string;
}

export function KPICard({ 
  title, 
  value, 
  emoji, 
  change, 
  gradient = 'from-cyan-400 to-purple-500',
  onClick,
  className 
}: KPICardProps) {
  const formatValue = (val: string | number) => {
    if (typeof val === 'number') {
      if (val >= 100000) {
        return `₹${(val / 100000).toFixed(1)}L`;
      } else if (val >= 1000) {
        return `₹${(val / 1000).toFixed(1)}K`;
      } else {
        return `₹${val.toLocaleString()}`;
      }
    }
    return val;
  };

  const getTrendIcon = () => {
    if (!change) return null;
    
    switch (change.type) {
      case 'increase':
        return <TrendingUp className="h-3 w-3" />;
      case 'decrease':
        return <TrendingDown className="h-3 w-3" />;
      default:
        return <Minus className="h-3 w-3" />;
    }
  };

  const getTrendColor = () => {
    if (!change) return 'text-white/60';
    
    switch (change.type) {
      case 'increase':
        return 'text-green-400';
      case 'decrease':
        return 'text-red-400';
      default:
        return 'text-white/60';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn("cursor-pointer", className)}
      onClick={onClick}
    >
      <Card className="bg-white/5 backdrop-blur-md border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden group">
        <CardContent className="p-6 relative">
          {/* Background gradient effect */}
          <div className={cn(
            "absolute inset-0 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity",
            gradient
          )} />
          
          <div className="relative z-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center text-2xl shadow-lg",
                  gradient
                )}>
                  {emoji}
                </div>
                <div>
                  <h3 className="font-medium text-white/80 text-sm">
                    {title}
                  </h3>
                  {change && (
                    <div className={cn(
                      "flex items-center gap-1 text-xs",
                      getTrendColor()
                    )}>
                      {getTrendIcon()}
                      <span>
                        {Math.abs(change.value)}% {change.period}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Value */}
            <div className="mb-2">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-3xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all"
              >
                {formatValue(value)}
              </motion.div>
            </div>

            {/* Progress bar (if change exists) */}
            {change && (
              <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(Math.abs(change.value), 100)}%` }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className={cn(
                    "h-full rounded-full",
                    change.type === 'increase' ? 'bg-green-400' :
                    change.type === 'decrease' ? 'bg-red-400' : 'bg-white/40'
                  )}
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
