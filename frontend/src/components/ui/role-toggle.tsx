// Vendor/Customer role toggle component with Gen-Z styling

import React from 'react';
import { motion } from 'framer-motion';
import { UserRole } from '@/types/customer';
import { cn } from '@/lib/utils';

interface RoleToggleProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  className?: string;
}

export function RoleToggle({ currentRole, onRoleChange, className }: RoleToggleProps) {
  return (
    <div className={cn("relative flex items-center bg-black/20 backdrop-blur-md rounded-2xl p-1 border border-white/10", className)}>
      {/* Background slider */}
      <motion.div
        className="absolute inset-y-1 w-[calc(50%-4px)] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-xl shadow-lg"
        animate={{
          x: currentRole === 'customer' ? 2 : 'calc(100% + 4px)',
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
      />
      
      {/* Customer option */}
      <motion.button
        onClick={() => onRoleChange('customer')}
        className={cn(
          "relative z-10 flex-1 px-6 py-3 text-sm font-semibold rounded-xl transition-colors duration-200",
          currentRole === 'customer' 
            ? "text-black" 
            : "text-white/70 hover:text-white"
        )}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="flex items-center justify-center gap-2">
          <span className="text-lg">👤</span>
          Customer
        </span>
      </motion.button>
      
      {/* Vendor option */}
      <motion.button
        onClick={() => onRoleChange('vendor')}
        className={cn(
          "relative z-10 flex-1 px-6 py-3 text-sm font-semibold rounded-xl transition-colors duration-200",
          currentRole === 'vendor' 
            ? "text-black" 
            : "text-white/70 hover:text-white"
        )}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="flex items-center justify-center gap-2">
          <span className="text-lg">🏪</span>
          Vendor
        </span>
      </motion.button>
    </div>
  );
}
