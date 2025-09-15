// Smart alert component with different alert types and animations

import React from 'react';
import { motion } from 'framer-motion';
import { X, AlertTriangle, CheckCircle, Info, Zap } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface SmartAlertProps {
  id: string;
  type: 'success' | 'warning' | 'info' | 'error' | 'nudge';
  title: string;
  message: string;
  emoji?: string;
  dismissible?: boolean;
  actionButton?: {
    text: string;
    action: () => void;
  };
  onDismiss?: (id: string) => void;
  className?: string;
}

const alertStyles = {
  success: {
    bg: 'bg-green-500/10 border-green-500/20',
    text: 'text-green-400',
    icon: CheckCircle,
  },
  warning: {
    bg: 'bg-amber-500/10 border-amber-500/20',
    text: 'text-amber-400',
    icon: AlertTriangle,
  },
  info: {
    bg: 'bg-blue-500/10 border-blue-500/20',
    text: 'text-blue-400',
    icon: Info,
  },
  error: {
    bg: 'bg-red-500/10 border-red-500/20',
    text: 'text-red-400',
    icon: AlertTriangle,
  },
  nudge: {
    bg: 'bg-purple-500/10 border-purple-500/20',
    text: 'text-purple-400',
    icon: Zap,
  },
};

export function SmartAlert({
  id,
  type,
  title,
  message,
  emoji,
  dismissible = true,
  actionButton,
  onDismiss,
  className
}: SmartAlertProps) {
  const style = alertStyles[type];
  const Icon = style.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className={cn("relative", className)}
    >
      <Alert className={cn(
        "backdrop-blur-md border",
        style.bg,
        "shadow-lg"
      )}>
        <div className="flex items-start gap-3">
          {/* Icon/Emoji */}
          <div className="flex-shrink-0 mt-0.5">
            {emoji ? (
              <span className="text-xl">{emoji}</span>
            ) : (
              <Icon className={cn("h-5 w-5", style.text)} />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h4 className={cn("font-semibold mb-1", style.text)}>
              {title}
            </h4>
            <AlertDescription className="text-white/70 text-sm leading-relaxed">
              {message}
            </AlertDescription>

            {/* Action Button */}
            {actionButton && (
              <div className="mt-3">
                <Button
                  size="sm"
                  onClick={actionButton.action}
                  className={cn(
                    "h-8 px-3 text-xs font-medium",
                    type === 'success' ? 'bg-green-500/20 hover:bg-green-500/30 text-green-400 border-green-500/30' :
                    type === 'warning' ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border-amber-500/30' :
                    type === 'info' ? 'bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 border-blue-500/30' :
                    type === 'error' ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400 border-red-500/30' :
                    'bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 border-purple-500/30'
                  )}
                  variant="outline"
                >
                  {actionButton.text}
                </Button>
              </div>
            )}
          </div>

          {/* Dismiss Button */}
          {dismissible && onDismiss && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onDismiss(id)}
              className="h-6 w-6 p-0 text-white/40 hover:text-white/70 hover:bg-white/10 flex-shrink-0"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>
      </Alert>
    </motion.div>
  );
}
