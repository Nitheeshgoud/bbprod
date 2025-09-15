import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ComingSoon() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full"
      >
        <Card className="bg-black/40 border-white/10 backdrop-blur-xl">
          <CardContent className="p-8 text-center">
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="mb-6"
            >
              <Sparkles className="w-16 h-16 mx-auto text-cyan-400" />
            </motion.div>
            
            <h1 className="text-2xl font-bold text-white mb-4">
              Customer Experience
            </h1>
            
            <p className="text-gray-300 mb-6">
              Coming Soon
            </p>
            
            <p className="text-sm text-gray-400 mb-8">
              We're building something amazing for customers. 
              Stay tuned for the launch!
            </p>
            
            <Button 
              variant="outline" 
              className="w-full bg-transparent border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10"
              onClick={() => window.history.back()}
            >
              <Bell className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
