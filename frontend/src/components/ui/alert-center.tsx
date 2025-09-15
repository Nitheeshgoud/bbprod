// Alert center component to manage and display multiple smart alerts

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SmartAlert, SmartAlertProps } from './smart-alert';
import { cn } from '@/lib/utils';

interface AlertCenterProps {
  alerts: SmartAlertProps[];
  onDismiss?: (id: string) => void;
  maxVisible?: number;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center';
  className?: string;
}

export function AlertCenter({
  alerts,
  onDismiss,
  maxVisible = 5,
  position = 'top-right',
  className
}: AlertCenterProps) {
  const [visibleAlerts, setVisibleAlerts] = useState<SmartAlertProps[]>([]);

  useEffect(() => {
    // Show only the most recent alerts up to maxVisible
    setVisibleAlerts(alerts.slice(-maxVisible));
  }, [alerts, maxVisible]);

  const handleDismiss = (id: string) => {
    setVisibleAlerts(prev => prev.filter(alert => alert.id !== id));
    onDismiss?.(id);
  };

  const getPositionClasses = () => {
    switch (position) {
      case 'top-left':
        return 'top-4 left-4';
      case 'top-center':
        return 'top-4 left-1/2 transform -translate-x-1/2';
      case 'top-right':
        return 'top-4 right-4';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'bottom-right':
        return 'bottom-4 right-4';
      default:
        return 'top-4 right-4';
    }
  };

  if (visibleAlerts.length === 0) return null;

  return (
    <div className={cn(
      "fixed z-50 max-w-sm w-full space-y-3",
      getPositionClasses(),
      className
    )}>
      <AnimatePresence>
        {visibleAlerts.map((alert) => (
          <SmartAlert
            key={alert.id}
            {...alert}
            onDismiss={handleDismiss}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
