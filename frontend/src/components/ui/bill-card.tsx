// Bill card component with Gen-Z styling and micro-interactions

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Download, Share2, Clock, Award } from 'lucide-react';
import { Bill } from '@/types/customer';
import { categoryEmojis } from '@/lib/theme';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface BillCardProps {
  bill: Bill;
  onClick?: () => void;
  className?: string;
}

export function BillCard({ bill, onClick, className }: BillCardProps) {
  const categoryEmoji = categoryEmojis[bill.category] || '📄';
  const isWarrantyActive = bill.warrantyUntil && new Date(bill.warrantyUntil) > new Date();
  const isReturnActive = bill.returnUntil && new Date(bill.returnUntil) > new Date();
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getDaysUntil = (dateString: string) => {
    const days = Math.ceil((new Date(dateString).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={cn("group cursor-pointer", className)}
      onClick={onClick}
    >
      <Card className="bg-white/5 backdrop-blur-md border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden">
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-2xl">
                {categoryEmoji}
              </div>
              <div>
                <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  {bill.storeName}
                </h3>
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <Calendar className="h-3 w-3" />
                  {formatDate(bill.dateISO)}
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-2xl font-bold text-white">
                {formatCurrency(bill.total)}
              </div>
              {bill.loyaltyPoints && (
                <div className="flex items-center gap-1 text-sm text-yellow-400">
                  <Award className="h-3 w-3" />
                  +{bill.loyaltyPoints} pts
                </div>
              )}
            </div>
          </div>

          {/* Category and Tags */}
          <div className="flex items-center gap-2 mb-4">
            <Badge 
              variant="secondary" 
              className="bg-white/10 text-white/80 hover:bg-white/20 capitalize"
            >
              {bill.category}
            </Badge>
            {bill.tags?.map((tag, index) => (
              <Badge 
                key={index}
                variant="outline" 
                className="border-white/20 text-white/60 text-xs"
              >
                {tag}
              </Badge>
            ))}
          </div>

          {/* Warranty/Return Status */}
          {(isWarrantyActive || isReturnActive) && (
            <div className="flex gap-2 mb-4">
              {isWarrantyActive && (
                <div className="flex items-center gap-1 px-2 py-1 bg-green-500/20 text-green-400 rounded-lg text-xs">
                  <Clock className="h-3 w-3" />
                  Warranty: {getDaysUntil(bill.warrantyUntil!)}d left
                </div>
              )}
              {isReturnActive && (
                <div className="flex items-center gap-1 px-2 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-xs">
                  <Clock className="h-3 w-3" />
                  Return: {getDaysUntil(bill.returnUntil!)}d left
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <div className="flex items-center gap-1 text-xs text-white/60">
              <MapPin className="h-3 w-3" />
              {bill.storeId ? `Store #${bill.storeId}` : 'Digital Receipt'}
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 text-white/60 hover:text-white hover:bg-white/10"
                onClick={(e) => {
                  e.stopPropagation();
                  // Handle share
                }}
              >
                <Share2 className="h-4 w-4" />
              </Button>
              
              {bill.pdfUrl && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-white/60 hover:text-white hover:bg-white/10"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(bill.pdfUrl, '_blank');
                  }}
                >
                  <Download className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
