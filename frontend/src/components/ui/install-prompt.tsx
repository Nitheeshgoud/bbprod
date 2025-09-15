// PWA install prompt component

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { usePWA } from '@/hooks/usePWA';

interface InstallPromptProps {
  onDismiss?: () => void;
  className?: string;
}

export function InstallPrompt({ onDismiss, className }: InstallPromptProps) {
  const { isInstallable, installApp } = usePWA();

  const handleInstall = async () => {
    const success = await installApp();
    if (success) {
      onDismiss?.();
    }
  };

  if (!isInstallable) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        className={className}
      >
        <Card className="bg-gradient-to-r from-cyan-400/10 to-purple-500/10 backdrop-blur-md border-cyan-400/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Smartphone className="h-6 w-6 text-white" />
              </div>
              
              <div className="flex-1">
                <h3 className="font-semibold text-white mb-2">
                  Install BillBox App
                </h3>
                <p className="text-white/70 text-sm mb-4">
                  Get the full experience with offline access, push notifications, and faster loading.
                </p>
                
                <div className="flex gap-3">
                  <Button
                    onClick={handleInstall}
                    className="bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-semibold hover:from-cyan-300 hover:to-purple-400"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Install App
                  </Button>
                  
                  {onDismiss && (
                    <Button
                      onClick={onDismiss}
                      variant="ghost"
                      className="text-white/60 hover:text-white hover:bg-white/10"
                    >
                      Maybe Later
                    </Button>
                  )}
                </div>
              </div>
              
              {onDismiss && (
                <Button
                  onClick={onDismiss}
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-white/40 hover:text-white/70 hover:bg-white/10 flex-shrink-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
