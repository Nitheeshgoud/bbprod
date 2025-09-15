// Global navbar with persistent Vendor ↔ Customer toggle
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, User, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface GlobalNavbarProps {
  variant?: 'vendor' | 'customer';
  showAuth?: boolean;
  className?: string;
}

export function GlobalNavbar({ variant = 'vendor', showAuth = true, className }: GlobalNavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  
  // Get current role from localStorage or URL
  const getCurrentRole = (): 'vendor' | 'customer' => {
    const saved = localStorage.getItem('billbox-role');
    if (saved === 'vendor' || saved === 'customer') return saved;
    
    if (location.pathname.startsWith('/customer')) return 'customer';
    return 'vendor';
  };

  const [currentRole, setCurrentRole] = React.useState<'vendor' | 'customer'>(getCurrentRole);

  const handleRoleToggle = (role: 'vendor' | 'customer') => {
    if (role === 'customer') {
      // Show coming soon toast instead of navigating
      toast({
        title: "Customer Experience Coming Soon",
        description: "We're building something amazing for customers. Stay tuned!",
        duration: 4000,
      });
      return;
    }
    
    setCurrentRole(role);
    localStorage.setItem('billbox-role', role);
    navigate('/');
  };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/#features' },
    { label: 'Solutions', href: '/#solutions' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Contact', href: '/#contact' }
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={cn(
        "sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-xl",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="flex items-center space-x-2"
            >
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-black" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                BillBox
              </span>
            </motion.div>
          </Link>

          {/* Center Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Role Toggle */}
            <div className="flex items-center bg-white/5 rounded-xl p-1">
              <button
                onClick={() => handleRoleToggle('vendor')}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all",
                  currentRole === 'vendor'
                    ? "bg-gradient-to-r from-cyan-400 to-purple-500 text-black"
                    : "text-white/70 hover:text-white"
                )}
              >
                Vendor
              </button>
              <button
                onClick={() => handleRoleToggle('customer')}
                className="px-4 py-2 text-sm font-medium rounded-lg transition-all text-white/70 hover:text-white"
              >
                Customer
              </button>
            </div>

            {/* Auth Buttons */}
            {showAuth && (
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                  className="text-white/70 hover:text-white hover:bg-white/10"
                >
                  <Link to="/login">
                    <LogIn className="h-4 w-4 mr-2" />
                    Login
                  </Link>
                </Button>
                <Button
                  size="sm"
                  asChild
                  className="bg-gradient-to-r from-cyan-400 to-purple-500 text-black hover:shadow-lg hover:shadow-cyan-400/25"
                >
                  <Link to="/signup">
                    <User className="h-4 w-4 mr-2" />
                    Sign up
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
