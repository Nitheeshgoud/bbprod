// Reward card component with gamification elements

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Gift, Trophy, Zap, Lock } from 'lucide-react';
import { Reward } from '@/types/customer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface RewardCardProps {
  reward: Reward;
  onClaim?: (rewardId: string) => void;
  onView?: (rewardId: string) => void;
  className?: string;
}

export function RewardCard({ reward, onClaim, onView, className }: RewardCardProps) {
  const getStatusColor = () => {
    switch (reward.status) {
      case 'available':
        return 'text-green-400 bg-green-500/20';
      case 'claimed':
        return 'text-blue-400 bg-blue-500/20';
      case 'expired':
        return 'text-red-400 bg-red-500/20';
      case 'locked':
        return 'text-gray-400 bg-gray-500/20';
      default:
        return 'text-white/60 bg-white/10';
    }
  };

  const getTypeIcon = () => {
    switch (reward.type) {
      case 'discount':
        return <Gift className="h-4 w-4" />;
      case 'cashback':
        return <Star className="h-4 w-4" />;
      case 'points':
        return <Zap className="h-4 w-4" />;
      case 'badge':
        return <Trophy className="h-4 w-4" />;
      default:
        return <Gift className="h-4 w-4" />;
    }
  };

  const formatValue = () => {
    switch (reward.type) {
      case 'discount':
        return `${reward.value}% OFF`;
      case 'cashback':
        return `₹${reward.value} Back`;
      case 'points':
        return `${reward.value} Points`;
      case 'badge':
        return reward.title;
      default:
        return reward.value;
    }
  };

  const isClaimable = reward.status === 'available';
  const isLocked = reward.status === 'locked';

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn("cursor-pointer", className)}
      onClick={() => onView?.(reward.id)}
    >
      <Card className={cn(
        "bg-white/5 backdrop-blur-md border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden group relative",
        isLocked && "opacity-60"
      )}>
        {/* Glow effect for available rewards */}
        {isClaimable && (
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        )}

        {/* Lock overlay for locked rewards */}
        {isLocked && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-10">
            <div className="text-center">
              <Lock className="h-8 w-8 text-white/60 mx-auto mb-2" />
              <p className="text-sm text-white/60">
                {reward.requirements && `Need ${reward.requirements.points} points`}
              </p>
            </div>
          </div>
        )}

        <CardContent className="p-6 relative">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-lg",
                reward.type === 'discount' ? 'from-green-400 to-emerald-500' :
                reward.type === 'cashback' ? 'from-blue-400 to-cyan-500' :
                reward.type === 'points' ? 'from-purple-400 to-pink-500' :
                'from-amber-400 to-orange-500'
              )}>
                <span className="text-2xl">{reward.emoji}</span>
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg">
                  {reward.title}
                </h3>
                <p className="text-white/60 text-sm">
                  {reward.description}
                </p>
              </div>
            </div>

            <Badge className={cn("text-xs", getStatusColor())}>
              {reward.status}
            </Badge>
          </div>

          {/* Value */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              {getTypeIcon()}
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {formatValue()}
              </span>
            </div>
            
            {reward.originalValue && reward.originalValue !== reward.value && (
              <p className="text-sm text-white/40 line-through">
                Originally ₹{reward.originalValue}
              </p>
            )}
          </div>

          {/* Progress (for locked rewards) */}
          {reward.requirements && reward.status === 'locked' && (
            <div className="mb-4">
              <div className="flex justify-between text-xs text-white/60 mb-2">
                <span>Progress</span>
                <span>{reward.requirements.currentPoints || 0} / {reward.requirements.points}</span>
              </div>
              <Progress 
                value={((reward.requirements.currentPoints || 0) / reward.requirements.points) * 100}
                className="h-2"
              />
            </div>
          )}

          {/* Expiry */}
          {reward.expiresAt && (
            <div className="mb-4">
              <p className="text-xs text-white/50">
                Expires: {new Date(reward.expiresAt).toLocaleDateString()}
              </p>
            </div>
          )}

          {/* Terms */}
          {reward.terms && (
            <div className="mb-4">
              <p className="text-xs text-white/40 leading-relaxed">
                {reward.terms}
              </p>
            </div>
          )}

          {/* Action Button */}
          <div className="flex gap-2">
            {isClaimable && onClaim && (
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onClaim(reward.id);
                }}
                className="flex-1 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-semibold hover:from-cyan-300 hover:to-purple-400"
              >
                <Gift className="h-4 w-4 mr-2" />
                Claim Reward
              </Button>
            )}
            
            {reward.status === 'claimed' && (
              <Button
                variant="outline"
                className="flex-1 border-green-500/30 bg-green-500/10 text-green-400 hover:bg-green-500/20"
                disabled
              >
                <Trophy className="h-4 w-4 mr-2" />
                Claimed
              </Button>
            )}
            
            {reward.status === 'expired' && (
              <Button
                variant="outline"
                className="flex-1 border-red-500/30 bg-red-500/10 text-red-400"
                disabled
              >
                Expired
              </Button>
            )}
            
            {isLocked && (
              <Button
                variant="outline"
                className="flex-1 border-white/20 bg-white/5 text-white/60"
                disabled
              >
                <Lock className="h-4 w-4 mr-2" />
                Locked
              </Button>
            )}
          </div>

          {/* Rarity indicator */}
          {reward.rarity && reward.rarity !== 'common' && (
            <div className="absolute top-4 right-4">
              <div className={cn(
                "px-2 py-1 rounded-full text-xs font-medium",
                reward.rarity === 'rare' ? 'bg-blue-500/20 text-blue-400' :
                reward.rarity === 'epic' ? 'bg-purple-500/20 text-purple-400' :
                'bg-amber-500/20 text-amber-400'
              )}>
                {reward.rarity}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
